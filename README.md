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
│   ├── RollingBall.data
│   ├── RollingBall.framework.js
│   ├── RollingBall.loader.js
│   └── RollingBall.wasm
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

The supplied WebGL assets have been unpacked into standard `.data`, `.js`, and `.wasm` files so the project does not depend on a host applying `Content-Encoding: gzip`.

Run the project through a local static server:

```bash
npx serve .
```

Opening `index.html` directly may still fail because Unity WebGL expects HTTP delivery.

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
