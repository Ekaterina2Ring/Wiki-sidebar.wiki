# Grafana settings
```
container_memory_working_set_bytes{namespace="ingress-nginx", pod="ingress-nginx-controller-69977456bb-cwfwr"}
container_memory_working_set_bytes{namespace="dw-shared-lbc", pod="dw-modsec-nginx-84ff8885cc-drxdt"}
container_memory_working_set_bytes{namespace="dw-tenant-lbc", pod="dw-api-wag-8c6fbc4c8-v87n8"}
container_memory_working_set_bytes{namespace="dw-tenant-lbc", container="dw-api-connectors"}
```

```
container_memory_working_set_bytes{namespace="dw-tenant-lbc", container=~"dw-api-wag|dw-api-connectors"}
rate(container_cpu_usage_seconds_total{namespace="dw-tenant-lbc", container=~"dw-api-wag|dw-api-connectors"}[5m])
```
[[/.attachments/image-73af54b9-5661-4239-a496-909b7d263575.png|image.png]]


# UCCE Grid & KPI Usage Analysis - All Environments Combined

## 📊 Most Utilized Grids Analysis - Combined (WAST + TrygUAT + UnitedShore)

### Grid Usage Rankings

| Rank | Grid Type | Usage Count | Connector | Primary Purpose |
|------|-----------|-------------|-----------|-----------------|
| 1 | **Agents** | 269 | UCCE/Ucce | Agent state monitoring & performance tracking |
| 2 | **PrecisionQueues** | 46 | UCCE/Ucce | Queue performance monitoring |
| 3 | **CallTypes** | 16 | UCCE/Ucce | Call routing & service level management |
| 4 | **SkillGroups** | 6 | UCCE/Ucce | Skill-based routing metrics |
| 5 | **Teams** | 1 | Ucce | Team performance monitoring |
| 6 | **DialerCalls** | 2 | UCCE | Outbound campaign tracking |
| 7 | **CampaignCalls** | 1 | UCCE | Campaign performance monitoring |
| 8 | **dmpLevel** | 3 | Sql | Database level metrics |

### Most Frequent Grid Column Configurations - Combined

#### 🥇 Agents Grid - Top Column Sets (269 total instances)
| Usage Count | Column Configuration | Primary Environment |
|-------------|---------------------|-------------------|
| **37** | `AgentName, Duration, Reason, State` | TrygUAT |
| **8** | `AgentName, CallDirection, CallsOffered, CallsOutbound, CurrentCallQueue, Duration, Reason, State, TotalNotReadyTimeForReasonCodes1, TotalNotReadyTimeForReasonCodes2` | TrygUAT/UnitedShore |
| **6** | `AgentName, CallsOffered, CallsOutbound, Duration, Reason, State` | TrygUAT/UnitedShore |
| **5** | `AgentName, CallsHandled, CallsOffered, Duration, Reason, State` | WAST |
| **4** | `AgentName, CallsHandled, Duration, Reason, State` | TrygUAT/UnitedShore |
| **4** | `AgentName, Duration, Reason, State, TotalNotReadyTimeForReasonCodes1, TotalNotReadyTimeForReasonCodes2` | TrygUAT/UnitedShore |
| **3** | `AgentName, Duration, Reason, State, Team` | WAST/UnitedShore |

#### 🥈 PrecisionQueues Grid - Column Configurations (46 total instances)
| Usage Count | Column Configuration | Primary Environment |
|-------------|---------------------|-------------------|
| **12** | `AgentsLoggedIn, AgentsNotReady, AgentsReady, CallsAbandoned, CallsHandled, CallsOffered, LongestWaitTime, PrecisionQueueName` | WAST |
| **7** | `CallsAbandoned, CallsAnswered, CallsInQueue, LongestWaitTime, LongestWaiting, PrecisionQueueName, ServiceLevel` | All Environments |
| **5** | `AgentsLoggedIn, AgentsNotReady, AgentsReady, LongestWaitTime, PrecisionQueueName` | WAST |
| **3** | `AgentsLoggedIn, AgentsNotReady, AgentsReady, AgentsTalking, CallsAbandoned, CallsHandled, CallsInQueue, CallsOffered, LongestWaiting, PrecisionQueueName, Teams` | WAST |

#### 🥉 CallTypes Grid - Column Configurations (16 total instances)
| Usage Count | Column Configuration | Primary Environment |
|-------------|---------------------|-------------------|
| **3** | `AverageSpeedOfAnswer, CallTypeName, CallsAbandonRate, CallsAbandoned, CallsAnswered, CallsDequeued, CallsInQueue, CallsOffered, LongestWaiting, RedirectedOnNoAnswer, ServiceLevel` | All Environments |
| **2** | `CallTypeName, CallsInQueue, CallsOffered, LongestWaiting` | TrygUAT/UnitedShore |
| **2** | `CallTypeName, CallsAbandoned, CallsAnswered, CallsInQueue, LongestWaiting, ServiceLevel` | TrygUAT/UnitedShore |

---

## 🎯 KPI Usage Analysis - Combined All Environments

### Top 25 Most Used KPIs Across All Environments

| Rank | KPI Name | Total Usage | WAST | TrygUAT | UnitedShore | Performance Impact |
|------|----------|-------------|------|---------|-------------|-------------------|
| 1 | **Calls - In Queue for Precision Queues** | 179 | 0 | 0 | 179 | 🔴 Critical |
| 2 | **Calls - Offered for Call Types** | 133 | 0 | 0 | 133 | 🔴 Critical |
| 3 | **Agents - Ready** | 129 | 10 | 109 | 10 | 🔴 Critical |
| 4 | **Agents - Not Ready** | 284 | 76 | 117 | 91 | 🔴 Critical |
| 5 | **Calls - Longest Waiting for Precision Queues** | 116 | 0 | 0 | 116 | 🟡 High |
| 6 | **Agents - Talking** | 108 | 0 | 108 | 0 | 🟡 High |
| 7 | **Calls - Service Level for Call Types** | 104 | 3 | 0 | 101 | 🟡 High |
| 8 | **Calls - Longest Waiting for Call Types** | 104 | 3 | 0 | 101 | 🟡 High |
| 9 | **Calls - In Queue for Call Types** | 98 | 3 | 0 | 95 | 🟡 High |
| 10 | **Numeric** | 163 | 36 | 36 | 91 | 🟡 High |
| 11 | **Calls - Service Level for Precision Queues** | 75 | 0 | 0 | 75 | 🟢 Medium |
| 12 | **Agents - Logged In** | 84 | 30 | 30 | 24 | 🟢 Medium |
| 13 | **Calls - Abandoned for Call Types** | 51 | 3 | 0 | 48 | 🟢 Medium |
| 14 | **Calls - Offered for Precision Queues** | 47 | 0 | 0 | 47 | 🟢 Medium |
| 15 | **Calls - Average Queue Time for Precision Queues** | 43 | 0 | 0 | 43 | 🟢 Medium |
| 16 | **Agents - Work Not Ready** | 40 | 0 | 0 | 40 | 🟢 Medium |
| 17 | **Agents - Work Ready** | 38 | 0 | 0 | 38 | 🟢 Medium |
| 18 | **Calls - Abandon Rate for Call Types** | 27 | 3 | 0 | 24 | 🟡 Medium |
| 19 | **Calls - Abandoned for Precision Queues** | 24 | 0 | 0 | 24 | 🟡 Medium |
| 20 | **Agents - Average Not Ready Time Since Login** | 15 | 5 | 5 | 5 | 🟢 Low |
| 21 | **Agents - Average Talk Time** | 12 | 4 | 4 | 4 | 🟢 Low |
| 22 | **Calls - Average Queue Time for Call Types** | 11 | 3 | 0 | 8 | 🟢 Low |
| 23 | **Calls - Abandon Rate for Skill Groups** | 2 | 0 | 0 | 2 | 🟢 Low |
| 24 | **Emails - Longest Waiting** | 2 | 0 | 0 | 2 | 🟢 Low |
| 25 | **Chats - In Queue** | 3 | 0 | 0 | 3 | 🟢 Low |

### Environment-Specific KPI Distribution

#### High-Usage KPIs by Environment:
- **UnitedShore**: Dominates in call queue management (179 instances)
- **TrygUAT**: Focus on agent state monitoring (226 agent-related KPIs)
- **WAST**: Balanced approach with emphasis on precision queues

---

# UCCE Grid & KPI Usage Analysis - UnitedShore  Environment

## 📊 Most Utilized Grids Analysis

### Grid Usage Rankings

| Rank | Grid Type | Usage Count | Connector | Primary Purpose |
|------|-----------|-------------|-----------|-----------------|
| 1 | **Agents** | 151 | UCCE | Agent state monitoring & performance tracking |
| 2 | **CallTypes** | 8 | UCCE | Call routing & service level management |
| 3 | **PrecisionQueues** | 4 | UCCE | Queue performance monitoring |
| 4 | **SkillGroups** | 3 | UCCE | Skill-based routing metrics |
| 5 | **DialerCalls** | 1 | UCCE | Outbound campaign tracking |
| 6 | **CampaignCalls** | 1 | UCCE | Campaign performance monitoring |

### Most Frequent Grid Column Configurations

#### 🥇 Agents Grid - Top Column Sets
| Usage Count | Column Configuration |
|-------------|---------------------|
| **37** | `AgentName, Duration, Reason, State` |
| **8** | `AgentName, CallDirection, CallsOffered, CallsOutbound, CurrentCallQueue, Duration, Reason, State, TotalNotReadyTimeForReasonCodes1, TotalNotReadyTimeForReasonCodes2` |
| **6** | `AgentName, CallsOffered, CallsOutbound, Duration, Reason, State` |
| **4** | `AgentName, CallsHandled, Duration, Reason, State` |
| **4** | `AgentName, Duration, Reason, State, TotalNotReadyTimeForReasonCodes1, TotalNotReadyTimeForReasonCodes2` |

#### 🥈 CallTypes Grid - Column Configurations
| Usage Count | Column Configuration |
|-------------|---------------------|
| **3** | `AverageSpeedOfAnswer, CallTypeName, CallsAbandonRate, CallsAbandoned, CallsAnswered, CallsDequeued, CallsInQueue, CallsOffered, LongestWaiting, RedirectedOnNoAnswer, ServiceLevel` |
| **2** | `CallTypeName, CallsInQueue, CallsOffered, LongestWaiting` |
| **2** | `CallTypeName, CallsAbandoned, CallsAnswered, CallsInQueue, LongestWaiting, ServiceLevel` |
| **1** | `AverageHandleTime, AverageRouterQueueTime, AverageTalkTime, CallTypeName, CallsAbandoned, CallsHandled, CallsInQueue, CallsOffered, LongestWaitTime, LongestWaiting, RedirectedOnNoAnswer, ServiceLevel, TotalRouterQueueTime` |

#### 🥉 PrecisionQueues Grid - Column Configurations
| Usage Count | Column Configuration |
|-------------|---------------------|
| **4** | `CallsAbandoned, CallsAnswered, CallsInQueue, LongestWaitTime, LongestWaiting, PrecisionQueueName, ServiceLevel` |
| **1** | `AgentsLoggedIn, AgentsNotReady, AgentsReady, AverageHandleTime, AverageTalkTime, CallsAbandoned, CallsHandled, CallsInQueue, CallsOffered, LongestWaiting, PrecisionQueueName, ServiceLevel` |

---

## 🎯 KPI Usage Analysis

### Top 20 Most Used KPIs

| Rank | KPI Name | Usage Count | Performance Impact |
|------|----------|-------------|-------------------|
| 1 | **Calls - In Queue for Precision Queues** | 179 | 🔴 Critical |
| 2 | **Calls - Offered for Call Types** | 133 | 🔴 Critical |
| 3 | **Calls - Longest Waiting for Precision Queues** | 116 | 🟡 High |
| 4 | **Agents - Ready** | 110 | 🟡 High |
| 5 | **Agents - Talking** | 108 | 🟡 High |
| 6 | **Calls - Service Level for Call Types** | 101 | 🟡 High |
| 7 | **Calls - Longest Waiting for Call Types** | 101 | 🟡 High |
| 8 | **Calls - In Queue for Call Types** | 95 | 🟡 High |
| 9 | **Agents - Not Ready** | 91 | 🟡 High |
| 10 | **Numeric** | 91 | 🟡 High |
| 11 | **Calls - Service Level for Precision Queues** | 75 | 🟢 Medium |
| 12 | **Agents - Logged In** | 54 | 🟢 Medium |
| 13 | **Calls - Abandoned for Call Types** | 48 | 🟢 Medium |
| 14 | **Calls - Offered for Precision Queues** | 47 | 🟢 Medium |
| 15 | **Calls - Average Queue Time for Precision Queues** | 43 | 🟢 Medium |
| 16 | **Agents - Work Not Ready** | 40 | 🟢 Medium |
| 17 | **Agents - Work Ready** | 38 | 🟢 Medium |
| 18 | **Calls - Abandon Rate for Call Types** | 24 | 🟡 Medium |
| 19 | **Calls - Abandoned for Precision Queues** | 24 | 🟡 Medium |
| 20 | **Calls - Average Queue Time for Call Types** | 8 | 🟢 Low |

### Underutilized KPIs (Cleanup Candidates)

| KPI Name | Usage Count | Recommendation |
|----------|-------------|----------------|
| **Agents - Reserved** | 2 | 🗑️ Consider removal |
| **Agents - Average Talk Time** | 4 | 🔄 Consolidate |
| **Agents - Average Not Ready Time Since Login** | 5 | ❓ Review necessity |
| **Calls - Abandon Rate for Skill Groups** | 2 | 🗑️ Consider removal |
| **Emails - Longest Waiting** | 2 | 📧 Evaluate email channel |
| **Chats - In Queue** | 3 | 💬 Evaluate chat channel |
| **Diag - Licenses Consumed** | 2 | 🗑️ Consider removal |

---

# UCCE Grid & KPI Usage Analysis - WAST Environment

## 📊 Most Utilized Grids Analysis - WAST

### Grid Usage Rankings

| Rank | Grid Type | Usage Count | Connector | Primary Purpose |
|------|-----------|-------------|-----------|-----------------|
| 1 | **Agents** | 37 | Ucce | Agent state monitoring & performance tracking |
| 2 | **PrecisionQueues** | 35 | Ucce | Queue performance monitoring |
| 3 | **CallTypes** | 3 | Ucce | Call routing & service level management |
| 4 | **Teams** | 1 | Ucce | Team performance monitoring |
| 5 | **dmpLevel** | 3 | Sql | Database level metrics |

### Most Frequent Grid Column Configurations - WAST

#### 🥇 Agents Grid - Top Column Sets
| Usage Count | Column Configuration |
|-------------|---------------------|
| **5** | `AgentName, CallsHandled, CallsOffered, Duration, Reason, State` |
| **3** | `AgentName, Duration, Reason, State, Team` |
| **2** | `AgentName, CallsHandled, CallsOffered, Duration, Extension, Reason, State` |
| **2** | `AgentNameFirstLast, CallsHandled, CallsOffered, Duration, LoginID, Reason, State` |
| **1** | `AgentName, Extension, PrecisionQueues, Reason, State, Team` |
| **1** | `AgentName, CallDirection, CallsHandled, CallsOffered, Duration, Extension, PrecisionQueues, Reason, State` |

#### 🥈 PrecisionQueues Grid - Column Configurations
| Usage Count | Column Configuration |
|-------------|---------------------|
| **12** | `AgentsLoggedIn, AgentsNotReady, AgentsReady, CallsAbandoned, CallsHandled, CallsOffered, LongestWaitTime, PrecisionQueueName` |
| **5** | `AgentsLoggedIn, AgentsNotReady, AgentsReady, LongestWaitTime, PrecisionQueueName` |
| **3** | `AgentsLoggedIn, AgentsNotReady, AgentsReady, AgentsTalking, CallsAbandoned, CallsHandled, CallsInQueue, CallsOffered, LongestWaiting, PrecisionQueueName, Teams` |
| **2** | `AgentsLoggedIn, AgentsNotReady, AgentsReady, CallsInQueue, LongestWaitTime, PrecisionQueueName` |

#### 🥉 CallTypes Grid - Column Configurations
| Usage Count | Column Configuration |
|-------------|---------------------|
| **1** | `CallsAbandoned, CallsAnswered, CallsDequeued, CallsInQueue, CallsOffered, CallTypeName, LongestWaiting` |
| **1** | `CallsAbandoned, CallsAbandonedInServiceLevel, CallsDequeued, CallsOffered, CallTypeName, RedirectedOnNoAnswer` |
| **1** | `AverageHoldTime, CallsAbandoned, CallsInQueue, CallsOffered, CallTypeName, LongestWaitTime` |

---

## 🎯 KPI Usage Analysis - WAST

### Top 20 Most Used KPIs

| Rank | KPI Name | Usage Count | Performance Impact |
|------|----------|-------------|-------------------|
| 1 | **Numeric** | 36 | 🟡 High |
| 2 | **Agents - Ready** | 10 | 🟡 High |
| 3 | **Agents - Not Ready** | 76 | 🔴 Critical |
| 4 | **Agents - Logged In** | 30 | 🟡 High |
| 5 | **Agents - Average Not Ready Time Since Login** | 5 | 🟢 Medium |
| 6 | **Agents - Average Talk Time** | 4 | 🟢 Medium |
| 7 | **Calls - Service Level for Call Types** | 3 | 🟢 Medium |
| 8 | **Calls - Offered for Call Types** | 3 | 🟢 Medium |
| 9 | **Calls - In Queue for Call Types** | 3 | 🟢 Medium |
| 10 | **Calls - Longest Waiting for Call Types** | 3 | 🟢 Medium |

### Underutilized KPIs - WAST (Cleanup Candidates)

| KPI Name | Usage Count | Recommendation |
|----------|-------------|----------------|
| **Agents - Average Not Ready Time Since Login** | 5 | ❓ Review necessity |
| **Agents - Average Talk Time** | 4 | 🔄 Consolidate |
| **Calls - Service Level for Call Types** | 3 | 🟢 Keep monitoring |

---

# UCCE Grid & KPI Usage Analysis - TrygUAT Environment

## 📊 Most Utilized Grids Analysis - TrygUAT

### Grid Usage Rankings

| Rank | Grid Type | Usage Count | Connector | Primary Purpose |
|------|-----------|-------------|-----------|-----------------|
| 1 | **Agents** | 81 | UCCE | Agent state monitoring & performance tracking |
| 2 | **CallTypes** | 5 | UCCE | Call routing & service level management |
| 3 | **PrecisionQueues** | 4 | UCCE | Queue performance monitoring |
| 4 | **SkillGroups** | 3 | UCCE | Skill-based routing metrics |
| 5 | **DialerCalls** | 1 | UCCE | Outbound campaign tracking |
| 6 | **CampaignCalls** | 1 | UCCE | Campaign performance monitoring |

### Most Frequent Grid Column Configurations - TrygUAT

#### 🥇 Agents Grid - Top Column Sets
| Usage Count | Column Configuration |
|-------------|---------------------|
| **37** | `AgentName, Duration, Reason, State` |
| **8** | `AgentName, CallDirection, CallsOffered, CallsOutbound, CurrentCallQueue, Duration, Reason, State, TotalNotReadyTimeForReasonCodes1, TotalNotReadyTimeForReasonCodes2` |
| **6** | `AgentName, CallsOffered, CallsOutbound, Duration, Reason, State` |
| **4** | `AgentName, CallsHandled, Duration, Reason, State` |
| **4** | `AgentName, Duration, Reason, State, TotalNotReadyTimeForReasonCodes1, TotalNotReadyTimeForReasonCodes2` |

#### 🥈 CallTypes Grid - Column Configurations
| Usage Count | Column Configuration |
|-------------|---------------------|
| **2** | `AverageSpeedOfAnswer, CallTypeName, CallsAbandonRate, CallsAbandoned, CallsAnswered, CallsDequeued, CallsInQueue, CallsOffered, LongestWaiting, RedirectedOnNoAnswer, ServiceLevel` |
| **1** | `CallTypeName, CallsInQueue, CallsOffered, LongestWaiting` |
| **1** | `CallTypeName, CallsAbandoned, CallsAnswered, CallsInQueue, LongestWaiting, ServiceLevel` |
| **1** | `AverageHandleTime, AverageRouterQueueTime, AverageTalkTime, CallTypeName, CallsAbandoned, CallsHandled, CallsInQueue, CallsOffered, LongestWaitTime, LongestWaiting, RedirectedOnNoAnswer, ServiceLevel, TotalRouterQueueTime` |

#### 🥉 PrecisionQueues Grid - Column Configurations
| Usage Count | Column Configuration |
|-------------|---------------------|
| **3** | `CallsAbandoned, CallsAnswered, CallsInQueue, LongestWaitTime, LongestWaiting, PrecisionQueueName, ServiceLevel` |
| **1** | `AgentsLoggedIn, AgentsNotReady, AgentsReady, AverageHandleTime, AverageTalkTime, CallsAbandoned, CallsHandled, CallsInQueue, CallsOffered, LongestWaiting, PrecisionQueueName, ServiceLevel` |

---

## 🎯 KPI Usage Analysis - TrygUAT

### Top 20 Most Used KPIs

| Rank | KPI Name | Usage Count | Performance Impact |
|------|----------|-------------|-------------------|
| 1 | **Agents - Ready** | 109 | 🔴 Critical |
| 2 | **Agents - Not Ready** | 117 | 🔴 Critical |
| 3 | **Numeric** | 36 | 🟡 High |
| 4 | **Agents - Logged In** | 30 | 🟡 High |
| 5 | **Agents - Average Not Ready Time Since Login** | 5 | 🟢 Medium |
| 6 | **Agents - Average Talk Time** | 4 | 🟢 Medium |

### Underutilized KPIs - TrygUAT (Cleanup Candidates)

| KPI Name | Usage Count | Recommendation |
|----------|-------------|----------------|
| **Agents - Average Not Ready Time Since Login** | 5 | ❓ Review necessity |
| **Agents - Average Talk Time** | 4 | 🔄 Consolidate |

---





