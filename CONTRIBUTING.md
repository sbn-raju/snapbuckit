# Contributing to Snapbuckit

Thanks for helping improve Snapbuckit. Bug reports, documentation fixes and code changes are all welcome.

By taking part in this project, you agree to follow our [Code of Conduct](./CODE_OF_CONDUCT.md).

## Reporting bugs and suggesting features

Search the [existing issues](https://github.com/sbn-raju/snapbuckit/issues) first. If nothing matches, open a new one.

For a bug, include:

- The `snapbuckit` version, and whether the problem is in the browser client or the server router
- Your browser or Node.js version
- Steps to reproduce the problem, with a small code sample if you can
- What you expected, and what happened instead, including any error messages

For a larger feature or an API change, open an issue before you write code so the approach can be agreed first.

**Never post AWS keys, pre-signed URLs or `.env` files in an issue or pull request.** If you find a security vulnerability, don't describe it in a public issue. Contact the maintainer through their [GitHub profile](https://github.com/sbn-raju) instead.

## Project structure

| Folder | Contents |
| --- | --- |
| `packages/snapbuckit` | The npm package |
| `packages/snapbuckit/src/client` | Browser client, imported as `snapbuckit` |
| `packages/snapbuckit/src/server` | Express router, imported as `snapbuckit/server` |
| `apps/web` | Website and documentation, built with Next.js |
| `apps/web/content/docs` | Documentation pages, in Markdown |

`packages/snapbuckit` and `apps/web` each have their own `package.json` and lockfile, so install dependencies and run commands inside the one you are working on.

## Setting up

You need Git, npm and Node.js 20 or later.

1. Fork the repository on GitHub.
2. Clone your fork and create a branch:

   ```bash
   git clone https://github.com/<your-username>/snapbuckit.git
   cd snapbuckit
   git checkout -b fix/short-description
   ```

3. Install and build the package:

   ```bash
   cd packages/snapbuckit
   npm install
   npm run build
   ```

`npm run dev` rebuilds whenever a file changes.

To work on the website or documentation:

```bash
cd apps/web
npm install
npm run dev
```

## Making changes

- Write code in TypeScript and match the style of the surrounding files.
- Keep each pull request to one fix or feature.
- Never import from `src/server`, the AWS SDK or Express in `src/client`. Anything the client imports ends up in browser bundles.
- Avoid adding runtime dependencies to the client. It currently uses none.
- If you change how a package is used, update its README, the root README and the matching pages in `apps/web/content/docs`.

## Checking your changes

There is no automated test suite yet. Before you open a pull request, run these in `packages/snapbuckit`:

```bash
npm run typecheck
npm run build
```

If your change affects uploads, also try a real upload against a test S3 bucket. See [Testing Locally](./README.md#-testing-locally) in the README.

For website or documentation changes, run `npm run lint` and `npm run build` in `apps/web`. A new page also needs an entry in `apps/web/lib/docs.ts` to appear in the sidebar.

## Opening a pull request

1. Commit with a short message that says what changed, such as `Fix progress for empty files`.
2. Push your branch and open a pull request against `main`.
3. Describe what changed, why, and how you checked it. Link any related issue.

Leave version numbers alone. The maintainer updates them and publishes to npm at release time.

## Releasing (maintainer only)

1. In `packages/snapbuckit`, run `npm version patch --no-git-tag-version` (or `minor` or `major`). Commit the change and merge it into `main`.
2. From an up-to-date `main`, push a tag with the same version:

   ```bash
   git tag snapbuckit-v1.2.3
   git push origin snapbuckit-v1.2.3
   ```

The `publish-snapbuckit.yml` workflow then builds the package and publishes it to npm. It stops if the tag and the version in `package.json` differ.

## License

By contributing, you agree that your contributions are licensed under the [MIT License](./LICENSE).
