Summary z testovani z 4.4.2022. Data jsou v repository #37184

# Agent / Task States
Cisco ocividne nema rado konzistenci... Je pravda, ze sjednotili Agent stavy (i kdyz by to mohli jeste trochu vylepsit nebo vysvetlit, proc to tak je), ale Task stavy jsou docela divoke.

## Agent
Vsechny stavy, co jsou v API, tak chodi aj ve Webhookach, jak se ocekava. Nepekne je, ze Webhooky maji extra stavy a technicky to nejsou Agent / Channel stavy, ale Task stavy (viz. API (GraphQL)).
- API (Agent Activities)
    - idle
    - available
    - ringing
    - not-responding
    - connected
    - wrapup
    - logged-out
- Webhook
    - idle
    - available
    - ringing
    - not-responding
    - connected
    - on-hold
    - hold-done
    - consulting
    - consult-done
    - conferencing
    - wrapup
    - logged-out

## Task
API (Tasks) je uplne mimo... API (GraphQL), ktery se momentalne pouziva k inicializaci dat, odpovida +- Webhook stavum, ktery se interne pouzivaji, ale maji par stavu navic, ktery by bylo dobre mit ve Webhookach. Tyhle extra stavy, se daji zjistit joinutim Task a Agent webhooku, ale toto neni moc pekne.

Co je asi nejvic problematicke je, ze pokud se ukonci Consult nebo Transfer, tak z Webhooku chodi `ended` a neda se z nej poznat, co presne se ukoncilo (i.e. Consult / Transfer nebo actual Task).
- API (Tasks)
    - treatment
    - created
    - queued
    - offered
    - assigned
    - abandoned
    - completed
- API (GraphQL)
    - ivr-connected
    - parked
    - connect
    - connected
    - on-hold
    - consulting
    - conferencing
    - ended
- Webhook
    - new
    - parked
    - connect
    - connected
    - ended

# RONA
Pokud dojde k RONA stavu na agentovi, tak se stane nasledujici:
- Agentovi se zmeni stav na `not-responding` pro channel, v ramci ktereho doslo k RONA
- Agentovi se zmeni stav na `idle` s idle code `RONA` pro vsechny ostatni channels

Toto je problematicke, protoze Agent States neresi channels a pracuje se pouze s poslednim eventem, ale API ani Webhook nezarucuje poradi eventu.

Note: Workaround done here: #37168

# Agent Connected
Agent Webhook se stavem `connected` nechodi, pokud nastane nasledujici situace:
1. Vznikne Task
1. Task je offered agentovi
1. Agent dostane RONA stav
1. Task se vrati do Queue
1. Agent se vrati do `available` stavu
1. Ten samy Task je offered stejnemu agentovi
1. Agent prijme Task

Note: Toto se stava pouze u `telephony` channelu, i.e. Voice Tasku.

# Team Change
Pokud si Agent zmeni tym, tak se stane nasledujici:
- Agent se odloguje, i.e. zmeni se mu stav na `logged-out`
- Agent se zaloguje, i.e. zmeni se mu stav na `idle` s isLogout property na `true`

Note: Toto neni uplne issue, ale bylo by nice, kdyby v `login` Webhooku chodil nazev agentova tymu, aby se nemusel tahat z API (Agent Statistics).

# Destination
Jak Webhooky, tak API do tohodle fieldu ukladaji jmeno channelu (neplest s channel type) v pripadne Chatu a telefoni cislo entry pointu, pokud se jedna o Voice. Ale Webhooky to prepisuji Agent DN (telefoni cislo agenta, ktere se vyplnuje pri prihlaseni), pokud jakmile je Task prirazeny agentovi, i.e. od `offered` stavu.

# Owner
Tento field se pouziva v API a mel by rikat, kteremu agentovi je Task prirazeny. Task Webhook zadny takovy field nema a je treba pouzit Agent Webhook, aby se zjistilo, jakemu agentovi je task prirazeny.

API (Tasks) tento field naplnuje pri `connected` stavu.

API (GraphQL) tento field naplnuje pri `offered` stavu, ale nevynulluje ho, pokud se Task vrati do Queue (RONA).

# Task Transfer
Pri transferu tasku, Task Webhook obsahuje queueId a destination properties `string[]` misto `string`. Toto se nedeje pri zadnym jinym Task eventu (alespon z tech, co se testovali), ani pri conferenci.

Note: Tohle je pouze Task Webhook issue. API (Tasks) a API (GraphQL) tuhle issue nemaji.

# Task Consult / Conference
Pokud se pouzivaji Task Webhooky, tak existuji nasledujici problemy s Consult / Conference scenarem:
- Pri vytvoreni Consultu neni poznat, ze se jedna o Consult, protoze Task Webhook ma limitovane stavy a prijde `task:connect`. Agent Webhook je treba k rozeznani, ze jde o Consult.
- Pri ukonceni Consultu neni poznat, ze se jedno o Consult, protoze Task Webhook ma limitovane stavy a prijde `task:ended`. Agent Webhook je treba k rozeznani, ze jde o Consult End a ne Task End.
- Vytvoreni Conference nevyvola Task Webhook, i kdyz API (GraphQL) ma stav `conferencing`. Chat Conference vyvola Task Webhook, ale to je proto, ze u Chatu se automaticky na pozadi udela nejdriv Consult a pak okamzite Conference.
- Pri transferu Voice Tasku z Conference neni z Task Webhooku poznat, co se stalo a je treba Agent Webhooku. Transfer vyvola `task:connected`, ale predchozi stav byl tez `task:connected`, ktery byl vyvolany prijmutim Consultu.

Note: API tohle ma poreseny a zobrazuje dobry stav, i kdyz API (Tasks) tyto stavy nerozlisuje a zobrazuje je jako `assigned`.

# Task State Change Time
API (Tasks) a API (GraphQL) obsahuje pouze jeden record pro Task, ktery se updatuje a neexistuje zadny idealni field, ktery by rikal, kdy se Task dostal do current stavu. API (Tasks) ma `lastUpdatedTime` field, ale tam je problem, ze se jedna o cas, kdy se record updatoval (i.e. ne, kdy se updatoval stav). API (GraphQL) nema zadny field a momentalne se musi pouzit `createdTime` a pricist vsechny duration fieldy, e.g. `queueDuration`, `ringingDuration`, etc., coz nemusi byt presne.
