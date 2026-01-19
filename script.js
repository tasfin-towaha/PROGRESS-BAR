const percentELm1 = document.querySelector("#percent1");
const percentELm2 = document.querySelector("#percent2");
const progressELm1 = document.querySelector("#progress1");
const progressELm2 = document.querySelector("#progress2");

let progress = 0;
let progress2 = 0;

const interval = setInterval(() => {
  if (progress == 80) {
    clearInterval();
  } else {
    progress += 1;
    percentELm1.textContent = `${progress}%`;
    progressELm1.style.strokeDashoffset = 440 - (440 * progress) / 100;
  }
}, 50);

const interval2 = setInterval(() => {
  if (progress2 == 60) {
    clearInterval();
  } else {
    progress2 += 1;
    percentELm2.innerHTML = `${progress2}%`;
    progressELm2.style.strokeDashoffset = 440 - (440 * progress2) / 100;
  }
}, 70);
