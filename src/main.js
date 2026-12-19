import { PREP_TIME } from './js/menu';

const form = document.querySelector('.form');
const orders = document.querySelector('.order-log');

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
  const row = document.createElement('li');
  row.classList.add('row-pending');
  row.innerHTML = `⏳ ${drink} · у роботі…`;
  return row;
};

form.addEventListener('submit', e => {
  e.preventDefault();
  const formData_ = new FormData(form);

  let delay = PREP_TIME[formData_.get('drink')];
  let shouldResolve = formData_.get('state');

  addOrderRow(formData_.get('drink'));

  makeOrder(delay, shouldResolve).then(() => {});
});
console.log('Шаблон готовий. Можна писати код 🚀');
