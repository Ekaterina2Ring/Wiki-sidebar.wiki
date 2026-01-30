# Create Apps
REM: https://developers.zoom.us/docs/contact-center/apps/create-zcc-apps/

https://developers.zoom.us/docs/internal-apps/create/
https://developers.zoom.us/docs/api/websockets/

# Rate Limits
https://developers.zoom.us/docs/api/rest/rate-limits/

# API Endpoints
All API Endpoints are listed in ZoomQueries.cs file.

# Reports
https://developers.zoom.us/docs/contact-center/apis/#tag/Reports

## List agent's time sheet reports 
**Endpoint**: get /contact_center/analytics/agents/time_sheets
**Scopes**: `contact_center_report:read:admin`

Granular Scopes: contact_center:read:agent_report:admin
Rate Limit Label: **HEAVY**

## List historical queue reports
**Endpoint**: get /contact_center/analytics/historical/queues/metrics
**Scopes**: `contact_center_report:read:admin`

Granular Scopes: contact_center:read:queue_report:admin
Rate Limit Label: **HEAVY**

# API Known Issues
## Agent Status
**Problem:** Nedokážeme spočítat duration při startu/restartu konektoru.

**Detail**
Časová značka, kdy došlo ke změně je pouze ve websocket eventu.
V seznamu agentů přijde jejich stav, ani duration, ani časová značka.

Endpoint: https://api.zoom.us/v2/contact_center/users

[[/.attachments/image-b365993c-aa79-486e-af43-a39bf60ed83b.png|image.png]]

Z historických seznamů lze vyčíst pouze předcházející stav a jeho údaje, to ale není příliš použitelné.
Nedostaneme current stav a časový rozsah musí jít hodně do minulosti, abychom našli i Offline stavy.

Endpoint: https://api.zoom.us/v2/contact_center/analytics/agents/status_history?user_id=Qphxa9LoR1OTwLXRov_obg&from=2024-11-20T00:00:00Z&to=2024-11-21T23:59:59Z
[[/.attachments/image-8228b357-b887-4cf1-9983-d87cda2cdf54.png|image.png]]

## Agent's timesheet reports
**Problem:** Pocitame jen s uzavrenych stavu.

**Detail**
Mame 3 agenta ve stavu "Not Ready", z API dostaneme jen tech, kdo menil stavy:

[[/.attachments/image-09a93669-4637-4392-8f90-1445e17da48f.png|image.png]]
> Note: Occupied - voice only.

> Raws, ktere prijdou po jejich spusteni agentem:
>> * inbound_average_voice_call_talking_duration
>> * average_video_call_talking_duration
>> * average_wrap_up_duration
>> * start_time_interval
>> * end_time_interval
>> * total_outbound_voice_call
>> * total_outbound_voice_call_duration
>> * total_inbound_voice_call
>> * total_inbound_voice_call_duration
