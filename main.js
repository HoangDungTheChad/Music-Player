const musicContainer = document.querySelector(".music-container");
const playBtn = document.querySelector("#play");
const prevBtn = document.querySelector("#prev");
const nextBtn = document.querySelector("#next");
const audio = document.querySelector("#audio");
const progressContainer = document.querySelector(".progress-container");
const progress = document.querySelector(".progress");
const title = document.querySelector("#title");
const cover = document.querySelector("#cover");

// song titles
let songs = ["Cô gái m52", "Đừng làm trái tim anh đau", "Thích thích", "Yến is my crush"];

// Keep track of songs
let songIndex = 0;

// Initially load song info into DOM
loadSong(songs[songIndex]);

function loadSong(songTitle) {
  title.innerText = songTitle;
  ((audio.src = `music/${songTitle}.mp3`),
    (cover.src = `images/${songTitle}.jpg`));
}

function playSong() {
  musicContainer.classList.add("play");
  playBtn.querySelector("i.fa-solid").classList.add("fa-pause");
  playBtn.querySelector("i.fa-solid").classList.remove("fa-play");

  audio.play(); 
}

function pauseSong() {
  musicContainer.classList.remove("play");
  playBtn.querySelector("i.fa-solid").classList.remove("fa-pause");
  playBtn.querySelector("i.fa-solid").classList.add("fa-play");

  audio.pause(); 
}

function prevSong() {
  songIndex--;  
  if (songIndex < 0) songIndex = songs.length - 1;  

  loadSong(songs[songIndex]);  
  playSong(); 
}

function nextSong() {
  songIndex++  
  if (songIndex >= songs.length) songIndex = 0;  

  loadSong(songs[songIndex])
  playSong()
}

function updateProgress(e) {
  // extract necessary data  
  const {duration, currentTime} = e.srcElement
  const progressPercent = (currentTime / duration) * 100;  
  progress.style.width = `${progressPercent}%`
}

function setProgress(e) {
  // 'this' refers to the progressContainer 
  const width = this.clientWidth  
  // the number of pixels from the left edge of the event target  
  // to the exact point where the click happened 
  const clientX = e.offsetX 
  const duration = audio.duration  

  audio.currentTime = (clientX / width) * duration; 
}

// Event listeners
playBtn.addEventListener("click", () => {
  let isPlaying = musicContainer.classList.contains("play");

  if (isPlaying) {
    pauseSong();
  } else {
    playSong();
  }
});

// change song events 
prevBtn.addEventListener('click', prevSong)  
nextBtn.addEventListener('click', nextSong)

// Update the progress bar over time 
audio.addEventListener('timeupdate', updateProgress)

// Jump to a different part of the song  
progressContainer.addEventListener('click', setProgress)

// when the song ends, continue to the next song  
audio.addEventListener('ended', nextSong)