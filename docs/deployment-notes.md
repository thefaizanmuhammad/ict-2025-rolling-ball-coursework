# Unity WebGL Deployment Notes

The original supplied build used gzip-compressed Unity assets. Some static
hosting configurations did not return the required `Content-Encoding: gzip`
header, causing the Unity framework file to fail during parsing.

This project now deploys unpacked assets:

- `Build/RollingBall.data`
- `Build/RollingBall.framework.js`
- `Build/RollingBall.wasm`
- `Build/RollingBall.loader.js`

This is larger than the compressed build but removes the gzip-header
dependency and is more reliable for this coursework deployment.

## Vercel settings

- Framework preset: Other
- Root Directory: repository root
- Build Command: blank
- Output Directory: blank
- Environment variables: none

The included `vercel.json` sets explicit content types and cache headers.

## Local testing

Use an HTTP server rather than opening the file directly:

```bash
npx serve .
```

## Full Unity project

Keep the complete Unity editor project on Google Drive and add its confirmed
share URL to `FULL_UNITY_PROJECT_URL` in `app.js`.
