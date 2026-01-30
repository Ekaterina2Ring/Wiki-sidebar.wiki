
# Connector Problems

- **Timezone** bude problematicka, DW pouziva TimeZoneInfo.DisplayName, coz vypadalo .NET specific name, meanwhile Rust packages pouzivaji IANA (coz je to, co pouziva Five9 nekde) a .NET ma metodu na preklad az nekde od verze 8.  

# Connector TODOs
- Client si vzdy vycita konfiguraci z configuration service, mozne reseni: https://docs.rs/static-events/latest/static_events/  

# License
query: `SELECT Id, UserId, ServicePresenceStatusId, StatusStartDate FROM UserServicePresence WHERE IsCurrentState=True`  
vypocet: `response.totalSize`  
frekvence: kazdou iteraci  

# API Limits
https://developer.salesforce.com/docs/atlas.en-us.salesforce_app_limits_cheatsheet.meta/salesforce_app_limits_cheatsheet/salesforce_app_limits_platform_api.htm  

---
# Docs
Omnichannel Pluralsight  
https://app.pluralsight.com/library/courses/salesforce-service-cloud-administering-omnichannel-features-cert/table-of-contents  

Omnichannel Objects  
https://developer.salesforce.com/docs/atlas.en-us.omni_channel_dev.meta/omni_channel_dev/service_presence_soap_api_intro.h  

Salesforce Object Query Language (SOQL) / SOQL SELECT Functions / Aggregate Functions  
https://developer.salesforce.com/docs/atlas.en-us.soql_sosl.meta/soql_sosl/sforce_api_calls_soql_select_agg_functions.htm  