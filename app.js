'use strict';

const services = [
  { id: 'kurta', category: 'Stitching', name: 'Kurta stitching', price: 450, lining: 0, description: 'Made to your measurements using your chosen fabric.' },
  { id: 'blouse', category: 'Stitching', name: 'Blouse stitching', price: 550, lining: 150, description: 'Custom blouse stitching with optional lining.' },
  { id: 'hem', category: 'Alterations', name: 'Trouser hemming', price: 120, lining: 0, description: 'Shorten trousers to your preferred length.' },
];

const currency = new Intl.NumberFormat('en-IN', {
  style: 'currency', currency: 'INR', maximumFractionDigits: 0,
});
const filters = document.querySelector('#filters');
const catalogue = document.querySelector('#catalogue');
const form = document.querySelector('#request-form');
const service = document.querySelector('#service');
const quantity = document.querySelector('#quantity');
const lining = document.querySelector('#lining');
const date = document.querySelector('#date');
const confirmation = document.querySelector('#confirmation');
const nameInput = document.querySelector('#name');
const notesInput = document.querySelector('#notes');

function renderServices(category) {
  const visible = services.filter(item => category === 'All' || item.category === category);
  catalogue.innerHTML = visible.map(item => `
    <article class="card">
      <h3>${item.name}</h3>
      <p>${item.description}</p>
      <strong>From ${currency.format(item.price)}</strong>
    </article>`).join('');
}

for (const category of ['All', 'Stitching', 'Alterations']) {
  const button = document.createElement('button');
  button.type = 'button';
  button.textContent = category;
  button.setAttribute('aria-pressed', String(category === 'All'));
  button.addEventListener('click', () => {
    for (const filter of filters.children) {
      filter.setAttribute('aria-pressed', String(filter === button));
    }
    renderServices(category);
  });
  filters.append(button);
}

service.innerHTML = services.map(item => `<option value="${item.id}">${item.name}</option>`).join('');

function estimate() {
  const item = services.find(entry => entry.id === service.value);
  const count = quantity.valueAsNumber;
  const addOn = lining.checked ? item.lining : 0;
  return { item, addOn, count, total: count * (item.price + addOn) };
}

function renderEstimate() {
  const { item, addOn, count, total } = estimate();
  const valid = quantity.validity.valid;
  const unitPrice = currency.format(item.price);
  const unitTotal = addOn ? `(${unitPrice} + ${currency.format(addOn)} lining)` : unitPrice;
  document.querySelector('#breakdown').textContent = valid ? `${count} × ${unitTotal}` : 'Enter 1–20 garments';
  document.querySelector('#total').value = valid ? currency.format(total) : '—';
  confirmation.hidden = true;
}

function updateDateMinimum() {
  const now = new Date();
  const month = String(now.getMonth() + 1).padStart(2, '0');
  const day = String(now.getDate()).padStart(2, '0');
  date.min = `${now.getFullYear()}-${month}-${day}`;
}

service.addEventListener('change', () => {
  const liningAvailable = estimate().item.lining > 0;
  if (!liningAvailable) lining.checked = false;
  lining.disabled = !liningAvailable;
  document.querySelector('#lining-option').hidden = !liningAvailable;
  renderEstimate();
});

form.addEventListener('input', () => {
  nameInput.setCustomValidity('');
  renderEstimate();
});

form.addEventListener('submit', event => {
  event.preventDefault();
  updateDateMinimum();
  nameInput.setCustomValidity(nameInput.value.trim() ? '' : 'Enter your name.');
  if (!form.reportValidity()) return;

  const { item, addOn, count, total } = estimate();
  const summary = [
    'Demo fitting request preview',
    nameInput.value.trim(),
    `${item.name} × ${count}${addOn ? ' with lining' : ''}`,
    `Preferred date: ${date.value}`,
    `Estimate: ${currency.format(total)}`,
  ];
  if (notesInput.value.trim()) summary.push(`Notes: ${notesInput.value.trim()}`);
  confirmation.textContent = summary.join('\n');
  confirmation.hidden = false;
});

updateDateMinimum();
renderServices('All');
service.dispatchEvent(new Event('change'));
