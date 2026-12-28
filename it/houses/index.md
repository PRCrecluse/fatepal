# Segno intero e case uguali

Confronta le dodici cuspidi e le posizioni di dieci astri nello stesso tema. Inserisci data e ora UTC e le coordinate. Senza il luogo puoi calcolare le longitudini geocentriche. Tutto avviene nel browser.

[Calcolo delle case a segno intero e delle case uguali · FatePal](https://prcrecluse.github.io/fatepal/it/houses/) · [English](https://prcrecluse.github.io/fatepal/houses/index.md) · [简体中文](https://prcrecluse.github.io/fatepal/zh-cn/houses/index.md) · [繁體中文](https://prcrecluse.github.io/fatepal/zh-tw/houses/index.md) · [日本語](https://prcrecluse.github.io/fatepal/ja/houses/index.md) · [한국어](https://prcrecluse.github.io/fatepal/ko/houses/index.md) · [Bahasa Indonesia](https://prcrecluse.github.io/fatepal/id/houses/index.md) · [Tiếng Việt](https://prcrecluse.github.io/fatepal/vi/houses/index.md) · [Português (Brasil)](https://prcrecluse.github.io/fatepal/pt-br/houses/index.md) · [Español](https://prcrecluse.github.io/fatepal/es/houses/index.md) · [Français](https://prcrecluse.github.io/fatepal/fr/houses/index.md) · [Deutsch](https://prcrecluse.github.io/fatepal/de/houses/index.md) · [Italiano](https://prcrecluse.github.io/fatepal/it/houses/index.md)

Converti l’ora locale in UTC e controlla la data. Se lo stesso orario ricorre due volte, verifica prima quale usare. Il calcolo avviene qui. La pagina non salva i dati e non li aggiunge all’URL.

## Taipei · Perché Venere passa alla casa precedente?

A Taipei, le 02:00 del 9 aprile 2024 (UTC+08:00) corrispondono alle 18:00:00 UTC dell’8 aprile. Alle coordinate 25.033° N e 121.5654° E, l’Ascendente è a 307.73473863°, ossia a 7.73473863° dell’Acquario. Con le case a segno intero, la prima casa inizia a 300°, all’inizio dell’Acquario. Con le case uguali inizia proprio all’Ascendente.

Venere mantiene la longitudine di 4.42743609°. A segno intero, la casa 3 inizia a 0°. Nel sistema delle case uguali, la casa 2 parte da 337.73473863°, attraversa 0° e termina appena prima di 7.73473863°. Venere rientra in questo intervallo. Plutone passa dalla casa 1 alla 12. Gli altri otto astri rimangono nelle stesse case.

| Astro | Longitudine | Segno | Segno intero | Case uguali |
| --- | --- | --- | --- | --- |
| Sole | 19.386169234202555° | Ariete | 3 | 3 |
| Luna | 19.183407417781382° | Ariete | 3 | 3 |
| Mercurio | 24.804845298367695° | Ariete | 3 | 3 |
| Venere | 4.427436087322974° | Ariete | 3 | 2 |
| Marte | 343.0402106413709° | Pesci | 2 | 2 |
| Giove | 49.04157185247101° | Toro | 4 | 4 |
| Saturno | 344.45219616504414° | Pesci | 2 | 2 |
| Urano | 51.170277139901884° | Toro | 4 | 4 |
| Nettuno | 358.1927736424227° | Pesci | 2 | 2 |
| Plutone | 301.9671437120037° | Acquario | 1 | 12 |

Ascendente 307.7347386321086° · Medio Cielo 231.47417551575214°

### Le dodici cuspidi

Gradi a partire da 0° dell’Ariete. Ogni intervallo comprende il punto iniziale ed esclude quello finale.

| Casa | Segno intero | Case uguali |
| --- | --- | --- |
| 1 | 300° | 307.7347386321086° |
| 2 | 330° | 337.7347386321086° |
| 3 | 0° | 7.734738632108588° |
| 4 | 30° | 37.73473863210859° |
| 5 | 60° | 67.73473863210859° |
| 6 | 90° | 97.73473863210859° |
| 7 | 120° | 127.73473863210859° |
| 8 | 150° | 157.7347386321086° |
| 9 | 180° | 187.7347386321086° |
| 10 | 210° | 217.7347386321086° |
| 11 | 240° | 247.7347386321086° |
| 12 | 270° | 277.7347386321086° |

### Venere · Campi di origine

I percorsi in trace partono dalla radice del JSON. I riferimenti degli aspetti in chart partono da chart.

```
{
  "body": "Venus",
  "longitude": 4.427436087322974,
  "longitudeRef": "/chart/positions/3/longitude",
  "ascendant": 307.7347386321086,
  "ascendantRef": "/chart/angles/ascendant",
  "wholeSign": {
    "house": 3,
    "houseRef": "/comparison/positions/3/wholeSignHouse",
    "firstCusp": 300,
    "firstCuspRef": "/comparison/wholeSignCusps/0/longitude",
    "intervalHouse": 3,
    "formulaHouse": 3,
    "arcDegrees": 64.42743608732297,
    "nearestCuspDegrees": 4.427436087322974,
    "onCusp": false,
    "nearCusp": false,
    "disagreement": false,
    "interval": {
      "startInclusive": 0,
      "endExclusive": 30,
      "startRef": "/comparison/wholeSignCusps/2/longitude",
      "endRef": "/comparison/wholeSignCusps/3/longitude"
    }
  },
  "equal": {
    "house": 2,
    "houseRef": "/comparison/positions/3/equalHouse",
    "firstCusp": 307.7347386321086,
    "firstCuspRef": "/comparison/equalCusps/0/longitude",
    "intervalHouse": 2,
    "formulaHouse": 2,
    "arcDegrees": 56.692697455214386,
    "nearestCuspDegrees": 3.307302544785614,
    "onCusp": false,
    "nearCusp": false,
    "disagreement": false,
    "interval": {
      "startInclusive": 337.7347386321086,
      "endExclusive": 7.734738632108588,
      "startRef": "/comparison/equalCusps/1/longitude",
      "endRef": "/comparison/equalCusps/2/longitude"
    }
  },
  "changed": true
}
```

## A Napoli basta conoscere la data per assegnare la casa alla Luna?

Per il 2 marzo 2024 a Napoli (40.85° N, 14.27° E), la sola data non identifica un istante UTC. Confrontiamo due orari ipotetici con UTC+01:00. La mezzanotte locale corrisponde alle 23:00 UTC del 1º marzo. Le 23:50 locali corrispondono alle 22:50 UTC del 2 marzo.

All’inizio della giornata la Luna è a 232.233915° e occupa la casa 1 a segno intero e la 12 a case uguali. Alle 23:50 è a 244.686077°, rispettivamente nella casa 2 e nella 1. I due esempi mostrano perché l’ora conta. L’ora effettiva resta sconosciuta.

[Guida all’ora incerta a Napoli](https://prcrecluse.github.io/fatepal/it/guides/) · [JSON](https://prcrecluse.github.io/fatepal/it/guides/example.json)

### Napoli 00:00

2024-03-02T00:00:00+01:00 = 2024-03-01T23:00:00Z

- Ascendente · 234.6200657241178°

- Luna · Longitudine · 232.2339156836947°

- Segno intero → Case uguali · 1 → 12

- Cambi · 9 / 10

```
printf '%s\n' '{"datetime":"2024-03-01T23:00:00Z","latitude":40.85,"longitude":14.27}' | node experiments/house-comparison/run.mjs --trace Moon
```

### Napoli 23:50

2024-03-02T23:50:00+01:00 = 2024-03-02T22:50:00Z

- Ascendente · 233.42475600734815°

- Luna · Longitudine · 244.68607742039046°

- Segno intero → Case uguali · 2 → 1

- Cambi · 9 / 10

```
printf '%s\n' '{"datetime":"2024-03-02T22:50:00Z","latitude":40.85,"longitude":14.27}' | node experiments/house-comparison/run.mjs --trace Moon
```

## Come si calcolano le case

Confronta i gradi percorsi dall’astro e dall’Ascendente a partire dall’inizio dei rispettivi segni. Se il grado dell’astro è minore, nel sistema delle case uguali l’astro ricade nella casa precedente. Prima della casa 1 viene la 12. Vicino alla cuspide, usa i valori con tutte le cifre disponibili.

A indica la longitudine dell’Ascendente, L la longitudine dell’astro e h il numero della casa, da 1 a 12. Gli angoli sono in gradi. L’Ascendente è il punto in cui l’eclittica interseca l’orizzonte a est. Il Medio Cielo si calcola a parte e può differire dalla cuspide della casa 10.

```
wrap(x) = ((x % 360) + 360) % 360
Segno intero · B = 30 × floor(A / 30)
Case uguali · B = A
cusp(h) = wrap(B + 30 × (h − 1))
house(L) = 1 + floor(wrap(L − cusp(1)) / 30)
```

## Cosa posso calcolare se conosco solo la data e l’ora UTC?

Disattiva l’opzione del luogo. Restano disponibili le longitudini geocentriche, il moto e gli aspetti dei dieci astri. Ascendente, Medio Cielo e case non sono determinabili. Inserire zero in entrambe le coordinate indica il punto in cui l’equatore incontra il meridiano di Greenwich.

Il modulo accetta date UTC del calendario gregoriano dal 1900 al 2099. Usa gradi decimali, con valori positivi a nord e a est. Nelle coordinate puoi usare la virgola o il punto. I risultati usano il punto decimale. La latitudine esclude gli estremi −90° e +90°. La longitudine include −180° e +180°. Se l’intersezione a est è indeterminata, il calcolo con il luogo si interrompe.

### Cambio di data

Alla latitudine di 5° N, le 00:25 del 1º gennaio 2024 (UTC+14:00) e le 00:25 del 31 dicembre 2023 (UTC−10:00) corrispondono alle 10:25 UTC del 31 dicembre 2023. Prova +180° e −180°. Sono lo stesso meridiano e danno le stesse posizioni. Cambiando sistema, quattro astri cambiano casa.

## Quando quattro decimali nascondono un cambio di casa

Mantieni l’istante UTC di Taipei e imposta la latitudine a 0°. Alle longitudini 166.5794380492573° E e 166.5794400492573° E, il lettore mostra in entrambi i casi un Ascendente a 4.4274°. Con le case uguali, Venere si trova nella casa 1 al primo punto e nella 12 al secondo. Questi due punti servono a verificare il calcolo al limite.

Un punto sulla cuspide appartiene alla casa che inizia lì. A 360° si torna a 0°. La tabella tronca le longitudini dopo quattro decimali. Il calcolo conserva i valori originali e controlla separatamente gli intervalli. Le due verifiche possono divergere al limite della precisione dei numeri in virgola mobile. L’avviso sotto 0.0001° riguarda soltanto la precisione della visualizzazione.

## Ricalcola uno dei 336 esempi pubblici

Le 168 coppie simulate comprendono 232 istanti UTC distinti. Alcune coppie cambiano solo un’impostazione del calendario cinese. Mantenendo entrambi i lati si ottengono 336 righe. Raggruppando per istante, latitudine e longitudine restano 288 temi distinti, con dieci posizioni ciascuno.

| Dati | Temi | Posizioni | Cambi | Uguali |
| --- | --- | --- | --- | --- |
| Tutti | 336 | 3360 | 1659 | 1701 |
| Unici | 288 | 2880 | 1375 | 1505 |

In 42 delle 336 righe, tra cui FPX-007-A, nessun astro cambia casa. In altre 37, come FPX-001-A, cambiano casa tutti e dieci. Questi numeri descrivono soltanto gli esempi selezionati.

Con i dati di riferimento dell’Ascendente, del Sole e della Luna già registrati con Skyfield e DE421, le case del Sole e della Luna coincidono in tutte le 1.344 verifiche dei due sistemi. Per gli altri otto astri sono stati confrontati solo il risultato del motore e gli intervalli. La verifica riguarda l’assegnazione delle case e non valuta l’accuratezza delle previsioni.

## Fonti e uso offline

Il calcolo usa lo zodiaco tropicale e le coordinate geocentriche riferite all’eclittica vera della data. Per i cinque tipi di aspetti principali si usa una tolleranza di 6°. Il lettore originale mantiene le case a segno intero. Il confronto con le case uguali lascia invariate le interpretazioni e le configurazioni individuate.

Prima di inserire dati personali salva la pagina in formato solo HTML. Apri il file in un browser moderno con JavaScript attivo per calcolare offline. Cambiando lingua si apre un’altra pagina con l’esempio di Taipei.

Dalla directory principale del codice sorgente, usa Node.js 20 o successivo. Installa le dipendenze nelle versioni indicate nel file di blocco ed esegui i comandi seguenti.

```
node experiments/house-comparison/run.mjs --trace Venus < experiments/house-comparison/example.json
node experiments/house-comparison/run.mjs < experiments/house-comparison/instant.json
node experiments/house-comparison/verify.mjs
```

I collaboratori di FatePal hanno adattato gli orari e le coordinate simulati di Chart Pairs 1.0.0 per confrontare le case. Dati e spiegazioni con licenza CC BY 4.0. Indica come fonti FatePal contributors, OpenFate Engineering, OpenFate e Donald Cross. Il software è distribuito con licenza MIT.

[Codice sorgente](https://github.com/PRCrecluse/fatepal/tree/main/experiments/house-comparison) · [JSON](https://github.com/PRCrecluse/fatepal/blob/main/experiments/house-comparison/observations.json) · [CSV](https://github.com/PRCrecluse/fatepal/blob/main/experiments/house-comparison/placements.csv) · [Chart Pairs 1.0.0](https://prcrecluse.github.io/fatepal/data/) · [Verifica delle posizioni (in inglese)](https://prcrecluse.github.io/fatepal/verification/) · [Controlla l’ora locale (in inglese)](https://prcrecluse.github.io/fatepal/birth-time/) · [OpenFate 0.3.0](https://github.com/openfate-ai/astrology-engine/tree/665ff8193a59697414b33fb12a11a54989b194b6) · [Astronomy Engine 2.1.19](https://github.com/cosinekitty/astronomy) · [NOTICE](https://github.com/PRCrecluse/fatepal/blob/main/NOTICE.md) · [MIT](https://github.com/PRCrecluse/fatepal/blob/main/LICENSE) · [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/)

