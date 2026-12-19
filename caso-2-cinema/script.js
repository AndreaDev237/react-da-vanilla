/*
STEPS
1. Preparo l'elenco dei film di stasera e prendo il contenitore della pagina.
2. Per ogni film costruisco la card: titolo, regista, sala e durata.
3. Se il film è vietato ai minori di 14 anni aggiungo il badge VM14.
4. Aggiungo la lista degli orari.
5. In base ai posti rimasti scrivo "Sold out", "Ultimi posti" oppure niente.
6. Metto la card nella pagina.
*/

// PREPARAZIONE
const elencoFilm = [
  {
    id: 1,
    titolo: 'La città incantata',
    regista: 'Hayao Miyazaki',
    durataMinuti: 125,
    sala: 'Sala 1',
    orari: ['16:30', '19:00', '21:30'],
    vietatoMinori14: false,
    postiRimasti: 42,
  },
  {
    id: 2,
    titolo: 'Il sesto senso',
    regista: 'M. Night Shyamalan',
    durataMinuti: 107,
    sala: 'Sala 2',
    orari: ['20:00', '22:15'],
    vietatoMinori14: true,
    postiRimasti: 6,
  },
  {
    id: 3,
    titolo: 'Ritorno al futuro',
    regista: 'Robert Zemeckis',
    durataMinuti: 116,
    sala: 'Sala 1',
    orari: ['18:00'],
    vietatoMinori14: false,
    postiRimasti: 0,
  },
  {
    id: 4,
    titolo: 'Alien',
    regista: 'Ridley Scott',
    durataMinuti: 117,
    sala: 'Sala 3',
    orari: ['21:00', '23:00'],
    vietatoMinori14: true,
    postiRimasti: 25,
  },
];

const contenitoreFilm = document.getElementById('elenco-film');

// RACCOLTA DATI ED ELABORAZIONE
elencoFilm.forEach((film) => {
  let badgeVietato = '';
  if (film.vietatoMinori14) {
    badgeVietato = '<span class="badge-vietato">VM14</span>';
  }

  let listaOrari = '';
  film.orari.forEach((orario) => {
    listaOrari += `<li class="orario">${orario}</li>`;
  });

  let avvisoPosti = '';
  if (film.postiRimasti === 0) {
    avvisoPosti = '<p class="avviso-posti esaurito">Sold out</p>';
  } else if (film.postiRimasti < 10) {
    avvisoPosti = `<p class="avviso-posti">Ultimi ${film.postiRimasti} posti!</p>`;
  }

  // OUTPUT
  contenitoreFilm.innerHTML += `
    <article class="card-film">
      <div class="titolo-film">
        <h2>${film.titolo}</h2>
        ${badgeVietato}
      </div>
      <p class="regista">di ${film.regista}</p>
      <p class="info-sala">${film.sala} · ${film.durataMinuti} minuti</p>
      <ul class="orari">${listaOrari}</ul>
      ${avvisoPosti}
    </article>
  `;
});
