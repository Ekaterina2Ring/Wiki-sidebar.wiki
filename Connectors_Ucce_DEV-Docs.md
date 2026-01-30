
# DEV-Docs

# Grid-Functions

## AgentNotReadyTimes
Attention
This Grid function calculates voice statistics only, i.e. `MRDomainID = 1`.

- AgentId
	- Table - dbo.Agent
	- Column - SkillTargetID
- AgentNotReadyTime
	- Table - dbo.Agent_State_Trace
	- Column - Duration in table caching.DurationsForAgents
		- Duration - total time which agent spent in not ready state (dbo.Agent_State_Trace.AgentState = 2) and state has reason code from parameter

---

## AgentState
### For logged in agents

- AgentId
	- Table - dbo.Agent_Real_Time
	- Column - SkillTargetID
- MediaRoutingDomainId
	- Table - dbo.Agent_Real_Time
	- Column - MRDomainID
- MediaRoutingDomainName
	- Table - dbo.Media_Routing_Domain
	- Column - EnterpriseName
- CallDirection
	- Table - dbo.Agent_Real_Time
	- Column - Direction
- CallsInQueue
	- Table - dbo.Agent_Real_Time
	- Column - RouterCallsQueueNow
- ChannelType
	- Table - dbo.MediaClassChannelMap
	- Column - Channel
- CurrentCallQueue
	- Table - dbo.Agent_Real_Time
	- Column - PrecisionQueueID || SkillGroupSkillTargetID
- Duration
	- Table - dbo.Agent_Real_Time
	- Column - TimeInState
- Reason
	- Table - dbo.Agent_Real_Time
	- Column - ReasonCode
- State
	- Table - dbo.Agent_Real_Time
	- Column - AgentState

### For logged out agents

- AgentId
	- Table - dbo.Agent_Logout
	- Column - SkillTargetID
- MediaRoutingDomainId
	- Table - dbo.Agent_Logout
	- Column - MRDomainID
- MediaRoutingDomainName
	- Table - dbo.Media_Routing_Domain
	- Column - EnterpriseName
- CallDirection
	- Always zero
- CallsInQueue
	- Always zero
- ChannelType
	- Table - dbo.MediaClassChannelMap
	- Column - Channel
- CurrentCallQueue
	- Always zero
- Duration
	- Table - dbo.Agent_Logout
	- Column - LogoutDateTimeUtc
	- Expression - DATEDIFF(SECOND, [LogoutDateTimeUtc], GETUTCDATE())
- Reason
	- Table - dbo.Agent_Logout
	- Column - ReasonCode
- State
	- Always zero

---

## AgentStateStatistics
Attention
This Grid function calculates voice statistics only, i.e. `MRDomainID = 1`.

- AgentId
	- Table - dbo.Agent
	- Column - SkillTargetID
- AgentAverageNotReadyTime
	- Expression - ROUND(ISNULL(AgentNotReadyTime * 1.0 / NULLIF(AgentNotReadyCount, 0), 0), 0)
- AgentAverageReadyTime
	- Expression - ROUND(ISNULL(AgentReadyTime * 1.0 / NULLIF(AgentReadyCount, 0), 0), 0)
- AgentAverageWorkNotReadyTime
	- Expression - ROUND(ISNULL(AgentWorkNotReadyTime * 1.0 / NULLIF(AgentWorkNotReadyCount, 0), 0), 0)
- AgentAverageWorkReadyTime
	- Expression - ROUND(ISNULL(AgentWorkReadyTime * 1.0 / NULLIF(AgentWorkReadyCount, 0), 0), 0)
- AgentAverageWorkTime
	- Expression - ROUND(ISNULL(AgentWorkTime * 1.0 / NULLIF(AgentWorkCount, 0), 0), 0)
- AgentMaxNotReadyTime
	- Table - dbo.Agent_State_Trace
	- Column - MaxDuration in table caching.TodayAgentStateStatistics
		- MaxDuration - maximum from all durations which the agent spent in the not ready state (dbo.Agent_State_Trace.AgentState = 2) - the longest period of time from the time when the agent is switched to that state until he is switched to another state
- AgentMaxReadyTime
	- Table - dbo.Agent_State_Trace
	- Column - MaxDuration in table caching.TodayAgentStateStatistics
		- MaxDuration - maximum from all durations which the agent spent in the ready state (dbo.Agent_State_Trace.AgentState = 3) - the longest period of time from the time when the agent is switched to that state until he is switched to another state
- AgentMaxWorkNotReadyTime
	- Table - dbo.Agent_State_Trace
	- Column - MaxDuration in table caching.TodayAgentStateStatistics
		- MaxDuration - maximum from all durations which the agent spent in the work not ready state (dbo.Agent_State_Trace.AgentState = 5) - the longest period of time from the time when the agent is switched to that state until he is switched to another state
- AgentMaxWorkReadyTime
	- Table - dbo.Agent_State_Trace
	- Column - MaxDuration in table caching.TodayAgentStateStatistics
		- MaxDuration - maximum from all durations which the agent spent in the work ready state (dbo.Agent_State_Trace.AgentState = 6) - the longest period of time from the time when the agent is switched to that state until he is switched to another state
- AgentMaxWorkTime
	- Table - dbo.Agent_State_Trace
	- Column - MaxDuration in table caching.TodayAgentStateStatistics
		- MaxDuration - maximum from all durations which the agent spent in the work state (dbo.Agent_State_Trace.AgentState = 5 OR 6) - the longest period of time from the time when the agent is switched to that state until he is switched to another state
- AgentNotReadyCount
	- Table - dbo.Agent_State_Trace
	- Column - CountDuration in table caching.TodayAgentStateStatistics
		- CountDuration - the total count of switching of agent to not ready state (dbo.Agent_State_Trace.AgentState = 2) - the other words how many times agent changed his status on this
- AgentNotReadyTime
	- Table - dbo.Agent_State_Trace
	- Column - TotalDuration in table caching.TodayAgentStateStatistics
		- TotalDuration - the total time which the agent spent in a not ready state (dbo.Agent_State_Trace.AgentState = 2) (this value is counted as sum of all duration for agent in concrete state)
- AgentReadyCount
	- Table - dbo.Agent_State_Trace
	- Column - CountDuration in table caching.TodayAgentStateStatistics
		- CountDuration - the total count of switching of agent to ready state (dbo.Agent_State_Trace.AgentState = 3) - the other words how many times agent changed his status on this
- AgentReadyTime
	- Table - dbo.Agent_State_Trace
	- Column - TotalDuration in table caching.TodayAgentStateStatistics
		- TotalDuration - the total time which the agent spent in a ready state (dbo.Agent_State_Trace.AgentState = 3) (this value is counted as sum of all duration for agent in concrete state)
- AgentWorkNotReadyCount
	- Table - dbo.Agent_State_Trace
	- Column - CountDuration in table caching.TodayAgentStateStatistics
		- CountDuration - the total count of switching of agent to work not ready state (dbo.Agent_State_Trace.AgentState = 5) - the other words how many times agent changed his status on this
- AgentWorkNotReadyTime
	- Table - dbo.Agent_State_Trace
	- Column - TotalDuration in table caching.TodayAgentStateStatistics
		- TotalDuration - the total time which the agent spent in a work not ready state (dbo.Agent_State_Trace.AgentState = 5) (this value is counted as sum of all duration for agent in concrete state)
- AgentWorkReadyCount
	- Table - dbo.Agent_State_Trace
	- Column - CountDuration in table caching.TodayAgentStateStatistics
		- CountDuration - the total count of switching of agent to work ready state (dbo.Agent_State_Trace.AgentState = 6) - the other words how many times agent changed his status on this
- AgentWorkReadyTime
	- Table - dbo.Agent_State_Trace
	- Column - TotalDuration in table caching.TodayAgentStateStatistics
		- TotalDuration - the total time which the agent spent in a work ready state (dbo.Agent_State_Trace.AgentState = 6) (this value is counted as sum of all duration for agent in concrete state)
- AgentWorkCount
	- Table - dbo.Agent_State_Trace
	- Column - CountDuration in table caching.TodayAgentStateStatistics
		- CountDuration - the total count of switching of agent to work state (dbo.Agent_State_Trace.AgentState = 5 || 6) - the other words how many times agent changed his status on this
- AgentWorkTime
	- Table - dbo.Agent_State_Trace
	- Column - TotalDuration in table caching.TodayAgentStateStatistics
		- TotalDuration - the total time which the agent spent in a work state (dbo.Agent_State_Trace.AgentState = 5 || 6) (this value is counted as sum of all duration for agent in concrete state)

---

## AgentStateStatisticsSinceLogin
Attention
This Grid function calculates voice statistics only, i.e. `MRDomainID = 1`.

- AgentId
	- Table - dbo.Agent
	- Column - SkillTargetID
- AgentAverageNotReadyTime
	- Expression - ROUND(ISNULL(AgentNotReadyTime * 1.0 / NULLIF(AgentNotReadyCount, 0), 0), 0)
- AgentNotReadyCount
	- Table - dbo.Agent_Real_Time, dbo.Agent_State_Trace
	- Column - CountDuration + (0|1)
		- CountDuration - the total count of switching of agent to not ready state
		- (0|1) – 1 if agent is in not ready state now
- AgentNotReadyTime
	- Table - dbo.Agent_Real_Time, dbo.Agent_State_Trace
	- Column - TimeInState + Duration
		- TimeInState (table dbo.Agent_Real_Time)
		- Duration (table caching.DurationsForAgents) – total time which agent spent in not ready state (dbo.Agent_State_Trace.AgentState = 2)

---

## AgentStatistics
Attention
This Grid function calculates voice statistics only, i.e. `MRDomainID = 1`.

- AgentId
	- Table - dbo.Agent
	- Column - SkillTargetID
- AgentLoggedInTime
	- Table - dbo.Agent_Skill_Group_Interval
	- Column - LoggedOnTime
- AgentNotReadyTime
	- Table - dbo.Agent_Skill_Group_Interval
	- Column - NotReadyTime
- AgentReadyTime
	- Table - dbo.Agent_Skill_Group_Interval
	- Column - AvailTime
- CallsAbandonRate
	- Expression - ROUND(ISNULL(CallsAbandoned * 1.0 / NULLIF(CallsOffered, 0), 0), 0)
- CallsAbandoned
	- Table - dbo.Agent_Skill_Group_Interval
	- Column - AbandonRingCalls
- CallsAbandonedOnHold
	- Table - dbo.Agent_Skill_Group_Interval
	- Column - AbandonHoldCalls
- CallsAnswerWaitTime
	- Table - dbo.Agent_Skill_Group_Interval
	- Column - AnswerWaitTime
- CallsAnswered
	- Table - dbo.Agent_Skill_Group_Interval
	- Column - CallsAnswered
- CallsAutoOut
	- Table - dbo.Agent_Skill_Group_Interval
	- Column - AutoOutCalls
- CallsAutoOutHandleTime
	- Table - dbo.Agent_Skill_Group_Interval
	- Column - AutoOutCallsTime
- CallsAutoOutOnHold
	- Table - dbo.Agent_Skill_Group_Interval
	- Column - AutoOutCallsOnHold
- CallsAutoOutOnHoldTime
	- Table - dbo.Agent_Skill_Group_Interval
	- Column - AutoOutCallsOnHoldTime
- CallsAutoOutTalkHoldTime
	- Table - dbo.Agent_Skill_Group_Interval
	- Column - AutoOutCallsTalkTime
- CallsAutoOutTalkTime
	- Table - dbo.Agent_Skill_Group_Interval
	- Column - TalkAutoOutTime
- CallsAverageInboundHoldTime
	- Expression - ROUND(ISNULL(CallsInboundOnHoldTime * 1.0 / NULLIF(CallsInboundOnHold, 0), 0), 0)
- CallsAverageOutboundTalkTime
	- Expression - ROUND(ISNULL(CallsOutboundTalkTime * 1.0 / NULLIF(CallsOutbound, 0), 0), 0)
- CallsAverageRingTime
	- Expression - ROUND(ISNULL(CallsRingTime * 1.0 / NULLIF(CallsOffered, 0), 0), 0)
- CallsAverageSpeedOfAnswer
	- Expression - ROUND(ISNULL(CallsAnswerWaitTime * 1.0 / NULLIF(CallsAnswered, 0), 0), 0)
- CallsAverageTalkTime
	- Expression - ROUND(ISNULL(CallsTalkTime * 1.0 / NULLIF(CallsHandled, 0), 0), 0)
- CallsAverageWorkTime
	- Expression - ROUND(ISNULL(CallsWorkTime * 1.0 / NULLIF(CallsHandled, 0), 0), 0)
- CallsHandleRate
	- Expression - ROUND(ISNULL(CallsHandled * 1.0 / NULLIF(CallsOffered, 0), 0), 0)
- CallsHandleTime
	- Table - dbo.Agent_Skill_Group_Interval
	- Column - HoldTime + TalkInTime + WorkNotReadyTime + WorkReadyTime
- CallsHandled
	- Table - dbo.Agent_Skill_Group_Interval
	- Column - CallsHandled
- CallsHoldTime
	- Table - dbo.Agent_Skill_Group_Interval
	- Column - HoldTime
- CallsInboundOnHold
	- Table - dbo.Agent_Skill_Group_Interval
	- Column - IncomingCallsOnHold
- CallsInboundOnHoldTime
	- Table - dbo.Agent_Skill_Group_Interval
	- Column - IncomingCallsOnHoldTime
- CallsInternal
	- Table - dbo.Agent_Skill_Group_Interval
	- Column - InternalCalls
- CallsOffered
	- Table - dbo.Agent_Skill_Group_Interval
	- Column - AbandonRingCalls + CallsAnswered + RedirectNoAnsCalls
- CallsOutbound
	- Table - dbo.Agent_Skill_Group_Interval
	- Column - AgentOutCalls
- CallsOutboundTalkTime
	- Table - dbo.Agent_Skill_Group_Interval
	- Column - AgentOutCallsTalkTime
- CallsRedirectedOnNoAnswer
	- Table - dbo.Agent_Skill_Group_Interval
	- Column - RedirectNoAnsCalls
- CallsRingTime
	- Table - dbo.Agent_Skill_Group_Interval
	- Column - ReservedStateTime
- CallsTalkTime
	- Table - dbo.Agent_Skill_Group_Interval
	- Column - TalkInTime
- CallsTransferredIn
	- Table - dbo.Agent_Skill_Group_Interval
	- Column - TransferredInCalls
- CallsTransferredOut
	- Table - dbo.Agent_Skill_Group_Interval
	- Column - TransferredOutCalls
- CallsWorkNotReadyTime
	- Table - dbo.Agent_Skill_Group_Interval
	- Column - WorkNotReadyTime
- CallsWorkReadyTime
	- Table - dbo.Agent_Skill_Group_Interval
	- Column - WorkReadyTime
- CallsWorkTime
	- Table - dbo.Agent_Skill_Group_Interval
	- Column - WorkNotReadyTime + WorkReadyTime

---

## AgentStatisticsDialer
- AgentId
	- Table - dbo.Agent
	- Column - SkillTargetID
- CallsAverageHandleTime
	- Expression - ROUND(ISNULL(CallsHandleTime * 1.0 / NULLIF(CallsConnected, 0), 0), 0)
- CallsAverageReservationTime
	- Expression - ROUND(ISNULL(CallsReservationTime * 1.0 / NULLIF(CallsConnected, 0), 0), 0)
- CallsConnected
	- Table - dbo.Dialer_Detail
	- Column - COUNT(*)
	- Where - CallResult = 10
- CallsHandleTime
	- Table - dbo.Dialer_Detail
	- Column - CallDuration
	- Where - CallResult = 10
- CallsReservationTime
	- Table - dbo.Dialer_Detail
	- Column - ReservationCallDuration
	- Where - CallResult = 10

---

## AgentStatisticsTCD
Attention
This Grid function calculates voice statistics only, i.e. `MRDomainID = 1`.

- AgentId
	- Table - dbo.Agent
	- Column - SkillTargetID
- CallsAverageHandleTime
	- Expression - ROUND(ISNULL(CallsHandleTime * 1.0 / NULLIF(CallsHandled, 0), 0), 0)
- CallsAverageHoldTime
	- Expression - ROUND(ISNULL(CallsHoldTime * 1.0 / NULLIF(CallsHandled, 0), 0), 0)
- CallsAverageTalkTime
	- Expression - ROUND(ISNULL(CallsTalkTime * 1.0 / NULLIF(CallsHandled, 0), 0), 0)
- CallsAverageWorkTime
	- Expression - ROUND(ISNULL(CallsWorkTime * 1.0 / NULLIF(CallsHandled, 0), 0), 0)
- CallsHandleTime
	- Table - dbo.Termination_Call_Detail
	- Column - HoldTime + TalkTime + WorkTime
- CallsHandled
	- Table - dbo.Termination_Call_Detail
	- Column - COUNT(*)
	- Where - TalkTime > 0 AND CallDispositionFlag = 1
- CallsHoldTime
	- Table - dbo.Termination_Call_Detail
	- Column - HoldTime
- CallsMaxTalkTime
	- Table - dbo.Termination_Call_Detail
	- Column - TalkTime
- CallsTalkTime
	- Table - dbo.Termination_Call_Detail
	- Column - TalkTime
- CallsWorkTime
	- Table - dbo.Termination_Call_Detail
	- Column - WorkTime

---

## CallTypeStatistics
Note: This Grid function uses dbo.Call_Type_Real_Time for most of the columns to calculate the values for the ongoing interval which are then added to the interval values making them effectively real time while supporting different time zones.

- CallTypeId
	- Table - dbo.Call_Type
	- Column - CallTypeID
- CallTypeName
	- Table - dbo.Call_Type
	- Column - EnterpriseName
- CallsAbandoned
	- Table - dbo.Call_Type_Interval
	- Column - TotalCallsAband
- CallsAbandonedInServiceLevel
	- Table - dbo.Call_Type_Interval
	- Column - ServiceLevelAband
- CallsAbandonRate
	- Expression - ROUND(ISNULL(CallsAbandoned * 1.0 / NULLIF(CallsOffered, 0), 0), 0)
- CallsAnswered
	- Table - dbo.Call_Type_Interval
	- Column - CallsAnswered
- CallsAnsweredInServiceLevel
	- Table - dbo.Call_Type_Interval
	- Column - ServiceLevelCalls
- CallsAnswerWaitTime
	- Table - dbo.Call_Type_Interval
	- Column - AnswerWaitTime
- CallsAverageHandleTime
	- Expression - ROUND(ISNULL(CallsHandleTime * 1.0 / NULLIF(CallsHandled, 0), 0), 0)
- CallsAverageHoldTime
	- Expression - ROUND(ISNULL(CallsHoldTime * 1.0 / NULLIF(CallsHeld, 0), 0), 0)
- CallsAverageQueueTime
	- Expression - ROUND(ISNULL(CallsQueueTime * 1.0 / NULLIF(CallsQueued, 0), 0), 0)
- CallsAverageRingTime
	- Expression - ROUND(ISNULL(CallsRingTime * 1.0 / NULLIF(CallsOfferedToAgent, 0), 0), 0)
- CallsAverageSpeedOfAnswer
	- Expression - ROUND(ISNULL(CallsAnswerWaitTime * 1.0 / NULLIF(CallsAnswered, 0), 0), 0)
- CallsAverageTalkTime
	- Expression - ROUND(ISNULL(CallsTalkTime * 1.0 / NULLIF(CallsAnswered, 0), 0), 0)
- CallsHandleRate
	- Expression - ROUND(ISNULL(CallsHandled * 1.0 / NULLIF(CallsOffered, 0), 0), 0)
- CallsHandleTime
	- Table - dbo.Call_Type_Interval
	- Column - HandleTime
- CallsHandled
	- Table - dbo.Call_Type_Interval
	- Column - CallsHandled
- CallsHeld (Interval only)
	- Table - dbo.Call_Type_Interval
	- Column - CallsOnHold
- CallsHoldTime (Interval only)
	- Table - dbo.Call_Type_Interval
	- Column - HoldTime
- CallsLongestWaitTime (Interval only)
	- Table - dbo.Call_Type_Interval
	- Column - MaxCallWaitTime
- CallsOffered
	- Table - dbo.Call_Type_Interval
	- Column - CallsOffered
- CallsOfferedToAgent
	- Table - dbo.Call_Type_Interval
	- Column - CallsHandled + CallsRONA + RouterCallsAbandToAgent
- CallsRedirectedOnNoAnswer
	- Table - dbo.Call_Type_Interval
	- Column - CallsRONA
- CallsRingTime
	- Table - dbo.Call_Type_Interval
	- Column - AnswerWaitTime + DelayAgentAbandTime
- CallsServiceLevel
	- Expression - ROUND(ISNULL(CallsServiceLevelAnswered * 1.0 / NULLIF(CallsServiceLevelOffered, 0), 0), 0)
- CallsServiceLevelAnswered
	- Table - dbo.Call_Type_Interval
	- Column - IIF(ServiceLevelType = 3, ServiceLevelCalls + ServiceLevelAband, ServiceLevelCalls)
- CallsServiceLevelOffered
	- Table - dbo.Call_Type_Interval
	- Column - IIF(ServiceLevelType = 1, ServiceLevelCallsOffered - ServiceLevelAband, ServiceLevelCallsOffered)
- CallsTalkTime
	- Table - dbo.Call_Type_Interval
	- Column - TalkTime
- CallsQueueTime
	- Table - dbo.Call_Type_Interval
	- Column - RouterQueueWaitTime
- CallsQueued
	- Table - dbo.Call_Type_Interval
	- Column - RouterQueueCalls

---

## CallTypeStatisticsCTSG
Note: This Grid function uses dbo.Call_Type_Real_Time for most of the columns to calculate the values for the ongoing interval which are then added to the interval values making them effectively real time while supporting different time zones.

- CallTypeId
	- Table - dbo.Call_Type
	- Column - CallTypeID
- CallTypeName
	- Table - dbo.Call_Type
	- Column - EnterpriseName
- CallsDequeued (Interval only)
	- Table - dbo.Call_Type_SG_Interval
	- Column - RouterCallsDequeued
- CallsAverageQueueTime
	- Expression - ROUND(ISNULL(CallsQueueTime * 1.0 / NULLIF(CallsQueued, 0), 0), 0)
- CallsQueueTime
	- Table - dbo.Call_Type_SG_Interval
	- Column - RouterQueueWaitTime
- CallsQueued
	- Table - dbo.Call_Type_SG_Interval
	- Column - RouterQueueCalls

---

## CallTypeStatisticsRT
- CallTypeId
	- Table - dbo.Call_Type
	- Column - CallTypeID
- CallTypeName
	- Table - dbo.Call_Type
	- Column - EnterpriseName
- CallsAbandoned
	- Table - dbo.Call_Type_Real_Time
	- Column - TotalCallsAbandToday
- CallsAbandonedInServiceLevel
	- Table - dbo.Call_Type_Real_Time
	- Column - ServiceLevelAbandToday
- CallsAbandonedTo5
	- Table - dbo.Call_Type_Real_Time
	- Column - TotalCallsAbandTo5
- CallsAbandonRate
	- Expression - ROUND(ISNULL(CallsAbandoned * 1.0 / NULLIF(CallsOffered, 0), 0), 0)
- CallsAbandonRateTo5
	- Expression - ROUND(ISNULL(CallsAbandonedTo5 * 1.0 / NULLIF(CallsOfferedTo5, 0), 0), 0)
- CallsAnswered
	- Table - dbo.Call_Type_Real_Time
	- Column - CallsAnsweredToday
- CallsAnsweredInServiceLevel
	- Table - dbo.Call_Type_Real_Time
	- Column - ServiceLevelCallsToday
- CallsAnswerWaitTime
	- Table - dbo.Call_Type_Real_Time
	- Column - AnswerWaitTimeToday
- CallsAverageHandleTime
	- Expression - ROUND(ISNULL(CallsHandleTime * 1.0 / NULLIF(CallsHandled, 0), 0), 0)
- CallsAverageQueueTime
	- Expression - ROUND(ISNULL(CallsQueueTime * 1.0 / NULLIF(CallsQueued, 0), 0), 0)
- CallsAverageRingTime
	- Expression - ROUND(ISNULL(CallsRingTime * 1.0 / NULLIF(CallsOfferedToAgent, 0), 0), 0)
- CallsAverageSpeedOfAnswer
	- Expression - ROUND(ISNULL(CallsAnswerWaitTime * 1.0 / NULLIF(CallsAnswered, 0), 0), 0)
- CallsAverageTalkTime
	- Expression - ROUND(ISNULL(CallsTalkTime * 1.0 / NULLIF(CallsAnswered, 0), 0), 0)
- CallsAtIVR
	- Table - dbo.Call_Type_Real_Time
	- Column - CallsAtVRUNow
- CallsHandleTime
	- Table - dbo.Call_Type_Real_Time
	- Column - HandleTimeToday
- CallsHandled
	- Table - dbo.Call_Type_Real_Time
	- Column - CallsHandledToday
- CallsHandledTo5
	- Table - dbo.Call_Type_Real_Time
	- Column - CallsHandledTo5
- CallsHandleRate
	- Expression - ROUND(ISNULL(CallsHandled * 1.0 / NULLIF(CallsOffered, 0), 0), 0)
- CallsHandleRateTo5
	- Expression - ROUND(ISNULL(CallsHandledTo5 * 1.0 / NULLIF(CallsOfferedTo5, 0), 0), 0)
- CallsInQueue
	- Table - dbo.Call_Type_Real_Time
	- Column - RouterCallsQNow
- CallsLongestWaiting
	- Table - dbo.Call_Type_Real_Time
	- Column - DATEDIFF(SECOND, RouterLongestCallQUtc, GETUTCDATE())
- CallsOffered
	- Table - dbo.Call_Type_Real_Time
	- Column - CallsOfferedToday
- CallsOfferedTo5
	- Table - dbo.Call_Type_Real_Time
	- Column - CallsOfferedTo5
- CallsOfferedToAgent
	- Table - dbo.Call_Type_Real_Time
	- Column - RouterCallsAbandToAgentToday + CallsHandledToday + CallsRONAToday
- CallsQueueTime
	- Table - dbo.Call_Type_Real_Time
	- Column - RouterQueueWaitTimeToday
- CallsQueued
	- Table - dbo.Call_Type_Real_Time
	- Column - RouterQueueCallsToday
- CallsRedirectedOnNoAnswer
	- Table - dbo.Call_Type_Real_Time
	- Column - CallsRONAToday
- CallsRingTime
	- Table - dbo.Call_Type_Real_Time
	- Column - DelayAgentAbandTimeToday + AnswerWaitTimeToday
- CallsServiceLevel
	- Expression - ROUND(ISNULL(CallsServiceLevelAnswered * 1.0 / NULLIF(CallsServiceLevelOffered, 0), 0), 0)
- CallsServiceLevelAnswered
	- Table - dbo.Call_Type_Real_Time
	- Column - IIF(ServiceLevelType = 3, ServiceLevelCallsToday + ServiceLevelAbandToday, ServiceLevelCallsToday)
- CallsServiceLevelAnsweredHalf
	- Table - dbo.Call_Type_Real_Time
	- Column - IIF(ServiceLevelType = 3, ServiceLevelCallsHalf + ServiceLevelAbandHalf, ServiceLevelCallsHalf)
- CallsServiceLevelAnsweredTo5
	- Table - dbo.Call_Type_Real_Time
	- Column - IIF(ServiceLevelType = 3, ServiceLevelCallsTo5 + ServiceLevelAbandTo5, ServiceLevelCallsTo5)
- CallsServiceLevelHalf
	- Expression - ROUND(ISNULL(CallsServiceLevelAnsweredHalf * 1.0 / NULLIF(CallsServiceLevelOfferedHalf, 0), 0), 0)
- CallsServiceLevelOffered
	- Table - dbo.Call_Type_Real_Time
	- Column - IIF(ServiceLevelType = 1, ServiceLevelCallsOfferedToday - ServiceLevelAbandToday, ServiceLevelCallsOfferedToday)
- CallsServiceLevelOfferedHalf
	- Table - dbo.Call_Type_Real_Time
	- Column - IIF(ServiceLevelType = 1, ServiceLevelCallsOfferedHalf - ServiceLevelAbandHalf, ServiceLevelCallsOfferedHalf)
- CallsServiceLevelOfferedTo5
	- Table - dbo.Call_Type_Real_Time
	- Column - IIF(ServiceLevelType = 1, ServiceLevelCallsOfferedTo5 - ServiceLevelAbandTo5, ServiceLevelCallsOfferedTo5)
- CallsServiceLevelTo5
	- Expression - ROUND(ISNULL(CallsServiceLevelAnsweredTo5 * 1.0 / NULLIF(CallsServiceLevelOfferedTo5, 0), 0), 0)
- CallsTalkTime
	- Table - dbo.Call_Type_Real_Time
	- Column - TalkTimeToday

---

## CallTypeStatisticsTCD
- CallTypeId
	- Table - dbo.Call_Type
	- Column - CallTypeID
- CallTypeName
	- Table - dbo.Call_Type
	- Column - EnterpriseName
- CallsAbandonedShort
	- Table - dbo.Termination_Call_Detail
	- Column - COUNT(*)
	- Where - CallDisposition = 7
- CallsAverageRingTime
	- Expression - ROUND(ISNULL(CallsRingTime * 1.0 / NULLIF(CallsOffered, 0), 0), 0)
- CallsOffered
	- Table - dbo.Termination_Call_Detail
	- Column - COUNT(*)
	- Where - RingTime > 0
- CallsRingTime
	- Table - dbo.Termination_Call_Detail
	- Column - RingTime + NetworkTime + NetQTime + LocalQTime
	- Where - TalkTime > 0

---

## CallVariables
Copy from legacy dev docs

---

## CampaignStatisticsRT
- CampaignId
	- Table - dbo.Campaign_Query_Rule_Real_Time
	- Column - CampaignID
- CampaignName
	- Table - dbo.Campaign
	- Column - CampaignName
- Abandon
	- Table - dbo.Campaign_Query_Rule_Real_Time
	- Column - AbandonDetectCount
- AbandonToIVR
	- Table - dbo.Campaign_Query_Rule_Real_Time
	- Column - AbandonToIVRCount
- AgentClosed
	- Table - dbo.Campaign_Query_Rule_Real_Time
	- Column - AgentClosedCount
- AgentRejected
	- Table - dbo.Campaign_Query_Rule_Real_Time
	- Column - AgentRejectedCount
- Attempted
	- Table - dbo.Campaign_Query_Rule_Real_Time
	- Column - AttemptedCount
- AvailableToDial
	- Table - dbo.Campaign_Query_Rule_Real_Time
	- Column - TotalCount - VoiceCount - ClosedCount
- Busy
	- Table - dbo.Campaign_Query_Rule_Real_Time
	- Column - BusyCount
- Callback
	- Table - dbo.Campaign_Query_Rule_Real_Time
	- Column - CallBackCount
- Cancelled
	- Table - dbo.Campaign_Query_Rule_Real_Time
	- Column - CancelledDetectCount
- Closed
	- Table - dbo.Campaign_Query_Rule_Real_Time
	- Column - ClosedCount
- CustomerAbandon
	- Table - dbo.Campaign_Query_Rule_Real_Time
	- Column - CustomerAbandonDetectCount
- CustomerContacted
	- Table - dbo.Campaign_Query_Rule_Real_Time
	- Column - VoiceCount
- NoAnswer
	- Table - dbo.Campaign_Query_Rule_Real_Time
	- Column - NoAnswerDetectCount
- NoDialTone
	- Table - dbo.Campaign_Query_Rule_Real_Time
	- Column - NoDialToneDetectCount
- NoRingBack
	- Table - dbo.Campaign_Query_Rule_Real_Time
	- Column - NoRingBackDetectCount
- PersonalCallback
	- Table - dbo.Campaign_Query_Rule_Real_Time
	- Column - PersonalCallbackCount
- TalkTime
	- Table - dbo.Campaign_Query_Rule_Real_Time
	- Column - TalkTimeCount
- Total
	- Table - dbo.Campaign_Query_Rule_Real_Time
	- Column - TotalCount
- WrapupTime
	- Table - dbo.Campaign_Query_Rule_Real_Time
	- Column - WrapupTimeCount
- WrongNumber
	- Table - dbo.Campaign_Query_Rule_Real_Time
	- Column - WrongNumberCount

---

## DialerStatisticsRT
- DialerId
	- Table - dbo.Dialer_Real_Time
	- Column - DialerID
- DialerName
	- Table - dbo.Dialer
	- Column - DialerName
- CallsAbandoned
	- Table - dbo.Dialer_Real_Time
	- Column - AbandonDetectToday
- CallsAbandonedToIVRHalf
	- Table - dbo.Dialer_Real_Time
	- Column - AbandonToIVRHalf
- CallsAgentClosedHalf
	- Table - dbo.Dialer_Real_Time
	- Column - AgentClosedDetectHalf
- CallsAgentRejectedHalf
	- Table - dbo.Dialer_Real_Time
	- Column - AgentRejectedDetectHalf
- CallsAttempted
	- Table - dbo.Dialer_Real_Time
	- Column - ContactsDialedToday
- CallsCallback
	- Table - dbo.Dialer_Real_Time
	- Column - CallbackCount
- CallsCancelledHalf
	- Table - dbo.Dialer_Real_Time
	- Column - CancelledDetectHalf
- CallsCustomerAbandonHalf
	- Table - dbo.Dialer_Real_Time
	- Column - CustomerAbandonDetectHalf
- CallsNoAnswer
	- Table - dbo.Dialer_Real_Time
	- Column - NoAnswerDetectToday
- CallsNoRingBackHalf
	- Table - dbo.Dialer_Real_Time
	- Column - NoRingBackDetectHalf
- CallsPersonalCallback
	- Table - dbo.Dialer_Real_Time
	- Column - PersonalCallbackCount

---

## PrecisionQueueAgentNotReady
Note: @reasonCodes contains the values of the ReasonCodes calculation parameter.

- PrecisionQueueId
	- Table - dbo.Precision_Queue
	- Column - PrecisionQueueID
- PrecisionQueueName
	- Table - dbo.Precision_Queue
	- Column - EnterpriseName
- AgentsNotReady
	- Table - dbo.Agent_Real_Time
	- Column - COUNT(*)
	- Where - AgentState = 2 AND ReasonCode IN (SELECT [Id] FROM @reasonCodes)

---

## PrecisionQueueStatistics
- PrecisionQueueId
	- Table - dbo.Precision_Queue
	- Column - PrecisionQueueID
- PrecisionQueueName
	- Table - dbo.Precision_Queue
	- Column - EnterpriseName
- CallsAbandonRate
	- Expression - ROUND(ISNULL(CallsAbandoned * 1.0 / NULLIF(CallsOffered, 0), 0), 0)
- CallsAbandoned
	- Table - dbo.Router_Queue_Interval
	- Column - CallsAbandQ + CallsAbandToAgent
- CallsAbandonedInServiceLevel
	- Table - dbo.Router_Queue_Interval
	- Column - ServiceLevelCallsAband
- CallsDequeued
	- Table - dbo.Router_Queue_Interval
	- Column - CallsDequeued
- CallsHandledInServiceLevel
	- Table - dbo.Router_Queue_Interval
	- Column - ServiceLevelCalls
- CallsLongestWaitTime
	- Table - dbo.Router_Queue_Interval
	- Column - MaxCallWaitTime
- CallsOffered
	- Table - dbo.Router_Queue_Interval
	- Column - CallsOffered
- CallsOfferedStep1
	- Table - dbo.Router_Queue_Interval
	- Column - OfferedStep1
- CallsOfferedStep2
	- Table - dbo.Router_Queue_Interval
	- Column - OfferedStep2
- CallsOfferedStep3
	- Table - dbo.Router_Queue_Interval
	- Column - OfferedStep3
- CallsOfferedStep4
	- Table - dbo.Router_Queue_Interval
	- Column - OfferedStep4
- CallsOfferedStep5
	- Table - dbo.Router_Queue_Interval
	- Column - OfferedStep5
- CallsOfferedStep6To10
	- Table - dbo.Router_Queue_Interval
	- Column - OfferedStep6 + OfferedStep7 + OfferedStep8 + OfferedStep9 + OfferedStep10
- CallsQueued
	- Table - dbo.Router_Queue_Interval
	- Column - QueueCalls
- CallsServiceLevel
	- Expression - ROUND(ISNULL(CallsServiceLevelAnswered * 1.0 / NULLIF(CallsServiceLevelOffered, 0), 0), 0)
- CallsServiceLevelAnswered
	- Table - dbo.Router_Queue_Interval
	- Column - IIF(ServiceLevelType = 3, ServiceLevelCalls + ServiceLevelCallsAband, ServiceLevelCalls)
- CallsServiceLevelOffered
	- Table - dbo.Router_Queue_Interval
	- Column - IIF(ServiceLevelType = 1, ServiceLevelCallsOffered - ServiceLevelCallsAband - CallsDequeued, ServiceLevelCallsOffered - CallsDequeued)

---

## PrecisionQueueStatisticsCTSG
- PrecisionQueueId
	- Table - dbo.Precision_Queue
	- Column - PrecisionQueueID
- PrecisionQueueName
	- Table - dbo.Precision_Queue
	- Column - EnterpriseName
- CallsAnswerWaitTime
	- Table - dbo.Call_Type_SG_Interval
	- Column - AnswerWaitTime + CallDelayAbandTime
- CallsAnswered
	- Table - dbo.Call_Type_SG_Interval
	- Column - CallsAnswered
- CallsAverageAnswerWaitTime
	- Expression - ROUND(ISNULL(CallsAnswerWaitTime * 1.0 / NULLIF(CallsAnswered, 0), 0), 0)
- CallsAverageQueueTime
	- Expression - ROUND(ISNULL(CallsQueueTime * 1.0 / NULLIF(CallsQueued, 0), 0), 0)
- CallsQueueTime
	- Table - dbo.Call_Type_SG_Interval
	- Column - RouterQueueWaitTime
- CallsQueued
	- Table - dbo.Call_Type_SG_Interval
	- Column - RouterQueueCalls

---

## PrecisionQueueStatisticsRT
- PrecisionQueueId
	- Table - dbo.Precision_Queue
	- Column - PrecisionQueueID
- PrecisionQueueName
	- Table - dbo.Precision_Queue
	- Column - EnterpriseName
- AgentsBusyOther
	- Table - dbo.Precision_Q_Real_Time
	- Column - BusyOther
- AgentsLoggedIn
	- Table - dbo.Precision_Q_Real_Time
	- Column - LoggedOn
- AgentsNotReady
	- Table - dbo.Precision_Q_Real_Time
	- Column - NotReady
- AgentsOnHold
	- Table - dbo.Precision_Q_Real_Time
	- Column - Hold
- AgentsReady
	- Table - dbo.Precision_Q_Real_Time
	- Column - IcmAvailable
- AgentsTalking
	- Table - dbo.Precision_Q_Real_Time
	- Column - TalkingIn
- AgentsWorkNotReady
	- Table - dbo.Precision_Q_Real_Time
	- Column - WorkNotReady
- AgentsWorkReady
	- Table - dbo.Precision_Q_Real_Time
	- Column - WorkReady
- CallsAnswerWaitTimeTo5
	- Table - dbo.Precision_Q_Real_Time
	- Column - AnswerWaitTimeTo5
- CallsAverageSpeedOfAnswerTo5
	- Expression - ROUND(ISNULL(CallsAnswerWaitTimeTo5 * 1.0 / NULLIF(CallsAnsweredTo5, 0), 0), 0)
- CallsAnsweredTo5
	- Table - dbo.Precision_Q_Real_Time
	- Column - CallsAnsweredTo5
- CallsInQueue
	- Table - dbo.Precision_Q_Real_Time
	- Column - CallsQNow
- CallsLongestWaiting
	- Table - dbo.Precision_Q_Real_Time
	- Column - DATEDIFF(SECOND, LongestCallInQUtc, GETUTCDATE())
- CallsOfferedTo5
	- Table - dbo.Precision_Q_Real_Time
	- Column - CallsOfferedTo5

---

## PrecisionQueueStatisticsSG
- PrecisionQueueId
	- Table - dbo.Precision_Queue
	- Column - PrecisionQueueID
- PrecisionQueueName
	- Table - dbo.Precision_Queue
	- Column - EnterpriseName
- CallsAbandonedInRinging
	- Table - dbo.Skill_Group_Interval
	- Column - AbandonRingCalls
- CallsAbandonedOnHold
	- Table - dbo.Skill_Group_Interval
	- Column - AbandonHoldCalls
- CallsAnswerWaitTime
	- Table - dbo.Skill_Group_Interval
	- Column - AnswerWaitTime
- CallsAnswered
	- Table - dbo.Skill_Group_Interval
	- Column - CallsAnswered
- CallsAverageHandleTime
	- Expression - ROUND(ISNULL(CallsHandleTime * 1.0 / NULLIF(CallsHandled, 0), 0), 0)
- CallsAverageOutboundTalkTime
	- Expression - ROUND(ISNULL(CallsOutboundTalkTime * 1.0 / NULLIF(CallsOutbound, 0), 0), 0)
- CallsAverageSpeedOfAnswer
	- Expression - ROUND(ISNULL(CallsAnswerWaitTime * 1.0 / NULLIF(CallsAnswered, 0), 0), 0)
- CallsAverageTalkTime
	- Expression - ROUND(ISNULL(CallsTalkTime * 1.0 / NULLIF(CallsHandled, 0), 0), 0)
- CallsHandleRate
	- Expression - ROUND(ISNULL(CallsHandled * 1.0 / NULLIF(CallsOffered, 0), 0), 0)
- CallsHandleTime
	- Table - dbo.Skill_Group_Interval
	- Column - HandledCallsTime
- CallsHandled
	- Table - dbo.Skill_Group_Interval
	- Column - CallsHandled
- CallsOffered
	- Table - dbo.Skill_Group_Interval
	- Column - RouterCallsOffered
- CallsOutbound
	- Table - dbo.Skill_Group_Interval
	- Column - AgentOutCalls
- CallsOutboundTalkTime
	- Table - dbo.Skill_Group_Interval
	- Column - AgentOutCallsTalkTime
- CallsRedirectedOnNoAnswer
	- Table - dbo.Skill_Group_Interval
	- Column - RedirectNoAnsCalls
- CallsTalkTime
	- Table - dbo.Skill_Group_Interval
	- Column - HandledCallsTalkTime
- CallsTotalOffered
	- Table - dbo.Skill_Group_Interval
	- Column - AbandonRingCalls + RouterCallsAbandQ + CallsHandled + RedirectNoAnsCalls

---

## PrecisionQueueStatisticsTCD
- PrecisionQueueId
	- Table - dbo.Precision_Queue
	- Column - PrecisionQueueID
- PrecisionQueueName
	- Table - dbo.Precision_Queue
	- Column - EnterpriseName
- CallsAbandonRate
	- Expression - ROUND(ISNULL(CallsAbandoned * 1.0 / NULLIF(CallsOffered, 0), 0), 0)
- CallsAbandoned
	- Table - dbo.Termination_Call_Detail
	- Column - COUNT(*)
	- Where - TalkTime <= 0 AND CallDispositionFlag = 2
- CallsAbandonedShort
	- Table - dbo.Termination_Call_Detail
	- Column - COUNT(*)
	- Where - CallDisposition = 7
- CallsHandleRate
	- Expression - ROUND(ISNULL(CallsHandled * 1.0 / NULLIF(CallsOffered, 0), 0), 0)
- CallsHandled
	- Table - dbo.Termination_Call_Detail
	- Column - COUNT(*)
	- Where - AgentSkillTargetID IS NOT NULL AND TalkTime > 0
- CallsOffered
	- Table - dbo.Termination_Call_Detail
	- Column - COUNT(*)
- CallsQueueTime
	- Table - dbo.Termination_Call_Detail
	- Column - LocalQTime + NetQTime + NetworkTime

---

## SkillGroupAgentNotReady
Note: @reasonCodes contains the values of the ReasonCodes calculation parameter.

- SkillGroupId
	- Table - dbo.Skill_Group
	- Column - SkillTargetID
- SkillGroupName
	- Table - dbo.Skill_Group
	- Column - EnterpriseName
- AgentsNotReady
	- Table - dbo.Agent_Real_Time
	- Column - COUNT(*)
	- Where - AgentState = 2 AND ReasonCode IN (SELECT [Id] FROM @reasonCodes)

---

## SkillGroupStatistics
- SkillGroupId
	- Table - dbo.Skill_Group
	- Column - SkillTargetID
- SkillGroupName
	- Table - dbo.Skill_Group
	- Column - EnterpriseName
- CallsAbandon
	- Table - dbo.Skill_Group_Interval
	- Column - AbandonRingCalls + RouterCallsAbandQ
- CallsAbandonRate
	- Expression - ROUND(ISNULL(CallsAbandon * 1.0 / NULLIF(CallsOffered, 0), 0), 0)
- CallsAbandonTime
	- Table - dbo.Skill_Group_Interval
	- Column - AbandonRingTime + RouterDelayQAbandTime
- CallsAbandoned
	- Table - dbo.Skill_Group_Interval
	- Column - RouterCallsAbandToAgent + RouterCallsAbandQ
- CallsAbandonedInRinging
	- Table - dbo.Skill_Group_Interval
	- Column - AbandonRingCalls
- CallsAbandonedInServiceLevel
	- Table - dbo.Skill_Group_Interval
	- Column - ServiceLevelCallsAband
- CallsAbandonedOnHold
	- Table - dbo.Skill_Group_Interval
	- Column - AbandonHoldCalls
- CallsAnswerWaitTime
	- Table - dbo.Skill_Group_Interval
	- Column - AnswerWaitTime
- CallsAnswered
	- Table - dbo.Skill_Group_Interval
	- Column - CallsAnswered
- CallsAverageAbandonTime
	- Expression - ROUND(ISNULL(CallsAbandonTime * 1.0 / NULLIF(CallsAbandon, 0), 0), 0)
- CallsAverageHandleTime
	- Expression - ROUND(ISNULL(CallsHandleTime * 1.0 / NULLIF(CallsHandled, 0), 0), 0)
- CallsAverageOutboundTalkTime
	- Expression - ROUND(ISNULL(CallsOutboundTalkTime * 1.0 / NULLIF(CallsOutbound, 0), 0), 0)
- CallsAverageSpeedOfAnswer
	- Expression - ROUND(ISNULL(CallsAnswerWaitTime * 1.0 / NULLIF(CallsAnswered, 0), 0), 0)
- CallsAverageTalkTime
	- Expression - ROUND(ISNULL(CallsTalkTime * 1.0 / NULLIF(CallsHandled, 0), 0), 0)
- CallsDequeued
	- Table - dbo.Skill_Group_Interval
	- Column - RouterCallsDequeued
- CallsHandleRate
	- Expression - ROUND(ISNULL(CallsHandled * 1.0 / NULLIF(CallsOffered, 0), 0), 0)
- CallsHandleTime
	- Table - dbo.Skill_Group_Interval
	- Column - HandledCallsTime
- CallsHandled
	- Table - dbo.Skill_Group_Interval
	- Column - CallsHandled
- CallsHandledInServiceLevel
	- Table - dbo.Skill_Group_Interval
	- Column - ServiceLevelCalls
- CallsLongestWaitTime
	- Table - dbo.Skill_Group_Interval
	- Column - RouterMaxCallWaitTime
- CallsOffered
	- Table - dbo.Skill_Group_Interval
	- Column - RouterCallsOffered
- CallsOutbound
	- Table - dbo.Skill_Group_Interval
	- Column - AgentOutCalls
- CallsOutboundTalkTime
	- Table - dbo.Skill_Group_Interval
	- Column - AgentOutCallsTalkTime
- CallsQueued
	- Table - dbo.Skill_Group_Interval
	- Column - RouterQueueCalls
- CallsRedirectedOnNoAnswer
	- Table - dbo.Skill_Group_Interval
	- Column - RedirectNoAnsCalls
- CallsServiceLevel
	- Expression - ROUND(ISNULL(CallsServiceLevelAnswered * 1.0 / NULLIF(CallsServiceLevelOffered, 0), 0), 0)
- CallsServiceLevelAnswered
	- Table - dbo.Skill_Group_Interval
	- Column - IIF(ServiceLevelType = 3, ServiceLevelCalls + ServiceLevelCallsAband, ServiceLevelCalls)
- CallsServiceLevelOffered
	- Table - dbo.Skill_Group_Interval
	- Column - IIF(ServiceLevelType = 1, ServiceLevelCallsOffered - ServiceLevelCallsAband - RouterCallsAbandDequeued - RouterCallsDequeued, ServiceLevelCallsOffered - RouterCallsAbandDequeued - RouterCallsDequeued)
- CallsTalkTime
	- Table - dbo.Skill_Group_Interval
	- Column - HandledCallsTalkTime
- CallsTotalOffered
	- Table - dbo.Skill_Group_Interval
	- Column - AbandonRingCalls + RouterCallsAbandQ + RedirectNoAnsCalls + CallsHandled

---

## SkillGroupStatisticsASG
- SkillGroupId
	- Table - dbo.Skill_Group
	- Column - SkillTargetID
- SkillGroupName
	- Table - dbo.Skill_Group
	- Column - EnterpriseName
- CallsAbandonedInRinging
	- Table - dbo.Agent_Skill_Group_Interval
	- Column - AbandonRingCalls
- CallsAnswered
	- Table - dbo.Agent_Skill_Group_Interval
	- Column - CallsAnswered
- CallsAverageRingTime
	- Expression - ROUND(ISNULL(CallsRingTime * 1.0 / NULLIF(CallsOffered, 0), 0), 0)
- CallsInternal
	- Table - dbo.Agent_Skill_Group_Interval
	- Column - InternalCalls
- CallsOffered
	- Table - dbo.Agent_Skill_Group_Interval
	- Column - AbandonRingCalls + CallsAnswered + RedirectNoAnsCalls
- CallsRedirectedOnNoAnswer
	- Table - dbo.Agent_Skill_Group_Interval
	- Column - RedirectNoAnsCalls
- CallsRingTime
	- Table - dbo.Agent_Skill_Group_Interval
	- Column - ReservedStateTime

---

## SkillGroupStatisticsCTSG
- SkillGroupId
	- Table - dbo.Skill_Group
	- Column - SkillTargetID
- SkillGroupName
	- Table - dbo.Skill_Group
	- Column - EnterpriseName
- CallsAnswerWaitTime
	- Table - dbo.Call_Type_SG_Interval
	- Column - AnswerWaitTime + CallDelayAbandTime
- CallsAnswered
	- Table - dbo.Call_Type_SG_Interval
	- Column - CallsAnswered
- CallsAverageAnswerWaitTime
	- Expression - ROUND(ISNULL(CallsAnswerWaitTime * 1.0 / NULLIF(CallsAnswered, 0), 0), 0)
- CallsAverageQueueTime
	- Expression - ROUND(ISNULL(CallsQueueTime * 1.0 / NULLIF(CallsQueued, 0), 0), 0)
- CallsQueueTime
	- Table - dbo.Call_Type_SG_Interval
	- Column - RouterQueueWaitTime
- CallsQueued
	- Table - dbo.Call_Type_SG_Interval
	- Column - RouterQueueCalls

---

## SkillGroupStatisticsRT
- SkillGroupId
	- Table - dbo.Skill_Group
	- Column - SkillTargetID
- SkillGroupName
	- Table - dbo.Skill_Group
	- Column - EnterpriseName
- AgentsBusyOther
	- Table - dbo.Skill_Group_Real_Time
	- Column - BusyOther
- AgentsLoggedIn
	- Table - dbo.Skill_Group_Real_Time
	- Column - LoggedOn
- AgentsNotReady
	- Table - dbo.Skill_Group_Real_Time
	- Column - NotReady
- AgentsOnHold
	- Table - dbo.Skill_Group_Real_Time
	- Column - Hold
- AgentsReady
	- Table - dbo.Skill_Group_Real_Time
	- Column - IcmAvailable
- AgentsTalking
	- Table - dbo.Skill_Group_Real_Time
	- Column - TalkingIn
- AgentsWorkNotReady
	- Table - dbo.Skill_Group_Real_Time
	- Column - WorkNotReady
- AgentsWorkReady
	- Table - dbo.Skill_Group_Real_Time
	- Column - WorkReady
- CallsInQueue
	- Table - dbo.Skill_Group_Real_Time
	- Column - RouterCallsQNow
- CallsLongestWaiting
	- Table - dbo.Skill_Group_Real_Time
	- Column - DATEDIFF(SECOND, RouterLongestCallInQUtc, GETUTCDATE())

---

## SkillGroupStatisticsTCD
- SkillGroupId
	- Table - dbo.Skill_Group
	- Column - SkillTargetID
- SkillGroupName
	- Table - dbo.Skill_Group
	- Column - EnterpriseName
- CallsAbandonedShort
	- Table - dbo.Termination_Call_Detail
	- Column - COUNT(*)
	- Where - CallDisposition = 7

---

## TeamState
Attention
This Grid function calculates voice statistics only, i.e. `MRDomainID = 1`.

- TeamId
	- Table - dbo.Agent_Team
	- Column - AgentTeamID
- TeamName
	- Table - dbo.Agent_Team
	- Column - EnterpriseName
- AgentsBusyOther
	- Table - dbo.Agent_Real_Time
	- Column - COUNT(*)
	- Where - AgentState = 7
- AgentsLoggedIn
	- Table - dbo.Agent_Real_Time
	- Column - COUNT(*)
- AgentsNotReady
	- Table - dbo.Agent_Real_Time
	- Column - COUNT(*)
	- Where - AgentState = 2
- AgentsOnHold
	- Table - dbo.Agent_Real_Time
	- Column - COUNT(*)
	- Where - AgentState = 10
- AgentsReady
	- Table - dbo.Agent_Real_Time
	- Column - COUNT(*)
	- Where - AgentState = 3
- AgentsReserved
	- Table - dbo.Agent_Real_Time
	- Column - COUNT(*)
	- Where - AgentState = 8
- AgentsTalking
	- Table - dbo.Agent_Real_Time
	- Column - COUNT(*)
	- Where - AgentState = 4
- AgentsWorkNotReady
	- Table - dbo.Agent_Real_Time
	- Column - COUNT(*)
	- Where - AgentState = 5
- AgentsWorkReady
	- Table - dbo.Agent_Real_Time
	- Column - COUNT(*)
	- Where - AgentState = 6

---

## TeamStatistics
This Grid function calculates AgentStatistics, which is then grouped by team using dbo.Agent_Team and dbo.Agent_Team_Member. For more information about the columns, see AgentStatistics.

---

## TeamStatisticsDialer
This Grid function calculates AgentStatisticsDialer, which is then grouped by team using dbo.Agent_Team and dbo.Agent_Team_Member. For more information about the columns, see AgentStatisticsDialer.

---

## TeamStatisticsTCD
This Grid function calculates AgentStatisticsTCD, which is then grouped by team using dbo.Agent_Team and dbo.Agent_Team_Member. For more information about the columns, see AgentStatisticsTCD.

---

## UserAttributes
- AgentId
	- Table - dbo.Agent
	- Column - SkillTargetID
- AgentFirstName
	- Table - dbo.Person
	- Column - FirstName
- AgentLastName
	- Table - dbo.Person
	- Column - LastName
- AgentName
	- Expression - CONCAT(AgentLastName, ' ', AgentFirstName)
- LoginId
	- Table - dbo.Agent
	- Column - PeripheralNumber
- LoginName
	- Table - dbo.Person
	- Column - LoginName
- CallTypes
	- Table - dbo.Call_Type
	- Column - EnterpriseName
- Extension
	- Table - dbo.Agent_Real_Time
	- Column - Extension
- PeripheralDescription
	- Table - dbo.Peripheral
	- Column - Description
- PeripheralName
	- Table - dbo.Peripheral
	- Column - EnterpriseName
- PrecisionQueues
	- Table - dbo.Precision_Queue
	- Column - EnterpriseName
- SkillGroups
	- Table - dbo.Skill_Group
	- Column - EnterpriseName
- Team
	- Table - dbo.Agent_Team
	- Column - EnterpriseName

---

## WrapupWordCloud
Copy from legacy dev docs

---

## KPI-Functions

---

# KPI-Functions

## Navigace
- [Agents](#agents)

---

## Agents
# Agents - Active
- Table - dbo.Agent_Real_Time
- Column - COUNT(*)
- Where - AgentState = 11

# Agents - Busy Other
- Table - dbo.Agent_Real_Time
- Column - COUNT(*)
- Where - AgentState = 7

# Agents - Call Direction
- Table - dbo.Agent_Real_Time
- Column - COUNT(*)
- Where - Direction = @direction

# Agents - Logged In
- Table - dbo.Agent_Real_Time
- Column - COUNT(*)

# Agents - Not Active
- Table - dbo.Agent_Real_Time
- Column - COUNT(*)
- Where - AgentState = 14

# Agents - Not Ready
- Table - dbo.Agent_Real_Time
- Column - COUNT(*)
- Where - AgentState = 2

# Agents - On Hold
- Table - dbo.Agent_Real_Time
- Column - COUNT(*)
- Where - AgentState = 10

# Agents - Ready
- Table - dbo.Agent_Real_Time
- Column - COUNT(*)
- Where - AgentState = 3

# Agents - Reserved
- Table - dbo.Agent_Real_Time
- Column - COUNT(*)
- Where - AgentState = 8

# Agents - Talking
- Table - dbo.Agent_Real_Time
- Column - COUNT(*)
- Where - AgentState = 4

# Agents - Talking for Precision Queues
- Table - dbo.Agent_Real_Time
- Column - COUNT(*)
- Where - AgentState = 4 AND (PrecisionQueueID IS NOT NULL OR PrecisionQueueID IN @precisionQueues)

# Agents - Talking for Skill Groups
- Table - dbo.Agent_Real_Time
- Column - COUNT(*)
- Where - AgentState = 4 AND (SkillGroupSkillTargetID IS NOT NULL OR SkillGroupSkillTargetID IN @skillGroups)

# Agents - Unknown
- Table - dbo.Agent_Real_Time
- Column - COUNT(*)
- Where - AgentState = 9

# Agents - Work Not Ready
- Table - dbo.Agent_Real_Time
- Column - COUNT(*)
- Where - AgentState = 5

# Agents - Work Ready
- Table - dbo.Agent_Real_Time
- Column - COUNT(*)
- Where - AgentState = 6

---
