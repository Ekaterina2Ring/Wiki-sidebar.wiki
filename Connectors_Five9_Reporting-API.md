# Report Parameters

## Navigation
- [API-Limits](./Reporting-API/API-Limits)
- [Run-Report](./Reporting-API/Run-Report)

---

API: [Run Report](https://devops.2ring.com/2Ring/!ProductBacklog-LBC/_wiki/wikis/!ProductBacklog-LBC.wiki?wikiVersion=GBwikiMaster&pagePath=%2FDW%20Connectors%20(NEW)%2FFive9%2FReporting%20API%2FRun%20Report&pageId=560)

Reporty se daji filterovat na zaklade specifickych hodnot.
Toto filterovani ma vliv jak na vypoctene hodnoty, tak vracene radky.

Example:
Pokud se `ACD Queue Time By Date, Queue` report vyfilteruje na Skill `Sales`, tak se vrati pouze radky pro dany skill.  
Pokud se tento report vyfilteruje zaroven i na User `adolezal@2ring.partner`, tak se vrati pouze radky pro Skill `Sales` a vypoctene hodnoty budou pouze pro hovory, ktere byli assignute danemu uzivateli (i think...).  
Nulove radky API nevraci, i.e. pokud pro nejaky den neexistuje zadny hovor, ktery mel skill `Sales` a byl assignuty uzivateli `adolezal@2ring.partner`, tak pro tento den nedostaneme zadne staty.   

Pokud se posle invalid hodnota, e.g. typ filteru nebo value pro dany typ, tak API vrati error.  
Neda se filterovat pomoci sloupcu v reportu (web GUI toto umoznuje).

TODO:
1. Jak filterovat request vs in-memory
1. Parameter type enum vs non-enum

# API Limits

Documentation: [Link](https://webapps.five9.com/assets/files/for_customers/documentation/apis/config-webservices-api-reference-guide.pdf#%5B%7B%22num%22%3A1592%2C%22gen%22%3A0%7D%2C%7B%22name%22%3A%22XYZ%22%7D%2C72%2C506.25%2C0%5D)

- Limity existuji pro specificke API endpointy
- Limity jsou jine pro kazdy API endpoint
- Limity jsou 3:
  - Minute
  - Hour
  - Day
- Kazdy limit ma svuj individualni counter
- Counter se resetuje v celou minutu, hodinu nebo den
- Counter pro `Day` limit se resetuje o PST pulnoci
- `Minute` limit je vetsi nez `Hour` limit / 60
- `Hour` limit je vetsi nez `Day` limit / 24
- Existuje i limit na pocet vracenych radku
- Spusteni reportu pres Web GUI nema vliv na limit counter

Note: Je mozne, ze resetovani `Day` limitu o PST pulnoci, je zavisle na nejake konfiguraci
Note: Podle dokumentace je mozne, ze kazdy zakaznik nemusi mit stejny limit
Note: Podle dokumentace je mozne, ze se limity muzou v budoucnu zmenit

# getCallCountersState
Documentation: [Link](https://webapps.five9.com/assets/files/for_customers/documentation/apis/config-webservices-api-reference-guide.pdf#%5B%7B%22num%22%3A1599%2C%22gen%22%3A0%7D%2C%7B%22name%22%3A%22XYZ%22%7D%2C108%2C435.75%2C0%5D)

Request pro zjisteni limitu pro jednotlive API endpointy a jejich current counteru.

Example Request:
```xml
<env:Envelope
    xmlns:xsd="http://www.w3.org/2001/XMLSchema"
    xmlns:xsi="http://www.w3.org/2001/XMLSchema-instance"
    xmlns:tns="http://service.admin.ws.five9.com/"
    xmlns:env="http://schemas.xmlsoap.org/soap/envelope/"
    xmlns:ins0="http://jaxb.dev.java.net/array">
    <env:Body>
        <tns:getCallCountersState/>
    </env:Body>
</env:Envelope>
```

# Run Report

Note: Popsane jsou manulani requesty na API, ale pouzita C# knihovna ma ekvivalenty ke vsem zminenym requestum a objectum.  
Note: Pokud je required field null, API vrati error.

# runReport
Documentation: [Link](https://webapps.five9.com/assets/files/for_customers/documentation/apis/config-webservices-api-reference-guide.pdf#%5B%7B%22num%22%3A1737%2C%22gen%22%3A0%7D%2C%7B%22name%22%3A%22XYZ%22%7D%2C108%2C520%2C0%5D)

Request pro spusteni reportu. Report se da filterovat pomoci required fieldu `criteria`.

| Name | Type | Required |
|--|--|--|
| folderName | string | true |
| reportName | string | true |
| criteria | [customReportCriteria](#customReportCriteria) | true |

Example Request:
```xml
<env:Envelope
    xmlns:xsd="http://www.w3.org/2001/XMLSchema"
    xmlns:xsi="http://www.w3.org/2001/XMLSchema-instance"
    xmlns:tns="http://service.admin.ws.five9.com/"
    xmlns:env="http://schemas.xmlsoap.org/soap/envelope/"
    xmlns:ins0="http://jaxb.dev.java.net/array">
    <env:Body>
        <tns:runReport>
            <folderName>ACD Queue Reports</folderName>
            <reportName>ACD Queue Time By Date, Queue</reportName>
            <criteria>
                <time>
                    <start>2022-08-01T00:00:00.000</start>
                    <end>2022-08-11T00:00:00.000</end>
                </time>
                <reportObjects>
                    <objectNames>Sales</objectNames>
                    <objectType>Skill</objectType>
                </reportObjects>
                <reportObjects>
                    <objectNames>jdoubek@2ring.partner</objectNames>
                    <objectType>User</objectType>
                </reportObjects>
            </criteria>
        </tns:runReport>
    </env:Body>
</env:Envelope>
```

# Parameters
## customReportCriteria
Documentation: [Link](https://webapps.five9.com/assets/files/for_customers/documentation/apis/config-webservices-api-reference-guide.pdf#%5B%7B%22num%22%3A1156%2C%22gen%22%3A0%7D%2C%7B%22name%22%3A%22XYZ%22%7D%2C72%2C482.5%2C0%5D)

Object pro filterovani reportu.

| Name | Type | Required |
|--|--|--|
| time | [reportTimeCriteria](#reportTimeCriteria) | true |
| reportObjects | [reportObjectList](#reportObjectList) | false |

## reportTimeCriteria
Documentation: [Link](https://webapps.five9.com/assets/files/for_customers/documentation/apis/config-webservices-api-reference-guide.pdf#%5B%7B%22num%22%3A1259%2C%22gen%22%3A0%7D%2C%7B%22name%22%3A%22XYZ%22%7D%2C72%2C301.5%2C0%5D)

Object pro casove omezeni reportu.

| Name | Type | Required |
|--|--|--|
| start | dateTime | true |
| end | dateTime | false |

## reportObjectList
Documentation: [Link](https://webapps.five9.com/assets/files/for_customers/documentation/apis/config-webservices-api-reference-guide.pdf#%5B%7B%22num%22%3A1259%2C%22gen%22%3A0%7D%2C%7B%22name%22%3A%22XYZ%22%7D%2C72%2C672%2C0%5D)

Object pro filterovani dat reportu, kde `objectNames` jsou hodnoty podle kterych se filteruje a `objectType` je typ hodnoty. Funguje jako nase parametery, i.e. mezi jednotlivama hodnotama v ramci stejneho typu je aplikovany `OR` a mezi jednotlivyma typama je aplikovany `AND`.

Note: API validuje, zda dana hodnota existuje pro dany type. Pokud ne, vrati error.

| Name | Type | Required |
|--|--|--|
| objectNames | string[] | true |
| objectType | [wsObjectType](#wsObjectType) | true |

## wsObjectType
Documentation: [Link](https://webapps.five9.com/assets/files/for_customers/documentation/apis/config-webservices-api-reference-guide.pdf#%5B%7B%22num%22%3A1357%2C%22gen%22%3A0%7D%2C%7B%22name%22%3A%22XYZ%22%7D%2C72%2C176.5%2C0%5D)

String enum. Pouziva se v [reportObjectList](#reportObjectList) pro filterovani dat reportu.

Note: Pokud to tu neexistuje, neda se podle toho filterovat, e.g. `Agent`.

| Name | Type |
|--|--|
| AgentGroup | string |
| Campaign | string |
| CampaignProfile | string |
| CrmField | string |
| Disposition | string |
| List | string |
| Prompt | string |
| ReasonCode | string |
| Skill | string |
| User | string |
| UserProfile | string |
| IvrScript | string |
| CallVariableGroup | string |
| CallVariable | string |
| Connector | string |

