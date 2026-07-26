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
  const loaderUrl = `${buildUrl}/Rolling Ball.loader.js`;

  const config = {
    arguments: [],
    dataUrl: `${buildUrl}/Rolling Ball.data.gz`,
    frameworkUrl: `${buildUrl}/Rolling Ball.framework.js.gz`,
    codeUrl: `${buildUrl}/Rolling Ball.wasm.gz`,
    streamingAssetsUrl: "StreamingAssets",
    companyName: "DefaultCompany",
    productName: "Rolling Ball",
    productVersion: "0.1",
    showBanner,
  };

  if (/iPhone|iPad|iPod|Android/i.test(navigator.userAgent)) {
    config.devicePixelRatio = 1;
  }

  elements.buildStatus.textContent = "Loading";
  elements.unityLoading.hidden = false;

  const loaderScript = document.createElement("script");
  loaderScript.src = loaderUrl;

  loaderScript.addEventListener("load", () => {
    if (typeof createUnityInstance !== "function") {
      showFatalError("The Unity loader did not initialize correctly.");
      return;
    }

    createUnityInstance(elements.canvas, config, (progress) => {
      const percentage = Math.round(progress * 100);
      elements.progressFill.style.width = `${percentage}%`;
      elements.loadingPercentage.textContent = `${percentage}%`;
      elements.progressTrack.setAttribute("aria-valuenow", String(percentage));
    })
      .then((instance) => {
        unityInstance = instance;
        elements.unityLoading.hidden = true;
        elements.buildStatus.textContent = "Ready";
        elements.fullscreenButton.disabled = false;
        elements.canvas.focus();
      })
      .catch(showFatalError);
  });

  loaderScript.addEventListener("error", () => {
    showFatalError("The Unity loader file could not be downloaded.");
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
