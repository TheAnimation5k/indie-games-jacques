const startButton = document.querySelector('.start-game');
const boy = document.querySelector('.waking-boy');
const roomReveal = document.querySelector('.room-reveal');
const screenFade = document.querySelector('.screen-fade');
const heldKeys = new Set();
let movementEnabled = false;
let boyX = window.innerWidth / 2;

startButton.addEventListener('click', () => {
  movementEnabled = false;
  heldKeys.clear();
  startButton.disabled = true;
  boyX = window.innerWidth / 2;
  screenFade.classList.remove('clearing');
  screenFade.classList.add('active');

  window.setTimeout(() => {
    document.body.classList.add('game-active');
    screenFade.classList.remove('active');
    screenFade.classList.add('clearing');
  }, 800);

  window.setTimeout(() => {
    screenFade.classList.remove('clearing');
  }, 1600);

  window.setTimeout(() => {
    boy.classList.add('standing');
    boy.style.left = `${boyX}px`;
    roomReveal.classList.add('revealing');
    movementEnabled = true;
  }, 3400);
});

window.addEventListener('keydown', (event) => {
  if (!movementEnabled) return;
  const key = event.key.toLowerCase();
  if (key === 'a' || key === 'd') {
    heldKeys.add(key);
    event.preventDefault();
  }
});

window.addEventListener('keyup', (event) => {
  heldKeys.delete(event.key.toLowerCase());
});

window.addEventListener('resize', () => {
  boyX = Math.max(55, Math.min(window.innerWidth - 55, boyX));
  if (movementEnabled) boy.style.left = `${boyX}px`;
});

let previousTime = performance.now();
function moveBoy(currentTime) {
  const deltaSeconds = Math.min((currentTime - previousTime) / 1000, 0.05);
  previousTime = currentTime;

  if (movementEnabled) {
    let direction = 0;
    if (heldKeys.has('a')) direction -= 1;
    if (heldKeys.has('d')) direction += 1;

    if (direction !== 0) {
      boyX += direction * 220 * deltaSeconds;
      boyX = Math.max(55, Math.min(window.innerWidth - 55, boyX));
      boy.style.left = `${boyX}px`;
      boy.style.transform = `translateX(-50%) scale(.82)${direction < 0 ? ' scaleX(-1)' : ''}`;
      boy.classList.toggle('moving-left', direction < 0);
      boy.classList.toggle('moving-right', direction > 0);
    } else {
      boy.classList.remove('moving-left', 'moving-right');
    }
  }

  requestAnimationFrame(moveBoy);
}
requestAnimationFrame(moveBoy);