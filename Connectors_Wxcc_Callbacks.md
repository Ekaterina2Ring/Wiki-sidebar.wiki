Callback je typ hovoru, kdy volajici nechce cekat v queue a chce, aby se mu zavolalo zpatky, kdyz je agent available. Hovor zustane v queue, i kdyz se volajici odpojil a kdyz na hovor prijde rada, tak agentovi nabidne a po zvednuti se zacne vytacet cislo prirazene callbacku.

Problem je, ze Cisco neposila zadny webhook event, ze ktereho by slo poznat, ze se callback vytvoril.

U jednoho zakaznika (HCAD), chodil pri vytvoreni callbacku `task:ended` event s property `outboundType` nastavenou na `COURTESY_CALLBACK` a info, ze hovor byl ukoncen ze strany volajiciho. Toto se ale v nasem prostredi nestavalo a uz se ani nestava u zakaznika.

Dokud nebude Cisco posilat eventy, ze kterych se zjistit, ze se vytvoril callback, tak se nedaji resit.