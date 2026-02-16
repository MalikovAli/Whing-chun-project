const videoBox = document.querySelector(".whing-chun-video-box2");
const cover = document.querySelector(".whing-chun-video-image");
const iframe = document.querySelector(".youtube-video");

if (videoBox && cover && iframe) {
  cover.addEventListener("click", () => {
    videoBox.classList.add("is-playing");
    iframe.src = "https://www.youtube.com/embed/3Hxcqb8S1O8?autoplay=1";
  });
}
