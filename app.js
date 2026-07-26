'use strict';

/*
 * Fill these after creating the public repository and uploading the complete
 * Unity editor project to Google Drive.
 */
const REPOSITORY_URL = "";
const FULL_UNITY_PROJECT_URL = "";

const elements = {
  canvas: document.querySelector("#unity-canvas"),
  unityLoading: document.querySelector("#unity-loading"),
  loadingPercentage: document.querySelector("#loading-percentage"),
  progressTrack: document.querySelector(".progress-track"),
  progressFill: document.querySelector("#progress-fill"),
  warningArea: document.querySelector("#unity-warning"),
  gameError: document.querySelector("#game-error"),
  gameErrorMessage: document.querySelector("#game-error-message"),
  buildStatus: document.querySelector("#build-status"),
  fullscreenButton: document.querySelector("#fullscreen-button"),
  reloadButton: document.querySelector("#reload-button"),
  sourceCard: document.querySelector("#source-card"),
  sourceProjectLink: document.querySelector("#source-project-link"),
  repositoryLink: document.querySelector("#repository-link"),
};

let unityInstance = null;

function showBanner(message, type) {
  const banner = document.createElement("div");
  banner.className = `warning-message${type === "error" ? " error" : ""}`;
  banner.textContent = message;
  elements.warningArea.append(banner);

  if (type !== "error") {
    window.setTimeout(() => {
      banner.remove();
    }, 5000);
  }
}

function showFatalError(error) {
  console.error("Unity WebGL startup failed:", error);

  const message = error instanceof Error ? error.message : String(error);
  elements.unityLoading.hidden = true;
  elements.gameError.hidden = false;
  elements.gameErrorMessage.textContent =
    message || "Reload the page or use a modern desktop browser.";
  elements.buildStatus.textContent = "Unavailable";
  elements.fullscreenButton.disabled = true;
}

function configureLinks() {
  if (REPOSITORY_URL.trim()) {
    elements.repositoryLink.href = REPOSITORY_URL;
    elements.repositoryLink.hidden = false;
  }

  if (FULL_UNITY_PROJECT_URL.trim()) {
    elements.sourceProjectLink.href = FULL_UNITY_PROJECT_URL;
    elements.sourceCard.hidden = false;
  }
}

function loadUnityBuild() {
  const buildUrl = "Build";
  const loaderUrl = `${buildUrl}/RollingBall.loader.js`;

  const config = {
    arguments: [],
    dataUrl: `${buildUrl}/RollingBall.data`,
    frameworkUrl: `${buildUrl}/RollingBall.framework.js`,
    codeUrl: `${buildUrl}/RollingBall.wasm`,
    streamingAssetsUrl: "StreamingAssets",
    companyName: "DefaultCompany",
    productName: "Subway Copy",
    productVersion: "0.1",
    showBanner,
  };

  if (/iPhone|iPad|iPod|Android/i.test(navigator.userAgent)) {
    config.devicePixelRatio = 1;
  }

  elements.buildStatus.textContent = "Loading";
  elements.unityLoading.hidden = false;
  elements.gameError.hidden = true;
  elements.gameErrorMessage.textContent = "";
  elements.fullscreenButton.disabled = true;
  elements.progressFill.style.width = "0%";
  elements.loadingPercentage.textContent = "0%";
  elements.progressTrack.setAttribute("aria-valuenow", "0");

  const loaderScript = document.createElement("script");
  loaderScript.src = loaderUrl;
  console.info("Requesting Unity loader:", loaderUrl);

  loaderScript.addEventListener("load", () => {
    if (typeof createUnityInstance !== "function") {
      showFatalError("The Unity loader did not initialize correctly.");
      return;
    }

    console.info("Unity loader script initialized:", loaderUrl);
    console.info("Starting createUnityInstance.");

    let startupPromise;

    try {
      startupPromise = createUnityInstance(elements.canvas, config, (progress) => {
        const percentage = Math.round(progress * 100);
        elements.progressFill.style.width = `${percentage}%`;
        elements.loadingPercentage.textContent = `${percentage}%`;
        elements.progressTrack.setAttribute("aria-valuenow", String(percentage));
      });
    } catch (error) {
      console.error("createUnityInstance threw before returning:", error);
      showFatalError(error);
      return;
    }

    startupPromise
      .then((instance) => {
        console.info("createUnityInstance succeeded.");
        unityInstance = instance;
        elements.unityLoading.hidden = true;
        elements.gameError.hidden = true;
        elements.buildStatus.textContent = "Ready";
        elements.fullscreenButton.disabled = false;
        elements.canvas.focus();
      })
      .catch((error) => {
        console.error("createUnityInstance rejected:", error);
        showFatalError(error);
      });
  });

  loaderScript.addEventListener("error", () => {
    const error = new Error(
      `The Unity loader file could not be downloaded from ${loaderUrl}.`
    );
    console.error("Unity loader script network error:", error);
    showFatalError(error);
  });

  document.body.append(loaderScript);
}

elements.fullscreenButton.addEventListener("click", () => {
  if (unityInstance) {
    unityInstance.SetFullscreen(1);
  }
});

elements.reloadButton.addEventListener("click", () => {
  window.location.reload();
});

document.querySelectorAll(".site-nav a").forEach((link) => {
  link.addEventListener("click", () => {
    document.querySelectorAll(".site-nav a").forEach((item) => {
      item.classList.remove("active");
    });
    link.classList.add("active");
  });
});

configureLinks();
loadUnityBuild();
