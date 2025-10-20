import { Serie } from './serie.js';
import { series } from './data.js';

const seriesTbody: HTMLElement = document.getElementById('series')!;
const averageSeasonsElm: HTMLElement = document.getElementById('average-seasons')!;
const serieDetailElm: HTMLElement = document.getElementById('serie-detail')!;

renderSeriesInTable(series);
averageSeasonsElm.innerHTML = `Seasons average: ${getAverageSeasons(series)}`;

function renderSeriesInTable(series: Serie[]): void {
  seriesTbody.innerHTML = '';

  series.forEach((serie) => {
    const row = document.createElement('tr');
    row.classList.add('bg-light'); 
    row.innerHTML = `
      <td>${serie.id}</td>
      <td><a href="#" class="serie-link" data-id="${serie.id}">${serie.name}</a></td>
      <td>${serie.channel}</td>
      <td>${serie.seasons}</td>
    `;
    seriesTbody.appendChild(row);
  });

  const links = document.querySelectorAll('.serie-link');
  links.forEach((link) => {
    link.addEventListener('click', (event) => {
      event.preventDefault();
      const id = Number((event.target as HTMLElement).getAttribute('data-id'));
      const serie = series.find((s) => s.id === id);
      if (serie) {
        showSerieDetail(serie);
      }
    });
  });
}

function getAverageSeasons(series: Serie[]): number {
  let totalSeasons = 0;
  series.forEach((serie) => totalSeasons += serie.seasons);
  return Math.round(totalSeasons / series.length);
}

function showSerieDetail(serie: Serie): void {
  serieDetailElm.innerHTML = `
    <div class="card" style="width: 100%;">
      <img src="${serie.imageUrl}" class="card-img-top" alt="${serie.name}">
      <div class="card-body">
        <h5 class="card-title">${serie.name}</h5>
        <p class="card-text">${serie.description}</p>
        <a href="${serie.link}" class="card-link" target="_blank">${serie.link}</a>
      </div>
    </div>
  `;
}

