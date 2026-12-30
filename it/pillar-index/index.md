# Quali date corrispondono a questi quattro pilastri?

Trova le date e i minuti compatibili con i Quattro Pilastri a 120° Est, UTC+08:00. Confronta l’ora solare vera e l’ora civile, con cambio di giorno alle 23 o a mezzanotte.

120° Est · UTC+08:00 · Senza ora legale

[Cerca gli intervalli](https://prcrecluse.github.io/fatepal/it/pillar-index/)

[Qingming · 3 min](https://prcrecluse.github.io/fatepal/it/pillar-index/#qingming) · [Inizio primavera · 1 min](https://prcrecluse.github.io/fatepal/it/pillar-index/#lichun) · [Ora Zi prima di mezzanotte](https://prcrecluse.github.io/fatepal/it/pillar-index/#zi) · [Giugno · 2 ore](https://prcrecluse.github.io/fatepal/it/pillar-index/#june) · [Due intervalli di 14 min](https://prcrecluse.github.io/fatepal/it/pillar-index/#apart)

Confronto · 2024-04-04

## Perché il 4 aprile 2024 coincidono solo tre minuti?

**甲辰 丁卯 戊戌 庚申** · Ora solare vera · 23:00

- 2024-04-04 15:03 – 15:05 · 3 min
- 2084-03-20 15:08 – 17:07 · 120 min

Ora civile, con il primo e l’ultimo minuto inclusi.

In questo calendario Qingming inizia alle 15:02:17. Alle 15:03 civili, l’orologio solare segna le 15:00:07. È già iniziata l’ora Shen, ma il pilastro del mese è ancora 丁卯. Alle 15:05 l’ora solare è 15:02:07, dieci secondi prima del passaggio. Alle 15:06 il mese è già 戊辰. Gli stessi pilastri ricompaiono il 20 marzo 2084.

| Ora civile | Ora solare | Mese corretto | Ora corretta |
| --- | --- | --- | --- |
| 15:02 | 14:59:07 | 丁卯 | 己未 |
| 15:03 | 15:00:07 | 丁卯 | 庚申 |
| 15:04 | 15:01:07 | 丁卯 | 庚申 |
| 15:05 | 15:02:07 | 丁卯 | 庚申 |
| 15:06 | 15:03:07 | 戊辰 | 庚申 |

## Che cosa sfugge a dodici campioni al giorno?

Abbiamo verificato i dati pubblici di OpenFate dal 1º gennaio 1900 al 22 novembre 2026, a 120° Est, con cambio di giorno alle 23 solari. I 556.164 istanti campionati danno 402.736 combinazioni distinte. Esaminando tutti i 66.739.680 minuti si arriva a 403.429. Delle 693 combinazioni aggiuntive, 692 toccano il cambio del mese solare e una arriva alla fine del periodo. Il confronto misura solo la copertura del campionamento.

[OpenFate BaZi Corpus 2.1.0](https://github.com/openfate-ai/bazi-engine/releases/tag/corpus-v2.1.0) · [693 intervalli aggiuntivi](https://prcrecluse.github.io/fatepal/pillar-index/additional.csv)

## Com’è possibile che due intervalli di 14 minuti non abbiano nemmeno un minuto in comune?

L’8 novembre 1921, per 辛酉 己亥 乙亥 己卯, la ricerca con l’ora solare vera dà 06:30–06:43 e quella con l’ora civile 06:46–06:59. Ciascun intervallo dura 14 minuti. Tra i due c’è una pausa di 2 minuti.

Con il cambio di giorno alle 23:00, nell’indice 1900–2099 ci sono 497.270 combinazioni dei Quattro Pilastri con lo stesso numero di minuti in entrambe le ricerche. Solo in 6.533 casi coincidono anche tutti gli orari.

[Due intervalli di 14 min](https://prcrecluse.github.io/fatepal/it/pillar-index/#apart) · [Metodo e dati](https://github.com/PRCrecluse/fatepal/blob/main/notebooks/pillar-index/README.md)

## Entrambe le ricerche trovano 123 minuti. Quanti sono in comune?

Per 甲辰 丁卯 戊戌 庚申, sia la ricerca con l’ora civile sia quella con l’ora solare vera restituiscono 123 minuti. I minuti in comune sono 112. Eliminando i duplicati restano 134 minuti distinti.

[Verifica le cinque righe originali](https://prcrecluse.github.io/fatepal/it/datasets/#intervals) · [JSON](https://prcrecluse.github.io/fatepal/datasets/overlap.json)

## I pilastri permettono di stabilire l’ora di nascita?

La stessa combinazione può ripresentarsi a distanza di decenni. L’indice usa uno scarto fisso rispetto a UTC e il secondo zero di ogni minuto. L’orologio scelto determina anche il cambio del mese solare. Altre longitudini, variazioni storiche del fuso e passaggi all’interno del minuto richiedono calcoli separati. Una corrispondenza non conferma l’identità né l’ora di nascita effettiva.

[Confronta gli orari di nascita su FatePal](https://fatepal.ai/it/tools/birth-hour)

## FatePal Pillar Index 1.0.0

Le quattro impostazioni coprono 105.190.560 minuti in 1.866.256 righe. Prima di contare gli intervalli di una colonna, unisci i risultati contigui.

- [Scarica la tabella](https://github.com/PRCrecluse/fatepal/releases/download/pillar-index-v1.0.0/FatePal-Pillar-Index-1.0.0.zip)
- [Parquet](https://github.com/PRCrecluse/fatepal/releases/download/pillar-index-v1.0.0/intervals.parquet)
- [Codice e test](https://github.com/PRCrecluse/fatepal/tree/pillar-index-v1.0.0/experiments/pillar-index)
- [FatePal Pillar Index 1.0.0](https://github.com/PRCrecluse/fatepal/releases/tag/pillar-index-v1.0.0)
- [693 intervalli aggiuntivi](https://prcrecluse.github.io/fatepal/pillar-index/additional.csv)
- [JSON](https://prcrecluse.github.io/fatepal/pillar-index/summary.json)
- [OpenFate BaZi Corpus 2.1.0](https://github.com/openfate-ai/bazi-engine/releases/tag/corpus-v2.1.0)
- [Fonti e licenza](https://github.com/PRCrecluse/fatepal/blob/pillar-index-v1.0.0/huggingface/pillar-index/attribution.txt)
- [Altre località](https://prcrecluse.github.io/fatepal/it/reverse-bazi/)
- [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/)

[English](https://prcrecluse.github.io/fatepal/pillar-index/) · [简体中文](https://prcrecluse.github.io/fatepal/zh-cn/pillar-index/) · [繁體中文](https://prcrecluse.github.io/fatepal/zh-tw/pillar-index/) · [日本語](https://prcrecluse.github.io/fatepal/ja/pillar-index/) · [한국어](https://prcrecluse.github.io/fatepal/ko/pillar-index/) · [Bahasa Indonesia](https://prcrecluse.github.io/fatepal/id/pillar-index/) · [Tiếng Việt](https://prcrecluse.github.io/fatepal/vi/pillar-index/) · [Português (Brasil)](https://prcrecluse.github.io/fatepal/pt-br/pillar-index/) · [Español](https://prcrecluse.github.io/fatepal/es/pillar-index/) · [Français](https://prcrecluse.github.io/fatepal/fr/pillar-index/) · [Deutsch](https://prcrecluse.github.io/fatepal/de/pillar-index/) · [Italiano](https://prcrecluse.github.io/fatepal/it/pillar-index/)
