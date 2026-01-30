# Research
Admin Console: [Admin Console](https://admin.us.five9.net/)
- Event Subscription jsou webhooky a chodi, jen je potreba je spustit (defaultne jsou stop) - je potreba je nastavit a spusti vAndmin Consoli
- Data Table API nefunguje vubec (https://documentation.five9.com/bundle/data-tables-api/page/index.html#tag/data-tables/operation/getAllDataTables)
- WFO Statistics API nefunguje (vraci mi to vzdy 404 Not Found) (https://documentation.five9.com/bundle/wfo-stats-api/page/index.html)

## New Platform API
https://documentation.five9.com/bundle/api-docs/page/api-docs/getting-started/introduction-to-rts-apis.htm
- Rate Limity vypadaji ok a pisi, ze pristi rok budou zvedat.
  -  **Requests Per Second (RPS)**: Do not exceed 5 requests per second (rps) per user.
  -  **Parallel Users**: Limit to a maximum of 5 users in parallel.: 5 requestu za sec per user, max. 5 users 
- funguji jen requesty na "metadata" a nesedi dokumentace se seznamem statitik v nich
- podle metadat by mely byt i Queue Statistics, tato stranka vraci 200 OK, ale statistiky tam nejsou
- nikde nevidim seznamy front/skillu/agentu/kampani, je mozne ze v tomto API maji jina id a proto nektere dotazy nefunguji


# Copilot Porovnani (statitiky z metadat vs supervisor API)

SupervisorLegacy - soucasna verze ze websocketu
IntervalStatistics - Real Time Interval Statistics API (https://documentation.five9.com/bundle/rts-interval-api/page/index.html)
SnapshotStatiscs - Real Time Statistics API (https://documentation.five9.com/bundle/rts-snapshot-api/page/index.html)

IntervalStatistics - lze zadat timePeriod (analogike k Supervisor Statistics Filter)
Supported intervals are LAST_15_MINUTES, LAST_30_MINUTES, LAST_60_MINUTES, LAST_24_HOURS, DAY, WEEK, MONTH, SHIFT
Campaign Type, can be INBOUND/OUTBOUND/AUTODIAL.


Tabulka statistik podle adresářů
-------------------------------

| Název statistiky | IntervalStatistics | SnapshotStatistics | SupervisorLegacy | Poznámky k rozdílům |
| --- | --- | --- | --- | --- |
| ACD_INTERACTIONS | ❌ | ✅ | ❌ | - |
| ACD_STATISTICS | ✅ | ❌ | ❌ | - |
| ACD_STATUS | ❌ | ✅ | ✅ | **Téměř identické** - SupervisorLegacy chybí 4 novější typy interakcí (agentsOnCrmChat, agentsOnGenericChat, agentsOnOutboundSmsChat, agentsOnSocial). Snapshot má 60 polí, SupervisorLegacy 56 polí. |
| AGENT_STATE | ❌ | ✅ | ✅ | **Významně odlišné** - SnapshotStatistics má pouze 6 základních polí (stav, skills, časy). SupervisorLegacy má 63 polí (všechna z Snapshot + 57 dalších se statistikami, identifikací, reason codes). SupervisorLegacy = kompletní profil agenta. |
| AGENT_STATISTIC | ❌ | ❌ | ✅ | - |
| AGENT_STATISTICS | ✅ | ❌ | ❌ | - |
| AGENT_STATISTIC vs AGENT_STATISTICS | - | - | - | **Různý účel** - SupervisorLegacy (63 polí): real-time monitoring s reason codes, accepted/rejected, team info. IntervalStatistics (59 polí): agregované statistiky s průměry, maximy, voicemail stats. Snapshot vs interval reporting. |
| AUTODIAL_CAMPAIGN_STATISTICS | ✅ | ❌ | ✅ | **✅ Identické** - Obě verze mají 40 polí, žádný rozdíl ve strukture! |
| CAMPAIGN_STATE | ❌ | ❌ | ✅ | - |
| FORECAST_GROUP_STATISTICS | ✅ | ❌ | ❌ | - |
| INBOUND_CAMPAIGN_STATISTICS | ✅ | ❌ | ✅ | **Téměř identické** - IntervalStatistics má 30 polí, SupervisorLegacy 28 polí. SupervisorLegacy chybí: campaignType, lostCallsToIVRDisconnect. |
| INTERACTIONS | ❌ | ✅ | ❌ | - |
| OUTBOUND_CAMAIGN_MANAGER | ❌ | ❌ | ✅ | **Poznámka:** Překlep v názvu souboru ("CAMAIGN" místo "CAMPAIGN") |
| OUTBOUND_CAMPAIGN_STATISTICS | ✅ | ❌ | ✅ | **Téměř identické** - IntervalStatistics má 49 polí, SupervisorLegacy 45 polí. SupervisorLegacy chybí 4 preview pole: agentRejects, manualCalls, previewAcceptRate, previewRejectRate. |
| QUEUE_STATISTICS | ✅ | ❌ | ❌ | - |
| QUEUE_STATUS | ❌ | ✅ | ❌ | - |
| ROUTING_STATISTICS | ✅ | ✅ | ❌ | **Velmi odlišné** - IntervalStatistics má 13 funkčních polí (avgSpeed, callsAnswered, routing metrics). SnapshotStatistics má prázdnou strukturu - není implementováno (pouze aggregations: []). |

Shrnutí klíčových rozdílů
-------------------------

### Podle typu rozdílů:

**✅ Identické (1):**
*   AUTODIAL_CAMPAIGN_STATISTICS
**Téměř identické (3):**
*   ACD_STATUS: -4 pole v SupervisorLegacy (novější typy interakcí)
*   INBOUND_CAMPAIGN_STATISTICS: -2 pole v SupervisorLegacy
*   OUTBOUND_CAMPAIGN_STATISTICS: -4 pole v SupervisorLegacy (preview statistiky)
**Významně odlišné (2):**
*   AGENT_STATE: Snapshot 6 polí vs SupervisorLegacy 63 polí (lightweight vs kompletní)
*   ROUTING_STATISTICS: IntervalStatistics funkční vs SnapshotStatistics prázdné
**Různý účel/koncept (1):**
*   AGENT_STATISTIC (SupervisorLegacy) vs AGENT_STATISTICS (IntervalStatistics): real-time monitoring vs interval reporting

### Podle verzí API:

**SupervisorLegacy je starší:**
*   Chybí novější typy interakcí (CRM chat, Generic chat, Outbound SMS, Social)
*   Chybí preview statistiky v outbound kampañích
*   Chybí některá pokročilá pole (campaignType, lostCallsToIVRDisconnect)
**Modernější API (Interval/Snapshot) přidávají:**
*   Více typů interakcí
*   Lepší strukturu (oddělení Interval vs Snapshot)
*   Voicemail statistiky v AGENT_STATISTICS
*   Agregované metriky (průměry, maxima)