"use strict";

const assert = require("node:assert/strict");
const { createHash } = require("node:crypto");
const fs = require("node:fs");
const os = require("node:os");
const path = require("node:path");
const test = require("node:test");
const { readRuntimeDeploymentEvidence } = require("../src/http/runtime-deployment-evidence");

const TEMP_ROOT = process.platform === "win32" ? path.join(os.homedir(), "Temp") : os.tmpdir();
const RELEASE_ID = "release-20261201-001";
const ARTIFACT_DIGEST = `sha256:${"a".repeat(64)}`;

function digest(bytes) {
  return `sha256:${createHash("sha256").update(bytes).digest("hex")}`;
}

function fixture(t) {
  fs.mkdirSync(TEMP_ROOT, { recursive: true });
  const root = fs.mkdtempSync(path.join(TEMP_ROOT, "runtime-deployment-evidence-"));
  t.after(() => {
    const resolved = path.resolve(root);
    assert.ok(resolved.startsWith(`${path.resolve(TEMP_ROOT)}${path.sep}`));
    fs.rmSync(resolved, { recursive: true, force: true });
  });
  fs.mkdirSync(path.join(root, "release"));
  fs.mkdirSync(path.join(root, "src"));
  const runtimeBytes = Buffer.from("deployed runtime\n");
  fs.writeFileSync(path.join(root, "src", "runtime.js"), runtimeBytes);
  const manifest = {
    schemaVersion: "production-deployment-package-v1",
    ok: true,
    verification: { ok: true },
    productionReady: false,
    releaseId: RELEASE_ID,
    source: { commit: "b".repeat(40), dirty: false },
    artifact: {
      digest: ARTIFACT_DIGEST,
      files: [{ path: "src/runtime.js", size: runtimeBytes.length, sha256: digest(runtimeBytes).slice(7) }]
    },
    secretContract: { valuesPersisted: false }
  };
  const file = path.join(root, "release", "production-deployment-package.json");
  const env = {
    DEPLOYMENT_RELEASE_ID: RELEASE_ID,
    DEPLOYMENT_ARTIFACT_DIGEST: ARTIFACT_DIGEST
  };
  function write() {
    const bytes = Buffer.from(JSON.stringify(manifest));
    fs.writeFileSync(file, bytes);
    env.DEPLOYMENT_PACKAGE_MANIFEST_SHA256 = digest(bytes);
  }
  write();
  return { root, file, manifest, env, write };
}

function read(f, verifier = () => ({ ok: true, checks: [{ detail: "private" }] })) {
  return readRuntimeDeploymentEvidence({ root: f.root, env: f.env, verifyPackage: verifier });
}

function failed(result, code) {
  assert.deepEqual(result, {
    source: "build-verified-manifest",
    ok: false,
    productionReady: false,
    verification: { ok: false, code }
  });
}

test("accepts a pinned, bound build record only after the current package verifier succeeds", (t) => {
  const f = fixture(t);
  let calls = 0;
  const result = read(f, (manifest, options) => {
    calls += 1;
    assert.equal(manifest.releaseId, f.manifest.releaseId);
    assert.deepEqual(manifest.artifact.files, f.manifest.artifact.files);
    assert.deepEqual(options, { root: f.root });
    return { ok: true, missing: ["must-not-leak"], checks: [{ detail: "must-not-leak" }] };
  });
  assert.equal(calls, 1);
  assert.deepEqual(result, {
    source: "build-verified-manifest",
    ok: true,
    productionReady: false,
    verification: { ok: true, code: "VERIFIED" },
    releaseId: RELEASE_ID,
    artifact: { digest: ARTIFACT_DIGEST },
    sourceCommit: "b".repeat(40)
  });
});

test("fails closed for missing, invalid, oversized, and nonregular manifests", (t) => {
  const f = fixture(t);
  fs.unlinkSync(f.file);
  failed(read(f), "MANIFEST_MISSING");
  fs.writeFileSync(f.file, "{");
  failed(read(f), "MANIFEST_PIN_MISMATCH");
  f.env.DEPLOYMENT_PACKAGE_MANIFEST_SHA256 = digest(Buffer.from("{"));
  failed(read(f), "MANIFEST_JSON_INVALID");
  fs.writeFileSync(f.file, Buffer.alloc(8 * 1024 * 1024 + 1));
  failed(read(f), "MANIFEST_TOO_LARGE");
  fs.unlinkSync(f.file);
  fs.mkdirSync(f.file);
  failed(read(f), "MANIFEST_FILE_INVALID");
});

test("rejects missing or wrong independent pin and exact deployment bindings before verification", (t) => {
  const f = fixture(t);
  let calls = 0;
  const verify = () => { calls += 1; return { ok: true }; };
  delete f.env.DEPLOYMENT_PACKAGE_MANIFEST_SHA256;
  failed(read(f, verify), "MANIFEST_PIN_INVALID");
  f.write();
  f.env.DEPLOYMENT_PACKAGE_MANIFEST_SHA256 = `sha256:${"0".repeat(64)}`;
  failed(read(f, verify), "MANIFEST_PIN_MISMATCH");
  f.write();
  f.env.DEPLOYMENT_RELEASE_ID = "another-release";
  failed(read(f, verify), "DEPLOYMENT_BINDING_MISMATCH");
  f.env.DEPLOYMENT_RELEASE_ID = RELEASE_ID;
  f.env.DEPLOYMENT_ARTIFACT_DIGEST = `sha256:${"0".repeat(64)}`;
  failed(read(f, verify), "DEPLOYMENT_BINDING_MISMATCH");
  assert.equal(calls, 0);
});

test("rejects unverified and malformed build records", (t) => {
  const f = fixture(t);
  for (const change of [
    () => { f.manifest.ok = false; },
    () => { f.manifest.ok = true; f.manifest.verification.ok = false; },
    () => { f.manifest.verification.ok = true; f.manifest.productionReady = true; },
    () => { f.manifest.productionReady = false; f.manifest.schemaVersion = "unknown"; },
    () => { f.manifest.schemaVersion = "production-deployment-package-v1"; f.manifest.source.dirty = true; },
    () => { delete f.manifest.source.dirty; }
  ]) {
    change();
    f.write();
    failed(read(f), "MANIFEST_INVALID");
  }
});

test("rejects package paths and quantities before invoking a path-reading verifier", (t) => {
  const f = fixture(t);
  let calls = 0;
  const verify = () => { calls += 1; return { ok: true }; };
  const original = f.manifest.artifact.files[0];
  for (const unsafe of [
    "../outside.js", "/etc/passwd", "//host/share/file.js", "src//runtime.js", "src/runtime.js/",
    "src/./runtime.js", "src\\runtime.js", "C:/outside.js", "C:relative.js", "src/../runtime.js",
    "src/runtime.js.", "src/CON.txt", "src/lpt1.js", "src/文件.js", "src/runtime.js\n"
  ]) {
    f.manifest.artifact.files = [{ ...original, path: unsafe }];
    f.write();
    failed(read(f, verify), "PACKAGE_FILES_INVALID");
  }
  f.manifest.artifact.files = [original, { ...original }];
  f.write();
  failed(read(f, verify), "PACKAGE_FILES_INVALID");
  f.manifest.artifact.files = [original, { ...original, path: "SRC/RUNTIME.JS" }];
  f.write();
  failed(read(f, verify), "PACKAGE_FILES_INVALID");
  f.manifest.artifact.files = Array.from({ length: 8193 }, (_, index) => ({ ...original, path: `src/file-${index}.js` }));
  f.write();
  failed(read(f, verify), "PACKAGE_FILES_INVALID");
  f.manifest.artifact.files = [original];
  fs.unlinkSync(path.join(f.root, original.path));
  fs.mkdirSync(path.join(f.root, original.path));
  f.write();
  failed(read(f, verify), "PACKAGE_FILES_INVALID");
  assert.equal(calls, 0);
});

test("rejects oversized runtime files and symlinked package entries before verification", (t) => {
  const f = fixture(t);
  const runtime = path.join(f.root, "src", "runtime.js");
  fs.truncateSync(runtime, 32 * 1024 * 1024 + 1);
  failed(read(f), "PACKAGE_FILES_INVALID");
  fs.unlinkSync(runtime);
  try {
    fs.symlinkSync(f.file, runtime, "file");
  } catch (error) {
    if (["EPERM", "EACCES", "ENOTSUP"].includes(error.code)) return;
    throw error;
  }
  failed(read(f), "PACKAGE_FILES_INVALID");
});

test("rejects a symlinked manifest even when its target is pinned", (t) => {
  const f = fixture(t);
  const target = path.join(f.root, "release", "manifest-target.json");
  fs.renameSync(f.file, target);
  try {
    fs.symlinkSync(target, f.file, "file");
  } catch (error) {
    if (["EPERM", "EACCES", "ENOTSUP"].includes(error.code)) return;
    throw error;
  }
  failed(read(f), "MANIFEST_FILE_INVALID");
});

test("rejects relative manifest configuration, missing verifier, and verifier failures without leaking details", (t) => {
  const f = fixture(t);
  f.env.PRODUCTION_DEPLOYMENT_PACKAGE_FILE = "";
  assert.equal(read(f).ok, true);
  f.env.PRODUCTION_DEPLOYMENT_PACKAGE_FILE = "release/production-deployment-package.json";
  failed(read(f), "MANIFEST_PATH_INVALID");
  f.env.PRODUCTION_DEPLOYMENT_PACKAGE_FILE = f.file;
  failed(readRuntimeDeploymentEvidence({ root: f.root, env: f.env }), "PACKAGE_VERIFIER_UNAVAILABLE");
  failed(read(f, () => ({ ok: false, missing: ["private-path"], checks: [{ detail: "secret" }] })), "PACKAGE_VERIFICATION_FAILED");
  failed(read(f, () => { throw new Error("secret private path"); }), "PACKAGE_VERIFICATION_FAILED");
});

test("deployment evidence survives every derived HTTP report and its Markdown formats", async () => {
  const { createRouteSegment } = require("../src/http/routes/platform-governance/digital-hospital-readiness");
  const { createRouteSegments } = require("../src/http/routes/runtime");
  const deploymentEvidence = { ok: false, code: "MANIFEST_PIN_MISMATCH", productionReady: false };
  const shared = {
    readDatabase: () => ({}),
    requireApiRole: () => ({ name: "synthetic", role: "commission" }),
    buildReleaseReport: (options) => {
      assert.equal(options.reportMode, "runtime");
      return { productionCutover: [{ passed: false }], deploymentEvidence };
    },
    sendJson: (res, status, body) => { Object.assign(res, { status, body }); },
    sendText: (res, status, body) => { Object.assign(res, { status, body }); },
    buildReleaseArtifactManifest: () => ({ ok: true }),
    buildCapabilityMap: () => ({ ok: true }),
    buildPlatformBlockerRegister: () => ({ ok: true }),
    buildPlatformGoLiveSlices: () => ({ ok: true }),
    buildPlatformStandardsLedgers: () => ({ ok: true }),
    renderCapabilityMapMarkdown: () => "# Capability",
    renderPlatformGoLiveSlicesMarkdown: () => "# Slices",
    renderPlatformStandardsLedgersMarkdown: () => "# Ledgers",
    buildHealthDashboardSummary: () => ({ ok: true }),
    buildRuntimeMetrics: () => ({}),
    buildSystemReadinessReport: () => ({}),
    appendSecurityEvent: () => {}
  };
  const governance = createRouteSegment(shared);
  const runtime = createRouteSegments(shared).find((segment) => segment.id === "runtime-03");
  const readiness = "/api/health-dashboard/production-readiness";
  const paths = [
    "/api/release-report",
    "/api/production-cutover-checklist",
    "/api/release-artifact-manifest",
    "/api/platform/capability-map",
    "/api/platform/blocker-register",
    "/api/platform/go-live-slices",
    "/api/platform/standards-ledgers",
    readiness
  ];
  for (const pathname of paths) {
    const res = {};
    const segment = pathname === readiness ? runtime : governance;
    assert.equal(await segment.handle({ method: "GET" }, res, new URL(pathname, "http://127.0.0.1")), true);
    assert.equal(res.status, 200);
    assert.deepEqual(res.body.deploymentEvidence, deploymentEvidence, pathname);
  }
  for (const pathname of ["/api/platform/capability-map", "/api/platform/go-live-slices", "/api/platform/standards-ledgers"]) {
    const res = {};
    await governance.handle({ method: "GET" }, res, new URL(pathname + "?format=markdown", "http://127.0.0.1"));
    assert.equal(res.status, 200);
    assert.match(res.body, /部署制品证据 MANIFEST_PIN_MISMATCH/);
  }
});
