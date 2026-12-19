# Da pagina vanilla a React

Esercitazione del 19/12/2026: trasformi pagine fatte in HTML, CSS e JavaScript vanilla in progetti React, usando `map`, props e rendering condizionale. Il codice lo scrive la tua AI, ma il progetto lo fai tu.

## I casi

| Cartella | Pagina | Cosa allena |
|---|---|---|
| `caso-1-bacheca-corsi/` | La bacheca dei corsi (solo HTML e CSS) | Riconoscere le parti che si ripetono, spostare i dati in un array, `map`, props, `&&` e ternario |
| `caso-2-cinema/` | Il cinema di quartiere (HTML, CSS, JS) | Una lista dentro una lista, più condizioni sulla stessa card, la trappola dello 0 con `&&` |
| `caso-3-biblioteca/` | La biblioteca del quartiere (HTML, CSS, JS) | `filter` prima di `map`, sezioni annidate, messaggio "nessun risultato", `children` |

Apri `index.html` di ogni caso nel browser per vedere com'è la pagina.

## Come si lavora

Per ogni caso:

1. **Progetta.** Guarda la pagina e il codice, poi scrivi lo schema:
   - quali componenti crei;
   - quali props riceve ogni componente;
   - quale array passi a `map` e quale `key` usi;
   - dove serve il rendering condizionale, e se con `&&` o con il ternario.
2. **Crea il progetto React** con Vite, nella cartella del caso:
   ```bash
   pnpm create vite react-bacheca-corsi --template react
   cd react-bacheca-corsi
   pnpm install
   ```
3. **Dai le istruzioni alla tua AI.** Copia `istruzioni-ai.md` nella cartella del progetto con il nome `AGENTS.md`, oppure incollalo all'inizio della chat. Poi scrivi il tuo prompt con lo schema del passo 1 e incolla il codice della pagina vanilla.
4. **Prova** con `pnpm dev` e confronta con la pagina originale.
5. **Analizza** l'output con `griglia-analisi.md`.

## Ricorda

Il codice dell'AI si valida sempre. Se l'AI ha fatto scelte diverse dal tuo schema, chiediti chi ha ragione e perché.
