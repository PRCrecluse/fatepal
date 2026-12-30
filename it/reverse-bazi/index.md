# Trova gli orari dai Quattro Pilastri

Quando coincidono i pilastri di anno, mese, giorno e ora? Scegli un periodo e verifica il calcolo al primo e all’ultimo minuto di ogni intervallo trovato.

[Apri la ricerca](https://prcrecluse.github.io/fatepal/it/reverse-bazi/) · [English](https://prcrecluse.github.io/fatepal/reverse-bazi/index.md) · [简体中文](https://prcrecluse.github.io/fatepal/zh-cn/reverse-bazi/index.md) · [繁體中文](https://prcrecluse.github.io/fatepal/zh-tw/reverse-bazi/index.md) · [日本語](https://prcrecluse.github.io/fatepal/ja/reverse-bazi/index.md) · [한국어](https://prcrecluse.github.io/fatepal/ko/reverse-bazi/index.md) · [Bahasa Indonesia](https://prcrecluse.github.io/fatepal/id/reverse-bazi/index.md) · [Tiếng Việt](https://prcrecluse.github.io/fatepal/vi/reverse-bazi/index.md) · [Português (Brasil)](https://prcrecluse.github.io/fatepal/pt-br/reverse-bazi/index.md) · [Español](https://prcrecluse.github.io/fatepal/es/reverse-bazi/index.md) · [Français](https://prcrecluse.github.io/fatepal/fr/reverse-bazi/index.md) · [Deutsch](https://prcrecluse.github.io/fatepal/de/reverse-bazi/index.md) · [Italiano](https://prcrecluse.github.io/fatepal/it/reverse-bazi/index.md)

FatePal Pillar Index · [Ricerca inversa dei Quattro Pilastri BaZi, 1900–2099 · 120° Est · UTC+08:00 · Senza ora legale](https://prcrecluse.github.io/fatepal/it/pillar-index/)

## Parametri di ricerca

Inserisci le coppie nell’ordine anno, mese, giorno e ora. La longitudine va da −180° a 180°, con segno negativo a ovest. Scegli uno scarto fisso da UTC, per esempio +01:00, tenendo conto dell’eventuale ora legale, oppure un fuso come Europe/Rome.

Il primo e l’ultimo minuto sono inclusi. Scegli al massimo 366 giorni tra il 1901 e il 2098. Per controllare un minuto preciso, sceglilo all’interno del periodo.

Inserisci il periodo e l’eventuale minuto da verificare in ora civile locale. Per calcolare i pilastri si usa l’ora scelta per il BaZi. Su quell’orologio il giorno inizia alle 00:00 o alle 23:00. Il passaggio a un nuovo termine solare può modificare il pilastro dell’anno o del mese nel corso della stessa ora.

Gli intervalli seguono l’ordine degli istanti UTC. Se cambiano lo scarto, l’ordine delle occorrenze o il numero di istanti possibili, si apre un altro intervallo. A ogni estremo e per ciascuna occorrenza calcolabile del minuto scelto, chart() ricontrolla l’istante UTC, l’ora del BaZi e i quattro pilastri. La funzione richiede genere e latitudine. Questi campi usano valori di prova fissi che non incidono sui pilastri qui calcolati.

Quando si sposta indietro l’orologio, lo stesso minuto locale può riferirsi a due istanti UTC. Come minuto locale si conta una sola volta. Un minuto saltato non ha un istante corrispondente.

## A Napoli, basta sapere che era l’ora del Topo?

Un atto ipotetico riporta solo il 2 marzo 2024. Cerchiamo sull’intera giornata, dalle 00:00 alle 23:59, senza scegliere un minuto di nascita. Usiamo l’ora civile di Napoli (UTC+01:00), la longitudine 14,27° E e il cambio di giorno a mezzanotte. Ai primi tre pilastri 甲辰 丙寅 乙丑 aggiungiamo, a turno, due possibili pilastri dell’ora.

| Pilastro dell’ora | Primo minuto | Ultimo minuto |
| --- | --- | --- |
| 丙子 | 00:00 | 00:59 |
| 戊子 | 23:00 | 23:59 |

Entrambi i pilastri hanno il ramo 子, il Topo. Con 丙子 troviamo i primi 60 minuti della giornata, con 戊子 gli ultimi 60. Sono due ipotesi distinte. La data da sola non consente di scegliere fra le due. Qui le 00:00 delimitano la ricerca e non indicano un’ora di nascita.

### Ripetere le due ricerche con Bash

Dalla cartella principale del progetto FatePal, con le dipendenze installate nelle versioni fissate dal progetto, esegui i seguenti comandi con Node.js 20 o successivo.

```bash
node experiments/pillar-reverse/run.mjs <<'JSON'
{
  "pillars": "甲辰 丙寅 乙丑 丙子",
  "from": "2024-03-02T00:00",
  "to": "2024-03-02T23:59",
  "timeZone": "Europe/Rome",
  "longitude": 14.27,
  "solar": false,
  "midnight": true
}
JSON

node experiments/pillar-reverse/run.mjs <<'JSON'
{
  "pillars": "甲辰 丙寅 乙丑 戊子",
  "from": "2024-03-02T00:00",
  "to": "2024-03-02T23:59",
  "timeZone": "Europe/Rome",
  "longitude": 14.27,
  "solar": false,
  "midnight": true
}
JSON
```

## Esempio svolto

Il 15 giugno 1995, a 120° E con scarto UTC+08:00, alle 09:37 civili sono le 09:36:44 in ora solare vera. Cerchiamo 乙亥 壬午 丁丑 乙巳 facendo iniziare il giorno alle 23:00.

```json
{
  "pillars": "乙亥 壬午 丁丑 乙巳",
  "from": "1995-06-15T08:30",
  "to": "1995-06-15T11:30",
  "longitude": 120,
  "solar": false,
  "midnight": false,
  "offset": 8,
  "probe": "1995-06-15T09:37"
}
```

### Ricalcola il primo e l’ultimo minuto

| Ora locale | UTC | Ora del BaZi | Quattro Pilastri |
| --- | --- | --- | --- |
| 1995-06-15 09:00 | 1995-06-15 01:00:00Z | 1995-06-15 09:00:00 | 乙亥 壬午 丁丑 乙巳 |
| 1995-06-15 10:59 | 1995-06-15 02:59:00Z | 1995-06-15 10:59:00 | 乙亥 壬午 丁丑 乙巳 |

## Quali scelte cambiano il risultato?

### Bastano 16 secondi per spostare il primo minuto

| Ora usata per il BaZi | Intervallo locale | Calcolo alle 09:37 |
| --- | --- | --- |
| Ora civile | 09:00–10:59 | 09:37:00 |
| Ora solare vera | 09:01–11:00 | 09:36:44 |

Il controllo avviene al secondo zero di ogni minuto. In tutto il 1995, limitando la ricerca alle ore civili in punto, troviamo le 09:00 e le 10:00. Se verifichiamo ogni minuto otteniamo 120 possibilità. I quattro pilastri non danno alcun motivo per preferire le 09:37 dell’esempio.

### Perché le 01:30 compaiono due volte?

Il 3 novembre 2024 a New York l’orologio ha segnato due volte le 01:30. Con l’ora civile entrambi gli istanti danno 甲辰 甲戌 辛未 己丑. Con l’ora solare vera a 74,006° O cambia il pilastro dell’ora della prima occorrenza.

| Scarto da UTC | UTC | Ora solare vera | Pilastro orario |
| --- | --- | --- | --- |
| UTC−04:00 | 05:30 | 00:50:27 | 戊子 |
| UTC−05:00 | 06:30 | 01:50:27 | 己丑 |

Dalle 00:30 alle 03:15, usando l’ora civile, si trovano 120 minuti locali compatibili e 180 istanti UTC. Con l’ora solare vera i valori scendono a 100 minuti e 120 istanti. Il 10 marzo dello stesso anno l’orologio ha saltato le 02:30. Lo scarto fisso non rileva questi cambi d’ora.

## Dati dei fusi orari e precisione

Il browser applica la propria cronologia dei fusi orari. La pagina non può leggere la versione dei dati e i risultati possono variare da un dispositivo all’altro. Per richiedere la stessa versione in un calcolo successivo, usa requiredTzdb dalla riga di comando. Il programma controlla gli scarti ogni 30 minuti nelle 36 ore precedenti e successive a ogni orario. Uno scarto rimasto in vigore per pochissimo tempo potrebbe sfuggire.

Lo scarto deve corrispondere a un numero intero di minuti tra UTC−12 e UTC+14. Gli scarti storici che includono secondi si conservano senza arrotondarli e non si usano per calcolare il BaZi. Il programma usa la longitudine e il fuso indicati senza cercare o verificare la località. Una corrispondenza al secondo zero potrebbe non valere nei secondi successivi.

## Uso offline e riservatezza

Per lavorare senza connessione, salva il file HTML originale prima di inserire i dati. Il calcolo viene eseguito in background nel browser. Se condividi lo schermo, svuota i campi al termine. I collegamenti alle altre lingue, a Markdown e al codice sorgente aprono altre pagine senza portare con sé i dati inseriti.

Tutti gli esempi sono inventati. Una corrispondenza di calendario non stabilisce il minuto esatto di nascita né l’identità di una persona. Usa il confronto per studiare calendari e tradizioni culturali.

## Ripeti la ricerca su un anno

Dalla cartella principale del progetto FatePal, con le dipendenze installate nelle versioni fissate dal progetto, esegui i seguenti comandi con Node.js 20 o successivo.

```sh
node experiments/pillar-reverse/run.mjs < experiments/pillar-reverse/example.json
node experiments/pillar-reverse/verify.mjs
```

## Fonti e riconoscimenti al software libero

Chi ha contribuito a FatePal ha esteso la ricerca per ore intere di OpenFate al singolo minuto e ha aggiunto il ricalcolo degli estremi. Il codice è distribuito con licenza MIT. Gli esempi, le spiegazioni e i campi adattati del tema sono disponibili con licenza CC BY 4.0.

FatePal Chart Lab 1.5.0 · OpenFate Engineering / OpenFate · BaZi Engine 2.2.0 · True Solar Time 4.0.2 · 6tail / lunar-javascript 1.7.7

- [Codice sorgente · reversePillars](https://github.com/PRCrecluse/fatepal/tree/main/experiments/pillar-reverse)
- [Registro dei calcoli di esempio](https://github.com/PRCrecluse/fatepal/blob/main/experiments/pillar-reverse/observations.json)
- [Esempio originale di Napoli (italiano)](https://github.com/PRCrecluse/fatepal/blob/main/README.it.md)
- [OpenFate MCP 0.8.0](https://github.com/openfate-ai/openfate-mcp/blob/610e1ede20f245992b64cdfe11660e7d6a124d74/src/mcp.ts#L138-L184)
- [FatePal · NOTICE](https://github.com/PRCrecluse/fatepal/blob/main/NOTICE.md)
- [MIT](https://github.com/PRCrecluse/fatepal/blob/main/LICENSE)
- [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/)
- [Confronta una fascia oraria di nascita (in inglese)](https://prcrecluse.github.io/fatepal/birth-time/)
