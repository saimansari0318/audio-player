setTimeout(() => {
  let splash = document.getElementById("splash");
  splash.style.opacity = "0";
  setTimeout(() => (splash.style.display = "none"), 500);
}, 2000);
async function getSongs() {
  let a = await fetch("http://127.0.0.1:3000/songs/");
  let response = await a.text();
  let div = document.createElement("div");
  div.innerHTML = response;
  let songs = [];
  let as = div.getElementsByTagName("a");
  for (let i = 0; i < as.length; i++) {
    let element = as[i];
    if (element.href.endsWith(".mp3")) {
      songs.push(element.href.split("/songs/")[1]);
    }
  }
  return songs;
}
function formatTime(seconds) {
  seconds = Math.floor(Number(seconds)); // clean + integer

  let m = Math.floor(seconds / 60);
  let s = seconds % 60;

  return `${m.toString().padStart(2, "0")}:${s.toString().padStart(2, "0")}`;
}
let currentSong = new Audio();
function playMusic(track, pause = false) {
  currentSong.src = "/songs/" + track;
  if (!pause) {
    currentSong.play();
    play.src = "assets/pause.svg";
  }

  document.querySelector(".song-info").innerHTML = decodeURI(track);
}
async function main() {
  let songs = await getSongs();
  playMusic(songs[0], true);

  let audio = new Audio("/songs/" + songs[0]);
  // audio.play();
  let songUL = document
    .querySelector(".songslist")
    .getElementsByTagName("ul")[0];
  for (let song of songs) {
    songUL.innerHTML += ` <li>
                <img class="invert" src="assets/music.svg" alt="" />
                <div class="songinfo">
                  <div>${decodeURIComponent(song)}</div>
                  <div>saim</div>
                </div>
                <div class="playnow">
                  <span>play now</span>
                  <img class="invert" src="assets/play.svg" alt="" />
                </div>
              </li>`;
  }
  // attach event litsener to song
  Array.from(
    document.querySelector(".songslist").getElementsByTagName("li"),
  ).forEach((e) => {
    e.addEventListener("click", (element) => {
      console.log(e.querySelector(".songinfo").firstElementChild.innerHTML);
      playMusic(e.querySelector(".songinfo").firstElementChild.innerHTML);
    });
  });

  // attach event listenr to pause / play
  play.addEventListener("click", () => {
    if (currentSong.paused) {
      currentSong.play();
      play.src = "assets/pause.svg";
    } else {
      currentSong.pause();
      play.src = "assets/play.svg";
    }
  });
  currentSong.addEventListener("timeupdate", () => {
    document.querySelector(".song-time").innerHTML =
      `${formatTime(currentSong.currentTime)} / ${formatTime(currentSong.duration)}`;

    if (currentSong.duration) {
      document.querySelector(".circle").style.left =
        (currentSong.currentTime / currentSong.duration) * 100 + "%";
    }
  });
  // seekbar
  document.querySelector(".seekbar").addEventListener("click", (e) => {
    let persent = (e.offsetX / e.target.getBoundingClientRect().width) * 100;
    document.querySelector(".circle").style.left = persent + "%";
    currentSong.currentTime = (currentSong.duration * persent) / 100;
  });
  // add event lestiener to hamburger
  document.querySelector(".hamburger").addEventListener("click", () => {
    document.querySelector(".left").style.left = 1 + "%";
  });
  document.querySelector(".close").addEventListener("click", () => {
    document.querySelector(".left").style.left = -100 + "%";
  });
  //add event litsener to next btn
  next.addEventListener("click", () => {
    let index = songs.indexOf(currentSong.src.split("/").splice(-1)[0]);

    if (index + 1 < songs.length) {
      playMusic(songs[index + 1]);
    }
  });
  previous.addEventListener("click", () => {
    let index = songs.indexOf(currentSong.src.split("/").splice(-1)[0]);

    if (index - 1 >= 0) {
      playMusic(songs[index - 1]);
    }
  });
  //add event litsner to vol range
  document.querySelector(".vol-range").addEventListener("input", (e) => {
    console.log(e.target.value / 100);
    currentSong.volume = e.target.value / 100;
  });
}

main();
