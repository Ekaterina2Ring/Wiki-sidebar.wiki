
# Api Requests
Answers for 'how many API requests are we using'.  
**Note:** Both [Simple Answer](#simple-answer) and [Advanced Answer](#advanced-answer) assume no changes are being made (i.e. creating new calculations, changing calculation parameters, or changing connector settings).  

## Simple Answer
**First Iteration:** 9  
**Subsequent Iterations:** 2  

## Advanced Answer
num_users = number of configured users in Webex CC (for given organization)  
num_queues = number of configured queues in Webex CC (for given organization)  
num_teams = number of configured teams in Webex CC (for given organization)  
num_activities = number of agent activities since local midnight (for given organization)  
refresh_param = value of **Parameter Values Refresh Interval** connector setting in seconds (default = 900)  
refresh_agent = minimum **Refresh Interval** value of Agent Statistics calculations (default = 5)  
refresh_queue = minimum **Refresh Interval** value of Queue Statistics calculations (default = 5)  

**First Iteration:** 
$$
\lceil\frac{num\_users} {100}\rceil + \lceil\frac{num\_queues} {100}\rceil + \lceil\frac{num\_teams} {100}\rceil + \lceil\frac{num\_activities} {100}\rceil + 5
$$

**Subsequent Iterations (average per second):**
$$
\frac{\lceil\frac{num\_users} {100}\rceil + \lceil\frac{num\_queues} {100}\rceil + \lceil\frac{num\_teams} {100}\rceil} {refresh\_param} + \frac{1} {refresh\_agent} + \frac{1} {refresh\_queue}
$$

## Detailed Answer
Below is a list of all Webex API requests made by the connector, API endpoint used, HTTP verb used (i.e. GET, POST, etc.), number of requests made and how often / when they are made.

---
### Token Request
Request for token acquisition used for authentication.

**Api Endpoint:** `https://webexapis.com/v1/access_token`
**HTTP Verb**: `POST`
**Number of Requests:** 1
**Frequency:** Once per **token expiration**, i.e. 12 hours (when the connector starts, the token is considered expired)

---
### Subscription Requests
Requests for Webhook subscription management.

[Initialize](#initialize) set of requests is used once when the **connector starts**
[Configuration Changed](#configuration-changed) set of requests is used every time the **connector settings are modified**

#### Initialize
If a subscription does **NOT** exist => [List Subscriptions](#list-subscriptions) + [Register Subscription](#register-subscription)
If a subscription does exist => [List Subscriptions](#list-subscriptions) + [Update Subscription](#update-subscription)

**Number of Requests:** 2

#### Configuration Changed
If a subscription does **NOT** exist => [List Subscriptions](#list-subscriptions) + [Register Subscription](#register-subscription)
If a subscription does exist **AND** subscription name did **NOT** change => [List Subscriptions](#list-subscriptions) + [Update Subscription](#update-subscription)
IF a subscription does exist **AND** subscription name did change => [List Subscriptions](#list-subscriptions) + [Delete Subscription](#delete-subscription) + [Register Subscription](#register-subscription)

**Number of Requests:** 2-3

#### Request List
##### List Subscriptions
**Api Endpoint:** `/v1/subscriptions`
**HTTP Verb**: `GET`
**Number of Requests:** 1

##### Register Subscription
**Api Endpoint:** `/v1/subscriptions`
**HTTP Verb**: `POST`
**Number of Requests:** 1

##### Update Subscription
**Api Endpoint:** `/v1/subscriptions/{subscriptionId}`
**HTTP Verb**: `PATCH`
**Number of Requests:** 1

##### Delete Subscription
**Api Endpoint:** `/v1/subscriptions/{subscriptionId}`
**HTTP Verb**: `DELETE`
**Number of Requests:** 1

---
### Parameter Requests
Requests for non-static enumeration parameter values.

#### Agents
**Api Endpoint:** `/organization/{organizationId}/user`
**HTTP Verb**: `GET`
**Number of Requests:** 1 per 100 agents (paging)
**Frequency:** Once per **Parameter Values Refresh Interval** or on-demand (manual pull)

#### Queues
**Api Endpoint:** `/organization/{organizationId}/contact-service-queue`
**HTTP Verb**: `GET`
**Number of Requests:** 1 per 100 queues (paging)
**Frequency:** Once per **Parameter Values Refresh Interval** or on-demand (manual pull)

#### Teams
**Api Endpoint:** `/organization/{organizationId}/team`
**HTTP Verb**: `GET`
**Number of Requests:** 1 per 100 teams (paging)
**Frequency:** Once per **Parameter Values Refresh Interval** or on-demand (manual pull)

---
### Statistics Requests
Requests for data used to calculate Grid / KPI values.
**Note:** [Agent Activities](#agent-activities) data is used to calculate license usage as well.

#### Agent Activities
**Api Endpoint:** `/v1/agents/activities`
**HTTP Verb**: `GET`
**Number of Requests:** 1 per 100 activities (paging) since local midnight
**Frequency:** Once per **connector start** (if API returns data) **OR** once per **iteration** (if API returns no data)

#### Agent Statistics
**Api Endpoint:** `/v1/agents/statistics`
**HTTP Verb**: `GET`
**Number of Requests:** 1
**Frequency:** Once per **iteration** (if any agent statistics calculation should be performed that iteration) **OR** twice per **iteration** (if any agent statistics calculation has been created and previous iteration it did not exist)

#### Queue Statistics
**Api Endpoint:** `/v1/queues/statistics`
**HTTP Verb**: `GET`
**Number of Requests:** 1
**Frequency:** Once per **iteration** (if any queue statistics calculation should be performed that iteration) **OR** twice per **iteration** (if any queue statistics calculation has been created and previous iteration it did not exist)