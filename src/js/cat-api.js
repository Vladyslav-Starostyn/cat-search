import axios from 'axios';

axios.defaults.headers.common['x-api-key'] =
  'live_0LBgUMTq4J3t86tMSwwUZOXHDN1E24F6yoYUOs7tFfI0nZnSZ1MIQ5F3HZMKksFr';

const BASE_URL = 'https://api.thecatapi.com/v1';
const wholeURL = `${BASE_URL}/breeds`;
const catURL = `${BASE_URL}/images/search?breed_ids=`;

export function fetchBreeds() {
  return axios.get(wholeURL).then(response => response.data);
}

export function fetchBreedCat(breedId) {
  return axios.get(catURL + breedId).then(response => response.data);
}
