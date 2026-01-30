Ask for AccesToken (stored RefreshToken): HTTP request POST "https://webexapis.com/v1/access_token"
List of subscriptions: HTTP request GET "https://api.wxcc-eu2.cisco.com/v1/subscriptions?orgId=fb1fa834-55ec-4a3f-bccc-c6d18817db9d"
Update subscription to Agents Webhooks:  HTTP request PATCH "https://api.wxcc-eu2.cisco.com/v1/subscriptions/9eff079d-a887-43d3-a21d-b61d21886d49"
(NEW) Update subscription to Tasks Webhooks:  HTTP request PATCH "https://api.wxcc-eu2.cisco.com/v1/subscriptions/9eff079d-a887-43d3-a21d-b61d21886d49"

(Every 15 minutes - can be set in configuration)
Getting parameter Agents: HTTP request GET "https://api.wxcc-eu2.cisco.com/organization/xxx/user?pageSize=100&page=0"
Getting parameter Queues: HTTP request GET "https://api.wxcc-eu2.cisco.com/organization/xxx/contact-service-queue?pageSize=100&page=0"
Getting parameter Teams: HTTP request GET "https://api.wxcc-eu2.cisco.com/organization/xxx/team?pageSize=100&page=0"
(NEW) Getting parameter ReasonCodes: HTTP request GET "https://api.wxcc-eu2.cisco.com/organization/xxx/auxiliary-code?pageSize=100&page=0"

(MORE PAGES) Initialize Agent Activities: HTTP request GET "https://api.wxcc-eu2.cisco.com/v1/agents/activities?orgId=xxx&pageSize=1000&from=1648162800000&page=0" 
(MORE PAGES) (NEW) Initialize Tasks: HTTP request GET "https://api.wxcc-eu2.cisco.com/v1/tasks?orgId=xxx&pageSize=1000&from=1648162800000&page=0"

Initialize Agent Statistics: HTTP request GET "https://api.wxcc-eu2.cisco.com/v1/agents/statistics?from=1648162800000&to=1648198800000&interval=15&orgId=xxx"
Initialize Queue Statistics: HTTP request GET "https://api.wxcc-eu2.cisco.com/v1/queues/statistics?from=1648162800000&to=1648198800000&interval=15&orgId=xxx"

(OLD) Update Agent Statistics:  HTTP request GET "https://api.wxcc-eu2.cisco.com/v1/agents/statistics?from=1648197900000&to=1648198800000&interval=15&orgId==xxx"
(OLD) Update Queue Statistics: HTTP request GET "https://api.wxcc-eu2.cisco.com/v1/queues/statistics?from=1648197900000&to=1648198800000&interval=15&orgId=orgId=xxx"

--- NEXT ITERATION ---

(? Bug) HTTP request GET "https://api.wxcc-eu2.cisco.com/v1/agents/activities?orgId=xxx&pageSize=669&from=1648162800000&page=0"
(? Bug) HTTP request GET "https://api.wxcc-eu2.cisco.com/v1/tasks?orgId=xxx&pageSize=669&from=1648162800000&page=0"

Update Agent Statistics: HTTP request GET "https://api.wxcc-eu2.cisco.com/v1/agents/statistics?from=1648197900000&to=1648198800000&interval=15&orgId=xxx"
Update Queue Statistics: HTTP request GET "https://api.wxcc-eu2.cisco.com/v1/queues/statistics?from=1648197900000&to=1648198800000&interval=15&orgId=xxx"

--- NEXT ITERATION ---

(? Bug) HTTP request GET "https://api.wxcc-eu2.cisco.com/v1/agents/activities?orgId=xxx&pageSize=669&from=1648162800000&page=0"
(? Bug) HTTP request GET "https://api.wxcc-eu2.cisco.com/v1/tasks?orgId=xxx&pageSize=669&from=1648162800000&page=0"

Update Agent Statistics: HTTP request GET "https://api.wxcc-eu2.cisco.com/v1/agents/statistics?from=1648197900000&to=1648198800000&interval=15&orgId=xxx"
Update Queue Statistics: HTTP request GET "https://api.wxcc-eu2.cisco.com/v1/queues/statistics?from=1648197900000&to=1648198800000&interval=15&orgId=xxx"

--- NEXT ITERATION ---

(? Bug) HTTP request GET "https://api.wxcc-eu2.cisco.com/v1/agents/activities?orgId=xxx&pageSize=669&from=1648162800000&page=0"
(? Bug) HTTP request GET "https://api.wxcc-eu2.cisco.com/v1/tasks?orgId=xxx&pageSize=669&from=1648162800000&page=0"

(OLD) Update Agent Statistics: HTTP request GET "https://api.wxcc-eu2.cisco.com/v1/agents/statistics?from=1648197900000&to=1648198800000&interval=15&orgId=xxx"
(OLD) Update Queue Statistics: HTTP request GET "https://api.wxcc-eu2.cisco.com/v1/queues/statistics?from=1648197900000&to=1648198800000&interval=15&orgId=xxx"

--- NEXT ITERATION ---

(? Bug) HTTP request GET "https://api.wxcc-eu2.cisco.com/v1/agents/activities?orgId=xxx&pageSize=669&from=1648162800000&page=0"
(? Bug) HTTP request GET "https://api.wxcc-eu2.cisco.com/v1/tasks?orgId=xxx&pageSize=669&from=1648162800000&page=0"

(OLD) Update Agent Statistics: HTTP request GET "https://api.wxcc-eu2.cisco.com/v1/agents/statistics?from=1648197900000&to=1648198800000&interval=15&orgId=xxx"
(OLD) Update Queue Statistics: HTTP request GET "https://api.wxcc-eu2.cisco.com/v1/queues/statistics?from=1648197900000&to=1648198800000&interval=15&orgId=xxx"

... after 1 minute

--- NEXT ITERATION --- (3x)

(? Bug) HTTP request GET "https://api.wxcc-eu2.cisco.com/v1/agents/activities?orgId=xxx&pageSize=669&from=1648162800000&page=0"
(? Bug) HTTP request GET "https://api.wxcc-eu2.cisco.com/v1/tasks?orgId=xxx&pageSize=669&from=1648162800000&page=0"

Update Agent Statistics: HTTP request GET "https://api.wxcc-eu2.cisco.com/v1/agents/statistics?from=1648197900000&to=1648198800000&interval=15&orgId=xxx"
Update Queue Statistics: HTTP request GET "https://api.wxcc-eu2.cisco.com/v1/queues/statistics?from=1648197900000&to=1648198800000&interval=15&orgId=xxx"


--- NEXT ITERATION ---

(? Bug) HTTP request GET "https://api.wxcc-eu2.cisco.com/v1/agents/activities?orgId=xxx&pageSize=669&from=1648162800000&page=0"
(? Bug) HTTP request GET "https://api.wxcc-eu2.cisco.com/v1/tasks?orgId=xxx&pageSize=669&from=1648162800000&page=0"

(OLD) Update Agent Statistics: HTTP request GET "https://api.wxcc-eu2.cisco.com/v1/agents/statistics?from=1648197900000&to=1648198800000&interval=15&orgId=xxx"
(OLD) Update Queue Statistics: HTTP request GET "https://api.wxcc-eu2.cisco.com/v1/queues/statistics?from=1648197900000&to=1648198800000&interval=15&orgId=xxx"

... after 1 minute

