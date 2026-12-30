# De onde vêm os dados de um mapa? · FatePal

Escolha A ou B em um par de exemplos simulados. Acompanhe a mesma entrada no BaZi, no Zi Wei Dou Shu e na astrologia ocidental e cite as linhas exatas dos arquivos Parquet.

[Linhas de origem](https://prcrecluse.github.io/fatepal/pt-br/case-rows/) · [Guia dos conjuntos de dados](https://prcrecluse.github.io/fatepal/pt-br/datasets/) · [JSON](https://prcrecluse.github.io/fatepal/case-rows/index.json) · [CSV](https://prcrecluse.github.io/fatepal/case-rows/rows.csv)

## Dez tabelas de origem · FPX-025-B

Para as entradas, use o ID do par e o lado. Para os horários, use o ID completo com o lado. Consulte aliases em cada tabela de palácios e casas separadamente. Una resultados e definições por system e rule.

Os intervalos incluem as duas pontas. No Python, as posições começam em 0. O guia dos conjuntos de dados numera as linhas a partir de 1.

[FPX-025-B](https://prcrecluse.github.io/fatepal/pt-br/case-rows/#FPX-025-B) · [Abrir mapa (en)](https://prcrecluse.github.io/fatepal/#case=FPX-025&lang=en&side=B) · [Ver detalhes de tempo (en)](https://prcrecluse.github.io/fatepal/timing-data/#FPX-025-B/cycle)

Hora local · 2024-02-29 01:04 UTC+08:00 · 2024-02-28T17:04:00Z

Hora do BaZi · 2024-02-29T00:31:26 · 甲辰 丙寅 癸亥 壬子

| Parquet | Campos de busca | Posição a partir de 0 | Linha a partir de 1 |
|---|---|---|---|
| [pairs](https://prcrecluse.github.io/fatepal/pt-br/datasets/#pairs) | FPX-025 | 24 | 25 |
| [inputs](https://prcrecluse.github.io/fatepal/pt-br/datasets/#inputs) | FPX-025 · b | 49 | 50 |
| [rules](https://prcrecluse.github.io/fatepal/pt-br/datasets/#rules) | system + rule | 0–146 | 1–147 |
| [evaluations](https://prcrecluse.github.io/fatepal/pt-br/datasets/#evaluations) | FPX-025 · b | 7203–7349 | 7204–7350 |
| [endpoints](https://prcrecluse.github.io/fatepal/pt-br/datasets/#endpoints) | FPX-025-B | 49 | 50 |
| [birth_seconds](https://prcrecluse.github.io/fatepal/pt-br/datasets/#birth_seconds) | FPX-025-B | 2940–2999 | 2941–3000 |
| [ziwei_layers](https://prcrecluse.github.io/fatepal/pt-br/datasets/#ziwei_layers) | FPX-025-B | 980–999 | 981–1000 |
| [transit_aspects](https://prcrecluse.github.io/fatepal/pt-br/datasets/#transit_aspects) | FPX-025-B | 5880–5999 | 5881–6000 |
| [ziwei_borrowing](https://prcrecluse.github.io/fatepal/pt-br/datasets/#ziwei_borrowing) | FPX-001-A | 0–11 | 1–12 |
| [house_placements](https://prcrecluse.github.io/fatepal/pt-br/datasets/#house_placements) | FPX-025-A | 240–249 | 241–250 |

## Quatro casos que merecem atenção

### Por que uma entrada tem dois IDs de mapa?

Procure FPX-025-B na lista aliases de cada tabela. A de palácios usa FPX-001-A nas posições 0–11. A de casas usa FPX-025-A nas posições 240–249. Só 88 das 336 entradas coincidem diretamente com chart_id nas duas tabelas. Ao expandir cada lista de apelidos em separado, encontramos as 336.

[FPX-025-B](https://prcrecluse.github.io/fatepal/pt-br/case-rows/#FPX-025-B)

### Resumos iguais podem esconder uma mudança nas estrelas?

Em FPX-022, mudar a virada do dia da meia-noite para as 23h leva a data do Zi Wei de 4 para 5 de outubro de 2020. Os resumos de tempo mostram as mesmas estrelas principais. Quatro estrelas auxiliares mudam de lugar, afetando sete palácios. Por exemplo, 恩光 sai de 僕役 na posição 504 e passa para 遷移 na 517. Os resumos distinguem 124 mapas e a tabela de palácios distingue 125.

[FPX-022-B](https://prcrecluse.github.io/fatepal/pt-br/case-rows/#FPX-022-B)

### Qual relógio está um segundo à frente?

O horário registrado em FPX-026-B é 03:04. Na posição 51 de inputs, o BaZi usa 02:57:15 e o Zi Wei usa 02:57:16. O valor 1 de clock_delta_seconds mede a diferença entre esses dois relógios. Há 11 entradas com essa diferença.

[FPX-026-B](https://prcrecluse.github.io/fatepal/pt-br/case-rows/#FPX-026-B)

### O início de ciclo em branco vale zero?

Em 7 de novembro de 2021, a hora 01:30 ocorreu duas vezes em Nova York. Em FPX-049, tanto às 05:30 quanto às 06:30 UTC há divergência no pilar do mês entre 戊戌 e 己亥. Mantenha o início do ciclo em branco. As quatro entradas de FPX-049 e FPX-053 somam 240 registros sem resultado em birth_seconds.

[FPX-049-B](https://prcrecluse.github.io/fatepal/pt-br/case-rows/#FPX-049-B)

## Reproduzir no computador

Descompacte o kit e instale o PyArrow. Coloque os quatro arquivos ZIP originais em archives e execute os comandos na pasta principal do kit. Você também pode indicar com --data a pasta que contém os conjuntos de dados extraídos.

[Kit para uso offline](https://github.com/PRCrecluse/fatepal/releases/download/case-rows-v1.0.0/FatePal-Case-Rows-1.0.0.zip) · [Python](https://github.com/PRCrecluse/fatepal/tree/case-rows-v1.0.0/huggingface/case-rows)

```sh
python case_rows.py --archives archives --endpoint FPX-025-B
python case_rows.py --archives archives --endpoint FPX-025-B --table ziwei_borrowing --row 0
python audit_rows.py --archives archives index.json
```

- [FatePal Chart Pairs](https://github.com/PRCrecluse/fatepal/releases/download/v1.5.0/FatePal-HuggingFace.zip) · v1.5.0 · SHA-256 79ec0521a9775684b96808d72e43637c6577b60f5a3678ec0c2d944d86a28669
- [FatePal Rule Evidence](https://github.com/PRCrecluse/fatepal/releases/download/v1.5.0/FatePal-Rule-Evidence.zip) · v1.5.0 · SHA-256 9290cdb2321cc654b27e20a1e485e9806e69af76bcc9870156e4c4000d141640
- [FatePal Timing](https://github.com/PRCrecluse/fatepal/releases/download/timing-data-v1.0.0/FatePal-Timing.zip) · timing-data-v1.0.0 · SHA-256 f0680174e0b38f2bfcfe59cdc4c435edc369b92a8ff0c5adf6be48c758d28684
- [FatePal Chart Studies](https://github.com/PRCrecluse/fatepal/releases/download/reports-v1.0.0/FatePal-Chart-Studies.zip) · reports-v1.0.0 · SHA-256 fcc9b5263932eaec1fc22901eb5a36511ca3973ecda41978a76bc0291aab315b

Antes de executar um script, verifique a integridade do arquivo com SHA256SUMS. Leia os avisos sobre materiais de terceiros.

## Fonte e reutilização

Os 168 pares compartilham regras e linhas de mapas. As dez tabelas têm 121.959 linhas de origem e 174.384 referências, contando as reutilizações. Os exemplos simulados servem para verificar cálculos e não comprovam a precisão de previsões.

A equipe de colaboradores do FatePal compilou as comparações a partir das fontes indicadas. O software usa a licença MIT e as tabelas derivadas usam CC BY 4.0.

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
