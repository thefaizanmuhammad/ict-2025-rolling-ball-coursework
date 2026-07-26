# Rolling Ball — Unity WebGL Coursework Project

Rolling Ball is an Information and Communication Technology coursework game created with Unity and published as a playable WebGL experience.

## Project Overview

- **Course:** Information and Communication Technology
- **Year:** 2025
- **Engine:** Unity
- **Public build:** Unity WebGL
- **Deployment target:** Vercel
- **Author:** Faizan Muhammad

## Repository Contents

```text
ict-2025-rolling-ball-coursework/
├── Build/
│   ├── Rolling Ball.data.gz
│   ├── Rolling Ball.framework.js.gz
│   ├── Rolling Ball.loader.js
│   └── Rolling Ball.wasm.gz
├── TemplateData/
├── docs/
│   ├── original-unity-index.html
│   └── deployment-notes.md
├── index.html
├── styles.css
├── app.js
├── vercel.json
├── .gitignore
└── README.md
```

## WebGL Presentation Website

The repository includes a responsive wrapper around the supplied Unity WebGL build with:

- Game loading progress
- Fullscreen control
- Reload control
- Responsive desktop and mobile presentation
- Project information
- Optional GitHub repository link
- Optional Google Drive link for the complete Unity editor project
- Vercel headers for compressed Unity files

## Add the Final Links

Open `app.js` and update:

```js
const REPOSITORY_URL =
  "https://github.com/FAIZANMUHAMMAD-311/ict-2025-rolling-ball-coursework";

const FULL_UNITY_PROJECT_URL =
  "YOUR_CONFIRMED_GOOGLE_DRIVE_LINK";
```

The corresponding website buttons remain hidden until real URLs are added.

## Run Locally

Unity compressed WebGL files should be served with the correct HTTP headers. Opening `index.html` directly may not work.

A production-like local test requires a static server configured to return:

- `Content-Encoding: gzip`
- `Content-Type: application/wasm` for the `.wasm.gz` file
- JavaScript content type for `.js.gz`

The easiest validation path is to deploy the repository to Vercel using the included `vercel.json`.

## Deploy to Vercel

1. Create a public GitHub repository.
2. Push this complete folder.
3. Import the repository into Vercel.
4. Choose **Other** as the framework preset.
5. Select the repository **root** as the Root Directory.
6. Leave Build Command and Output Directory blank.
7. Deploy.

No environment variables are required.

## Complete Unity Project

The full Unity editor project is much larger than the WebGL deployment output and should be hosted separately through Google Drive.

Only add a public or appropriately shared Drive link after confirming its permissions.

## WebGL Source

The uploaded WebGL build is preserved in the `Build/` and `TemplateData/` folders. The original generated Unity page is retained in `docs/original-unity-index.html`.
