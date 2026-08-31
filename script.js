const canvas = document.getElementById('canvas');
const ctx = canvas.getContext('2d');

function resizeCanvas() {
  canvas.width = window.innerWidth;
  canvas.height = window.innerHeight;
}
resizeCanvas();
window.addEventListener('resize', resizeCanvas);

const bgImage = new Image();
bgImage.src = 'bg.jpg';

const carImage = new Image();
carImage.src = 'car.png';

const motoImage = new Image();
motoImage.src = 'motobike.png';

let bgX = 0;
const speed = 4;

let imagesLoaded = 0;
const totalImages = 3;

function onImageLoad() {
  imagesLoaded++;
  if (imagesLoaded === totalImages) {
    animate();
  }
}

bgImage.onload = onImageLoad;
carImage.onload = onImageLoad;
motoImage.onload = onImageLoad;

function animate() {
  ctx.clearRect(0, 0, canvas.width, canvas.height);

  const segmentWidth = bgImage.width / 6;

  bgX -= speed;
  if (bgX <= -canvas.width) {
    bgX = 0;
  }

  ctx.drawImage(bgImage, 0, 0, segmentWidth, bgImage.height, bgX, 0, canvas.width, canvas.height);
  ctx.drawImage(bgImage, 0, 0, segmentWidth, bgImage.height, bgX + canvas.width, 0, canvas.width, canvas.height);

  // Moto rebaixada um pouco mais para a linha de cima (91% da altura total)
  const motoWidth = canvas.width * 0.11;
  const motoAspect = motoImage.height / motoImage.width;
  const motoHeight = motoWidth * motoAspect;
  const motoY = canvas.height * 0.999 - motoHeight;

  ctx.drawImage(motoImage, canvas.width * 0.4, motoY, motoWidth, motoHeight);

  // Carro rebaixado um pouco mais para a linha de baixo (99.5% da altura total)
  const carWidth = canvas.width * 0.12;
  const carAspect = carImage.height / carImage.width;
  const carHeight = carWidth * carAspect;
  const carY = canvas.height * 0.998 - carHeight;

  ctx.drawImage(carImage, canvas.width * 0.15, carY, carWidth, carHeight);

  requestAnimationFrame(animate);
}
