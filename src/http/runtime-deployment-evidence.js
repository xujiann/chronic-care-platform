"use strict";

const fs = require("node:fs");
const path = require("node:path");
const { createHash } = require("node:crypto");

const MAX_MANIFEST_BYTES = 8 * 1024 * 1024;
const MAX_PACKAGE_FILES = 8192;
const MAX_RUNTIME_FILE_BYTES = 32 * 1024 * 1024;
const MAX_RUNTIME_BYTES = 512 * 1024 * 1024;
const SHA256 = /^sha256:[a-f0-9]{64}$/;
const FILE_HASH = /^[a-f0-9]{64}$/;
const SOURCE_COMMIT = /^[a-f0-9]{40}(?:[a-f0-9]{24})?$/;
const RELEASE_ID = /^[A-Za-z0-9][A-Za-z0-9._-]{0,119}$/;
const SEGMENT = /^[A-Za-z0-9._-]+$/;

function decision(code, details) {
  return {
    source: "build-verified-manifest",
    ok: code === "VERIFIED",
    productionReady: false,
    verification: { ok: code === "VERIFIED", code },
    ...(details || {})
  };
}

function readManifest(file) {
  let descriptor;
  try {
    const before = fs.lstatSync(file);
    if (!before.isFile() || before.isSymbolicLink()) return { code: "MANIFEST_FILE_INVALID" };
    if (before.size > MAX_MANIFEST_BYTES) return { code: "MANIFEST_TOO_LARGE" };
    descriptor = fs.openSync(file, fs.constants.O_RDONLY | (fs.constants.O_NOFOLLOW || 0));
    const opened = fs.fstatSync(descriptor);
    if (!opened.isFile() || opened.dev !== before.dev || opened.ino !== before.ino) {
      return { code: "MANIFEST_FILE_INVALID" };
    }
    if (opened.size > MAX_MANIFEST_BYTES) return { code: "MANIFEST_TOO_LARGE" };
    const chunks = [];
    let length = 0;
    while (length <= MAX_MANIFEST_BYTES) {
      const chunk = Buffer.allocUnsafe(Math.min(64 * 1024, MAX_MANIFEST_BYTES + 1 - length));
      const count = fs.readSync(descriptor, chunk, 0, chunk.length, null);
      if (count === 0) break;
      chunks.push(chunk.subarray(0, count));
      length += count;
    }
    if (length > MAX_MANIFEST_BYTES) return { code: "MANIFEST_TOO_LARGE" };
    const bytes = Buffer.concat(chunks, length);
    const digest = `sha256:${createHash("sha256").update(bytes).digest("hex")}`;
    return { bytes, digest };
  } catch (error) {
    return { code: error?.code === "ENOENT" ? "MANIFEST_MISSING" : "MANIFEST_FILE_INVALID" };
  } finally {
    if (descriptor !== undefined) fs.closeSync(descriptor);
  }
}

function canonicalPackageSegments(relative) {
  if (typeof relative !== "string" || relative.length < 1 || relative.length > 512) return null;
  const segments = relative.split("/");
  // Nonempty ASCII segments exclude absolute paths, extra separators, and drive prefixes.
  for (const segment of segments) {
    if (!SEGMENT.test(segment) || segment.endsWith(".")
      || /^(?:con|prn|aux|nul|com[1-9]|lpt[1-9])(?:\..*)?$/i.test(segment)) return null;
  }
  return segments;
}

function regularPackageFiles(root, files) {
  if (!Array.isArray(files) || files.length < 1 || files.length > MAX_PACKAGE_FILES) return false;
  const seen = new Set();
  let total = 0;
  for (const file of files) {
    if (!file || typeof file !== "object" || Array.isArray(file)) return false;
    const segments = canonicalPackageSegments(file.path);
    if (!segments || !Number.isSafeInteger(file.size) || file.size < 0 || file.size > MAX_RUNTIME_FILE_BYTES
      || typeof file.sha256 !== "string" || !FILE_HASH.test(file.sha256)) return false;
    const key = file.path.toLowerCase();
    if (seen.has(key)) return false;
    seen.add(key);
    let current = root;
    try {
      for (let index = 0; index < segments.length; index += 1) {
        current = path.join(current, segments[index]);
        const stat = fs.lstatSync(current);
        if (stat.isSymbolicLink()) return false;
        if (index < segments.length - 1 && !stat.isDirectory()) return false;
        if (index === segments.length - 1) {
          if (!stat.isFile() || stat.size > MAX_RUNTIME_FILE_BYTES) return false;
          total += stat.size;
          if (total > MAX_RUNTIME_BYTES) return false;
        }
      }
    } catch {
      return false;
    }
  }
  return true;
}

function readRuntimeDeploymentEvidence({ root, env, verifyPackage } = {}) {
  const deploymentRoot = root === undefined ? path.resolve(__dirname, "../..") : root;
  if (typeof deploymentRoot !== "string" || !path.isAbsolute(deploymentRoot)) return decision("ROOT_INVALID");
  const config = env || process.env;
  const configuredFile = config.PRODUCTION_DEPLOYMENT_PACKAGE_FILE;
  if (configuredFile !== undefined && configuredFile !== ""
    && (typeof configuredFile !== "string" || !path.isAbsolute(configuredFile))) {
    return decision("MANIFEST_PATH_INVALID");
  }
  const file = configuredFile || path.join(deploymentRoot, "release", "production-deployment-package.json");
  const pin = config.DEPLOYMENT_PACKAGE_MANIFEST_SHA256;
  if (typeof pin !== "string" || !SHA256.test(pin)) return decision("MANIFEST_PIN_INVALID");
  const loaded = readManifest(file);
  if (loaded.code) return decision(loaded.code);
  if (loaded.digest !== pin) return decision("MANIFEST_PIN_MISMATCH");
  let manifest;
  try {
    manifest = JSON.parse(loaded.bytes.toString("utf8"));
  } catch {
    return decision("MANIFEST_JSON_INVALID");
  }
  if (!manifest || typeof manifest !== "object" || Array.isArray(manifest)
    || manifest.schemaVersion !== "production-deployment-package-v1"
    || manifest.ok !== true || manifest.verification?.ok !== true
    || manifest.productionReady !== false
    || typeof manifest.releaseId !== "string" || !RELEASE_ID.test(manifest.releaseId)
    || typeof manifest.artifact?.digest !== "string" || !SHA256.test(manifest.artifact.digest)
    || typeof manifest.source?.commit !== "string" || !SOURCE_COMMIT.test(manifest.source.commit)
    || manifest.source.dirty !== false) {
    return decision("MANIFEST_INVALID");
  }
  if (config.DEPLOYMENT_RELEASE_ID !== manifest.releaseId
    || config.DEPLOYMENT_ARTIFACT_DIGEST !== manifest.artifact.digest) {
    return decision("DEPLOYMENT_BINDING_MISMATCH");
  }
  if (!regularPackageFiles(deploymentRoot, manifest.artifact.files)) return decision("PACKAGE_FILES_INVALID");
  if (typeof verifyPackage !== "function") return decision("PACKAGE_VERIFIER_UNAVAILABLE");
  try {
    const result = verifyPackage(manifest, { root: deploymentRoot });
    if (result?.ok !== true) return decision("PACKAGE_VERIFICATION_FAILED");
  } catch {
    return decision("PACKAGE_VERIFICATION_FAILED");
  }
  return decision("VERIFIED", {
    releaseId: manifest.releaseId,
    artifact: { digest: manifest.artifact.digest },
    sourceCommit: manifest.source.commit
  });
}

module.exports = { readRuntimeDeploymentEvidence };
