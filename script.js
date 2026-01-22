const timer = document.getElementById("time");
let secondsElapsed = 0;
let interval = null;

function padStart(value){
    return String(value).padStart(2,"0");
}

function setTime(){
    const minutes = Math.floor(secondsElapsed / 60);
    const seconds = secondsElapsed % 60;
    timer.innerHTML = `${padStart(minutes)}:${padStart(seconds)}`;
}

function timerUpdate(){
    secondsElapsed++;
    setTime();
}

function startClock(){
    if(interval !== null) return;
    interval = setInterval(timerUpdate, 1000);
}

function stopClock(){
    clearInterval(interval);
    interval = null;
}

function resetClock(){
    stopClock();
    secondsElapsed = 0;
    setTime();
}