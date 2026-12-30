# Da quali dati nasce un tema? · FatePal

Scegli A o B in una coppia di casi simulati. Segui lo stesso dato nel BaZi, nello Zi Wei Dou Shu e nell’astrologia occidentale per citare le righe esatte dei file Parquet.

[Righe di origine](https://prcrecluse.github.io/fatepal/it/case-rows/) · [Guida ai dataset](https://prcrecluse.github.io/fatepal/it/datasets/) · [JSON](https://prcrecluse.github.io/fatepal/case-rows/index.json) · [CSV](https://prcrecluse.github.io/fatepal/case-rows/rows.csv)

## Dieci tabelle di origine · FPX-025-B

Per gli ingressi usa l’ID della coppia e il lato, per i tempi l’ID completo con il lato. Cerca in aliases separatamente nelle tabelle dei palazzi e delle case. Unisci risultati e definizioni tramite system e rule.

Gli intervalli comprendono entrambi gli estremi. Le posizioni in Python partono da 0 e la guida numera le righe da 1.

[FPX-025-B](https://prcrecluse.github.io/fatepal/it/case-rows/#FPX-025-B) · [Apri il tema (en)](https://prcrecluse.github.io/fatepal/#case=FPX-025&lang=en&side=B) · [Dettagli temporali (en)](https://prcrecluse.github.io/fatepal/timing-data/#FPX-025-B/cycle)

Ora locale · 2024-02-29 01:04 UTC+08:00 · 2024-02-28T17:04:00Z

Ora del BaZi · 2024-02-29T00:31:26 · 甲辰 丙寅 癸亥 壬子

| Parquet | Campi di ricerca | Posizione da 0 | Riga da 1 |
|---|---|---|---|
| [pairs](https://prcrecluse.github.io/fatepal/it/datasets/#pairs) | FPX-025 | 24 | 25 |
| [inputs](https://prcrecluse.github.io/fatepal/it/datasets/#inputs) | FPX-025 · b | 49 | 50 |
| [rules](https://prcrecluse.github.io/fatepal/it/datasets/#rules) | system + rule | 0–146 | 1–147 |
| [evaluations](https://prcrecluse.github.io/fatepal/it/datasets/#evaluations) | FPX-025 · b | 7203–7349 | 7204–7350 |
| [endpoints](https://prcrecluse.github.io/fatepal/it/datasets/#endpoints) | FPX-025-B | 49 | 50 |
| [birth_seconds](https://prcrecluse.github.io/fatepal/it/datasets/#birth_seconds) | FPX-025-B | 2940–2999 | 2941–3000 |
| [ziwei_layers](https://prcrecluse.github.io/fatepal/it/datasets/#ziwei_layers) | FPX-025-B | 980–999 | 981–1000 |
| [transit_aspects](https://prcrecluse.github.io/fatepal/it/datasets/#transit_aspects) | FPX-025-B | 5880–5999 | 5881–6000 |
| [ziwei_borrowing](https://prcrecluse.github.io/fatepal/it/datasets/#ziwei_borrowing) | FPX-001-A | 0–11 | 1–12 |
| [house_placements](https://prcrecluse.github.io/fatepal/it/datasets/#house_placements) | FPX-025-A | 240–249 | 241–250 |

## Quattro esempi da esaminare

### Perché un solo caso ha due identificativi di tema?

Cerca FPX-025-B nella lista aliases di ogni tabella. Quella dei palazzi usa FPX-001-A alle posizioni 0–11. Quella delle case usa FPX-025-A alle posizioni 240–249. Solo 88 dei 336 dati in ingresso coincidono direttamente con chart_id in entrambe le tabelle. Espandendo le liste di alias separatamente si ritrovano tutti e 336.

[FPX-025-B](https://prcrecluse.github.io/fatepal/it/case-rows/#FPX-025-B)

### Due riepiloghi identici possono nascondere spostamenti delle stelle?

In FPX-022, anticipare il cambio di giorno da mezzanotte alle 23 porta la data dello Zi Wei dal 4 al 5 ottobre 2020. I riepiloghi temporali mostrano le stesse stelle principali. Quattro stelle ausiliarie si spostano, coinvolgendo sette palazzi. Per esempio, 恩光 passa da 僕役 alla posizione 504 a 遷移 alla 517. I riepiloghi distinguono 124 temi, la tabella dei palazzi ne distingue 125.

[FPX-022-B](https://prcrecluse.github.io/fatepal/it/case-rows/#FPX-022-B)

### Quale orologio è avanti di un secondo?

L’ora registrata per FPX-026-B è 03:04. Alla posizione 51 di inputs, il BaZi usa 02:57:15 e lo Zi Wei 02:57:16. Il valore 1 in clock_delta_seconds misura la differenza fra questi due orologi. Lo stesso scarto compare per 11 dati in ingresso.

[FPX-026-B](https://prcrecluse.github.io/fatepal/it/case-rows/#FPX-026-B)

### Un inizio di ciclo mancante vale zero?

Il 7 novembre 2021 a New York l’orologio ha segnato due volte le 01:30. In FPX-049, sia alle 05:30 sia alle 06:30 UTC, i calcoli divergono sul pilastro del mese, 戊戌 oppure 己亥. Lascia vuoto l’inizio del ciclo. I quattro dati in ingresso di FPX-049 e FPX-053 producono 240 righe senza risultato in birth_seconds.

[FPX-049-B](https://prcrecluse.github.io/fatepal/it/case-rows/#FPX-049-B)

## Ripetere la ricerca sul computer

Estrai il kit e installa PyArrow. Metti i quattro ZIP originali in archives ed esegui i comandi nella cartella principale del kit. Puoi anche indicare con --data la cartella che contiene i set di dati estratti.

[Kit offline](https://github.com/PRCrecluse/fatepal/releases/download/case-rows-v1.0.0/FatePal-Case-Rows-1.0.0.zip) · [Python](https://github.com/PRCrecluse/fatepal/tree/case-rows-v1.0.0/huggingface/case-rows)

```sh
python case_rows.py --archives archives --endpoint FPX-025-B
python case_rows.py --archives archives --endpoint FPX-025-B --table ziwei_borrowing --row 0
python audit_rows.py --archives archives index.json
```

- [FatePal Chart Pairs](https://github.com/PRCrecluse/fatepal/releases/download/v1.5.0/FatePal-HuggingFace.zip) · v1.5.0 · SHA-256 79ec0521a9775684b96808d72e43637c6577b60f5a3678ec0c2d944d86a28669
- [FatePal Rule Evidence](https://github.com/PRCrecluse/fatepal/releases/download/v1.5.0/FatePal-Rule-Evidence.zip) · v1.5.0 · SHA-256 9290cdb2321cc654b27e20a1e485e9806e69af76bcc9870156e4c4000d141640
- [FatePal Timing](https://github.com/PRCrecluse/fatepal/releases/download/timing-data-v1.0.0/FatePal-Timing.zip) · timing-data-v1.0.0 · SHA-256 f0680174e0b38f2bfcfe59cdc4c435edc369b92a8ff0c5adf6be48c758d28684
- [FatePal Chart Studies](https://github.com/PRCrecluse/fatepal/releases/download/reports-v1.0.0/FatePal-Chart-Studies.zip) · reports-v1.0.0 · SHA-256 fcc9b5263932eaec1fc22901eb5a36511ca3973ecda41978a76bc0291aab315b

Prima di eseguire uno script, verifica l’integrità dell’archivio con SHA256SUMS. Leggi gli avvisi sui materiali di terze parti.

## Fonte e riutilizzo

Le 168 coppie condividono definizioni e righe dei temi. Le dieci tabelle contengono 121.959 righe di origine citate 174.384 volte contando i riutilizzi. Gli esempi simulati verificano i calcoli e non dimostrano l’accuratezza delle previsioni.

I collaboratori di FatePal hanno preparato i confronti a partire dalle fonti indicate. Il software usa la licenza MIT e le tabelle derivate usano CC BY 4.0.

FatePal · OpenFate Engineering · OpenFate · SylarLong & iztro contributors · 6tail · Donald Cross

[NOTICE](https://github.com/PRCrecluse/fatepal/blob/case-rows-v1.0.0/huggingface/case-rows/NOTICE.md) · [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/) · [GitHub](https://github.com/PRCrecluse/fatepal)

- [English · Source rows](https://prcrecluse.github.io/fatepal/case-rows/index.md)
- [简体中文 · 原始行号](https://prcrecluse.github.io/fatepal/zh-cn/case-rows/index.md)
- [繁體中文 · 原始列號](https://prcrecluse.github.io/fatepal/zh-tw/case-rows/index.md)
- [日本語 · 元データの行](https://prcrecluse.github.io/fatepal/ja/case-rows/index.md)
- [한국어 · 원본 행 찾기](https://prcrecluse.github.io/fatepal/ko/case-rows/index.md)
- [Tiếng Việt · Dòng dữ liệu gốc](https://prcrecluse.github.io/fatepal/vi/case-rows/index.md)
- [Bahasa Indonesia · Baris sumber](https://prcrecluse.github.io/fatepal/id/case-rows/index.md)
- [Deutsch · Quellzeilen](https://prcrecluse.github.io/fatepal/de/case-rows/index.md)
- [Português (Brasil) · Linhas de origem](https://prcrecluse.github.io/fatepal/pt-br/case-rows/index.md)
- [Español · Filas de origen](https://prcrecluse.github.io/fatepal/es/case-rows/index.md)
- [Français · Lignes sources](https://prcrecluse.github.io/fatepal/fr/case-rows/index.md)
- [Italiano · Righe di origine](https://prcrecluse.github.io/fatepal/it/case-rows/index.md)
