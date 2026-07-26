# Unity WebGL Deployment Notes

The supplied build uses gzip-compressed Unity assets:

- `Rolling Ball.data.gz`
- `Rolling Ball.framework.js.gz`
- `Rolling Ball.wasm.gz`

The deployment must return the correct `Content-Encoding` and `Content-Type` headers. The included `vercel.json` configures these headers for Vercel.

## Vercel Root Directory

Select the repository root. Do not select `Build`, `TemplateData`, or `docs`.

## Build Settings

- Framework preset: Other
- Build command: blank
- Output directory: blank
- Environment variables: none

## Full Project Archive

The complete Unity editor project is intentionally not included in this repository because of its large size. Store it on Google Drive and add the confirmed share URL in `app.js`.
