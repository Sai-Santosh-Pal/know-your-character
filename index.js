const video = document.getElementById("video")
const videotext = document.getElementById("videotext")
const search = document.getElementById("search")
const info = document.getElementById("info")

const infoTitle = document.getElementById("title")
const infoDesc = document.getElementById("description")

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
    enablebtn()
}

function enablebtn() {
  if (videotext.classList.contains('hidden')) {
    search.classList.remove('text-white/80')
    search.classList.remove('bg-black/30')
    search.classList.add("bg-black")
    search.classList.add("text-white")
    search.disabled = false
    search.classList.add("cursor-pointer")
}}

function capturePhoto() {
    const canvas = document.createElement("canvas");

    canvas.width = video.videoWidth;
    canvas.height = video.videoHeight;

    const ctx = canvas.getContext("2d");
    ctx.drawImage(video, 0, 0, canvas.width, canvas.height);
    return new Promise((resolve) => {
        canvas.toBlob((blob) => {
            resolve(blob);
        }, "image/jpeg", 0.9);
    });
}

async function startSearch() {
    try {
        infoTitle.textContent = "Searching...";
        infoDesc.textContent = "Searching through movies, TV shows, series, dramas...";
        info.classList.remove("hidden");

        const blob = await capturePhoto();

        if (!blob) throw new Error("Failed to capture image");

        const base64Image = await new Promise((resolve, reject) => {
            const reader = new FileReader();

            reader.onloadend = () => resolve(reader.result);
            reader.onerror = reject;

            reader.readAsDataURL(blob);
        });

        const response = await fetch("/api/search", {
            method: "POST",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify({
                image: base64Image
            })
        });

        const data = await response.json();

        if (!response.ok) throw new Error(data.error);

        infoTitle.textContent = "Results";
        infoDesc.textContent = data.result;

    } catch (error) {
        console.error(error);
        infoTitle.textContent = "Something went wrong";
        infoDesc.textContent = error.message;
    }
}
