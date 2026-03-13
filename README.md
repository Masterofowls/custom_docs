# Atlas Docs

Atlas Docs is a static-first documentation platform built with Next.js 16,
React 19, TypeScript, Monaco Editor, Prettier, and shadcn/ui. It is designed to
host multiple programming references with a structured information architecture
similar to MDN.

## Capabilities

- MDN-style docs shell with section navigation, search, table of contents, and
	previous/next navigation.
- Native rendering for Markdown, MDX, LaTeX via KaTeX, Mermaid diagrams, PDF,
	JSON, YAML, CSV, and SVG assets.
- Monaco-based viewers and live playgrounds with Prettier formatting for
	supported languages.
- Static export configured for GitHub Pages.
- Mobile-first layout with responsive sidebar and search drawer.

## Stack

- Next.js 16 App Router with static export
- React 19 and TypeScript
- shadcn/ui with base-nova primitives
- next-mdx-remote for content rendering
- KaTeX and Mermaid for rich technical content
- Monaco Editor and Prettier for code editing and formatting

## Local development

```powershell
npm install
npm run dev
```

The development command runs the asset preparation step first, then starts the
Next.js dev server.

## Content model

All documentation content lives under `content/docs`.

- Markdown and MDX files become full article pages.
- `index.mdx` can be used as a landing page for a section.
- Non-markdown assets such as `.pdf`, `.json`, `.yaml`, `.csv`, `.svg`,
	`.toml`, and `.xml` are copied into `public/generated-doc-assets` during the
	build and rendered as docs routes.

Example structure:

```text
content/docs/
	javascript/
		index.mdx
		closures.mdx
	python/
		index.mdx
		asyncio.mdx
	reference/
		authoring-guide.mdx
		rendering-capabilities.mdx
		http-status-palette.json
		workspace-blueprint.yaml
```

## Frontmatter

Markdown and MDX pages support the following frontmatter keys:

- `title`
- `description`
- `summary`
- `order`
- `tags`
- `hero`
- `published`
- `updated`

## Useful scripts

```powershell
npm run dev
npm run lint
npm run typecheck
npm run build
npm run format
```

## GitHub Pages deployment

The project includes a GitHub Actions workflow at `.github/workflows/deploy.yml`.

Deployment behavior:

- Builds the app with `output: 'export'`
- Sets `NEXT_PUBLIC_BASE_PATH` to the repository name
- Uploads the generated `out` directory to GitHub Pages

To enable deployment:

1. Push the repository to GitHub.
2. In the repository settings, enable GitHub Pages with GitHub Actions as the
	 source.
3. Push to `master` or run the workflow manually.

## Verification

The current scaffold has been validated with:

```powershell
npm run lint
npm run typecheck
npm run build
```
