Seznam 'idealnich' nonclustered indexu pro Ucce tabulky predtim, nez se udelala consolidace. Kdyby neco melo spatnou performance, tak se muzou pridat a teoreticky by melo zlepsit o neco query performance, ale bude vetsi overhead, co se tyce udrzby.

Note: Indexy jsou bez options, e.g. `FILLFACTOR`
Note: Indexy pro Diff tabulky maji `DateTimeUtc` column jako main key, coz pravdepodobne neni treba
Note: Updated 4/21/2023

# Journal
## Agent_Logout
Tabulka obsahuje pouze PK

## Agent_Logout_Diff
Tabulka obsahuje pouze PK

## Agent_Skill_Group_Interval
```sql
-- Used by:
-- [journal].[GetAgent_Skill_Group_IntervalDataForSkillGroups] => [caching].[GetTodayIntervalStatisticsForSkillGroups] => [caching].[UpdateTodayIntervalStatisticsForSkillGroups]
CREATE NONCLUSTERED INDEX [NC_Agent_Skill_Group_Interval_Perfect_1]
	ON [journal].[Agent_Skill_Group_Interval] ([DateTimeUtc] ASC, [SkillGroupSkillTargetID] ASC)
	INCLUDE([InternalCalls])
GO

-- Used by:
-- [journal].[GetAgent_Skill_Group_IntervalData] => [caching].[GetTodayIntervalStatisticsForAgents] => [caching].[UpdateTodayIntervalStatisticsForAgentStates]
CREATE NONCLUSTERED INDEX [NC_Agent_Skill_Group_Interval_Perfect_2]
	ON [journal].[Agent_Skill_Group_Interval] ([DateTimeUtc] ASC, [SkillTargetID] ASC, [SkillGroupSkillTargetID] ASC, [PrecisionQueueID] ASC)
	INCLUDE ([AbandonHoldCalls], [AbandonRingCalls], [AgentOutCallsTalkTime], [AgentOutCalls], [AnswerWaitTime], [AutoOutCallsOnHoldTime], [AutoOutCallsOnHold], [AutoOutCallsTalkTime], [AutoOutCallsTime], [AutoOutCalls], [AvailTime], [CallsAnswered], [CallsHandled], [HoldTime], [IncomingCallsOnHoldTime], [IncomingCallsOnHold], [InternalCalls], [LoggedOnTime], [NotReadyTime], [RedirectNoAnsCalls], [ReservedStateTime], [TalkAutoOutTime], [TalkInTime], [TransferredInCalls], [TransferredOutCalls], [WorkNotReadyTime], [WorkReadyTime])
GO

-- Used by:
-- [journal].[GetAgent_Skill_Group_IntervalDataForTeams] => [caching].[GetTodayIntervalStatisticsForTeams] => [caching].[UpdateTodayIntervalStatisticsForTeams]
CREATE NONCLUSTERED INDEX [NC_Agent_Skill_Group_Interval_Perfect_3]
	ON [journal].[Agent_Skill_Group_Interval] ([DateTimeUtc] ASC, [SkillTargetID] ASC, [SkillGroupSkillTargetID] ASC, [PrecisionQueueID] ASC)
	INCLUDE ([AbandonHoldCalls], [AbandonRingCalls], [AgentOutCallsTalkTime], [AgentOutCalls], [AnswerWaitTime], [CallsAnswered], [CallsHandled], [InternalCalls], [RedirectNoAnsCalls], [ReservedStateTime], [TransferredInCalls], [TransferredOutCalls])
GO
```

## Agent_Skill_Group_Interval_Diff
```sql
-- Used by:
-- [journal].[GetAgent_Skill_Group_IntervalDataForSkillGroupsDiff] => [caching].[GetTodayIntervalStatisticsForSkillGroupsDiff] => [caching].[UpdateTodayIntervalStatisticsForSkillGroups]
CREATE NONCLUSTERED INDEX [NC_Agent_Skill_Group_Interval_Diff_Perfect_1]
	ON [journal].[Agent_Skill_Group_Interval_Diff] ([DateTimeUtc] ASC, [SkillGroupSkillTargetID] ASC)
	INCLUDE([InternalCalls])
GO

-- Used by:
-- [journal].[GetAgent_Skill_Group_IntervalDataDiff] => [caching].[GetTodayIntervalStatisticsForAgentsDiff] => [caching].[UpdateTodayIntervalStatisticsForAgentStates]
CREATE NONCLUSTERED INDEX [NC_Agent_Skill_Group_Interval_Diff_Perfect_2]
	ON [journal].[Agent_Skill_Group_Interval_Diff] ([DateTimeUtc] ASC, [SkillTargetID] ASC, [SkillGroupSkillTargetID] ASC, [PrecisionQueueID] ASC)
	INCLUDE ([AbandonHoldCalls], [AbandonRingCalls], [AgentOutCallsTalkTime], [AgentOutCalls], [AnswerWaitTime], [AutoOutCallsOnHoldTime], [AutoOutCallsOnHold], [AutoOutCallsTalkTime], [AutoOutCallsTime], [AutoOutCalls], [AvailTime], [CallsAnswered], [CallsHandled], [HoldTime], [IncomingCallsOnHoldTime], [IncomingCallsOnHold], [InternalCalls], [LoggedOnTime], [NotReadyTime], [RedirectNoAnsCalls], [ReservedStateTime], [TalkAutoOutTime], [TalkInTime], [TransferredInCalls], [TransferredOutCalls], [WorkNotReadyTime], [WorkReadyTime])
GO

-- Used by:
-- [journal].[GetAgent_Skill_Group_IntervalDataForTeamsDiff] => [caching].[GetTodayIntervalStatisticsForTeamsDiff] => [caching].[UpdateTodayIntervalStatisticsForTeams]
CREATE NONCLUSTERED INDEX [NC_Agent_Skill_Group_Interval_Diff_Perfect_3]
	ON [journal].[Agent_Skill_Group_Interval_Diff] ([DateTimeUtc] ASC, [SkillTargetID] ASC, [SkillGroupSkillTargetID] ASC, [PrecisionQueueID] ASC)
	INCLUDE ([AbandonHoldCalls], [AbandonRingCalls], [AgentOutCallsTalkTime], [AgentOutCalls], [AnswerWaitTime], [CallsAnswered], [CallsHandled], [InternalCalls], [RedirectNoAnsCalls], [ReservedStateTime], [TransferredInCalls], [TransferredOutCalls])
GO
```

## Agent_State_Trace
Tabulka obsahuje pouze PK

## Agent_State_Trace_Diff
Tabulka obsahuje pouze PK

## Call_Type_Interval
```sql
-- Used by:
-- [dbo].[GetSlidingIntervalStatisticsForCallTypes] => [dbo].[CalculateCallsAbandonedForCallTypes]
-- [dbo].[GetSlidingIntervalStatisticsForCallTypes] => [dbo].[CalculateCallsAbandonedInServiceLevelForCallTypes]
-- [dbo].[GetSlidingIntervalStatisticsForCallTypes] => [dbo].[CalculateCallsAbandonRateForCallTypes]
-- [dbo].[GetSlidingIntervalStatisticsForCallTypes] => [dbo].[CalculateCallsAnsweredForCallTypes]
-- [dbo].[GetSlidingIntervalStatisticsForCallTypes] => [dbo].[CalculateCallsAnswerWaitTimeForCallTypes]
-- [dbo].[GetSlidingIntervalStatisticsForCallTypes] => [dbo].[CalculateCallsAverageSpeedOfAnswerForCallTypes]
-- [dbo].[GetSlidingIntervalStatisticsForCallTypes] => [dbo].[CalculateCallsHandledForCallTypes]
-- [dbo].[GetSlidingIntervalStatisticsForCallTypes] => [dbo].[CalculateCallsLongestWaitTimeForCallTypes]
-- [dbo].[GetSlidingIntervalStatisticsForCallTypes] => [dbo].[CalculateCallsOfferedForCallTypes]
-- [dbo].[GetSlidingIntervalStatisticsForCallTypes] => [dbo].[CalculateCallsRedirectedOnNoAnswerForCallTypes]
-- [dbo].[GetSlidingIntervalStatisticsForCallTypes] => [dbo].[CalculateCallsServiceLevelForCallTypes]
-- [dbo].[GetSlidingIntervalStatisticsForCallTypes] => [dbo].[CalculateCallsTotalQueueTimeForCallTypes]
CREATE NONCLUSTERED INDEX [NC_Call_Type_Interval_Perfect_1]
	ON [journal].[Call_Type_Interval] ([DateTimeUtc] ASC, [CallTypeID] ASC)
	INCLUDE ([AnswerWaitTime], [CallsAnswered], [CallsHandled], [CallsOffered], [CallsRONA], [MaxCallWaitTime], [RouterQueueWaitTime], [ServiceLevelAband], [ServiceLevelCallsOffered], [ServiceLevelCalls], [ServiceLevelType], [TotalCallsAband])
GO

-- Used by:
-- [journal].[GetCall_Type_IntervalData] => [caching].[GetTodayIntervalStatisticsForCallTypes] => [caching].[UpdateTodayIntervalStatisticsForCallTypes]
CREATE NONCLUSTERED INDEX [NC_Call_Type_Interval_Perfect_2]
	ON [journal].[Call_Type_Interval] ([DateTimeUtc] ASC, [CallTypeID] ASC)
	INCLUDE([AnswerWaitTime], [CallsAnswered], [CallsHandled], [CallsOffered], [CallsOnHold], [CallsRONA], [DelayAgentAbandTime], [HandleTime], [HoldTime], [MaxCallWaitTime], [RouterCallsAbandToAgent], [ServiceLevelAband], [ServiceLevelCallsOffered], [ServiceLevelCalls], [ServiceLevelType], [TalkTime], [TotalCallsAband])
GO
```

## Call_Type_Interval_Diff
```sql
-- Used by:
-- [journal].[GetCall_Type_IntervalDataDiff] => [caching].[GetTodayIntervalStatisticsForCallTypesDiff] => [caching].[UpdateTodayIntervalStatisticsForCallTypes]
CREATE NONCLUSTERED INDEX [NC_Call_Type_Interval_Diff_Perfect_2]
	ON [journal].[Call_Type_Interval_Diff] ([DateTimeUtc] ASC, [CallTypeID] ASC)
	INCLUDE([AnswerWaitTime], [CallsAnswered], [CallsHandled], [CallsOffered], [CallsOnHold], [CallsRONA], [DelayAgentAbandTime], [HandleTime], [HoldTime], [MaxCallWaitTime], [RouterCallsAbandToAgent], [ServiceLevelAband], [ServiceLevelCallsOffered], [ServiceLevelCalls], [ServiceLevelType], [TalkTime], [TotalCallsAband])
GO
```

## Call_Type_SG_Interval
```sql
-- Used by:
-- [journal].[GetCall_Type_SG_IntervalDataForSkillGroups] => [caching].[GetTodayIntervalStatisticsForSkillGroups] => [caching].[UpdateTodayIntervalStatisticsForSkillGroups]
CREATE NONCLUSTERED INDEX [NC_Call_Type_SG_Interval_Perfect_1]
	ON [journal].[Call_Type_SG_Interval] ([DateTimeUtc] ASC, [SkillGroupSkillTargetID] ASC)
	INCLUDE([AnswerWaitTime], [CallDelayAbandTime], [CallsAnswered], [RouterQueueCalls], [RouterQueueWaitTime])
GO

-- Used by:
-- [journal].[GetCall_Type_SG_IntervalDataForPrecisionQueues] => [caching].[GetTodayIntervalStatisticsForPrecisionQueues] => [caching].[UpdateTodayIntervalStatisticsForPrecisionQueues]
CREATE NONCLUSTERED INDEX [NC_Call_Type_SG_Interval_Perfect_2]
	ON [journal].[Call_Type_SG_Interval] ([DateTimeUtc] ASC, [PrecisionQueueID] ASC)
	INCLUDE([AnswerWaitTime], [CallDelayAbandTime], [CallsAnswered], [RouterQueueCalls], [RouterQueueWaitTime])
GO

-- Used by:
-- [journal].[GetCall_Type_SG_IntervalDataForCallTypes] => [GetTodayIntervalStatisticsForCallTypes] => [caching].[UpdateTodayIntervalStatisticsForCallTypes]
CREATE NONCLUSTERED INDEX [NC_Call_Type_SG_Interval_Perfect_3]
	ON [journal].[Call_Type_SG_Interval] ([DateTimeUtc] ASC, [CallTypeID] ASC)
	INCLUDE([RouterCallsDequeued], [RouterQueueCalls], [RouterQueueWaitTime])
GO

-- Used by:
-- [dbo].[CalculateCallsTotalQueueTimeForSkillGroups]
CREATE NONCLUSTERED INDEX [NC_Call_Type_SG_Interval_Perfect_4]
	ON [journal].[Call_Type_SG_Interval] ([DateTimeUtc] ASC, [SkillGroupSkillTargetID] ASC)
	INCLUDE([RouterQueueWaitTime])
GO

-- Used by:
-- [dbo].[CalculateCallsTotalQueueTimeForPrecisionQueues]
CREATE NONCLUSTERED INDEX [NC_Call_Type_SG_Interval_Perfect_5]
	ON [journal].[Call_Type_SG_Interval] ([DateTimeUtc] ASC, [PrecisionQueueID] ASC)
	INCLUDE([RouterQueueWaitTime])
GO

-- Used by:
-- [dbo].[CalculateCallsDequeuedForCallTypes]
CREATE NONCLUSTERED INDEX [NC_Call_Type_SG_Interval_Perfect_6]
	ON [journal].[Call_Type_SG_Interval] ([DateTimeUtc] ASC, [CallTypeID] ASC)
	INCLUDE([RouterCallsDequeued])
GO
```

## Call_Type_SG_Interval_Diff
```sql
-- Used by:
-- [journal].[GetCall_Type_SG_IntervalDataForSkillGroupsDiff] => [caching].[GetTodayIntervalStatisticsForSkillGroupsDiff] => [caching].[UpdateTodayIntervalStatisticsForSkillGroups]
CREATE NONCLUSTERED INDEX [NC_Call_Type_SG_Interval_Diff_Perfect_1]
	ON [journal].[Call_Type_SG_Interval_Diff] ([DateTimeUtc] ASC, [SkillGroupSkillTargetID] ASC)
	INCLUDE([AnswerWaitTime], [CallDelayAbandTime], [CallsAnswered], [RouterQueueCalls], [RouterQueueWaitTime])
GO

-- Used by:
-- [journal].[GetCall_Type_SG_IntervalDataForPrecisionQueuesDiff] => [caching].[GetTodayIntervalStatisticsForPrecisionQueuesDiff] => [caching].[UpdateTodayIntervalStatisticsForPrecisionQueues]
CREATE NONCLUSTERED INDEX [NC_Call_Type_SG_Interval_Diff_Perfect_2]
	ON [journal].[Call_Type_SG_Interval_Diff] ([DateTimeUtc] ASC, [PrecisionQueueID] ASC)
	INCLUDE([AnswerWaitTime], [CallDelayAbandTime], [CallsAnswered], [RouterQueueCalls], [RouterQueueWaitTime])
GO

-- Used by:
-- [journal].[GetCall_Type_SG_IntervalDataForCallTypesDiff] => [GetTodayIntervalStatisticsForCallTypesDiff] => [caching].[UpdateTodayIntervalStatisticsForCallTypes]
CREATE NONCLUSTERED INDEX [NC_Call_Type_SG_Interval_Diff_Perfect_3]
	ON [journal].[Call_Type_SG_Interval_Diff] ([DateTimeUtc] ASC, [CallTypeID] ASC)
	INCLUDE([RouterCallsDequeued], [RouterQueueCalls], [RouterQueueWaitTime])
GO
```

## Dialer_Detail
```sql
-- Used by:
-- [journal].[GetDialer_DetailDataForAgents] => [caching].[GetTodayDialerDetailStatisticsForAgents] => [caching].[UpdateTodayDialerDetailStatisticsForAgentStates]
CREATE NONCLUSTERED INDEX [NC_Dialer_Detail_Perfect_1]
	ON [journal].[Dialer_Detail] ([DateTimeUtc] ASC, [CallResult] ASC, [AgentPeripheralNumber] ASC, [SkillGroupSkillTargetID] ASC)
	INCLUDE ([CallDuration], [ReservationCallDuration])
GO
```

## Dialer_Detail_Diff
```sql
-- Used by:
-- [journal].[GetDialer_DetailDataForAgentsDiff] => [caching].[GetTodayDialerDetailStatisticsForAgentsDiff] => [caching].[UpdateTodayDialerDetailStatisticsForAgentStates]
CREATE NONCLUSTERED INDEX [NC_Dialer_Detail_Diff_Perfect_1]
	ON [journal].[Dialer_Detail_Diff] ([DateTimeUtc] ASC, [CallResult] ASC, [AgentPeripheralNumber] ASC, [SkillGroupSkillTargetID] ASC)
	INCLUDE ([CallDuration], [ReservationCallDuration])
GO
```

## Route_Call_Detail
```sql
-- Used by:
-- [journal].[GetRoute_Call_Detail_ForLicense] => [dbo].[UpdateAgentCallTypeMember]
CREATE NONCLUSTERED INDEX [NC_Route_Call_Detail_Perfect_1]
	ON [journal].[Route_Call_Detail] ([DateTimeUtc] ASC, [CallTypeID] ASC, [Label] ASC)
	INCLUDE ([RouterCallKey], [RouterCallKeyDay])
GO
```

## Route_Call_Detail_Diff
```sql
-- Used by:
-- [journal].[GetRoute_Call_Detail_ForLicenseDiff] => [dbo].[UpdateAgentCallTypeMember]
CREATE NONCLUSTERED INDEX [NC_Route_Call_Detail_Diff_1]
	ON [journal].[Route_Call_Detail_Diff] ([DateTimeUtc] ASC, [CallTypeID] ASC, [Label] ASC)
GO
```

## Router_Queue_Interval
```sql
-- Used by:
-- [dbo].[GetSlidingIntervalStatisticsForPrecisionQueues] => [dbo].[CalculateCallsAbandonedForPrecisionQueues]
-- [dbo].[GetSlidingIntervalStatisticsForPrecisionQueues] => [dbo].[CalculateCallsAbandonRateForPrecisionQueues]
-- [dbo].[GetSlidingIntervalStatisticsForPrecisionQueues] => [dbo].[CalculateCallsTotalOfferedForPrecisionQueues]
CREATE NONCLUSTERED INDEX [NC_Router_Queue_Interval_Perfect_1]
	ON [journal].[Router_Queue_Interval] ([DateTimeUtc] ASC, [PrecisionQueueID] ASC)
	INCLUDE ([CallsAbandQ], [CallsAbandToAgent], [CallsOffered])
GO

-- Used by:
-- [dbo].[GetSlidingIntervalStatisticsForPrecisionQueuesFromRouterQueueInterval] => [dbo].[CalculateCallsAbandonedInServiceLevelForPrecisionQueues]
-- [dbo].[GetSlidingIntervalStatisticsForPrecisionQueuesFromRouterQueueInterval] => [dbo].[CalculateCallsDequeuedForPrecisionQueues]
-- [dbo].[GetSlidingIntervalStatisticsForPrecisionQueuesFromRouterQueueInterval] => [dbo].[CalculateCallsOfferedForPrecisionQueues]
-- [dbo].[GetSlidingIntervalStatisticsForPrecisionQueuesFromRouterQueueInterval] => [dbo].[CalculateCallsQueuedForPrecisionQueues]
CREATE NONCLUSTERED INDEX [NC_Router_Queue_Interval_Perfect_2]
	ON [journal].[Router_Queue_Interval] ([DateTimeUtc] ASC, [PrecisionQueueID] ASC)
	INCLUDE ([CallsDequeued], [CallsOffered], [QueueCalls], [ServiceLevelCallsAband])
GO

-- Used by:
-- [dbo].[CalculateCallsServiceLevelForPrecisionQueues]
CREATE NONCLUSTERED INDEX [NC_Router_Queue_Interval_Perfect_3]
	ON [journal].[Router_Queue_Interval] ([DateTimeUtc] ASC, [PrecisionQueueID] ASC)
	INCLUDE ([CallsDequeued], [ServiceLevelCalls], [ServiceLevelCallsAband], [ServiceLevelCallsOffered])
GO

-- Used by:
-- [journal].[GetRouter_Queue_IntervalData] => [caching].[GetTodayIntervalStatisticsForPrecisionQueues] => [caching].[UpdateTodayIntervalStatisticsForPrecisionQueues]
CREATE NONCLUSTERED INDEX [NC_Router_Queue_Interval_Perfect_4]
	ON [journal].[Router_Queue_Interval] ([DateTimeUtc] ASC, [PrecisionQueueID] ASC)
	INCLUDE([CallsAbandQ], [CallsAbandToAgent], [CallsDequeued], [CallsOffered], [MaxCallWaitTime], [OfferedStep1], [OfferedStep2], [OfferedStep3], [OfferedStep4], [OfferedStep5], [OfferedStep6], [OfferedStep7], [OfferedStep8], [OfferedStep9], [OfferedStep10], [QueueCalls], [ServiceLevelCalls], [ServiceLevelCallsAband], [ServiceLevelCallsOffered])
GO
```

## Router_Queue_Interval_Diff
```sql
-- Used by:
-- [journal].[GetRouter_Queue_IntervalDataDiff] => [caching].[GetTodayIntervalStatisticsForPrecisionQueuesDiff] => [caching].[UpdateTodayIntervalStatisticsForPrecisionQueues]
CREATE NONCLUSTERED INDEX [NC_Router_Queue_Interval_Diff_Perfect_4]
	ON [journal].[Router_Queue_Interval_Diff] ([DateTimeUtc] ASC, [PrecisionQueueID] ASC)
	INCLUDE([CallsAbandQ], [CallsAbandToAgent], [CallsDequeued], [CallsOffered], [MaxCallWaitTime], [OfferedStep1], [OfferedStep2], [OfferedStep3], [OfferedStep4], [OfferedStep5], [OfferedStep6], [OfferedStep7], [OfferedStep8], [OfferedStep9], [OfferedStep10], [QueueCalls], [ServiceLevelCalls], [ServiceLevelCallsAband], [ServiceLevelCallsOffered])
GO
```

## Skill_Group_Interval
```sql
-- Used by:
-- [dbo].[GetSlidingIntervalStatisticsForPrecisionQueues] => [dbo].[CalculateCallsTotalOfferedForPrecisionQueues]
CREATE NONCLUSTERED INDEX [NC_Skill_Group_Interval_Perfect_1]
	ON [journal].[Skill_Group_Interval] ([DateTimeUtc] ASC, [PrecisionQueueID] ASC)
	INCLUDE ([CallsHandled], [RedirectNoAnsCalls])
GO

-- Used by:
-- [dbo].[GetSlidingIntervalStatisticsForPrecisionQueuesFromSkillGroupInterval] => [dbo].[CalculateCallsAnsweredForPrecisionQueues]
-- [dbo].[GetSlidingIntervalStatisticsForPrecisionQueuesFromSkillGroupInterval] => [dbo].[CalculateCallsAverageHandleTimeForPrecisionQueues]
-- [dbo].[GetSlidingIntervalStatisticsForPrecisionQueuesFromSkillGroupInterval] => [dbo].[CalculateCallsAverageOutboundTalkTimeForPrecisionQueues]
-- [dbo].[GetSlidingIntervalStatisticsForPrecisionQueuesFromSkillGroupInterval] => [dbo].[CalculateCallsAverageSpeedOfAnswerForPrecisionQueues]
-- [dbo].[GetSlidingIntervalStatisticsForPrecisionQueuesFromSkillGroupInterval] => [dbo].[CalculateCallsHandledForPrecisionQueues]
-- [dbo].[GetSlidingIntervalStatisticsForPrecisionQueuesFromSkillGroupInterval] => [dbo].[CalculateCallsLongestWaitTimeForPrecisionQueues]
-- [dbo].[GetSlidingIntervalStatisticsForPrecisionQueuesFromSkillGroupInterval] => [dbo].[CalculateCallsOutboundForPrecisionQueues]
-- [dbo].[GetSlidingIntervalStatisticsForPrecisionQueuesFromSkillGroupInterval] => [dbo].[CalculateCallsTotalOutboundTalkTimeForPrecisionQueues]
CREATE NONCLUSTERED INDEX [NC_Skill_Group_Interval_Perfect_2]
	ON [journal].[Skill_Group_Interval] ([DateTimeUtc] ASC, [PrecisionQueueID] ASC)
	INCLUDE ([AgentOutCalls], [AgentOutCallsTalkTime], [AnswerWaitTime], [CallsAnswered], [CallsHandled], [HandledCallsTime], [RouterMaxCallWaitTime])
GO

-- Used by:
-- [dbo].[CalculateCallsServiceLevelForSkillGroups]
CREATE NONCLUSTERED INDEX [NC_Skill_Group_Interval_3]
	ON [journal].[Skill_Group_Interval] ([DateTimeUtc] ASC, [SkillTargetID] ASC)
	INCLUDE ([RouterCallsAbandDequeued], [RouterCallsDequeued], [ServiceLevelCalls], [ServiceLevelCallsAband], [ServiceLevelCallsOffered])
GO

-- Used by:
-- [dbo].[GetSlidingIntervalStatisticsForSkillGroups] => [dbo].[CalculateCallsAbandonedForSkillGroups]
-- [dbo].[GetSlidingIntervalStatisticsForSkillGroups] => [dbo].[CalculateCallsAbandonedInRingingForSkillGroups]
-- [dbo].[GetSlidingIntervalStatisticsForSkillGroups] => [dbo].[CalculateCallsAbandonedInServiceLevelForSkillGroups]
-- [dbo].[GetSlidingIntervalStatisticsForSkillGroups] => [dbo].[CalculateCallsAbandonedOnHoldForSkillGroups]
-- [dbo].[GetSlidingIntervalStatisticsForSkillGroups] => [dbo].[CalculateCallsAbandonRateForSkillGroups]
-- [dbo].[GetSlidingIntervalStatisticsForSkillGroups] => [dbo].[CalculateCallsAnsweredForSkillGroups]
-- [dbo].[GetSlidingIntervalStatisticsForSkillGroups] => [dbo].[CalculateCallsAverageAbandonTimeForSkillGroups]
-- [dbo].[GetSlidingIntervalStatisticsForSkillGroups] => [dbo].[CalculateCallsAverageHandleTimeForSkillGroups]
-- [dbo].[GetSlidingIntervalStatisticsForSkillGroups] => [dbo].[CalculateCallsAverageOutboundTalkTimeForSkillGroups]
-- [dbo].[GetSlidingIntervalStatisticsForSkillGroups] => [dbo].[CalculateCallsAverageSpeedOfAnswerForSkillGroups]
-- [dbo].[GetSlidingIntervalStatisticsForSkillGroups] => [dbo].[CalculateCallsDequeuedForSkillGroups]
-- [dbo].[GetSlidingIntervalStatisticsForSkillGroups] => [dbo].[CalculateCallsHandledForSkillGroups]
-- [dbo].[GetSlidingIntervalStatisticsForSkillGroups] => [dbo].[CalculateCallsHandledInServiceLevelForSkillGroups]
-- [dbo].[GetSlidingIntervalStatisticsForSkillGroups] => [dbo].[CalculateCallsHandleRateForSkillGroups]
-- [dbo].[GetSlidingIntervalStatisticsForSkillGroups] => [dbo].[CalculateCallsLongestWaitTimeForSkillGroups]
-- [dbo].[GetSlidingIntervalStatisticsForSkillGroups] => [dbo].[CalculateCallsOfferedForSkillGroups]
-- [dbo].[GetSlidingIntervalStatisticsForSkillGroups] => [dbo].[CalculateCallsOutboundForSkillGroups]
-- [dbo].[GetSlidingIntervalStatisticsForSkillGroups] => [dbo].[CalculateCallsQueuedForSkillGroups]
-- [dbo].[GetSlidingIntervalStatisticsForSkillGroups] => [dbo].[CalculateCallsTotalOfferedForSkillGroups]
-- [dbo].[GetSlidingIntervalStatisticsForSkillGroups] => [dbo].[CalculateCallsTotalOutboundTalkTimeForSkillGroups]
CREATE NONCLUSTERED INDEX [NC_Skill_Group_Interval_Perfect_4]
	ON [journal].[Skill_Group_Interval] ([DateTimeUtc] ASC, [SkillTargetID] ASC)
	INCLUDE ([AbandonHoldCalls], [AbandonRingCalls], [AbandonRingTime], [AgentOutCalls], [AgentOutCallsTalkTime], [AnswerWaitTime], [CallsAnswered], [CallsHandled], [HandledCallsTime], [RedirectNoAnsCalls], [RouterCallsAbandQ], [RouterCallsAbandToAgent], [RouterCallsDequeued],[RouterCallsOffered], [RouterDelayQAbandTime], [RouterMaxCallWaitTime], [RouterQueueCalls], [ServiceLevelCalls], [ServiceLevelCallsAband])
GO

-- Used by:
-- [journal].[GetSkill_Group_IntervalDataForSkillGroups] => [caching].[GetTodayIntervalStatisticsForSkillGroups] => [caching].[UpdateTodayIntervalStatisticsForSkillGroups]
CREATE NONCLUSTERED INDEX [NC_Skill_Group_Interval_Perfect_5]
	ON [journal].[Skill_Group_Interval] ([DateTimeUtc] ASC, [SkillTargetID] ASC)
	INCLUDE ([AbandonHoldCalls], [AbandonRingCalls], [AbandonRingTime], [AgentOutCalls], [AgentOutCallsTalkTime], [AnswerWaitTime], [CallsAnswered], [CallsHandled], [HandledCallsTalkTime], [HandledCallsTime], [RedirectNoAnsCalls], [RouterCallsAbandDequeued], [RouterCallsAbandQ], [RouterCallsAbandToAgent], [RouterCallsDequeued], [RouterCallsOffered], [RouterDelayQAbandTime], [RouterMaxCallWaitTime], [RouterQueueCalls], [ServiceLevelCalls], [ServiceLevelCallsAband], [ServiceLevelCallsOffered])
GO

-- Used by:
-- [journal].[GetSkill_Group_IntervalDataForPrecisionQueues] => [caching].[GetTodayIntervalStatisticsForPrecisionQueues] => [caching].[UpdateTodayIntervalStatisticsForPrecisionQueues]
CREATE NONCLUSTERED INDEX [NC_Skill_Group_Interval_Perfect_6]
	ON [journal].[Skill_Group_Interval] ([DateTimeUtc] ASC, [PrecisionQueueID] ASC)
	INCLUDE ([AbandonHoldCalls], [AbandonRingCalls], [AgentOutCalls], [AgentOutCallsTalkTime], [AnswerWaitTime], [CallsAnswered], [CallsHandled], [HandledCallsTalkTime], [HandledCallsTime], [RedirectNoAnsCalls])
GO
```

## Skill_Group_Interval_Diff
```sql
-- Used by:
-- [journal].[GetSkill_Group_IntervalDataForSkillGroupsDiff] => [caching].[GetTodayIntervalStatisticsForSkillGroupsDiff] => [caching].[UpdateTodayIntervalStatisticsForSkillGroups]
CREATE NONCLUSTERED INDEX [NC_Skill_Group_Interval_Diff_Perfect_5]
	ON [journal].[Skill_Group_Interval_Diff] ([DateTimeUtc] ASC, [SkillTargetID] ASC)
	INCLUDE ([AbandonHoldCalls], [AbandonRingCalls], [AbandonRingTime], [AgentOutCalls], [AgentOutCallsTalkTime], [AnswerWaitTime], [CallsAnswered], [CallsHandled], [HandledCallsTalkTime], [HandledCallsTime], [RedirectNoAnsCalls], [RouterCallsAbandDequeued], [RouterCallsAbandQ], [RouterCallsAbandToAgent], [RouterCallsDequeued], [RouterCallsOffered], [RouterDelayQAbandTime], [RouterMaxCallWaitTime], [RouterQueueCalls], [ServiceLevelCalls], [ServiceLevelCallsAband], [ServiceLevelCallsOffered])
GO

-- Used by:
-- [journal].[GetSkill_Group_IntervalDataForPrecisionQueuesDiff] => [caching].[GetTodayIntervalStatisticsForPrecisionQueuesDiff] => [caching].[UpdateTodayIntervalStatisticsForPrecisionQueues]
CREATE NONCLUSTERED INDEX [NC_Skill_Group_Interval_Diff_Perfect_6]
	ON [journal].[Skill_Group_Interval_Diff] ([DateTimeUtc] ASC, [PrecisionQueueID] ASC)
	INCLUDE ([AbandonHoldCalls], [AbandonRingCalls], [AgentOutCalls], [AgentOutCallsTalkTime], [AnswerWaitTime], [CallsAnswered], [CallsHandled], [HandledCallsTalkTime], [HandledCallsTime], [RedirectNoAnsCalls])
GO
```

## Termination_Call_Detail
```sql
-- Used by:
-- [journal].[GetCallVariablesFromTermination_Call_Detail] => [caching].[UpdateCallVariables]
CREATE NONCLUSTERED INDEX [NC_Termination_Call_Detail_Perfect_1]
	ON [journal].[Termination_Call_Detail] ([DateTimeUtc] ASC)
	INCLUDE ([Variable1], [Variable2], [Variable3], [Variable4], [Variable5], [Variable6], [Variable7], [Variable8], [Variable9], [Variable10])
GO

-- Used by:
-- [journal].[GetTermination_Call_DetailDataForAgents] => [caching].[GetTodayTCDStatisticsForAgents] => [caching].[UpdateTodayTCDStatisticsForAgentStates]
CREATE NONCLUSTERED INDEX [NC_Termination_Call_Detail_Perfect_2]
	ON [journal].[Termination_Call_Detail] ([DateTimeUtc] ASC, [AgentSkillTargetID] ASC, [SkillGroupSkillTargetID] ASC, [MRDomainID] ASC)
	INCLUDE ([CallDispositionFlag], [HoldTime], [PeripheralCallType], [TalkTime], [WorkTime])
GO

-- Used by:
-- [journal].[GetTermination_Call_DetailDataForCallTypes] => [caching].[GetTodayTCDStatisticsForCallTypes] => [caching].[UpdateTodayTCDStatisticsForCallTypes]
CREATE NONCLUSTERED INDEX [NC_Termination_Call_Detail_Perfect_3]
	ON [journal].[Termination_Call_Detail] ([DateTimeUtc] ASC, [CallTypeID] ASC)
	INCLUDE ([CallDisposition], [LocalQTime], [NetQTime], [NetworkTime], [RingTime], [TalkTime])
GO

-- Used by:
-- [journal].[GetTermination_Call_DetailDataForPrecisionQueues] => [caching].[GetTodayTCDStatisticsForPrecisionQueues]  => [caching].[UpdateTodayTCDStatisticsForPrecisionQueues]
CREATE NONCLUSTERED INDEX [NC_Termination_Call_Detail_Perfect_4]
	ON [journal].[Termination_Call_Detail] ([DateTimeUtc] ASC, [PrecisionQueueID] ASC)
	INCLUDE ([AgentSkillTargetID], [AnsweredWithinServiceLevel], [CallDisposition], [CallDispositionFlag], [LocalQTime], [NetQTime], [NetworkTime], [TalkTime])
GO

-- Used by:
-- [journal].[GetTermination_Call_DetailDataForSkillGroups] => [caching].[GetTodayTCDStatisticsForSkillGroups]  => [caching].[UpdateTodayTCDStatisticsForSkillGroups]
CREATE NONCLUSTERED INDEX [NC_Termination_Call_Detail_Perfect_5]
	ON [journal].[Termination_Call_Detail] ([CallDisposition] ASC, [DateTimeUtc] ASC, [SkillGroupSkillTargetID] ASC)
GO

-- Used by:
-- [journal].[GetTermination_Call_DetailDataForTeams] => [caching].[GetTodayTCDStatisticsForTeams] => [caching].[UpdateTodayTCDStatisticsForTeams]
CREATE NONCLUSTERED INDEX [NC_Termination_Call_Detail_Perfect_6]
	ON [journal].[Termination_Call_Detail] ([DateTimeUtc] ASC, [AgentSkillTargetID] ASC, [SkillGroupSkillTargetID] ASC, [MRDomainID] ASC)
	INCLUDE ([CallDispositionFlag], [HoldTime], [PeripheralCallType], [TalkTime], [WorkTime])
GO

-- Used by:
-- [journal].[GetTermination_Call_Detail_ForLicense] => [dbo].[UpdateAgentCallTypeMember]
CREATE NONCLUSTERED INDEX [NC_Termination_Call_Detail_Perfect_7]
	ON [journal].[Termination_Call_Detail] ([DateTimeUtc] ASC, [AgentSkillTargetID] ASC, [CallTypeID] ASC)
	INCLUDE ([RouterCallKey], [RouterCallKeyDay])
GO

-- Used by:
-- [journal].[GetWrapupFromTermination_Call_Detail] => [caching].[UpdateWrapup]
CREATE NONCLUSTERED INDEX [NC_Termination_Call_Detail_Perfect_8]
	ON [journal].[Termination_Call_Detail] ([DateTimeUtc] ASC, [WrapupData] ASC)
GO
```

## Termination_Call_Detail_Diff
```sql
-- Used by:
-- [journal].[GetCallVariablesFromTermination_Call_DetailDiff] => [caching].[UpdateCallVariables]
CREATE NONCLUSTERED INDEX [NC_Termination_Call_Detail_Diff_Perfect_1]
	ON [journal].[Termination_Call_Detail_Diff] ([DateTimeUtc] ASC)
	INCLUDE ([Variable1], [Variable2], [Variable3], [Variable4], [Variable5], [Variable6], [Variable7], [Variable8], [Variable9], [Variable10])
GO

-- Used by:
-- [journal].[GetTermination_Call_DetailDataForAgentsDiff] => [caching].[GetTodayTCDStatisticsForAgentsDiff] => [caching].[UpdateTodayTCDStatisticsForAgentStates]
CREATE NONCLUSTERED INDEX [NC_Termination_Call_Detail_Diff_Perfect_2]
	ON [journal].[Termination_Call_Detail_Diff] ([DateTimeUtc] ASC, [AgentSkillTargetID] ASC, [SkillGroupSkillTargetID] ASC, [MRDomainID] ASC)
	INCLUDE ([CallDispositionFlag], [HoldTime], [PeripheralCallType], [TalkTime], [WorkTime])
GO

-- Used by:
-- [journal].[GetTermination_Call_DetailDataForCallTypesDiff] => [caching].[GetTodayTCDStatisticsForCallTypesDiff] => [caching].[UpdateTodayTCDStatisticsForCallTypes]
CREATE NONCLUSTERED INDEX [NC_Termination_Call_Detail_Diff_Perfect_3]
	ON [journal].[Termination_Call_Detail_Diff] ([DateTimeUtc] ASC, [CallTypeID] ASC)
	INCLUDE ([CallDisposition], [LocalQTime], [NetQTime], [NetworkTime], [RingTime], [TalkTime])
GO

-- Used by:
-- [journal].[GetTermination_Call_DetailDataForPrecisionQueuesDiff] => [caching].[GetTodayTCDStatisticsForPrecisionQueuesDiff]  => [caching].[UpdateTodayTCDStatisticsForPrecisionQueues]
CREATE NONCLUSTERED INDEX [NC_Termination_Call_Detail_Diff_Perfect_4]
	ON [journal].[Termination_Call_Detail_Diff] ([DateTimeUtc] ASC, [PrecisionQueueID] ASC)
	INCLUDE ([AgentSkillTargetID], [AnsweredWithinServiceLevel], [CallDisposition], [CallDispositionFlag], [LocalQTime], [NetQTime], [NetworkTime], [TalkTime])
GO

-- Used by:
-- [journal].[GetTermination_Call_DetailDataForSkillGroupsDiff] => [caching].[GetTodayTCDStatisticsForSkillGroupsDiff]  => [caching].[UpdateTodayTCDStatisticsForSkillGroups]
CREATE NONCLUSTERED INDEX [NC_Termination_Call_Detail_Diff_Perfect_5]
	ON [journal].[Termination_Call_Detail_Diff] ([CallDisposition] ASC, [DateTimeUtc] ASC, [SkillGroupSkillTargetID] ASC)
GO

-- Used by:
-- [journal].[GetTermination_Call_DetailDataForTeamsDiff] => [caching].[GetTodayTCDStatisticsForTeamsDiff] => [caching].[UpdateTodayTCDStatisticsForTeams]
CREATE NONCLUSTERED INDEX [NC_Termination_Call_Detail_Diff_Perfect_6]
	ON [journal].[Termination_Call_Detail_Diff] ([DateTimeUtc] ASC, [AgentSkillTargetID] ASC, [SkillGroupSkillTargetID] ASC, [MRDomainID] ASC)
	INCLUDE ([CallDispositionFlag], [HoldTime], [PeripheralCallType], [TalkTime], [WorkTime])
GO

-- Used by:
-- [journal].[GetTermination_Call_Detail_ForLicenseDiff] => [dbo].[UpdateAgentCallTypeMember]
-- Note: Toto by se nikdy nemelo pouzit, pokud se manualne neswitchne flag v procedure
CREATE NONCLUSTERED INDEX [NC_Termination_Call_Detail_Diff_Perfect_7]
	ON [journal].[Termination_Call_Detail_Diff] ([DateTimeUtc] ASC, [AgentSkillTargetID] ASC, [CallTypeID] ASC)
GO

-- Used by:
-- [journal].[GetWrapupFromTermination_Call_DetailDiff] => [caching].[UpdateWrapup]
CREATE NONCLUSTERED INDEX [NC_Termination_Call_Detail_Diff_Perfect_8]
	ON [journal].[Termination_Call_Detail_Diff] ([DateTimeUtc] ASC, [WrapupData] ASC)
GO
```