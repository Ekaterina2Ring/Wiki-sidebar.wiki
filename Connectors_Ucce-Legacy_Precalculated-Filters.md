PBI - https://devops.2ring.com/2Ring/!ProductBacklog-LBC/_workitems/edit/31946

Upravene funkce pro HCA - vytahnute SELECT [EntityID] FROM [caching].[PrecalculatedFilters] WHERE [Type] = X AND [FilterID] = Y mimo WHERE clause v hlavnim SELECTu => udajne by to melo zlepsit performance

```
CREATE FUNCTION [dbo].[GetTodayIntervalStatisticsForPrecisionQueuesCached]
(
	@precisionQueues NVARCHAR(MAX),
	@timezone INT
) RETURNS @statistics TABLE
(
	CallsOffered INT,
	CallsHandled INT,
	CallsAnswered INT,
	ServiceLevelCalls INT,
	CallsAband INT,
	ServiceLevelAband INT,
	ServiceLevelCalculation_AnsweredInServiceLevel INT,
	ServiceLevelCalculation_Offered INT,
	RouterQueueWaitTime INT,
	RouterQueueCalls INT,
	RouterCallsDequeued INT,
	AnswerWaitTimeCTSG INT,
	CallsAnsweredCTSG INT,
	CallDelayAbandTimeCTSG INT,
	LongestWaitTimeToday INT,
	RedirectNoAnsCalls INT,
	AnswerWaitTime INT,
	CallsOutbound INT,
	AgentOutCallsTalkTime INT,
	CallsQueued INT,
	CallsAbandonedInRinging INT,
	CallsAbandonedOnHold INT,
	HandledCallsTime INT
)
AS BEGIN
	DECLARE
		@pqFilterID INT = 0

	DECLARE @filteredPrecisionQueues TABLE (PrecisionQueueId INT)

	IF (@precisionQueues IS NOT NULL)
	BEGIN
		SELECT @pqFilterID = Id FROM [caching].[PrecalculatedFiltersIds] WHERE [FilterValue] = @precisionQueues

		INSERT INTO @filteredPrecisionQueues
		SELECT [EntityID] FROM [caching].[PrecalculatedFilters] WHERE [Type] = 'precisionQueues' AND [FilterID] = @pqFilterID
	END

	INSERT INTO @statistics
	SELECT
		ISNULL(SUM(CallsOffered), 0) AS CallsOffered,
		ISNULL(SUM(CallsHandled), 0) AS CallsHandled,
		ISNULL(SUM(CallsAnswered), 0) AS CallsAnswered,
		ISNULL(SUM(ServiceLevelCalls), 0) AS ServiceLevelCalls,
		ISNULL(SUM(CallsAband), 0) AS CallsAband,
		ISNULL(SUM(ServiceLevelAband), 0) AS ServiceLevelAband,
		ISNULL(SUM(ServiceLevelCalculation_AnsweredInServiceLevel), 0) AS ServiceLevelCalculation_AnsweredInServiceLevel,
		ISNULL(SUM(ServiceLevelCalculation_Offered), 0) AS ServiceLevelCalculation_Offered,
		ISNULL(SUM(RouterQueueWaitTime), 0) AS RouterQueueWaitTime,
		ISNULL(SUM(RouterQueueCalls), 0) AS RouterQueueCalls,
		ISNULL(SUM(RouterCallsDequeued), 0) AS RouterCallsDequeued,
		ISNULL(SUM(AnswerWaitTimeCTSG), 0) AS AnswerWaitTimeCTSG,
		ISNULL(SUM(CallsAnsweredCTSG), 0) AS CallsAnsweredCTSG,
		ISNULL(SUM(CallDelayAbandTimeCTSG), 0) AS CallDelayAbandTimeCTSG,
		ISNULL(MAX(MaxCallWaitTime), 0) AS LongestWaitTimeToday,
		ISNULL(SUM(RedirectNoAnsCalls), 0) AS RedirectNoAnsCalls,
		ISNULL(SUM(AnswerWaitTime), 0) AS AnswerWaitTime,
		ISNULL(SUM(OutboundCalls), 0) AS CallsOutbound,
		ISNULL(SUM(AgentOutCallsTalkTime), 0) AS AgentOutCallsTalkTime,
		ISNULL(SUM(QueueCalls), 0) AS CallsQueued,
		ISNULL(SUM(CallsAbandonedInRinging), 0) AS CallsAbandonedInRinging,
		ISNULL(SUM(CallsAbandonedOnHold), 0) AS CallsAbandonedOnHold,
		ISNULL(SUM(HandledCallsTime), 0) AS HandledCallsTime
	FROM
		caching.TodayIntervalStatisticsForPrecisionQueues
	WHERE
		(
			@precisionQueues IS NULL
			OR
			PrecisionQueueID IN (SELECT * FROM @filteredPrecisionQueues)
		)
		AND
		(
			(@timezone IS NULL AND TimeZone IS NULL)
			OR
			TimeZone = @timezone
		)
RETURN
END
GO

GRANT SELECT
	ON OBJECT::[dbo].[GetTodayIntervalStatisticsForPrecisionQueuesCached] TO [ApplicationRole]
	AS [dbo]
```
```
CREATE FUNCTION [dbo].[GetTodayIntervalStatisticsForSkillGroupsCached]
(
	@skillGroups NVARCHAR(MAX),
	@peripherals NVARCHAR(MAX),
	@mediaRoutingDomains NVARCHAR(MAX),
	@timezone INT
) RETURNS @statistics TABLE
(
	CallsOffered INT,
	CallsHandled INT,
	CallsAnswered INT,
	ServiceLevelCalls INT,
	CallsAband INT,
	CallsAbandoned INT,
	ServiceLevelAband INT,
	ServiceLevelCalculation_AnsweredInServiceLevel INT,
	ServiceLevelCalculation_Offered INT,
	RouterQueueWaitTime INT,
	RouterQueueCalls INT,
	RouterCallsDequeued INT,
	AnswerWaitTimeCTSG INT,
	CallsAnsweredCTSG INT,
	CallDelayAbandTimeCTSG INT,
	LongestWaitTimeToday INT,
	RedirectNoAnsCalls INT,
	AbandonedCallsTime INT,
	AnswerWaitTime INT,
	CallsOutbound INT,
	AgentOutCallsTalkTime INT,
	CallsQueued INT,
	HandledCallsTime INT,
	CallsAbandonHold INT,
	CallsAbandonRing INT
)
AS BEGIN

	DECLARE
		@sgFilterID INT = 0,
		@peripheralFilterID INT = 0,
		@mrdFilterID INT = 0

	DECLARE @filteredSkillGroups TABLE (SkillGroupId INT)
	DECLARE @filteredPeripherals TABLE (PeripheralId INT)
	DECLARE @filteredMediaRoutingDomains TABLE (MediaRoutingDomainId INT)

	IF (@skillGroups IS NOT NULL)
	BEGIN
		SELECT @sgFilterID = Id FROM [caching].[PrecalculatedFiltersIds] WHERE [FilterValue] = @skillGroups

		INSERT INTO @filteredSkillGroups
		SELECT [EntityID] FROM [caching].[PrecalculatedFilters] WHERE [Type] = 'skillGroups' AND [FilterID] = @sgFilterID
	END

	IF (@peripherals IS NOT NULL)
	BEGIN
		SELECT @peripheralFilterID = Id FROM [caching].[PrecalculatedFiltersIds] WHERE [FilterValue] = @peripherals

		INSERT INTO @filteredPeripherals
		SELECT [EntityID] FROM [caching].[PrecalculatedFilters] WHERE [Type] = 'peripherals' AND [FilterID] = @peripheralFilterID
	END

	IF (@mediaRoutingDomains IS NOT NULL)
	BEGIN
		SELECT @mrdFilterID = Id FROM [caching].[PrecalculatedFiltersIds] WHERE [FilterValue] = @mediaRoutingDomains

		INSERT INTO @filteredMediaRoutingDomains
		SELECT [EntityID] FROM [caching].[PrecalculatedFilters] WHERE [Type] = 'mediaRoutingDomains' AND [FilterID] = @mrdFilterID
	END

	INSERT INTO @statistics
	SELECT
		ISNULL(SUM(CallsOffered), 0) AS CallsOffered,
		ISNULL(SUM(CallsHandled), 0) AS CallsHandled,
		ISNULL(SUM(CallsAnswered), 0) AS CallsAnswered,
		ISNULL(SUM(ServiceLevelCalls), 0) AS ServiceLevelCalls,
		ISNULL(SUM(CallsAband), 0) AS CallsAband,
		ISNULL(SUM(CallsAbandoned), 0) AS CallsAbandoned,
		ISNULL(SUM(ServiceLevelAband), 0) AS ServiceLevelAband,
		ISNULL(SUM(ServiceLevelCalculation_AnsweredInServiceLevel), 0) AS ServiceLevelCalculation_AnsweredInServiceLevel,
		ISNULL(SUM(ServiceLevelCalculation_Offered), 0) AS ServiceLevelCalculation_Offered,
		ISNULL(SUM(RouterQueueWaitTime), 0) AS RouterQueueWaitTime,
		ISNULL(SUM(RouterQueueCalls), 0) AS RouterQueueCalls,
		ISNULL(SUM(RouterCallsDequeued), 0) AS RouterCallsDequeued,
		ISNULL(SUM(AnswerWaitTimeCTSG), 0) AS AnswerWaitTimeCTSG,
		ISNULL(SUM(CallsAnsweredCTSG), 0) AS CallsAnsweredCTSG,
		ISNULL(SUM(CallDelayAbandTimeCTSG), 0) AS CallDelayAbandTimeCTSG,
		ISNULL(MAX(MaxCallWaitTime), 0) AS LongestWaitTimeToday,
		ISNULL(SUM(RedirectNoAnsCalls), 0) AS RedirectNoAnsCalls,
		ISNULL(SUM(AbandonedCallsTime), 0) AS AbandonedCallsTime,
		ISNULL(SUM(AnswerWaitTime), 0) AS AnswerWaitTime,
		ISNULL(SUM(OutboundCalls), 0) AS CallsOutbound,
		ISNULL(SUM(AgentOutCallsTalkTime), 0) AS AgentOutCallsTalkTime,
		ISNULL(SUM(CallsQueued), 0) AS CallsQueued,
		ISNULL(SUM(HandledCallsTime), 0) AS HandledCallsTime,
		ISNULL(SUM(CallsAbandonHold), 0) AS CallsAbandonHold,
		ISNULL(SUM(CallsAbandonRing), 0) AS CallsAbandonRing
	FROM
		caching.TodayIntervalStatisticsForSkillGroups
	WHERE
		(
			@skillGroups IS NULL
			OR
			SkillTargetID IN (SELECT * FROM @filteredSkillGroups)
		)
		AND
		(
			@peripherals IS NULL
			OR
			PeripheralID IN (SELECT * FROM @filteredPeripherals)
		)
		AND
		(
			@mediaRoutingDomains IS NULL
			OR
			MediaRoutingDomainID IN (SELECT * FROM @filteredMediaRoutingDomains)
		)
		AND
		(
			(@timezone IS NULL AND TimeZone IS NULL)
			OR
			TimeZone = @timezone
		)
RETURN
END
GO

GRANT SELECT
	ON OBJECT::[dbo].[GetTodayIntervalStatisticsForSkillGroupsCached] TO [ApplicationRole]
	AS [dbo];

```