# A Roma, un minuto può cambiare il pilastro dell’ora?

[Altri esempi](README.md) · [Strumenti in italiano](https://fatepal.ai/it/tools) · [Codice del calcolo](../../examples/places.mjs)

**Sì. In questo esempio le 00:59 rientrano nell’ora del Topo (子) e le 01:00 nell’ora del Bue (丑).** Il pilastro dell’ora passa da 壬子 a 癸丑. Quello del giorno resta 癸亥.

## Un confine dell’ora e due date UTC

Il caso di prova usa il 29 febbraio 2024 a Roma, con latitudine 41,9028° N e longitudine 12,4964° E. Il fuso `Europe/Rome` ha uno scarto di un’ora rispetto a UTC in quella data. Usiamo l’ora civile e fissiamo il cambio del giorno alla mezzanotte locale.

| Campo | A · 00:59 | B · 01:00 |
| --- | --- | --- |
| Ora UTC | 28 febbraio, 23:59 | 29 febbraio, 00:00 |
| Pilastro del giorno | 癸亥 | 癸亥 |
| Pilastro dell’ora | 壬子 | 癸丑 |
| Ramo del palazzo della vita nello Zi Wei | 寅 | 丑 |
| Longitudine dell’ascendente | 242,7721° | 242,9709° |

Fra i due istanti cambia la data UTC. A Roma è già il 29 febbraio in entrambi i casi. Per questo il primo carattere del pilastro del giorno, il [Maestro del giorno](https://fatepal.ai/it/explore/day-master), rimane 癸. Il passaggio all’ora del Bue dipende dal confine delle 01:00 locali.

## Come ripetere la prova

Segui le [istruzioni iniziali](README.md#run) e lancia il comando dalla cartella principale del progetto.

```sh
node examples/places.mjs it
```

Confronta `instant` con `baziClock` nei due risultati. Poi leggi `day` e `hour` separatamente. Arrotondare 00:59 all’ora successiva prima del calcolo eliminerebbe proprio la differenza che vogliamo misurare.

I dati sono inventati per verificare il software. Il risultato non dimostra l’attendibilità di una previsione. [Fonti e licenze](../../NOTICE.md)
