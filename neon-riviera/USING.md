# Using Neon Riviera in a project

Start with the [README](README.md#using-this-system) for how to load it. This page covers frameworks, upgrades and releases.

## React and bundled apps

- **Any bundler (Vite, Next, …), any React version:** put the two stylesheet links in the HTML shell or root layout and use the class markup from the component READMEs in your JSX (`className`). No package to install.
- **Pages that load React 18 as a global script:** load `components/bundle.js` from the same CDN path after React; components are on `window.Riviera` (props in `components/index.d.ts`).

The `preview.html` files are for the design tool and don't run on their own. Use [`starter.html`](starter.html) to see the components working; its layout is only a demo.

## Keeping a project on the system

Add this to the project's `CLAUDE.md` or `AGENTS.md`:

> UI follows https://github.com/damiante/design/tree/v1.0.1/neon-riviera. Read its README and the component READMEs before changing UI. Load it from the CDN at the pinned tag, never copy its files in. Use its CSS variables only; never hard-code colours. Every page must work in data-theme day and night. Layout is this project's own.

To upgrade a project, change the tag in its URLs.

## Releasing

`tokens.json` is the master. After editing it, run from this folder:

```sh
python3 scripts/build-tokens.py
```

Then move every pinned URL to the new tag, commit, and tag. Never move a published tag: the CDN caches it permanently.

```sh
cd "$(git rev-parse --show-toplevel)"
git grep -lF v1.0.1 | xargs sed -i 's/v1\.0\.1/v1.1.0/g'
git commit -am "Release v1.1.0" && git tag v1.1.0 && git push origin main v1.1.0
```
