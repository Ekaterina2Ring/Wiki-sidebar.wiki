# Grids
## Agent State

1. AgentStateDetailSnapshot tabulka obsahuje wrapup state az po jeho ukonceni - Ok, at si switchnout ukladani do ty standard
1. ContactWrapupData tabulka obsahuje wrapup data pouze, pokud byl vybran wrapup reason - Ok, ted se resit nebude, dokud si nekdo nebude stezovat

## Dialer Statistics

1. Ukazuje pouze Queues, pro ktera existuji data - Poresi se, voice only queues

## Campaign Statistics

1. Ukazuje pouze Campaigns, pro ktera existuji data - Poresi se

## Team State

1. Ukazuje pouze Teams, pro ktere existuji data - Poresi se

## Text Agent State

1. Pokud neni reason code, tak se posila `String.Empty` misto `null` - Poresi se
1. Pokud se agentovi prida prvni text queue, tak se zobrazi az po zmene stavu - Ok, at si switchnou stav
1. Lze filterovat podle voice queues - Ok, at si filterujou spravne
1. `StateSince` a tim padem `Duration` ukazuje spatne (DW bug?) - Prozkoumat / poresit s DW, ale stejnak se da na false v manifestu

## Text Agent Statistics
1. Lze filterovat podle voice queues - Ok, at si filterujou spravne

# Demo
Ted nebude simulace textovych dat, v budoucnu mozna