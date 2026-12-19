// Table 3 supplies paired gains for the default view. Other gains use
// differences between the displayed accuracy values in Table 1.
const results = {
  structured_off: [[68.03,75.14,2.26,7.10],[74.80,80.89,0.82,6.10]],
  structured_on:  [[79.42,80.41,1.03],[76.02,81.90,1.67]],
  cot_off:        [[74.2,79.5,0.85],[75.61,79.54,0.23]],
  cot_on:         [[79.42,81.40,0.92],[76.42,81.42,1.03]]
};
const controls = document.querySelector('.controls');
const source = document.querySelector('#source');
const pairedNote = source.textContent;
function showResults() {
  const [prompt, mode] = [...controls.querySelectorAll('input:checked')].map(input => input.value);
  const key = prompt + '_' + mode;
  const style = prompt === 'cot' ? 'Chain-of-thought' : 'Structured';
  document.querySelector('caption').textContent = 'Answer accuracy (%) · ' + style + ' prompts, thinking ' + mode;
  results[key].forEach(([baseline, mean, sd, gain], i) => {
    const cells = document.querySelector('tbody').rows[i].cells;
    cells[1].textContent = baseline.toFixed(2);
    cells[2].firstChild.textContent = mean.toFixed(2) + ' ';
    cells[2].querySelector('small').textContent = '± ' + sd.toFixed(2);
    cells[3].textContent = '+' + (gain ?? mean - baseline).toFixed(2);
  });
  source.textContent = key === 'structured_off' ? pairedNote :
    'Gains in percentage points (pp) are calculated from the rounded answer accuracies in Table 1.';
}
controls.hidden = false;
controls.addEventListener('change', showResults);
window.addEventListener('pageshow', showResults);

const dialog = document.querySelector('dialog');
const view = dialog.querySelector('.viewport');
const scale = document.querySelector('#scale');
function resizeDiagram(zoom) {
  view.classList.toggle('zoomed',zoom);
  scale.textContent = zoom ? 'Fit to screen' : 'Zoom in';
  view.scrollTo(0,0);
}
if (dialog.showModal) {
  document.querySelectorAll('.enlarge').forEach(link => link.addEventListener('click', event => {
    if (event.ctrlKey || event.metaKey || event.shiftKey) return;
    event.preventDefault();
    const figure = link.closest('figure');
    const image = figure.querySelector('img');
    const preview = view.querySelector('img');
    preview.src = image.src;
    preview.alt = image.alt;
    preview.style.setProperty('--ratio', image.naturalWidth / image.naturalHeight);
    dialog.querySelector('strong').textContent = figure.querySelector('h2, h3').textContent;
    dialog.showModal();
    resizeDiagram(window.innerWidth < 800);
  }));
}
scale.onclick = () => resizeDiagram(!view.classList.contains('zoomed'));
view.querySelector('img').onclick = event => {
  const x = event.offsetX / event.target.clientWidth;
  const y = event.offsetY / event.target.clientHeight;
  scale.click();
  view.scrollTo(x * view.scrollWidth - view.clientWidth / 2, y * view.scrollHeight - view.clientHeight / 2);
};
document.querySelector('#close').onclick = () => dialog.close();
dialog.onclick = event => { if (event.target === dialog) dialog.close(); };

const copy = document.querySelector('#copyBtn');
copy.hidden = false;
copy.onclick = async () => {
  const code = document.querySelector('code');
  const label = copy.querySelector('span');
  try {
    await navigator.clipboard.writeText(code.textContent);
    label.textContent = 'Copied';
  } catch {
    const range = document.createRange();
    range.selectNodeContents(code);
    window.getSelection().removeAllRanges();
    window.getSelection().addRange(range);
    label.textContent = 'Text selected';
  }
  setTimeout(() => label.textContent = 'Copy', 2500);
};

const links = document.querySelectorAll('.links a');
function updateNav() {
  const current = [...links].filter(a => document.querySelector(a.hash).getBoundingClientRect().top < 140).pop();
  const bottom = window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 2;
  links.forEach(a => a.classList.toggle('active',bottom ? a.hash === '#citation' : a === current));
}
window.addEventListener('scroll',updateNav,{passive:true});
updateNav();

const menu = document.querySelector('#menu');
const sections = document.querySelector('#links');
function setMenu(open) {
  sections.classList.toggle('open', open);
  menu.setAttribute('aria-expanded', String(open));
}
document.addEventListener('click', event => {
  setMenu(menu.contains(event.target) && !sections.classList.contains('open'));
});
document.addEventListener('keydown', event => {
  if (event.key === 'Escape' && sections.classList.contains('open')) {
    setMenu(false);
    menu.focus();
  }
});
