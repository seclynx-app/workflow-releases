# SecLynx Code Review v3 - optional advisory runner

This is a separately signed release candidate. The v1 pinned workflow and v2 candidate stay unchanged. Existing installations are not upgraded automatically.

## What is new

Repository-local deterministic review adds cross-file context to the existing JavaScript/TypeScript rules. Candidate findings include severity, CWE, location and remediation. GitHub Actions warnings refer to exact added lines when patch evidence is available, capped at ten; they are not GitHub review-thread comments. No new provider permissions, source upload, remote commands or blocking gate are introduced. Coverage bounds, missing context and parse errors are not clean results; no comprehensive security guarantee is made. Repository owners use their own GitHub Actions allowance.

## Verify before installation

Obtain the four artifacts from one release and independently verify its publishing organization, commit and public-key fingerprint before adopting. A key and signature downloaded together do not authenticate the publisher by themselves. This one-time signing key is separate from v1 and v2.

- SHA-256 of workflow: 8728dbcfc10fc7ee53648081f8ef0e8f4fca1ff495454139f91a9b8747d69d6a
- SHA-256 of signer public key (DER SPKI): 1462a8fbfbf923670079fe2526db6fd0346ae65764891ab84c96b62b42034148

```sh
sha256sum --check SHA256SUMS-v3
openssl pkeyutl -verify -pubin -inkey seclynx-v3-signer-public.pem -rawin -in seclynx-v3.yml -sigfile seclynx-v3.yml.sig
```

## Installation and rollback

Only after explicit repository-owner approval, review a pull request adding the verified file to .github/workflows/seclynx.yml in your own repository. Do not run two workflow copies or overwrite existing installations automatically. Verify coverage on the exact commit. Revert the installation commit to return to the previous pinned workflow. Existing consent, reporting, permissions and remediation controls retain their meanings. See README for the signed stable v1 workflow.
