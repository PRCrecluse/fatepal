# São Paulo teve duas vezes o mesmo horário de 23h30?

[Exemplos por local](README.md) · [Ferramentas em português](https://fatepal.ai/pt-br/tools) · [Código do exemplo](../../examples/places.mjs)

**Sim. Em 16 de fevereiro de 2019, 23h30 em São Paulo pode indicar dois instantes com uma hora de diferença.** No [fim do horário de verão](https://www.timeanddate.com/time/change/brazil/sao-paulo?year=2019), o relógio voltou da meia-noite para as 23h do dia anterior. A data e a hora escritas no registro, sozinhas, deixam essa dúvida.

## O que muda no mapa?

O exemplo usa a zona `America/Sao_Paulo`, latitude 23,5505° S e longitude 46,6333° O. Mantemos a hora civil e a mudança do dia à meia-noite. Alteramos apenas a diferença em relação ao UTC.

| Campo | A · UTC−02:00 | B · UTC−03:00 |
| --- | --- | --- |
| Hora em São Paulo | 16/02 às 23h30 | 16/02 às 23h30 |
| Hora em UTC | 17/02 às 01h30 | 17/02 às 02h30 |
| Ascendente | 221,9536° | 238,9635° |
| Signo ascendente | Escorpião | Escorpião |
| Pilar da hora | 丙子 | 丙子 |

Os dois valores ficam entre 210° e 240°. O grau do Ascendente muda, mas o signo permanece o mesmo. Nos quatro pilares, o dia continua sendo 甲申. O primeiro caractere identifica o [Mestre do Dia](https://fatepal.ai/pt-br/explore/day-master).

## Como conferir

Siga as [instruções de instalação](README.md#run) e execute os comandos na pasta do projeto.

```sh
node src/cli.mjs time 2019-02-16T23:30 America/Sao_Paulo
node examples/places.mjs pt-br
```

O primeiro comando retorna `fold` e duas opções. O segundo compara os mapas. Se o documento original não indicar qual ocorrência foi registrada, conserve as duas hipóteses. Veja também [o exemplo de Madri](es.md), em que o signo muda.

Os horários são sintéticos e servem para testar o cálculo. Não permitem descobrir a hora real de nascimento nem comprovar previsões. [Fontes e licenças](../../NOTICE.md)
