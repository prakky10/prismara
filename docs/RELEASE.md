# Building and releasing

Prismara is a static browser game. No backend or secret is required to build it.

## Validate locally

Use Node.js 22 or 24 LTS and run:

```bash
npm ci
npm run typecheck
npm test
npm run lint
npm run audit:world
npm run build
npm run preview
```

Inspect audit findings. In a WebGL-capable browser, verify title -> new game -> movement -> encounter -> capture/battle -> save -> reload. Check touch controls, controller input where available, sound after interaction, and a production build served from a subdirectory. Test on a fresh browser profile as well as a profile with an older save.

## Static hosting / GitHub Pages

Vite uses a relative base and builds to dist/. For GitHub Pages, a maintainer can select **Settings -> Pages -> Build and deployment -> Source -> GitHub Actions**, then open [Deploy game to GitHub Pages](https://github.com/prakky10/prismara/actions/workflows/pages.yml) and select Run workflow on main. The included workflow builds, tests, uploads dist and deploys the artifact with the required permissions. This is a manual deployment; pushes alone do not publish the game. Do not publish a play link until the deployment succeeds and the URL is tested.

Other static hosts can serve dist/ over HTTPS. Browser saves are scoped to the site's origin and are not transferred from local development to the hosted game.

## Release checklist

- Verify CI and browser smoke tests; record any known issues.
- Review dependency advisories and third-party licensing, including fonts and original content rights.
- Scan tracked files and Git history for credentials and personal information. Rotate exposed credentials before considering history cleanup.
- Update package.json and package-lock.json together for a version change, and add release notes.
- Tag the reviewed commit and create a GitHub release with a clear summary and verified play link.

Do not remove existing attribution or rewrite shared history without maintainer agreement.
