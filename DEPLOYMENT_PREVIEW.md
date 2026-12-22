# PRM preview deployment

This document describes the development preview only. It does not designate or configure the eventual production website.

## Current setup

- **GitHub repository:** `https://github.com/Curegis-0528/PRM.git` is connected as `origin` and is currently public. Keep private files and credentials out of the repository.
- **Default branch:** `main`, kept as the source baseline.
- **Designated deployment branch:** `preview`. Pushes to this branch trigger Vercel's Git integration automatically.
- **Vercel project:** the existing `curegis/prm` project is connected to the GitHub repository. It has no eventual PRM production domain attached.
- **Stable preview branch URL:** `https://prm-git-preview-curegis.vercel.app/`. It tracks the latest successful deployment from `preview`; the `main` deployment remains separate.

Vercel's [Git integration](https://vercel.com/docs/git) creates deployments on branch pushes. Its [branch URL](https://vercel.com/docs/deployments/generated-urls) points to the latest deployment from that branch without changing across pushes. `vercel.json` permits deployment from `preview` and disables automatic deployment from other branches in this project. There is no GitHub Actions token or Vercel API token in this workflow.

## Indexing and access

The app renders `robots: { index: false, follow: false }` for every route in `app/layout.tsx`. Vercel also adds an `X-Robots-Tag` header to Preview deployments. The stable preview domain has a Deployment Protection Exception, so visitors with its URL can view the site without Vercel sign-in. Vercel Authentication remains enabled for other deployment URLs. An unsigned request to the collection page returned HTTP 200 with `X-Robots-Tag: noindex, nofollow` and an HTML `noindex, nofollow` meta tag on 22 December 2026. Public access means anyone with the URL can view the in-progress site; keep credentials and private records out of public assets and pages.

Search-engine controls are not access controls. If later work needs restricted review, change the access requirement before adding sensitive content.

## Connection and maintenance

1. Sign in to GitHub and Vercel through their official account flows. Do not paste passwords, personal access tokens, or one-time codes into source files or this document.
2. The GitHub repository already exists. Keep the local `.gitignore` in place; it excludes `.env*`, `node_modules/`, `.next/`, `.vercel/`, and TypeScript build cache.
3. Push reviewed development changes to `preview`. Verify the tracked file list excludes credentials, local environment files, build output, and private assets.
4. The existing Vercel project `curegis/prm` has the GitHub repository connected. Its Production Branch is `main`; `vercel.json` disables automatic deployment from `main` and enables `preview`. Do not add an eventual production domain to this project.
5. Leave environment variables empty for this checkpoint. When later integrations need them, enter values only in Vercel's encrypted environment-variable settings, scoped to Preview, and document variable **names** only. Never commit values or prefix server secrets with `NEXT_PUBLIC_`.
6. After each deployment, open the stable branch URL without signing in and check the HTML robots meta tag and `X-Robots-Tag` response header for `noindex`.
7. The same branch URL resolves to the latest successful `preview` deployment. The commit-specific deployment URL may differ; share the branch URL for ongoing review.

## Local update commands

```bash
git status --short
npm run typecheck
npm run build
git push origin HEAD:preview
```

The deployment runs automatically after the push. Do not push private files or credentials. Keep production hosting, production environment variables, and the eventual production domain in a separate Vercel project.

## Status

- GitHub repository: connected as `origin`; `main` and `preview` existed at `b19244d` before the 21 December content update.
- Vercel project and Git integration: existing `curegis/prm` project confirmed in the Vercel dashboard on 21 December 2026. The last ready deployment was from `main` at `b19244d` and served `https://prm-curegis.vercel.app/`.
- Stable `preview` branch URL: `https://prm-git-preview-curegis.vercel.app/`. The 22 December folder correction `538419a` was pushed to `preview` and rendered at this URL. The flyer was visually verified as the leading file in the Vault folder and inside the collection folder. The stable domain was added to Vercel's Unprotected Domains list with the user's approval. An unsigned request to `/messages/superiority-of-prayer` returned HTTP 200 with `noindex, nofollow` in both the response header and HTML meta tag.
- Website creative direction and functionality: unchanged by deployment preparation.
