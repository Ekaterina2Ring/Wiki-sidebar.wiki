# Parameters
TBD

# Data
## Reports
Toto by bylo teoreticky lepsi zpusob ziskavani dat nez pomoci CDR, protoze jsou uz vypocitane, ale...
1. Report se generuje dlouho (10min)
1. Report vraci data jako CSV
1. `startTime` a `endTime` parametery acceptuji pouze datum (nebo sem zadaval spatne)
1. See NOTE

Jinak pouziti je jednoduche, nejdrive se zavola GET na `https://webexapis.com/v1/report/templates`, aby se zjistilo ID reportu. Pak se zavola POST na `https://webexapis.com/v1/reports`, aby se zacal generovat report. Pak se vola GET na `https://webexapis.com/v1/reports` nebo `https://webexapis.com/v1/reports/{reportId}` dokud neni status `done`. Nakonec se zavola GET na URL, co je v `downloadURL` fieldu predchazejiciho requestu.

Docs: https://developer.webex.com/docs/api/v1/report-templates
Docs: https://developer.webex.com/docs/api/v1/reports

Endpoint: https://webexapis.com/v1/report/templates
Endpoint: https://webexapis.com/v1/reports

Scope: `analytics:read_all`

NOTE:
Podle Cisco dokumentance musi mit organizace, pro kterou se tyto endpointy volaji, koupeny [Pro Pack For Control Hub](https://help.webex.com/en-us/article/np3c1rm/Pro-Pack-For-Control-Hub?_gl=1*1c787zi*_gcl_au*MTk4NDI4NzIzLjE2OTc4MDYxMjQ.).

## Reports: Detailed Call History (CDR)
Toto bude pravdepodobne hlavni nebo jedinny zdroj historickych dat. Popis fieldu a jak vypadaji CDR za urcitych situaci je popsane [tuto](https://help.webex.com/en-us/article/nmug598/Reports-for-Your-Cloud-Collaboration-Portfolio#reference-template_30fd64bf-8461-4072-ab9b-e4b04894eb5b).

Docs: https://developer.webex.com/docs/api/v1/reports-detailed-call-history
Endpoint: `https://analytics.webexapis.com/v1/cdr_feed`
Scope: `spark-admin:calling_cdr_read`

NOTE:
Na endpoint se da dotazovat pouze jednou za minutu. Je velice pravdepodobne, ze endpoint se bude lisit podle regionu, e.g. muze byt `https://analytics-eu.webexapis.com/v1/cdr_feed` a data k hovoru jsou dostupne az 5 minut po ukonceni.

NOTE:
Uzivatel musi byt organization admin (je jedno zda Full nebo Read-only) a zaroven musi mit `Webex Calling Detailed call History API access` roli

[[/.attachments/image-70e07a68-8a8f-4802-b277-3531976504d3.png|image.png]]