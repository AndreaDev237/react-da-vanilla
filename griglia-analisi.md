# Griglia per analizzare il codice dell'AI

Il codice dell'AI non si accetta perché "funziona": si legge e si valida. Per ogni output rispondi a queste domande.

## 1. Gira?

- `pnpm dev` parte senza errori?
- La pagina è uguale all'originale vanilla?
- Nella console del browser ci sono avvisi? Cerca in particolare `Each child in a list should have a unique "key" prop`.

## 2. Ha seguito il tuo schema?

- Ha creato i componenti che avevi progettato? Se ne ha creati altri, o ne ha uniti due, ha senso?
- Ogni componente riceve le props che avevi previsto?
- Ci sono componenti troppo grandi (fanno tre cose) o troppo piccoli (un solo tag senza un motivo)?

## 3. Liste e `map`

- I dati sono in `src/dati/` come array di oggetti, o sono ancora scritti a mano nel JSX?
- La `key` è un `id` preso dai dati? Se usa l'indice dell'array, perché è un problema?
- Se c'è un `filter`, viene prima del `map`?

## 4. Rendering condizionale

- Per ogni condizione: ha usato `&&` o il ternario? È la scelta giusta (mostro o non mostro → `&&`, una cosa o l'altra → ternario)?
- Con `&&` la condizione è un booleano? `postiRimasti && …` con 0 posti stampa `0` nella pagina.

## 5. Ha usato solo quello che conosciamo?

- C'è `useState`, `useEffect`, un `onClick`, TypeScript, una libreria? Se sì: a cosa serve lì? Era davvero necessario?

## 6. È codice che un collega capisce?

- I nomi sono in italiano e dicono cosa contengono?
- Ci sono commenti inutili, o manca un commento dove una scelta non è ovvia?

## Confronto

Metti a confronto due output diversi della classe per lo stesso caso: quale preferisci e perché?
