const year = document.querySelector('#year');
const days = document.querySelector('#days');
const hours = document.querySelector('#hours');
const minutes = document.querySelector('#minutes');
const seconds = document.querySelector('#seconds');
const countdown = document.querySelector('#countdown');
const preloader = document.querySelector('#preloader');

const currentYear = new Date().getFullYear();
const nextYear = new Date(`January 01 ${currentYear + 1} 00:00:00`);

year.innerText = currentYear + 1;

function formatTime(time) {
  return time.toString().padStart(2, '0');
}

function updateCountDown() {
  const currentTime = new Date();
  const diff = nextYear - currentTime;

  if (diff <= 0) {
    countdown.innerHTML = '<h2>Happy New Year!</h2>';
    return;
  }

  const daysLeft = Math.floor(diff / (1000 * 60 * 60 * 24));
  const hoursLeft = Math.floor((diff / (1000 * 60 * 60)) % 24);
  const minutesLeft = Math.floor((diff / (1000 * 60)) % 60);
  const secondsLeft = Math.floor((diff / 1000) % 60);

  days.innerText = formatTime(daysLeft);
  hours.innerText = formatTime(hoursLeft);
  minutes.innerText = formatTime(minutesLeft);
  seconds.innerText = formatTime(secondsLeft);
}

updateCountDown();
setInterval(updateCountDown, 1000);

setTimeout(() => {
  preloader.remove();
  countdown.style.display = 'flex';
}, 1000);
