import { PREP_TIME } from './js/menu';

const form = document.querySelector('.form');
const orders = document.querySelector('.order-log');
let row = ``;

const makeOrder = (delay, shouldResolve) => {
  return new Promise((resolve, reject) => {
    setTimeout(() => {
      if (shouldResolve === true) {
        resolve(value);
      } else {
        reject(value);
      }
    }, delay);
  });
};

const addOrderRow = drink => {
  return `  <li class="row-pending">⏳ ${drink} · у роботі…</li>`;
};

form.addEventListener('submit', e => {
  e.preventDefault();
  const formData_ = new FormData(form);
  let delay = PREP_TIME[formData_.get('drink')];
  let shouldResolve = formData_.get('state');
  row += addOrderRow(formData_.get('drink'));
  orders.innerHTML = row;
});
console.log('Шаблон готовий. Можна писати код 🚀');
