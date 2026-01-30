## People API
https://developer.webex.com/calling/docs/api/v1/people/list-people
- Z people api, by se dal vytahnout seznam agentu pro parametry po radnem vyfiltrovani. Je tam i type usera: _person, bot, appuser_
- V response u agenta je i jeho extensio + dalsi udaje do UserAttributes Gridu.
- Endpoint vraci i status, takze pravidelnym stahovanim by slo zobrazovat stav agent realtime. (Agenti musi mit povoleny status sharing https://help.webex.com/en-us/article/nkzs6wl/Webex-App-%7C-Stop-Sharing-Your-Status) 

## Hunt Groups
https://developer.webex.com/calling/docs/api/v1/features-hunt-group/read-the-list-of-hunt-groups
- Seznam Hunt Groups - pro parametry, zaklad pro gridy
- Pro ziskani detailu je nutny request pro kazdou Hunt Groupu zvlast (https://developer.webex.com/calling/docs/api/v1/features-hunt-group/get-details-for-a-hunt-group) obsahuje informace o agentech v hunt groupe

## Queues
https://developer.webex.com/calling/docs/api/v1/features-call-queue/read-the-list-of-call-queues-with-customer-experience-essentials
- seznam queues - parameter

## Meetings
https://developer.webex.com/meeting/docs/api/v1/meetings/list-meetings

- seznam meetingu, stats podle stavu etc.

## Call Control
https://developer.webex.com/calling/docs/api/v1/call-controls/list-calls
- seznam callu a jejich stav - neni tam stav In Queue