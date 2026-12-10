const video = document.getElementById("video")
const videotext = document.getElementById("videotext")

function startCamera() {
  video.classList.remove('hidden')
  videotext.classList.add('hidden')
    navigator.mediaDevices
    .getUserMedia({
      video: true,
      audio: false,
    })
    .then((stream) => {
      video.srcObject = stream;
    })
    .catch((error) => {
      console.error(error);
    });
}

