# Se manca l’ora di nascita, posso inserire mezzanotte?

FatePal Chart Lab 1.5.0 · Napoli · Europe/Rome

Se manca l’ora, il pilastro dell’ora resta vuoto. Inserire mezzanotte aggiunge un dato e può cambiare la lettura delle relazioni.

[Risultati · JSON](https://prcrecluse.github.io/fatepal/it/guides/example.json) · [Sorgente della guida](https://github.com/PRCrecluse/fatepal/blob/main/README.it.md)

Supponiamo che di un atto di nascita di Napoli si legga solo la data, **2 marzo 2024**. Se inserisci `00:00`, il programma calcola un pilastro dell’ora e può perfino individuare una relazione tra i rami del giorno e dell’ora. Quella relazione dipenderebbe da un orario che hai scelto tu.

FatePal Chart Lab confronta **BaZi (Quattro Pilastri del Destino)**, **Zi Wei Dou Shu** e **astrologia occidentale**. L’interfaccia di confronto è disponibile in inglese e in cinese semplificato e tradizionale. Per questo esercizio usiamo il [comando dedicato alla lettura delle relazioni nel BaZi](https://github.com/PRCrecluse/fatepal/blob/main/src/relationship.mjs).

[**Strumenti MCP locali per BaZi, Zi Wei Dou Shu e astrologia occidentale**](https://prcrecluse.github.io/fatepal/it/local-tools/) · [Scarica lo ZIP](https://github.com/PRCrecluse/fatepal/releases/download/local-guide-v1.0.0/FatePal-Local-Tools-1.0.0.zip) · [Schemi di ingresso](https://prcrecluse.github.io/fatepal/local-tools/tools.json)

[Prova il caso locale](https://prcrecluse.github.io/fatepal/it/local-tools/#region) · `node check.mjs --city naples` · [Verifica i 18 esempi](https://prcrecluse.github.io/fatepal/it/local-tools/#start)

### Se conosci solo la data

Usa Node.js 20 o successivo con i dati dei fusi orari. Dopo aver [installato le dipendenze](https://github.com/PRCrecluse/fatepal/blob/main/docs/places/README.md#run) del ramo `main`, esegui questo comando dalla cartella principale del progetto.

```bash
printf '%s\n' '{"date":"2024-03-02","gender":"female"}' |
  node src/cli.mjs relationship -
```

Il comando accetta la data e il parametro `gender`, qui fissato a `female` per la regola tradizionale dei cicli. Restituisce `status: "unknown-hour"` e lascia `basis.pillars.hour` a `null`. Il ramo del giorno, 丑, si riferisce alla data fornita. Il programma non costruisce un tema completo.

### Se ritrovi un orario annotato a margine

Immagina ora di leggere **23:50**. Verifica il fuso di Napoli per quel giorno e prova due convenzioni per il cambio di data. Aggiungiamo la mezzanotte di inizio giornata per vedere l’effetto di un’ora inserita per convenzione. Incolla l’intero blocco in Bash.

```bash
node src/cli.mjs time 2024-03-02T23:50 Europe/Rome

fatepal_napoli() {
  printf '{"date":"2024-03-02","time":"%s","offset":1,
    "latitude":40.85,"longitude":14.27,"gender":"female",
    "solar":false,"midnight":%s}\n' "$1" "$2" |
    node src/cli.mjs relationship -
}
fatepal_napoli 00:00 true
fatepal_napoli 23:50 true
fatepal_napoli 23:50 false
```

Il comando `time` restituisce un solo istante, le 22:50 UTC del 2 marzo. Per tutti i calcoli usiamo l’ora civile (UTC+01:00) e un punto di prova a 40,85° N e 14,27° E.

| Ora civile | Inizio del giorno | Pilastro del giorno | Pilastro dell’ora | Regola · `rule.ruleId` |
| --- | --- | --- | --- | --- |
| 00:00 | Mezzanotte | 乙丑 | 丙子 | `day-hour-combination` |
| 23:50 | Mezzanotte | 乙丑 | 戊子 | `day-hour-combination` |
| 23:50 | 23:00 | 丙寅 | 戊子 | `day-hour-no-link` |

Per leggere `fourPillars` segui l’ordine anno, mese, giorno, ora. Nelle prime due righe cambia il primo carattere del pilastro dell’ora. I rami rimangono 丑 e 子, quindi la regola seleziona la stessa combinazione. Puoi verificarlo in `selected[0].roles`.

Nell’ultima riga `midnight: false` fa iniziare il nuovo giorno alle 23:00. Il ramo del giorno diventa 寅. La lista `selected` è vuota anche qui, come nel caso senza orario, ma `status` vale `available`. Il calcolo ha potuto esaminare i rami e non ha selezionato un legame diretto.

[Come verificare i riferimenti della lettura](https://github.com/PRCrecluse/fatepal/blob/main/docs/relationship-reading.md) · [A Roma, un minuto cambia il pilastro dell’ora](https://github.com/PRCrecluse/fatepal/blob/main/docs/places/it.md) · [Confronto interattivo FPX-001 in inglese](https://prcrecluse.github.io/fatepal/#case=FPX-001&lang=en)

**[Due scarti di 6,000° rientrano entrambi nel limite?](https://prcrecluse.github.io/fatepal/it/datasets/#transit_aspects)** Confronta i valori di Venere e Saturno prima di arrotondarli. Il codice Python legge le righe originali dei casi FPX-082-B e FPX-034-A. [Consulta 31 tabelle in dieci raccolte di dati](https://prcrecluse.github.io/fatepal/it/datasets/).

[**Come si risale da un tema alle dieci tabelle di origine?**](https://prcrecluse.github.io/fatepal/it/case-rows/#FPX-025-B) Per FPX-025-B i palazzi rimandano a `FPX-001-A` e le case a `FPX-025-A`. Consulta le due liste di alias per trovare le righe da citare.

[**Quando il pilastro dell’ora del BaZi permette di escludere una configurazione dello Zi Wei?**](https://prcrecluse.github.io/fatepal/it/datasets/#mcp_checks) Con il palazzo della Vita in 丑, quello del Corpo in 卯 e il pilastro dell’ora 壬子 restano due possibilità se i confini orari sono ignoti ([FPH-646](https://prcrecluse.github.io/fatepal/it/datasets/#FPH-646)) o diversi ([FPH-074](https://prcrecluse.github.io/fatepal/it/datasets/#FPH-074)). Se coincidono ([FPH-360](https://prcrecluse.github.io/fatepal/it/datasets/#FPH-360)), nessuna delle due è compatibile. [Dalla richiesta alla carta originale](https://prcrecluse.github.io/fatepal/it/datasets/#trace=FPX-025-A-2-swap-shared) · [Valuta 858 richieste](https://github.com/PRCrecluse/fatepal/releases/download/dataset-guide-v1.0.0/FatePal-Clock-Scoring-1.0.0.zip) · [Scarica tutte le dieci raccolte](https://github.com/PRCrecluse/fatepal/releases/download/dataset-guide-v1.0.0/FatePal-HuggingFace-10-Datasets-and-Space.zip) · [SHA256SUMS](https://github.com/PRCrecluse/fatepal/releases/download/dataset-guide-v1.0.0/SHA256SUMS)

[**Se l’ora di nascita si ripete, cambia il tema natale?**](https://prcrecluse.github.io/fatepal/it/repeated-time/#repeat=FPX-050-0130-solar_00) In 24 cambi d’ora si sono ripetuti 1.320 minuti. Con l’ora civile il pilastro dell’ora coincide in ogni coppia. Con il tempo solare vero cambia in 624 minuti. Scegli un minuto per leggere i capitoli corrispondenti. [Metodo e dati](https://github.com/PRCrecluse/fatepal/blob/main/experiments/repeated-time/README.md) · [Pacchetto offline](https://github.com/PRCrecluse/fatepal/releases/download/repeated-time-v1.0.0/FatePal-Repeated-Time-1.0.0.zip)

**[Entrambe le ricerche trovano 123 minuti. Quanti sono in comune?](https://prcrecluse.github.io/fatepal/it/datasets/#intervals)** Per 甲辰 丁卯 戊戌 庚申, sia la ricerca con l’ora civile sia quella con l’ora solare vera restituiscono 123 minuti. I minuti in comune sono 112. Eliminando i duplicati restano 134 minuti distinti. 1900–2099 · 120° E · UTC+08:00 · Cambio di giorno alle 23:00 · Senza ora legale.

## Come distinguo un dato mancante da una regola non soddisfatta?

Scarica `FatePal-Local-MCP-1.5.0.zip` dalla [pagina della versione](https://github.com/PRCrecluse/fatepal/releases/tag/local-mcp-v1.5.0) ed estrai i file. Apri Bash nella cartella estratta e prova gli esempi con `shasum` e Node.js 20 o successivo.

```bash
shasum -a 256 -c SHA256SUMS
node fatepal-local.mjs --allow-local-inputs < requests.jsonl
```

Nella risposta 12 il [server MCP locale (guida in inglese)](https://prcrecluse.github.io/fatepal/local-mcp/) restituisce `unknown-hour`. Per ripetere la prova di Napoli con `local_relationship`, passa solo `{"date":"2024-03-02","gender":"female"}` nel campo `input`. Lascia fuori l’ora finché non trovi un riscontro nell’atto.

Per le regole dello **Zi Wei Dou Shu** guarda `result.status`. Nella risposta 9, per `water-stars` mancano informazioni su come sono andati i singoli anni (`needs-input`). Evita di dedurle dal tema. Nella [verifica di `lights-emperor` (in inglese)](https://prcrecluse.github.io/fatepal/ziwei-rules/#lights-emperor) la regola si può valutare. I due requisiti sono soddisfatti in momenti diversi e ciascun tema dà `miss`.

I capitoli offrono il testo originale cinese e note scritte separatamente in inglese. Controlla se il client MCP salva o inoltra richieste e risultati.

## Limiti, dati e attribuzione

I dati dell’esempio di Napoli sono fittizi. Le regole descrivono rapporti tra elementi di un singolo tema. Non stabiliscono la compatibilità tra persone e non dimostrano la validità di previsioni. Dopo l’installazione puoi lavorare senza rete. Evita di lasciare dati personali nella cronologia della shell o di allegare un resoconto privato a una segnalazione pubblica.

Il confronto e gli esempi sono opera di chi ha contribuito a FatePal. I motori e le regole di lettura originali provengono da OpenFate. Il codice è distribuito con [licenza MIT](https://github.com/PRCrecluse/fatepal/blob/main/LICENSE). I dati di [Chart Pairs](https://github.com/PRCrecluse/fatepal/blob/main/data/attribution.txt), il catalogo delle regole e i testi adattati sono soggetti alla [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/). Se li riutilizzi, conserva le [attribuzioni](https://github.com/PRCrecluse/fatepal/blob/main/NOTICE.md), indica la licenza e segnala le modifiche.

## Come si controlla l’ora senza confondere mezzanotte con un dato mancante?

Se l’ora di nascita a Napoli è ignota, lascia il campo vuoto. Per provare il caso distinto delle 23:50, con cambio di giorno a mezzanotte, incolla i quattro pilastri nello [strumento di verifica di FatePal](https://fatepal.ai/it/developers/examples).

```text
甲辰 丙寅 乙丑 戊子
```

Dal tronco del giorno 乙 lo strumento ricava 丙子. Il calcolo della carta usa già il tronco del giorno successivo per l’ora e restituisce 戊子. Prova a sostituire solo 乙丑 con 丙寅, come nel caso con cambio di giorno alle 23:00. Ora la verifica conferma 戊子. [Confronta le due convenzioni per l’ora Zi](https://fatepal.ai/it/learn/calendar/zi-hour-rollover) prima di correggere il dato.

## Tre calcoli da verificare nel browser

- [Ricerca inversa dei Quattro Pilastri BaZi, 1900–2099](https://prcrecluse.github.io/fatepal/it/pillar-index/#qingming) A 120° Est, con l’ora solare vera, 甲辰 丁卯 戊戌 庚申 corrisponde a tre minuti il 4 aprile 2024 e a due ore il 20 marzo 2084.
- [Risali agli orari compatibili con i quattro pilastri](https://prcrecluse.github.io/fatepal/it/reverse-bazi/) Il 15 giugno 1995, a 120° di longitudine est e con il fuso UTC+08:00, ogni minuto dalle 09:00 alle 10:59 dà gli stessi quattro pilastri. Le 09:37 sono una delle 120 possibilità.
- [Esamina un palazzo dello Zi Wei Dou Shu](https://prcrecluse.github.io/fatepal/it/palaces/) Nel tema B di FPX-018, il palazzo della Carriera non ha stelle principali. Wen Chang con Hua Ke si trova comunque in quel palazzo. Tian Ji e Tian Liang sono nel palazzo opposto.
- [Confronta due sistemi di case](https://prcrecluse.github.io/fatepal/it/houses/) Nell’esempio di Taipei, la longitudine di Venere resta invariata. Venere si trova in casa 3 con il sistema a segno intero e in casa 2 con le case uguali a partire dall’Ascendente.

A Napoli, conoscere soltanto la data basta per assegnare una casa alla Luna? Confronta le ipotesi delle 00:00 e delle 23:50. Se manca l’orario, lascia aperta la domanda invece di usare la mezzanotte come valore predefinito. I dati di nascita sono di fantasia.

[FatePal.ai · Developer examples](https://fatepal.ai/en/developers/examples)

## Altre località

- [日本語 · 札幌](https://prcrecluse.github.io/fatepal/ja/guides/index.md)
- [한국어 · 부산](https://prcrecluse.github.io/fatepal/ko/guides/index.md)
- [Tiếng Việt · TP.HCM](https://prcrecluse.github.io/fatepal/vi/guides/index.md)
- [Bahasa Indonesia · Jakarta](https://prcrecluse.github.io/fatepal/id/guides/index.md)
- [Deutsch · Berlin](https://prcrecluse.github.io/fatepal/de/guides/index.md)
- [Português (Brasil) · Cuiabá](https://prcrecluse.github.io/fatepal/pt-br/guides/index.md)
- [Español · Las Palmas](https://prcrecluse.github.io/fatepal/es/guides/index.md)
- [Français · Brest](https://prcrecluse.github.io/fatepal/fr/guides/index.md)
