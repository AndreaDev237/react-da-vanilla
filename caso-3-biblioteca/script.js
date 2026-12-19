/*
STEPS
1. Preparo i generi, ognuno con i suoi libri, e decido se mostrare solo i libri disponibili.
2. Metto in evidenza il libro del mese dentro un riquadro.
3. Per ogni genere tengo solo i libri da mostrare e conto quelli disponibili.
4. Se il genere non ha libri da mostrare scrivo un messaggio, altrimenti creo una card per libro.
5. Nella card scrivo "Disponibile" oppure la data di rientro.
6. Metto le sezioni nella pagina.
*/

// PREPARAZIONE
const mostraSoloDisponibili = true;

const generi = [
  {
    id: 1,
    nome: 'Gialli',
    libri: [
      { id: 101, titolo: 'Dieci piccoli indiani', autore: 'Agatha Christie', disponibile: true, rientro: '' },
      { id: 102, titolo: 'Il nome della rosa', autore: 'Umberto Eco', disponibile: false, rientro: '12/01' },
      { id: 103, titolo: 'La donna della domenica', autore: 'Fruttero & Lucentini', disponibile: true, rientro: '' },
    ],
  },
  {
    id: 2,
    nome: 'Fantascienza',
    libri: [
      { id: 201, titolo: 'Dune', autore: 'Frank Herbert', disponibile: false, rientro: '08/01' },
      { id: 202, titolo: 'Fahrenheit 451', autore: 'Ray Bradbury', disponibile: false, rientro: '15/01' },
    ],
  },
  {
    id: 3,
    nome: 'Ragazzi',
    libri: [
      { id: 301, titolo: 'Il piccolo principe', autore: 'Antoine de Saint-Exupéry', disponibile: true, rientro: '' },
      { id: 302, titolo: 'Matilde', autore: 'Roald Dahl', disponibile: true, rientro: '' },
      { id: 303, titolo: 'La storia infinita', autore: 'Michael Ende', disponibile: false, rientro: '20/01' },
    ],
  },
];

const libroDelMese = generi[2].libri[0];

const contenitoreLibroDelMese = document.getElementById('libro-del-mese');
const contenitoreSezioni = document.getElementById('sezioni-generi');

// Restituisce l'HTML della card di un libro: la usano sia il libro del mese sia le sezioni.
function creaCardLibro(libro) {
  let stato = '<p class="stato disponibile">Disponibile</p>';
  if (!libro.disponibile) {
    stato = `<p class="stato in-prestito">In prestito, rientra il ${libro.rientro}</p>`;
  }

  return `
    <article class="card-libro">
      <h3>${libro.titolo}</h3>
      <p class="autore">${libro.autore}</p>
      ${stato}
    </article>
  `;
}

// OUTPUT: il libro del mese, dentro il suo riquadro
contenitoreLibroDelMese.innerHTML = `
  <section class="riquadro-evidenza">
    <h2>Il libro del mese</h2>
    ${creaCardLibro(libroDelMese)}
  </section>
`;

// RACCOLTA DATI ED ELABORAZIONE
generi.forEach((genere) => {
  let libriDaMostrare = genere.libri;
  if (mostraSoloDisponibili) {
    libriDaMostrare = genere.libri.filter((libro) => libro.disponibile);
  }

  const numeroDisponibili = genere.libri.filter((libro) => libro.disponibile).length;

  let contenutoSezione = '';
  if (libriDaMostrare.length === 0) {
    contenutoSezione = '<p class="nessun-libro">Nessun libro disponibile in questo genere: ripassa la settimana prossima.</p>';
  } else {
    let cardLibri = '';
    libriDaMostrare.forEach((libro) => {
      cardLibri += creaCardLibro(libro);
    });
    contenutoSezione = `<div class="griglia-libri">${cardLibri}</div>`;
  }

  // OUTPUT
  contenitoreSezioni.innerHTML += `
    <section class="sezione-genere">
      <h2>${genere.nome} <span class="conteggio">${numeroDisponibili} disponibili su ${genere.libri.length}</span></h2>
      ${contenutoSezione}
    </section>
  `;
});
