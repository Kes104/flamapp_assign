// Mock data to simulate processed frame
const MOCK_IMAGE_URL = "https://placehold.co/600x400/000000/FFF?text=Processed+Frame";
const MOCK_STATS = {
    width: 640,
    height: 480,
    fps: 30
};

document.querySelector<HTMLDivElement>('#app')!.innerHTML = `
  <div>
    <h1>Edge Detection Viewer</h1>
    <p>Waiting for stream...</p>
  </div>
`

function updateUI(imageUrl: string, width: number, height: number, fps: number) {
    const imgContainer = document.getElementById('image-container');
    const resEl = document.getElementById('resolution');
    const fpsEl = document.getElementById('fps');

    if (imgContainer) {
        imgContainer.innerHTML = `<img src="${imageUrl}" alt="Processed Frame" />`;
    }
    if (resEl) {
        resEl.textContent = `Resolution: ${width}x${height}`;
    }
    if (fpsEl) {
        fpsEl.textContent = `FPS: ${fps}`;
    }
}

// Simulate receiving data
console.log("Initializing Web Viewer...");
setTimeout(() => {
    console.log("Received frame data");
    updateUI(MOCK_IMAGE_URL, MOCK_STATS.width, MOCK_STATS.height, MOCK_STATS.fps);
}, 1000);
