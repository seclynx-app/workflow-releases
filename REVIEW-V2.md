# SecLynx Code Review v2 — optional advisory runner

The v2 workflow is an optional, separately reviewed release candidate. The v1 release stays pinned and unchanged. Existing installations are not upgraded automatically. This workflow is not a replacement for independent security testing or a new blocking policy.

## What is new

Twelve deterministic JavaScript, TypeScript, JSX and TSX review rules report candidate findings, severity, CWE, location, remediation and changed-line context in the repository owner's own GitHub Actions summary. Coverage limits, parse errors and missing/truncated patches must not be interpreted as clean results. This does not guarantee discovery of all vulnerabilities, prove that a finding was introduced in the pull request, or perform cross-file semantic analysis. Findings are local advisory evidence; the existing hosted receipt format and policy gates are unchanged. No source upload to SecLynx or any model is added by v2. Findings are available in the existing extended source-review consent path; follow the existing onboarding and reporting controls. GitHub Actions compute uses the repository owner's available allowance.

## Verify before installation

Obtain these four exact files from the same immutable release: `seclynx-v2.yml`, `seclynx-v2.yml.sig`, `seclynx-v2-signer-public.pem` and `SHA256SUMS-v2`. Confirm the new one-time public key and release commit independently in the SecLynx GitHub organization before adoption. A signature and key downloaded together alone do not authenticate the distributor. No existing key was replaced or reused.

```sh
sha256sum --check SHA256SUMS-v2
openssl pkeyutl -verify -pubin -inkey seclynx-v2-signer-public.pem -rawin -in seclynx-v2.yml -sigfile seclynx-v2.yml.sig
```

Expected SHA-256: `cae923a251c6ff75ef518c7c95c7f0860280f6de95b49620451715f6911b612d`.

## Install only after approval

Download the verified file, then review a pull request that places it at `.github/workflows/seclynx.yml` in your own repository. Do not run two copies of the workflow simultaneously or automatically overwrite an existing installation. Keep the existing requirement for reviewing workflow changes. Existing permissions, reporting and repair settings retain their meanings. Do not use v2 candidates as an automatic blocking gate. Check actual coverage for the exact reviewed commit; a green status alone is not proof that all files were reviewed. Revert the installation commit to return to the pinned v1 workflow. See the existing README for reporting controls and the v1 artifact.
