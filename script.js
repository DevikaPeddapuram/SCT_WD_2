let startTime, updatedTime, difference, tInterval;
let running = false;
let lapCount = 0;

const display = document.getElementById("display");
const startButton = document.getElementById("start");
const pauseButton = document.getElementById("pause");
const resetButton = document.getElementById("reset");
const lapButton = document.getElementById("lap");
const lapsContainer = document.getElementById("laps");

startButton.addEventListener("click", start);
pauseButton.addEventListener("click", pause);
resetButton.addEventListener("click", reset);
lapButton.addEventListener("click", recordLap);

function start() {
  if (!running) {
    startTime = new Date().getTime() - (difference || 0);
    tInterval = setInterval(updateTime, 10);
    running = true;
  }
}

function pause() {
  if (running) {
    clearInterval(tInterval);
    difference = new Date().getTime() - startTime;
    running = false;
  }
}

function reset() {
  clearInterval(tInterval);
  running = false;
  display.textContent = "00:00:00.00";
  difference = 0;
  lapCount = 0;
  lapsContainer.innerHTML = "";
}

function updateTime() {
  updatedTime = new Date().getTime() - startTime;
  const hours = Math.floor(updatedTime / (1000 * 60 * 60));
  const minutes = Math.floor((updatedTime % (1000 * 60 * 60)) / (1000 * 60));
  const seconds = Math.floor((updatedTime % (1000 * 60)) / 1000);
  const milliseconds = Math.floor((updatedTime % 1000) / 10);

  display.textContent = 
    (hours < 10 ? "0" + hours : hours) + ":" +
    (minutes < 10 ? "0" + minutes : minutes) + ":" +
    (seconds < 10 ? "0" + seconds : seconds) + "." +
    (milliseconds < 10 ? "0" + milliseconds : milliseconds);
}

function recordLap() {
  if (running) {
    lapCount++;
    const lapItem = document.createElement("li");
    lapItem.textContent = `Lap ${lapCount}: ${display.textContent}`;
    lapsContainer.prepend(lapItem);
  }
}
