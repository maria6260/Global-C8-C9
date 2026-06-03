function setMode(mode) {
  document.getElementById('simulation').classList.add('hidden');
  document.getElementById('data').classList.add('hidden');
  document.getElementById(mode).classList.remove('hidden');
}

function updateDistribution() {
  const dist = document.getElementById('distribution').value;
  const paramDiv = document.getElementById('parameters');
  paramDiv.innerHTML = '';

  if (dist === 'uniform') {
    paramDiv.innerHTML = `
      <label>Min: <input id="min" type="number" value="0"></label>
      <label>Max: <input id="max" type="number" value="1"></label>
      <button onclick="drawUniform()">Graficar</button>
    `;
  } else if (dist === 'triangular') {
    paramDiv.innerHTML = `
      <label>Min: <input id="min" type="number" value="0"></label>
      <label>Max: <input id="max" type="number" value="1"></label>
      <label>Modo: <input id="mode" type="number" value="0.5"></label>
      <button onclick="drawTriangular()">Graficar</button>
    `;
  } else if (dist === 'normal') {
    paramDiv.innerHTML = `
      <label>Media: <input id="mean" type="number" value="0"></label>
      <label>Desviación: <input id="std" type="number" value="1"></label>
      <button onclick="drawNormal()">Graficar</button>
    `;
  }
}

function drawUniform() {
  const min = parseFloat(document.getElementById('min').value);
  const max = parseFloat(document.getElementById('max').value);
  const ctx = document.getElementById('pdfCanvas').getContext('2d');
  ctx.clearRect(0,0,600,400);
  ctx.beginPath();
  ctx.moveTo(min*100, 300);
  ctx.lineTo(max*100, 300);
  ctx.lineTo(max*100, 200);
  ctx.lineTo(min*100, 200);
  ctx.closePath();
  ctx.fillStyle = 'lightblue';
  ctx.fill();
}

function drawTriangular() {
  const min = parseFloat(document.getElementById('min').value);
  const max = parseFloat(document.getElementById('max').value);
  const mode = parseFloat(document.getElementById('mode').value);
  const ctx = document.getElementById('pdfCanvas').getContext('2d');
  ctx.clearRect(0,0,600,400);
  ctx.beginPath();
  ctx.moveTo(min*100, 300);
  ctx.lineTo(mode*100, 100);
  ctx.lineTo(max*100, 300);
  ctx.closePath();
  ctx.fillStyle = 'lightgreen';
  ctx.fill();
}

function drawNormal() {
  const mean = parseFloat(document.getElementById('mean').value);
  const std = parseFloat(document.getElementById('std').value);
  const ctx = document.getElementById('pdfCanvas').getContext('2d');
  ctx.clearRect(0,0,600,400);
  ctx.beginPath();
  ctx.strokeStyle = 'red';
  for (let x=-3; x<=3; x+=0.1) {
    const y = (1/(std*Math.sqrt(2*Math.PI))) * Math.exp(-0.5*((x-mean)/std)**2);
    ctx.lineTo(300 + x*50, 300 - y*1000);
  }
  ctx.stroke();
}

function fitData() {
  const fileInput = document.getElementById('dataUpload');
  const dist = document.getElementById('fitDistribution').value;
  const ctx = document.getElementById('fitCanvas').getContext('2d');
  ctx.clearRect(0,0,600,400);
  ctx.fillText("Función de ajuste para " + dist + " (demo)", 50, 50);
}