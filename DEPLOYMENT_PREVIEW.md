# PRM preview deployment

This document describes the development preview only. It does not designate or configure the eventual production website.

## Intended setup

- **GitHub repository:** `https://github.com/Curegis-0528/PRM.git` is connected as `origin` and is currently public. Keep private files and credentials out of the repository.
- **Default branch:** `main`, kept as the source baseline.
- **Designated deployment branch:** `preview`. Pushes to this branch trigger Vercel's Git integration automatically.
- **Vercel project:** the existing `curegis/prm` project is connected to the GitHub repository. It has no eventual PRM production domain attached.
- **Public URL:** `https://prm-curegis.vercel.app/` currently resolves to the last `main` deployment. A stable `preview` branch URL will be verified after its first successful deployment.

Vercel's [Git integration](https://vercel.com/docs/git) creates deployments on branch pushes. Its [branch URL](https://vercel.com/docs/deployments/generated-urls) points to the latest deployment from that branch without changing across pushes. `vercel.json` permits deployment from `preview` and disables automatic deployment from other branches in this project. There is no GitHub Actions token or Vercel API token in this workflow.

## Indexing and access

The app currently renders `robots: { index: false, follow: false }` for every route in `app/layout.tsx`. Vercel also adds an `X-Robots-Tag: noindex` header to Preview deployments by default. Verify both on the deployed URL. The preview must stay publicly accessible, so Vercel Authentication / Deployment Protection must not be enabled for this project's preview branch. Public access means anyone with the URL can view the in-progress site; do not put secrets, private contact data, consent records, or unapproved media in public assets or pages.

Search-engine controls are not access controls. If later work needs restricted review, change the access requirement before adding sensitive content.

## Safe connection sequence

1. Sign in to GitHub and Vercel through their official account flows. Do not paste passwords, personal access tokens, or one-time codes into source files or this document.
2. The GitHub repository already exists. Keep the local `.gitignore` in place; it excludes `.env*`, `node_modules/`, `.next/`, `.vercel/`, and TypeScript build cache.
3. When deployment resumes, push the reviewed `preview` branch to this repository. Verify the tracked file list excludes credentials, local environment files, build output, and private assets.
4. The existing Vercel project `curegis/prm` has the GitHub repository connected. Its Production Branch is `main`; `vercel.json` disables automatic deployment from `main` and enables `preview`. Do not add an eventual production domain to this project.
5. Leave environment variables empty for this checkpoint. When later integrations need them, enter values only in Vercel's encrypted environment-variable settings, scoped to Preview, and document variable **names** only. Never commit values or prefix server secrets with `NEXT_PUBLIC_`.
6. Confirm the `preview` deployment completed. Open the stable branch URL in a signed-out browser session to verify public access. Check the HTML robots meta tag and `X-Robots-Tag` response header for `noindex`.
7. Push a later change to `preview` and verify the same branch URL resolves to the new deployment. The commit-specific deployment URL may differ; share the branch URL for ongoing review.

## Local commands after account connection

```bash
git switch preview
git status --short
npm run typecheck
npm run build
git push origin preview
```

The deployment runs automatically after the push. Do not push private files or credentials. Keep production hosting, production environment variables, and the eventual production domain in a separate Vercel project.

## Status

- GitHub repository: connected as `origin`; `main` and `preview` existed at `b19244d` before the 21 December content update.
- Vercel project and Git integration: existing `curegis/prm` project confirmed in the Vercel dashboard on 21 December 2026. The last ready deployment was from `main` at `b19244d` and served `https://prm-curegis.vercel.app/`.
- Stable `preview` branch URL: pending first successful `preview` deployment and browser verification.
- Website creative direction and functionality: unchanged by deployment preparation.
