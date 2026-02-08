const audio = document.getElementById("audio");
const playBtn = document.getElementById("play");
const prevBtn = document.getElementById("prev");
const nextBtn = document.getElementById("next");

const title = document.getElementById("title");
const artist = document.getElementById("artist");
const progress = document.getElementById("progress");
const progressContainer = document.getElementById("progress-container");
const currentTimeEl = document.getElementById("current-time");
const durationEl = document.getElementById("duration");
const volumeSlider = document.getElementById("volume");
const playlistEl = document.getElementById("playlist");

let songIndex = 0;
let isPlaying = false;

/* Playlist */
const songs = [
    {
        title: "Song One",
        artist: "Artist A",
        src: "music/song1.mp3"
    },
    {
        title: "Song Two",
        artist: "Artist B",
        src: "music/song2.mp3"
    },
    {
        title: "Song Three",
        artist: "Artist C",
        src: "music/song3.mp3"
    }
];

/* Load song */
function loadSong(song) {
    title.textContent = song.title;
    artist.textContent = song.artist;
    audio.src = song.src;

    document.querySelectorAll("#playlist li").forEach((li, index) => {
        li.classList.toggle("active", index === songIndex);
    });
}

/* Play */
function playSong() {
    isPlaying = true;
    audio.play();
    playBtn.textContent = "⏸";
}

/* Pause */
function pauseSong() {
    isPlaying = false;
    audio.pause();
    playBtn.textContent = "▶";
}

/* Next */
function nextSong() {
    songIndex = (songIndex + 1) % songs.length;
    loadSong(songs[songIndex]);
    playSong();
}

/* Previous */
function prevSong() {
    songIndex = (songIndex - 1 + songs.length) % songs.length;
    loadSong(songs[songIndex]);
    playSong();
}

/* Update progress */
function updateProgress(e) {
    const { duration, currentTime } = e.srcElement;
    progress.style.width = `${(currentTime / duration) * 100}%`;

    currentTimeEl.textContent = formatTime(currentTime);
    durationEl.textContent = formatTime(duration);
}

/* Set progress */
function setProgress(e) {
    const width = this.clientWidth;
    audio.currentTime = (e.offsetX / width) * audio.duration;
}

/* Format time */
function formatTime(time) {
    const minutes = Math.floor(time / 60);
    const seconds = Math.floor(time % 60).toString().padStart(2, "0");
    return `${minutes}:${seconds}`;
}

/* Volume */
volumeSlider.addEventListener("input", () => {
    audio.volume = volumeSlider.value;
});

/* Playlist UI */
songs.forEach((song, index) => {
    const li = document.createElement("li");
    li.textContent = `${song.title} - ${song.artist}`;
    li.addEventListener("click", () => {
        songIndex = index;
        loadSong(songs[songIndex]);
        playSong();
    });
    playlistEl.appendChild(li);
});

/* Event Listeners */
playBtn.addEventListener("click", () => {
    isPlaying ? pauseSong() : playSong();
});
nextBtn.addEventListener("click", nextSong);
prevBtn.addEventListener("click", prevSong);

audio.addEventListener("timeupdate", updateProgress);
progressContainer.addEventListener("click", setProgress);

/* Autoplay next song */
audio.addEventListener("ended", nextSong);

/* Initial load */
loadSong(songs[songIndex]);
