// One scene at a time. The address names it, so that a link can lead straight to it. Nothing is stored or sent.
const scenes = [...document.querySelectorAll('.scene')];
const steps = [...document.querySelectorAll('.steps a')];
const guesses = new Map();

function show(focus) {
  const at = Math.max(0, scenes.findIndex(scene => '#' + scene.id === location.hash));
  scenes.forEach((scene, index) => {
    scene.classList.toggle('on', index === at);
    if (index === at) scene.classList.remove('answered');
  });
  steps.forEach((step, index) => {
    step.classList.toggle('done', index < at);
    if (index === at) step.setAttribute('aria-current', 'step'); else step.removeAttribute('aria-current');
  });
  const ground = getComputedStyle(scenes[at]).getPropertyValue('--ground');
  document.body.style.setProperty('--ground', ground);
  document.body.classList.toggle('night', scenes[at].id === 'end');
  document.querySelector('meta[name=theme-color]').content = ground;
  if (scenes[at].id === 'end' && guesses.size) {
    const line = scenes[at].querySelector('.guesses');
    const all = document.createElement('b');
    const inOrder = scenes.filter(scene => guesses.has(scene.id)).map(scene => guesses.get(scene.id).toLowerCase());
    all.textContent = inOrder.join(' + ');
    line.replaceChildren('Your guesses: ', all);
    line.hidden = false;
  }
  scrollTo(0, 0);
  if (focus) scenes[at].querySelector('h1').focus({ preventScroll: true });
}

for (const scene of scenes) {
  scene.querySelector('.choices')?.addEventListener('click', event => {
    const choice = event.target.closest('button');
    if (!choice) return;
    const said = scene.querySelector('.said');
    const answer = document.createElement('b');
    answer.textContent = choice.textContent;
    guesses.set(scene.id, choice.textContent);
    said.replaceChildren('Your guess: ', answer);
    said.hidden = false;
    scene.classList.add('answered');
    scrollTo(0, 0);
    scene.querySelector('h2').focus({ preventScroll: true });
  });
}

addEventListener('hashchange', () => show(true));
show(false);
