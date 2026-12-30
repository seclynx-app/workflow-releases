# SecLynx for GitHub Actions

Install from **github.com/seclynx-app/workflow-releases**. Bookmark this repository and compare the release here before approving an update. This repository contains the customer workflow only. No automated updates or installation scripts are needed.

1. Open [seclynx.yml](https://github.com/seclynx-app/workflow-releases/blob/d8ec7782a27cd235ef6badeeebfcb0e9c6c170cb/seclynx.yml) on GitHub and use **Download raw file**.
2. Add the file to `.github/workflows/seclynx.yml` on a new branch in your repository. Review the diff and permissions before merging. Keep required review for this file.
3. Enable reporting in SecLynx and open a pull request against your default branch. Check the **SecLynx / PR policy** result in GitHub.

### What runs in your repository

Review reads pull request changes and code. The check job posts a check. The repair job needs repository contents write permission to prepare a branch. Review and merge separately. Only enable scheduled repairs if you have set up a repository-specific Dependabot alerts read token in GitHub. Never share tokens with a website or add them to the workflow file.

The reporting job sends a compact summary with a GitHub OIDC token to SecLynx. It does not upload source files. Set the repository variable `SECLYNX_REPORTING` to `off` to stop sending summaries. To stop execution, disable the workflow in GitHub Actions. To block app access, suspend the SecLynx GitHub App installation in GitHub.

### Verify release 1

The SHA-256 of seclynx.yml is `26edbdad4893eceb1314b66ead1ea6afef4515731bc0d9fac4683de765c9257e`. Verify the exact bytes with OpenSSL 3 from a checkout of this release.

Git commit `d8ec7782a27cd235ef6badeeebfcb0e9c6c170cb`

```sh
cat > signer.pem <<'EOF'
-----BEGIN PUBLIC KEY-----
MCowBQYDK2VwAyEAP/Jr+GFaBkpOoNm7YkxECpsivUgjWhWeAXP/D1ADcVo=
-----END PUBLIC KEY-----
EOF
printf '%s' '/rR65Pv36UIkOD/gQBGPpbqWPg7vHlyQJKb6Q7Pe9pQd5MFtWtoUHeWEpI4vqebvq7cvEMrSzNS/XFPagPIgCw==' > seclynx.yml.sig
openssl base64 -d -A -in seclynx.yml.sig -out signature.bin
openssl pkeyutl -verify -pubin -inkey signer.pem -rawin -in seclynx.yml -sigfile signature.bin
```

This release uses a one-time Ed25519 key. Pin this release commit separately. The signature checks file integrity against that key. A key downloaded together with the file cannot independently authenticate the distributor. Confirm any future key change in GitHub before adopting it.
