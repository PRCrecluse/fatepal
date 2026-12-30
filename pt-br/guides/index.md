# Uma certidão de Cuiabá marca 23h30. Qual horário usar no mapa?

FatePal Chart Lab 1.5.0 · Cuiabá · America/Cuiaba

O horário de 23h30 ocorreu duas vezes em Cuiabá em 16 de fevereiro de 2019. O ascendente passou de Escorpião a Sagitário sem mudar o pilar da hora.

[Resultados · JSON](https://prcrecluse.github.io/fatepal/pt-br/guides/example.json) · [Fonte do guia](https://github.com/PRCrecluse/fatepal/blob/main/README.pt-BR.md)

Imagine que a data seja **16 de fevereiro de 2019**. Em Cuiabá, o relógio marcou 23h30 duas vezes naquela noite. Se a certidão não informar a diferença em relação ao UTC, guarde as duas possibilidades. Neste exemplo, uma dá ascendente em Escorpião e a outra, em Sagitário.

O FatePal Chart Lab permite conferir como o mesmo registro entra nos cálculos do **BaZi (Quatro Pilares do Destino)**, do **Zi Wei Dou Shu** e da **astrologia ocidental**. A [tela de comparação](https://prcrecluse.github.io/fatepal/#case=FPX-049&lang=en) tem versões em inglês e em chinês simplificado e tradicional. O link abre outro caso de horário repetido, em Nova York.

[**Ferramentas MCP locais para BaZi, Zi Wei Dou Shu e astrologia ocidental**](https://prcrecluse.github.io/fatepal/pt-br/local-tools/) · [Baixar ZIP offline](https://github.com/PRCrecluse/fatepal/releases/download/local-guide-v1.0.0/FatePal-Local-Tools-1.0.0.zip) · [Esquemas de entrada](https://prcrecluse.github.io/fatepal/local-tools/tools.json)

[Testar o exemplo local](https://prcrecluse.github.io/fatepal/pt-br/local-tools/#region) · `node check.mjs --city cuiaba` · [Verificar os 18 exemplos](https://prcrecluse.github.io/fatepal/pt-br/local-tools/#start)

### Confira primeiro o relógio

Use Node.js 20 ou superior com dados de fuso horário e siga as [instruções de instalação](https://github.com/PRCrecluse/fatepal/blob/main/docs/places/README.md#run). Na pasta raiz do projeto, execute o comando abaixo.

```bash
node src/cli.mjs time 2019-02-16T23:30 America/Cuiaba
```

Quando `status` é `fold`, há mais de um instante possível. Em `candidates`, o campo `utc` mostra o instante e `offset` indica a diferença entre a hora local e o UTC. Aqui, as duas opções caem em **17 de fevereiro em UTC**. Mantenha o dia 16 na entrada do cálculo local.

### Compare as duas possibilidades

Escolhemos um ponto de teste em Cuiabá, a 15,6° S e 56,1° O. Usamos a hora civil (`solar: false`) e a virada do dia à meia-noite (`midnight: true`). O valor `female` fica fixo para o cálculo tradicional dos ciclos. Cole o bloco inteiro no Bash.

```bash
fatepal_cuiaba() {
  printf '{"date":"2019-02-16","time":"23:30","offset":%s,
    "latitude":-15.6,"longitude":-56.1,"gender":"female",
    "solar":false,"midnight":true}\n' "$1"
}
node src/cli.mjs compare <(fatepal_cuiaba -3) <(fatepal_cuiaba -4)
```

| O que conferir | Primeira ocorrência · `left` | Segunda ocorrência · `right` |
| --- | --- | --- |
| Diferença em relação ao UTC | −03:00 | −04:00 |
| Instante em UTC · `instant` | 02:30 | 03:30 |
| Pilar do dia · `day` | 甲申 | 甲申 |
| Pilar da hora · `hour` | 丙子 | 丙子 |
| Data usada para posicionar as estrelas no Zi Wei · `ziweiDate` | 16/02/2019 | 16/02/2019 |
| Longitude do ascendente · `ascendant` | 225,3764° | 241,3169° |
| Signo · `ascendantSign` | Escorpião (`Scorpio`) | Sagitário (`Sagittarius`) |

Confira se `changedInputs` contém apenas `offset`. O BaZi usa a mesma hora civil nos dois cálculos. Já o cálculo do ascendente usa o instante em UTC e as coordenadas. Em [São Paulo](https://github.com/PRCrecluse/fatepal/blob/main/docs/places/pt-br.md), na mesma data e hora local, as duas posições do ascendente ficam em Escorpião. Por isso, compare os graus mesmo quando o nome do signo se repete.

[Como o código trata cada relógio](https://github.com/PRCrecluse/fatepal/blob/main/src/engines.mjs) · [Campos da comparação](https://github.com/PRCrecluse/fatepal/blob/main/src/index.mjs) · [Outros exemplos de horários repetidos](https://github.com/PRCrecluse/fatepal/blob/main/docs/guide.md#fpx-049)

**[Qual das duas ocorrências de 01h30?](https://prcrecluse.github.io/fatepal/pt-br/datasets/#observations)** No exemplo FPW-003, o relógio volta uma hora em Nova York. Confira as duas linhas e use Python para identificar o horário UTC de cada uma. [Explorar as 31 tabelas de dez conjuntos de dados](https://prcrecluse.github.io/fatepal/pt-br/datasets/).

[**Como encontrar um mapa nas dez tabelas de origem?**](https://prcrecluse.github.io/fatepal/pt-br/case-rows/#FPX-025-B) Em FPX-025-B, os palácios remetem a `FPX-001-A` e as casas a `FPX-025-A`. Consulte a lista de apelidos de cada tabela para localizar as linhas.

[**Quando o pilar da hora no BaZi pode excluir uma opção no Zi Wei?**](https://prcrecluse.github.io/fatepal/pt-br/datasets/#mcp_checks) Com o Palácio da Vida em 丑, o do Corpo em 卯 e o pilar da hora 壬子, as duas opções permanecem quando os limites são desconhecidos ([FPH-646](https://prcrecluse.github.io/fatepal/pt-br/datasets/#FPH-646)) ou diferentes ([FPH-074](https://prcrecluse.github.io/fatepal/pt-br/datasets/#FPH-074)). Se os limites forem iguais ([FPH-360](https://prcrecluse.github.io/fatepal/pt-br/datasets/#FPH-360)), nenhuma delas é compatível. [Da solicitação ao mapa original](https://prcrecluse.github.io/fatepal/pt-br/datasets/#trace=FPX-025-A-2-swap-shared) · [Avaliar 858 solicitações](https://github.com/PRCrecluse/fatepal/releases/download/dataset-guide-v1.0.0/FatePal-Clock-Scoring-1.0.0.zip) · [Baixar os dez conjuntos](https://github.com/PRCrecluse/fatepal/releases/download/dataset-guide-v1.0.0/FatePal-HuggingFace-10-Datasets-and-Space.zip) · [SHA256SUMS](https://github.com/PRCrecluse/fatepal/releases/download/dataset-guide-v1.0.0/SHA256SUMS)

[**Nascer em uma hora que se repete muda meu mapa?**](https://prcrecluse.github.io/fatepal/pt-br/repeated-time/#repeat=FPX-050-0130-solar_00) Em 24 atrasos do relógio, 1.320 minutos se repetiram. Pela hora civil, o pilar da hora coincidiu em todos eles. Pela hora solar aparente, houve diferença em 624 minutos. Escolha um minuto para ler os capítulos correspondentes. [Método e dados](https://github.com/PRCrecluse/fatepal/blob/main/experiments/repeated-time/README.md) · [Pacote offline](https://github.com/PRCrecluse/fatepal/releases/download/repeated-time-v1.0.0/FatePal-Repeated-Time-1.0.0.zip)

**[Cada busca encontra 123 minutos. Quantos aparecem nas duas?](https://prcrecluse.github.io/fatepal/pt-br/datasets/#intervals)** Para 甲辰 丁卯 戊戌 庚申, tanto a busca pela hora civil quanto a busca pela hora solar aparente retornam 123 minutos. Como 112 aparecem nas duas, há 134 minutos distintos ao todo. 1900–2099 · 120° L · UTC+08:00 · Mudança de dia às 23:00 · Sem horário de verão.

## Como conferir as duas ocorrências das 23h30 pelo MCP local?

Baixe `FatePal-Local-MCP-1.5.0.zip` na [página da versão](https://github.com/PRCrecluse/fatepal/releases/tag/local-mcp-v1.5.0) e descompacte o arquivo. Na pasta extraída, rode os exemplos no Bash com `shasum` e Node.js 20 ou superior. A consulta de número 4 usa um horário repetido em Nova York.

```bash
shasum -a 256 -c SHA256SUMS
node fatepal-local.mjs --allow-local-inputs < requests.jsonl
```

Para repetir o teste de Cuiabá com [`local_chart` (guia em inglês)](https://prcrecluse.github.io/fatepal/local-mcp/), mantenha o dia 16 nos dois mapas. Acrescente `"timeZone":"America/Cuiaba"` a cada `input`. Com `offset` igual a `-3`, `zoneChecks.input.occurrence` vale `1`. Com `-4`, vale `2`. Guarde as duas possibilidades até encontrar outro registro que esclareça a hora.

No [exemplo de Zi Wei Dou Shu (em inglês)](https://prcrecluse.github.io/fatepal/ziwei-rules/#blade-at-noon), confira o identificador da regra. No mesmo mapa das 00h59, `blade-at-noon` dá `matched` e `horse-and-blade` dá `miss`. O sufixo 午宮式 identifica a primeira variante.

Os capítulos trazem o original em chinês e notas escritas separadamente em inglês. Verifique se o cliente MCP salva ou encaminha as consultas e os resultados.

## Dados e privacidade

O registro de Cuiabá é fictício e não faz parte da [base pública de comparações](https://github.com/PRCrecluse/fatepal/blob/main/data/README.md). O teste mostra o efeito das escolhas de cálculo. Ele não identifica qual ocorrência foi registrada nem comprova previsões. Depois da instalação, os comandos funcionam sem internet. Evite deixar dados pessoais no histórico do terminal ou em relatórios públicos.

Os colaboradores do FatePal criaram os testes e a comparação. Os motores de cálculo e as regras originais de interpretação vêm do OpenFate. O código usa a [licença MIT](https://github.com/PRCrecluse/fatepal/blob/main/LICENSE). A base [Chart Pairs](https://github.com/PRCrecluse/fatepal/blob/main/data/attribution.txt), o catálogo de regras e as interpretações adaptadas estão sob a licença [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/). Ao reutilizar esse material, mantenha os [créditos e as fontes](https://github.com/PRCrecluse/fatepal/blob/main/NOTICE.md), indique a licença e descreva as alterações.

## Por que o verificador pede para conferir a hora nas duas leituras?

Cole os quatro pilares no [verificador de entradas do FatePal](https://fatepal.ai/pt-br/developers/examples). As duas ocorrências das 23h30 em Cuiabá têm a mesma sequência, embora correspondam a instantes separados por uma hora.

```text
己亥 丙寅 甲申 丙子
```

Com o tronco do dia exibido, 甲, o verificador calcula 甲子 para a hora Zi. Neste exemplo, o dia continua sendo 甲申 até a meia-noite, mas o cálculo da hora já usa o tronco do dia seguinte a partir das 23h. Por isso a carta mostra 丙子. Compare [as duas regras de mudança de dia na hora Zi](https://fatepal.ai/pt-br/learn/calendar/zi-hour-rollover). O aviso aparece nas duas leituras e não permite escolher entre UTC−03 e UTC−04.

## Três cálculos para conferir no navegador

- [Encontrar datas pelos Quatro Pilares do BaZi, 1900–2099](https://prcrecluse.github.io/fatepal/pt-br/pillar-index/#qingming) A 120° L, pela hora solar aparente, 甲辰 丁卯 戊戌 庚申 corresponde a três minutos em 4 de abril de 2024 e a duas horas em 20 de março de 2084.
- [Buscar horários pelos quatro pilares](https://prcrecluse.github.io/fatepal/pt-br/reverse-bazi/) A 120° de longitude leste, com o relógio em UTC+08:00, todos os minutos das 09:00 às 10:59 de 15 de junho de 1995 produzem os mesmos quatro pilares. 09:37 é uma das possibilidades.
- [Examinar um palácio de Zi Wei Dou Shu](https://prcrecluse.github.io/fatepal/pt-br/palaces/) No mapa B de FPX-018, o palácio da Carreira não tem estrela principal. Wen Chang com Hua Ke continua ali. Tian Ji e Tian Liang ficam no palácio oposto.
- [Comparar sistemas de casas](https://prcrecluse.github.io/fatepal/pt-br/houses/) No exemplo de Taipé, a longitude de Vênus permanece a mesma. Vênus ocupa a casa 3 no sistema de signos inteiros e a casa 2 no de casas iguais a partir do Ascendente.

Em Cuiabá, o relógio marcou 23h30 duas vezes em 16 de fevereiro de 2019. Compare os dois instantes antes de escolher um mapa. No exemplo de astrologia ocidental, Mercúrio passa da casa 5 para a 4 por signos inteiros e permanece na 4 por casas iguais. Todos os dados são fictícios.

[FatePal.ai · Developer examples](https://fatepal.ai/en/developers/examples)

## Outros lugares

- [日本語 · 札幌](https://prcrecluse.github.io/fatepal/ja/guides/index.md)
- [한국어 · 부산](https://prcrecluse.github.io/fatepal/ko/guides/index.md)
- [Tiếng Việt · TP.HCM](https://prcrecluse.github.io/fatepal/vi/guides/index.md)
- [Bahasa Indonesia · Jakarta](https://prcrecluse.github.io/fatepal/id/guides/index.md)
- [Deutsch · Berlin](https://prcrecluse.github.io/fatepal/de/guides/index.md)
- [Español · Las Palmas](https://prcrecluse.github.io/fatepal/es/guides/index.md)
- [Français · Brest](https://prcrecluse.github.io/fatepal/fr/guides/index.md)
- [Italiano · Napoli](https://prcrecluse.github.io/fatepal/it/guides/index.md)
