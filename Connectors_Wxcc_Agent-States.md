Momentalne (2/24/2022) existuje nekolik problemu s Agent States statistikama...

# Reason Codes
1. Cisco uklada info do vice fieldu. Pro `Idle` state (Not Ready), se info uklada do `idleCode` a `idleCodeName` fieldu, kde prvni je GUID a druhe user-friendly description. Pro `Logged Out` state, se info uklada do `reason` fieldu (v Cisco docs je nic nerikaji description a je mozne, ze tenhle field bude mit value, kdyz bude agent forcenut do stavu supervisorem - treba vyzkouset).
2. Pri `agent:login` a `agent:state_change` webhook eventech, nam Cisco posle pouze `idleCodeId`, coz odpovida `idleCode` z Rest API, ale nemame mapu GUID-Description.
3. Pri `agent:logout` webhook eventu, nam Cisco posle `loggedOutBy`, ktery vypada na prvni pohled, ze odpovida `reason` z Rest API, ale pri manualnim odhlaseni z webhooku prijde value `SELF` a z Rest API `Agent Loggged Out`. Pri automatickem odhlaseni (zavre se browser tab), Cisco agenta automaticky odloguje po par minutach a z webhooku prijde value `MACHINE` a z Rest API `MACHINE Logged Out` (v Uccx nebo Ucce muze supervisor agenta odlogovat, treba vyzkouset, zda to jde i na Webexu a co chodi za info).

# Channel Type
1. Rest API posila activity item pro kazdy Channel Type zvlast, ale my ten list groupnem podle `agentId` a selectneme last item. Coz zpusobuje nasledujici problemy...
   - Pokud ma agent vice channels a lze mit ruzny stav pro ruzne channels (e.g. Voice vs Non-Voice), tak zobrazene info (e.g. `Current State`, `Duration`, etc.) nebude presne
   - Pokud ma agent vice channels, tak nebude spravne fungovat Calculation Parameter `Channel Type`, protoze drzime info jenom o 1 channelu
2. Webhook neposila info o jaky Channel Type se jedna (je mozne, ze se jedna pouze o voice Channel Type... treba vyzkouset). Coz zpusobuje nasledujici problemy...
   - Pokud ma agent vice channels a lze mit ruzny stav pro ruzne channels, tak se updatuje info pro spatny channel
   - Pokud se agent prihlasi po spusteni connectoru (i.e. nemame pro nej info z Rest API), tak se mu nastavi Channel Type `unknown`, coz nebude fungovat pekne, pokud se bude pouzivat `Channel Type` Calculation Parameter

# Teams
Webhook neobsahuje team, takze pri zmene teamu se team v gridu neaktualizuje.
- pokud neexistuje aktivita k agentovi, team se bere ze seznamu agentu, pouzitych jako parametr, zde je ovsem seznam vsech dostupnych teamu, takze se muze vycist spatne
- pokud jiz existuje zaznam s aktivitou, team se veme z tohoto zaznamu
- pri startu konektoru se Team vycte z REST API, kde je uveden, takze se vse nastavi do spravne hodnoty


## Update #36507
- Technicky agent ma pouze 3 stavy - `available`, `idle` a `logged-out`
- To co vraci Agent Activities API a Webhooks, jsou stavy channelu (kazdy agent ma svoje unikatni channely) a ne stavy agenta
- Webhooks posilaji info o vsech channel typech
- Webhooks neposilaji info o jaky channel se jedna
- Pokud pomineme, ze stav channelu bereme jako stav agenta, tak existujici logika se rozpadne, pokud agent handluje 2 tasky (a vic) zaroven nebo manualne zmeni stav pri handlovani tasku

Priklad API vs Webhooks:
- Agent ma channels telephony(1), chat(5), email(5) a social(5)
  Note: Cislo v zavorce rika, kolik tasku associovanych k danemu channelu muze handlovat zaroven
- Tahle konfigurace, kterou mame momentalne my nastavenou, znamena, ze agent ma 16 channelu
- Kazdy channel ma unikatni id (`channelId`)
- Kazdy agent ma svoje channels (i.e. `channelId` pro `telephony` channel pro Agenta A je jine nez pro Agenta B)
- Kdyz se agent zaloguje, tak:
  - Vsem channelum se nastavi `currentState` na `idle` => 16 novych zaznamu v Agent Activities API (1 pro kazdy channel)
  - Z Webhooku prijde `agent:login` event s `currentState` = `idle`
- Kdyz si nasledne agent zmeni stav na `available`, tak:
  - Vsem channelum se nastavi `currentState` na `available` => 16 novych zaznamu v Agent Activities API (1 pro kazdy channel)
  - Z Webhooku prijde `agent:state_change` event s `currentState` = `available`
- Kdyz nasledne agentovi prijde novy chat (chat 1), tak:
  - Channelu Chat 1 se nastavi `currentState` na `ringing` => 1 novy zaznam v Agent Activities API
  - Z Webhooku prijde `agent:state_change` event s `currentState` = `offered`
- Kdyz nasledne agent prijme chat 1, tak:
  - Channelu Chat 1 se nastavi `currentState` na `connected` => 1 novy zaznam v Agent Activities API
  - Z Webhooku prijde `agent:state_change` event s `currentState` = `connected`
- Kdyz nasledne agentovi prijde novy chat (chat 2), tak:
  - Channelu Chat 2 se nastavi `currentState` na `ringing` => 1 novy zaznam v Agent Activities API
  - Z Webhooku prijde `agent:state_change` event s `currentState` = `offered`
- Kdyz nasledne agent prijme chat 2, tak:
  - Channelu Chat 2 se nastavi `currentState` na `connected` => 1 novy zaznam v Agent Activities API
  - Z Webhooku prijde `agent:state_change` event s `currentState` = `connected`
- Kdyz si nasledne agent zmeni stav na `idle`, tak:
  - Vsem channelum, krome Chat 1 a Chat 2, se nastavi `currentState` na `idle` => 14 novych zaznamu v Agent Activities API
    Note: Chat 1 a Chat 2 channely maji stale `currentState` = `connected` a `endTime` = `-1`
  - Z Webhooku prijde `agent:state_change` event s `currentState` = `idle`

Tohle znamena, ze nas Agent State by zobrazoval nasledujici `idle` => `available` => `offered` => `connected` => `offered` => `connected` => `idle`, coz neodpovida myslence toho statu

Unrelated:
- State `hold` nenastane, pokud se da hold na telefonu, musi se pres web

# General
- Webhook event notifikace prijde vicemene okamzite (1-2sec) po zmene stavu, ale Rest API vraci data s cca 5sec zpozdenim, takze pri zpracovani Webhooku, nelze poslat query na Rest API, aby se dotahnulo dalsi info (e.g. `channelType` a `idleCodeName`)

# The good things
- Pouziva se 1 Rest API request
- Webhook eventy spravne updatuji posledni AgentActivity, pokud nejake prisli behem zpracovavani response z Rest API
- Obecne funguje dobre... pokud na Webexu existuje pouze 1 Channel Type (mimo [Reason Codes](#reason-codes), ale to by slo poresit nejakym workaroundem)