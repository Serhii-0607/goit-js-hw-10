import { PREP_TIME } from './js/menu';

const form = document.querySelector('.form');
const orders = document.querySelector('.order-log');

const makeOrder = (delay, shouldResolve) => {
  return new Promise((resolve, reject) => {
    setTimeout(() => {
      if (shouldResolve === 'fulfilled') {
        resolve('готове');
      } else {
        reject('скасовано');
      }
    }, delay);
  });
};

const addOrderRow = drink => {
  const row = document.createElement('li');
  row.classList.add('row-pending');
  row.innerHTML = `⏳ ${drink} · у роботі…`;
  orders.append(row);
  return row;
};

form.addEventListener('submit', e => {
  e.preventDefault();
  const formData_ = new FormData(form);

  let delay = PREP_TIME[formData_.get('drink')];
  let shouldResolve = formData_.get('state');

  let row = addOrderRow(formData_.get('drink'));

  makeOrder(delay, shouldResolve)
    .then(value => {
      row.classList.remove('row-pending');
      row.classList.add('row-ok');
      row.innerHTML = `✅ ${formData_.get('drink')} · ${value} · ${delay} ms`;
    })
    .catch(value => {
      row.classList.remove('row-pending');
      row.classList.add('row-err');
      row.innerHTML = `❌ ${formData_.get('drink')} · ${value} · ${delay} ms`;
    })
    .finally(() => {
      row.innerHTML += ` · ${new Date().toLocaleTimeString('uk-UA')}`;
    });
});
console.log('Шаблон готовий. Можна писати код 🚀');
