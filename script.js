const select = document.querySelector('#weather-select');
const name = document.querySelector('#weather-name');
const copy = document.querySelector('#weather-copy');
const rain = document.querySelector('#rain');
const snow = document.querySelector('#snow');

for (let i = 0; i < 90; i += 1) {
  const drop = document.createElement('span');
  drop.style.left = `${Math.random() * 105 - 5}%`;
  drop.style.top = `${Math.random() * -110}%`;
  drop.style.animationDelay = `${Math.random() * -1}s`;
  drop.style.opacity = `${0.35 + Math.random() * 0.5}`;
  rain.append(drop);
}
for (let i = 0; i < 56; i += 1) {
  const flake = document.createElement('span');
  flake.textContent = '✦';
  flake.style.left = `${Math.random() * 105 - 5}%`;
  flake.style.top = `${Math.random() * -110}%`;
  flake.style.animationDelay = `${Math.random() * -5}s`;
  flake.style.fontSize = `${10 + Math.random() * 13}px`;
  snow.append(flake);
}

const weather = {
  sun: ['Sunny', 'Warm rays and clear blue skies.'],
  rain: ['Rainy', 'Steady showers drifting across the sky.'],
  snow: ['Snowy', 'Soft snowflakes floating through the air.']
};

select.addEventListener('change', () => {
  const type = select.value;
  document.body.className = `weather-${type}`;
  name.textContent = weather[type][0];
  copy.textContent = weather[type][1];
});
