// Demo page: pick the video named by ?v=.
const video = document.querySelector("#demo-video");
if (video) {
  const demos = {
    mvsgs: ["MVS-GS", "assets/demo_video/demo_video_mvsgs.mp4"],
    ijcai: [
      "IJCAI 2025 — Online 3D Gaussian Splatting",
      "assets/demo_video/demo_video_ijcai.mp4",
    ],
  };
  const key = new URLSearchParams(location.search).get("v");
  const demo = Object.hasOwn(demos, key) ? demos[key] : null;
  if (demo) {
    document.querySelector("#demo-title").textContent = demo[0];
    document.querySelector("#demo-message").textContent =
      "Use the video controls to play, pause, or view full screen.";
    document.title = `${demo[0]} — Byeong Gwon Lee`;
    video.src = demo[1];
    video.hidden = false;
    video.setAttribute("aria-label", demo[0]);
    video.setAttribute("aria-describedby", `overview-${key}`);
  } else if (key) {
    document.querySelector("#demo-title").textContent = "Demo not found";
    document.querySelector("#demo-message").textContent =
      "Choose one of the available research demos.";
  }
}
