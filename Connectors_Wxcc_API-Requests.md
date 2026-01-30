# Parameters
Jednou za refresh interval (15min default) nebo pokud se udelat force refresh. Ma paging (ParametersPageSize = 100 default).
User            - {ApiUrl}organization/{OrganizationId}/{ApiVersion}/user
Queue           - {ApiUrl}organization/{OrganizationId}/{ApiVersion}/contact-service-queue
Skill           - {ApiUrl}organization/{OrganizationId}/{ApiVersion}/skill
SkillTextValues - {ApiUrl}organization/{OrganizationId}/{ApiVersion}/skill-profile
Team            - {ApiUrl}organization/{OrganizationId}/{ApiVersion}/team
ReasonCodes     - {ApiUrl}organization/{OrganizationId}/{ApiVersion}/auxiliary-code?filter=workTypeCode==IDLE_CODE
WrapupCodes     - {ApiUrl}organization/{OrganizationId}/{ApiVersion}/auxiliary-code?filter=workTypeCode==WRAP_UP_CODE

# Statistics
Jednou za iteraci dokud se neudelaji 3 requesty ve stejne minute. Nema paging, ale pokud nejsou potreba data pro vsechny agenty,
 tak se udela request pro specificke agenty, ktery se rozlozi na vice po StatisticsParameterFilterSize (100 default) agentech (tyhle rozlozeny requesty se nepocitaji do toho 3 request per minute omezeni).
AgentStatistics - {ApiUrl}{ApiVersion}/agents/statistics?orgId={OrganizationId}

# Activities
Jednou za AgentActivitySynchronizationInterval (5min default). Ma paging (DataPageSize = 1000 default).
AgentActivity   - {ApiUrl}{ApiVersion}/agents/activities?orgId={OrganizationId}

# Search
URL             - {ApiUrl}search?orgId={OrganizationId}
Tasks All - Jednou za 5sec. Prvni iterace stahne -ActiveTasksAgeInDays (default 1) dni zpatky, dalsi stahuji prirustkove. Ma paging (500 default).
QueueStatistics (Aggregation) - Jednou za AggregationDataCollectInterval (15min default). 1 request za kazdou unikatni kombinaci TimeZone + WrapupCode parameter hodnot na QueueStatistics Gridech + KPIs. Ma paging (500 default).
TerminationTypeStatistics (Aggregation) - Jednou za AggregationDataCollectInterval (15min default). 1 request za kazdou unikatni kombinaci TimeZone + Threshold parameter hodnot + TerminationType parameter hodnot na Tasks KPIs. Ma paging (500 default).
AgentSessions - 1x za 15 minut nebo kdyz se agent prihlasi nebo odhlasi. Prvni iterace stahne 1 den zpet, ostatni prirustkove. Do v2410.6 upraveno, aby byl minimalni interval (5 minut), ktery se sa nastavit v konektoru.


# Subscriptions
5 requestu pri startu connectoru nebo zmene subscription configu. Toto bude negligible, ale muze se rozepsat...