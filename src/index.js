import { fetchBreeds, fetchBreedCat } from './js/cat-api';
import { Notify } from 'notiflix/build/notiflix-notify-aio';
import SlimSelect from 'slim-select';
import 'slim-select/dist/slimselect.css';

const refs = {
  breedSelect: document.querySelector('.breed-select'),
  divCatInfo: document.querySelector('.cat-info'),
  loaderItem: document.querySelector('.loader'),
  // errorFetch: document.querySelector('.error'),
};
const { breedSelect, divCatInfo, loaderItem, errorFetch } = refs;

let slimSelect = null;

breedSelect.addEventListener('change', onSelectBreed);

fetchBreeds()
  .then(createMarkupBreeds)
  .then(showMarkupBreeds)
  .catch(errorMessage);

function onSelectBreed(event) {
  toggleLoaderAndInfo();
  const breedId = event.currentTarget.value;

  fetchBreedCat(breedId)
    .then(createMarkupCat)
    .then(showMarkupCat)
    .catch(errorMessage);
}

// ===== функции создания и рендера разметки ===== //

function createMarkupBreeds(array) {
  return array
    .map(({ id, name }) => `<option value="${id}">${name}</option>`)
    .join('');
}

function showMarkupBreeds(markup) {
  breedSelect.classList.remove('is-hidden');
  loaderItem.classList.add('is-hidden');
  breedSelect.innerHTML =
    `<option value="" disabled selected hidden >Select a cat breed</option>` +
    markup;

  if (!slimSelect) {
    slimSelect = new SlimSelect({ select: '.breed-select' });
  }
}

function createMarkupCat(data) {
  const [{ url, breeds }] = data;
  const [{ name, description, temperament }] = breeds;
  return `<div class="box-img">
      <img src="${url}" 
      alt="${name}" width="400"/></div>
      <div class="box">
      <h1>${name}</h1>
      <p>${description}</p>
      <p><b>Temperament:</b> ${temperament}</p></div>`;
}

function showMarkupCat(markup) {
  toggleLoaderAndInfo();
  divCatInfo.innerHTML = `${markup}`;
}

// ===== дополнительные функции ===== //

function errorMessage() {
  toggleLoaderAndInfo();
  Notify.failure('Oops! Something went wrong! Try reloading the page!');
  // errorFetch.classList.remove('is-hidden');
  breedSelect.selectedIndex = 0;
}

function toggleLoaderAndInfo() {
  loaderItem.classList.toggle('is-hidden');
  divCatInfo.classList.toggle('is-hidden');
}
