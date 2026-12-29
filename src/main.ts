import {Fish} from "./brain/fish"

const canvas = document.querySelector('#myCanvas') as HTMLCanvasElement;
const context = canvas.getContext('2d')!;

// Fish positions are measured from the pond's top-left corner.
const fishList: Fish[] = [];

for (let i = 0; i < 10; i++) {
    const fishPositionX = Math.floor(Math.random() * 101);
    const fishPositionY = Math.floor(Math.random() * 101);
    let fish = new Fish({x: fishPositionX, y: fishPositionY})
    fishList.push(fish);
}

function drawFish(list: Fish[]) {
  context.fillStyle = '#ffffff';

  for (const fish of list) {
    const x = fish.positionx;
    const y = fish.positiony;

    context.beginPath();
    context.moveTo(x + 8, y);
    context.lineTo(x - 5, y - 4);
    context.lineTo(x - 5, y + 4);
    context.closePath();
    context.fill();
  }
}

function drawPond() {
  canvas.width = window.innerWidth;
  canvas.height = window.innerHeight;

  const size = Math.floor(Math.min(canvas.width, canvas.height) * 0.85);
  const x = Math.floor((canvas.width - size) / 2);
  const y = Math.floor((canvas.height - size) / 2);

  context.strokeStyle = '#ffffff';
  context.lineWidth = 2;
  context.strokeRect(x, y, size, size);

  context.save();
  context.translate(x, y);
  drawFish(fishList);
  context.restore();
}

drawPond();
window.addEventListener('resize', drawPond);
