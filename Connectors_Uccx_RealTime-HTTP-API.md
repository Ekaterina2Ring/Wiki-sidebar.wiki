# Uccx-RealTime-HTTP-API

# v12.5

``` xml
<Topics>
    <Topic name="AgentStateDetailStats">
        <InitialDataUrl>/realtime/AgentStateLog</InitialDataUrl>
        <Object name="AgentStateDetailStats">
            <Field topicId="true" id="true" type="string" name="agentID" />
            <Field topicId="false" id="false" type="string" name="agentState" />
            <Field topicId="false" id="false" type="string" name="wrapupData" />
            <Field topicId="false" id="false" type="string" name="reason" />
            <Field topicId="false" id="false" type="timestamp" utcvalue="false" name="stateDuration" />
            <Object name="AgentStateStartTime">
                <Field topicId="false" id="true" type="timestamp" utcvalue="true" name="startTime" />
            </Object>
        </Object>
    </Topic>
    <Topic name="AgentCallLogDetailStats">
        <InitialDataUrl>/realtime/AgentCallLog</InitialDataUrl>
        <Object name="AgentCallLogDetailStats">
            <Field topicId="true" id="true" type="string" name="agentID" />
            <Field topicId="false" id="false" type="number" name="callType" />
            <Field topicId="false" id="false" type="timestamp" utcvalue="false" name="callDuration" />
            <Field topicId="false" id="false" type="string" name="phoneNumber" />
            <Field topicId="false" id="false" type="number" name="disposition" />
            <Field topicId="false" id="false" type="string" name="wrapUpData" />
            <Field topicId="false" id="false" type="string" name="csqName" />
            <Object name="AgentCallLogStartTime">
                <Field topicId="false" id="true" type="timestamp" utcvalue="true" name="startTime" />
            </Object>
        </Object>
    </Topic>
    <Topic name="VoiceIAQStats">
        <InitialDataUrl>/realtime/VoiceIAQStats</InitialDataUrl>
        <Object name="VoiceIAQStats">
            <Field topicId="true" id="true" type="string" name="esdName" />
            <Field topicId="false" id="false" type="number" name="esdID" />
            <Field topicId="false" id="false" type="number" name="nResourcesLoggedIn" />
            <Field topicId="false" id="false" type="number" name="nTotalContacts" />
            <Field topicId="false" id="false" type="number" name="nHandledContacts" />
            <Field topicId="false" id="false" type="number" name="nAbandonedContacts" />
            <Field topicId="false" id="false" type="number" name="nDequeuedContacts" />
            <Field topicId="false" id="false" type="timestamp" utcvalue="false" name="avgTalkDuration" />
            <Field topicId="false" id="false" type="timestamp" utcvalue="false" name="longestTalkDuration" />
            <Field topicId="false" id="false" type="timestamp" utcvalue="false" name="avgWaitDuration" />
            <Field topicId="false" id="false" type="timestamp" utcvalue="false" name="longestWaitDuration" />
            <Field topicId="false" id="false" type="timestamp" utcvalue="false" name="longestCurrentlyWaitingDuration" />
            <Field topicId="false" id="false" type="number" name="nAvailResources" />
            <Field topicId="false" id="false" type="number" name="nInSessionResources" />
            <Field topicId="false" id="false" type="number" name="nUnavailResources" />
            <Field topicId="false" id="false" type="number" name="nWorkResources" />
            <Field topicId="false" id="false" type="number" name="nSelectedResources" />
            <Field topicId="false" id="false" type="number" name="nWaitingContacts" />
            <Field topicId="false" id="false" type="timestamp" utcvalue="false" name="nAverageHandlingTimeLowThreshold" />
            <Field topicId="false" id="false" type="timestamp" utcvalue="false" name="nAverageHandlingTimeHighThreshold" />
            <Field topicId="false" id="false" type="timestamp" utcvalue="false" name="nAverageWaitingTimeHighThreshold" />
            <Field topicId="false" id="false" type="timestamp" utcvalue="false" name="nAverageWaitingTimeLowThreshold" />
            <Field topicId="false" id="false" type="number" name="nSLAPercentageHighThreshold" />
            <Field topicId="false" id="false" type="number" name="nAbandonedCallsLowThreshold" />
            <Field topicId="false" id="false" type="number" name="nAbandonedCallsHighThreshold" />
            <Field topicId="false" id="false" type="number" name="nDequeuedCallsLowThreshold" />
            <Field topicId="false" id="false" type="number" name="nDequeuedCallsHighThreshold" />
            <Field topicId="false" id="false" type="number" name="nSLAPercentageLowThreshold" />
        </Object>
    </Topic>
    <Topic name="VoiceIAQStats">
        <InitialDataUrl>/realtime/supervisorVoiceCSQStats</InitialDataUrl>
        <Object name="VoiceIAQStats">
            <Field topicId="true" id="true" type="string" name="esdName" />
            <Field topicId="false" id="false" type="number" name="esdID" />
            <Field topicId="false" id="false" type="number" name="nAgentsAdded" />
            <Field topicId="false" id="false" type="number" name="nAgentsRemoved" />
            <Field topicId="false" id="false" type="number" name="nAbandonedContacts" />
            <Field topicId="false" id="false" type="timestamp" utcvalue="false" name="longestCurrentlyWaitingDuration" />
            <Field topicId="false" id="false" type="number" name="nWaitingContacts" />
            <Field topicId="false" id="false" type="string" name="teams" />
        </Object>
    </Topic>
    <Topic name="ResourceIAQStats">
        <InitialDataUrl>/realtime/ResourceIAQStats</InitialDataUrl>
        <Object name="ResourceIAQStats">
            <Field topicId="true" id="true" type="string" name="resourceId" />
            <Field topicId="false" id="false" type="string" name="resourceName" />
            <Field topicId="false" id="false" type="number" name="resourceState" />
            <Field topicId="false" id="false" type="string" name="strResourceState" />
            <Field topicId="false" id="false" type="timestamp" utcvalue="false" name="durationInStateMillis" />
            <Field topicId="false" id="false" type="number" name="nHandledContacts" />
            <Field topicId="false" id="false" type="number" name="nPresentedContacts" />
            <Field topicId="false" id="false" type="timestamp" utcvalue="false" name="avgTalkDuration" />
            <Field topicId="false" id="false" type="timestamp" utcvalue="false" name="longestTalkDuration" />
            <Field topicId="false" id="false" type="timestamp" utcvalue="false" name="avgHoldDuration" />
            <Field topicId="false" id="false" type="timestamp" utcvalue="false" name="longestHoldDuration" />
            <Field topicId="false" id="false" type="timestamp" utcvalue="false" name="avgHandleDuration" />
            <Field topicId="false" id="false" type="timestamp" utcvalue="false" name="avgWorkDuration" />
            <Field topicId="false" id="false" type="timestamp" utcvalue="false" name="totalTalkTime" />
            <Field topicId="false" id="false" type="timestamp" utcvalue="false" name="totalHoldTime" />
            <Field topicId="false" id="false" type="timestamp" utcvalue="false" name="maxReadyTime" />
            <Field topicId="false" id="false" type="timestamp" utcvalue="false" name="avgReadyTime" />
            <Field topicId="false" id="false" type="timestamp" utcvalue="false" name="totalReadyTime" />
            <Field topicId="false" id="false" type="timestamp" utcvalue="false" name="maxNotReadyTime" />
            <Field topicId="false" id="false" type="timestamp" utcvalue="false" name="avgNotReadyTime" />
            <Field topicId="false" id="false" type="timestamp" utcvalue="false" name="totalNotReadyTime" />
            <Field topicId="false" id="false" type="timestamp" utcvalue="false" name="maxWorkTime" />
            <Field topicId="false" id="false" type="timestamp" utcvalue="false" name="totalWorkTime" />
            <Field topicId="false" id="false" type="timestamp" utcvalue="false" name="logonDuration" />
            <Field topicId="false" id="false" type="timestamp" utcvalue="false" name="totalReservedTime" />
            <Field topicId="false" id="false" type="timestamp" utcvalue="false" name="otherTime" />
            <Field topicId="false" id="false" type="timestamp" utcvalue="false" name="avgSpeedOfAnswer" />
            <Field topicId="false" id="false" type="string" name="rsrcCurrentStateReason" />
            <Field topicId="false" id="false" type="number" name="nOutboundOfferedContacts" />
            <Field topicId="false" id="false" type="number" name="nOutboundActiveOfferedContacts" />
            <Field topicId="false" id="false" type="number" name="nOutboundTimedOutContacts" />
            <Field topicId="false" id="false" type="number" name="nOutboundVoiceContacts" />
            <Field topicId="false" id="false" type="number" name="nOutboundAcceptedContacts" />
            <Field topicId="false" id="false" type="number" name="nOutboundActiveVoiceContacts" />
            <Field topicId="false" id="false" type="number" name="nOutboundActiveAcceptedContacts" />
            <Field topicId="false" id="false" type="number" name="nOutboundRejectedContacts" />
            <Field topicId="false" id="false" type="number" name="nOutboundClosedContacts" />
            <Field topicId="false" id="false" type="timestamp" utcvalue="false" name="avgOutboundTalkDuration" />
            <Field topicId="false" id="false" type="timestamp" utcvalue="false" name="activeOutboundTalkDuration" />
            <Field topicId="false" id="false" type="timestamp" utcvalue="false" name="avgOutboundHoldDuration" />
            <Field topicId="false" id="false" type="timestamp" utcvalue="false" name="activeOutboundHoldDuration" />
            <Field topicId="false" id="false" type="timestamp" utcvalue="false" name="longestOutboundTalkDuration" />
            <Field topicId="false" id="false" type="timestamp" utcvalue="false" name="longestOutboundHoldDuration" />
            <Field topicId="false" id="false" type="timestamp" utcvalue="false" name="avgTalkingWindow1" />
            <Field topicId="false" id="false" type="timestamp" utcvalue="false" name="avgHoldWindow1" />
            <Field topicId="false" id="false" type="timestamp" utcvalue="false" name="avgTalkingWindow2" />
            <Field topicId="false" id="false" type="timestamp" utcvalue="false" name="avgHoldWindow2" />
            <Field topicId="false" id="false" type="timestamp" utcvalue="false" name="totalOutboundTalkTime" />
            <Field topicId="false" id="false" type="timestamp" utcvalue="false" name="totalOutboundHoldTime" />
            <Field topicId="false" id="false" type="timestamp" utcvalue="false" name="avgOutboundWorkTime" />
            <Field topicId="false" id="false" type="timestamp" utcvalue="false" name="maxOutboundWorkTime" />
            <Field topicId="false" id="false" type="timestamp" utcvalue="false" name="totalOutboundWorkTime" />
            <Field topicId="false" id="false" type="timestamp" utcvalue="false" name="avgOutboundTalkWindow1" />
            <Field topicId="false" id="false" type="timestamp" utcvalue="false" name="avgOutboundHoldWindow1" />
            <Field topicId="false" id="false" type="timestamp" utcvalue="false" name="avgOutboundTalkWindow2" />
            <Field topicId="false" id="false" type="timestamp" utcvalue="false" name="avgOutboundHoldWindow2" />
        </Object>
    </Topic>
    <Topic name="AgentCSQStats">
        <InitialDataUrl>/realtime/AgentCSQStats</InitialDataUrl>
        <Object name="AgentCSQStats">
            <Field topicId="true" id="true" type="string" name="csqName" />
            <Field topicId="false" id="false" type="number" name="currentWaitingCalls" />
            <Field topicId="false" id="false" type="timestamp" utcvalue="true" name="currentOldest" />
            <Object name="AgentIds">
                <Field topicId="false" id="true" type="string" name="agentId" />
            </Object>
        </Object>
    </Topic>
    <Topic name="VoiceCSQDetailsStats">
        <InitialDataUrl>/realtime/VoiceCSQDetailsStats</InitialDataUrl>
        <Object name="VoiceCSQDetailsStats">
            <Field topicId="true" id="true" type="string" name="agentId" />
            <Field topicId="false" id="false" type="string" utcvalue="false" name="agentName" />
            <Field topicId="false" id="false" type="string" utcvalue="false" name="agentState" />
            <Field topicId="false" id="false" type="string" utcvalue="false" name="skillGroup" />
            <Field topicId="false" id="false" type="timestamp" utcvalue="false" name="agentStateDuration" />
            <Field topicId="false" id="false" type="string" name="reason" />
            <Object name="AgentVoiceCSQNames">
                <Field topicId="false" id="true" type="string" name="agentVoiceCSQName" />
            </Object>
        </Object>
    </Topic>
    <Topic name="ChatAgentStats">
        <InitialDataUrl>/realtime/ChatAgentStats</InitialDataUrl>
        <Object name="ChatAgentStats">
            <Field topicId="true" id="true" type="string" name="agentId" />
            <Field type="string" name="agentName" />
            <Field type="string" name="currentState" />
            <Field type="timestamp" utcvalue="true" name="lastStateChangeTimestamp" />
            <Field type="timestamp" utcvalue="true" name="logonDurationTimestamp" />
            <Field type="number" name="numActiveContacts" />
            <Field type="number" name="numContactsPresented" />
            <Field type="number" name="numContactsHandled" />
            <Field type="number" name="numContactsRNA" />
            <Field type="number" name="numContactsAbandoned" />
            <Field type="number" name="numContactsDeclined" />
            <Field type="string" name="csqsServing" />
            <Field type="number" name="percentageNotReadyDuration" />
            <Field type="number" name="percentageReadyDuration" />
            <Field type="number" name="percentagePartialBusyDuration" />
            <Field type="number" name="percentageBusyDuration" />
        </Object>
    </Topic>
    <Topic name="ChatQueueStatistics">
        <InitialDataUrl>/realtime/ChatQueueStatistics</InitialDataUrl>
        <Object name="ChatQueueStatistics">
            <Field topicId="true" id="true" type="string" name="queueName" />
            <Field topicId="false" id="false" type="number" name="queueId" />
            <Field topicId="false" id="false" type="number" name="agentsLoggedIn" />
            <Field topicId="false" id="false" type="number" name="agentsBusy" />
            <Field topicId="false" id="false" type="number" name="agentsAvailable" />
            <Field topicId="false" id="false" type="number" name="agentsReady" />
            <Field topicId="false" id="false" type="number" name="agentsNotReady" />
            <Field topicId="false" id="false" type="number" name="agentsReserved" />
            <Field topicId="false" id="false" type="number" name="contactsTotal" />
            <Field topicId="false" id="false" type="number" name="contactsQueued" />
            <Field topicId="false" id="false" type="number" name="contactsHandled" />
            <Field topicId="false" id="false" type="number" name="contactsAbandoned" />
            <Field topicId="false" id="false" type="number" name="contactsInProcess" />
        </Object>
    </Topic>
    <Topic name="ChatQueueStatistics">
        <InitialDataUrl>/realtime/supervisorChatCSQStats</InitialDataUrl>
        <Object name="ChatQueueStatistics">
            <Field topicId="true" id="true" type="string" name="queueName" />
            <Field topicId="false" id="false" type="number" name="queueId" />
            <Field topicId="false" id="false" type="number" name="agentsAdded" />
            <Field topicId="false" id="false" type="number" name="agentsRemoved" />
            <Field topicId="false" id="false" type="number" name="contactsAbandoned" />
            <Field topicId="false" id="false" type="number" name="contactsQueued" />
            <Field topicId="false" id="false" type="string" name="teams" />
        </Object>
    </Topic>
    <Topic name="EmailAgentStats">
        <InitialDataUrl>/realtime/EmailAgentStats</InitialDataUrl>
        <Object name="EmailAgentStats">
            <Field topicId="true" id="true" type="string" name="agentId" />
            <Field type="string" name="agentName" />
            <Field type="string" name="currentState" />
            <Field type="timestamp" utcvalue="true" name="lastStateChangeTimestamp" />
            <Field type="timestamp" utcvalue="true" name="logonDurationTimestamp" />
            <Field type="number" name="numActiveContacts" />
            <Field type="number" name="numContactsPresented" />
            <Field type="number" name="numContactsHandled" />
            <Field type="number" name="numContactsRNA" />
            <Field type="number" name="numContactsAbandoned" />
            <Field type="string" name="csqsServing" />
            <Field type="number" name="percentageNotReadyDuration" />
            <Field type="number" name="percentageReadyDuration" />
            <Field type="number" name="percentagePartialBusyDuration" />
            <Field type="number" name="percentageBusyDuration" />
            <Field type="number" name="numContactsRequeued" />
        </Object>
    </Topic>
    <Topic name="EmailQueueStatistics">
        <InitialDataUrl>/realtime/EmailQueueStatistics</InitialDataUrl>
        <Object name="EmailQueueStatistics">
            <Field topicId="true" id="true" type="string" name="queueName" />
            <Field topicId="false" id="false" type="number" name="queueId" />
            <Field topicId="false" id="false" type="number" name="agentsLoggedIn" />
            <Field topicId="false" id="false" type="number" name="agentsBusy" />
            <Field topicId="false" id="false" type="number" name="agentsAvailable" />
            <Field topicId="false" id="false" type="number" name="agentsReady" />
            <Field topicId="false" id="false" type="number" name="agentsNotReady" />
            <Field topicId="false" id="false" type="number" name="agentsReserved" />
            <Field topicId="false" id="false" type="number" name="contactsTotal" />
            <Field topicId="false" id="false" type="number" name="contactsQueued" />
            <Field topicId="false" id="false" type="number" name="contactsHandled" />
            <Field topicId="false" id="false" type="number" name="contactsAbandoned" />
            <Field topicId="false" id="false" type="number" name="contactsInProcess" />
        </Object>
    </Topic>
    <Topic name="EmailQueueStatistics">
        <InitialDataUrl>/realtime/supervisorEmailCSQStats</InitialDataUrl>
        <Object name="EmailQueueStatistics">
            <Field topicId="true" id="true" type="string" name="queueName" />
            <Field topicId="false" id="false" type="number" name="queueId" />
            <Field topicId="false" id="false" type="number" name="agentsAdded" />
            <Field topicId="false" id="false" type="number" name="agentsRemoved" />
            <Field topicId="false" id="false" type="number" name="contactsInProcess" />
            <Field topicId="false" id="false" type="number" name="contactsQueued" />
            <Field topicId="false" id="false" type="string" name="teams" />
        </Object>
    </Topic>
</Topics>
```

---

# v11.6

``` xml
<Topics>
    <Topic name="AgentStateDetailStats">
        <InitialDataUrl>/realtime/AgentStateLog</InitialDataUrl>
        <Object name="AgentStateDetailStats">
            <Field topicId="true" id="true" type="string" name="agentID" />
            <Field topicId="false" id="false" type="string" name="agentState" />
            <Field topicId="false" id="false" type="string" name="wrapupData" />
            <Field topicId="false" id="false" type="string" name="reason" />
            <Field topicId="false" id="false" type="timestamp" utcvalue="false" name="stateDuration" />
            <Object name="AgentStateStartTime">
                <Field topicId="false" id="true" type="timestamp" utcvalue="true" name="startTime" />
            </Object>
        </Object>
    </Topic>
    <Topic name="AgentCallLogDetailStats">
        <InitialDataUrl>/realtime/AgentCallLog</InitialDataUrl>
        <Object name="AgentCallLogDetailStats">
            <Field topicId="true" id="true" type="string" name="agentID" />
            <Field topicId="false" id="false" type="number" name="callType" />
            <Field topicId="false" id="false" type="timestamp" utcvalue="false" name="callDuration" />
            <Field topicId="false" id="false" type="string" name="phoneNumber" />
            <Field topicId="false" id="false" type="number" name="disposition" />
            <Field topicId="false" id="false" type="string" name="wrapUpData" />
            <Field topicId="false" id="false" type="string" name="csqName" />
            <Object name="AgentCallLogStartTime">
                <Field topicId="false" id="true" type="timestamp" utcvalue="true" name="startTime" />
            </Object>
        </Object>
    </Topic>
    <Topic name="VoiceIAQStats">
        <InitialDataUrl>/realtime/VoiceIAQStats</InitialDataUrl>
        <Object name="VoiceIAQStats">
            <Field topicId="true" id="true" type="string" name="esdName" />
            <Field topicId="false" id="false" type="number" name="esdID" />
            <Field topicId="false" id="false" type="number" name="nResourcesLoggedIn" />
            <Field topicId="false" id="false" type="number" name="nTotalContacts" />
            <Field topicId="false" id="false" type="number" name="nHandledContacts" />
            <Field topicId="false" id="false" type="number" name="nAbandonedContacts" />
            <Field topicId="false" id="false" type="number" name="nDequeuedContacts" />
            <Field topicId="false" id="false" type="timestamp" utcvalue="false" name="avgTalkDuration" />
            <Field topicId="false" id="false" type="timestamp" utcvalue="false" name="longestTalkDuration" />
            <Field topicId="false" id="false" type="timestamp" utcvalue="false" name="avgWaitDuration" />
            <Field topicId="false" id="false" type="timestamp" utcvalue="false" name="longestWaitDuration" />
            <Field topicId="false" id="false" type="timestamp" utcvalue="false" name="longestCurrentlyWaitingDuration" />
            <Field topicId="false" id="false" type="number" name="nAvailResources" />
            <Field topicId="false" id="false" type="number" name="nInSessionResources" />
            <Field topicId="false" id="false" type="number" name="nUnavailResources" />
            <Field topicId="false" id="false" type="number" name="nWorkResources" />
            <Field topicId="false" id="false" type="number" name="nSelectedResources" />
            <Field topicId="false" id="false" type="number" name="nWaitingContacts" />
            <Field topicId="false" id="false" type="timestamp" utcvalue="false" name="nAverageHandlingTimeLowThreshold" />
            <Field topicId="false" id="false" type="timestamp" utcvalue="false" name="nAverageHandlingTimeHighThreshold" />
            <Field topicId="false" id="false" type="timestamp" utcvalue="false" name="nAverageWaitingTimeHighThreshold" />
            <Field topicId="false" id="false" type="timestamp" utcvalue="false" name="nAverageWaitingTimeLowThreshold" />
            <Field topicId="false" id="false" type="number" name="nSLAPercentageHighThreshold" />
            <Field topicId="false" id="false" type="number" name="nAbandonedCallsLowThreshold" />
            <Field topicId="false" id="false" type="number" name="nAbandonedCallsHighThreshold" />
            <Field topicId="false" id="false" type="number" name="nDequeuedCallsLowThreshold" />
            <Field topicId="false" id="false" type="number" name="nDequeuedCallsHighThreshold" />
            <Field topicId="false" id="false" type="number" name="nSLAPercentageLowThreshold" />
        </Object>
    </Topic>
    <Topic name="ResourceIAQStats">
        <InitialDataUrl>/realtime/ResourceIAQStats</InitialDataUrl>
        <Object name="ResourceIAQStats">
            <Field topicId="true" id="true" type="string" name="resourceId" />
            <Field topicId="false" id="false" type="string" name="resourceName" />
            <Field topicId="false" id="false" type="number" name="resourceState" />
            <Field topicId="false" id="false" type="string" name="strResourceState" />
            <Field topicId="false" id="false" type="timestamp" utcvalue="false" name="durationInStateMillis" />
            <Field topicId="false" id="false" type="number" name="nHandledContacts" />
            <Field topicId="false" id="false" type="number" name="nPresentedContacts" />
            <Field topicId="false" id="false" type="timestamp" utcvalue="false" name="avgTalkDuration" />
            <Field topicId="false" id="false" type="timestamp" utcvalue="false" name="longestTalkDuration" />
            <Field topicId="false" id="false" type="timestamp" utcvalue="false" name="avgHoldDuration" />
            <Field topicId="false" id="false" type="timestamp" utcvalue="false" name="longestHoldDuration" />
            <Field topicId="false" id="false" type="timestamp" utcvalue="false" name="avgHandleDuration" />
            <Field topicId="false" id="false" type="timestamp" utcvalue="false" name="avgWorkDuration" />
            <Field topicId="false" id="false" type="timestamp" utcvalue="false" name="totalTalkTime" />
            <Field topicId="false" id="false" type="timestamp" utcvalue="false" name="totalHoldTime" />
            <Field topicId="false" id="false" type="timestamp" utcvalue="false" name="maxReadyTime" />
            <Field topicId="false" id="false" type="timestamp" utcvalue="false" name="avgReadyTime" />
            <Field topicId="false" id="false" type="timestamp" utcvalue="false" name="totalReadyTime" />
            <Field topicId="false" id="false" type="timestamp" utcvalue="false" name="maxNotReadyTime" />
            <Field topicId="false" id="false" type="timestamp" utcvalue="false" name="avgNotReadyTime" />
            <Field topicId="false" id="false" type="timestamp" utcvalue="false" name="totalNotReadyTime" />
            <Field topicId="false" id="false" type="timestamp" utcvalue="false" name="maxWorkTime" />
            <Field topicId="false" id="false" type="timestamp" utcvalue="false" name="totalWorkTime" />
            <Field topicId="false" id="false" type="timestamp" utcvalue="false" name="logonDuration" />
            <Field topicId="false" id="false" type="timestamp" utcvalue="false" name="totalReservedTime" />
            <Field topicId="false" id="false" type="timestamp" utcvalue="false" name="otherTime" />
            <Field topicId="false" id="false" type="timestamp" utcvalue="false" name="avgSpeedOfAnswer" />
            <Field topicId="false" id="false" type="string" name="rsrcCurrentStateReason" />
            <Field topicId="false" id="false" type="number" name="nOutboundOfferedContacts" />
            <Field topicId="false" id="false" type="number" name="nOutboundActiveOfferedContacts" />
            <Field topicId="false" id="false" type="number" name="nOutboundTimedOutContacts" />
            <Field topicId="false" id="false" type="number" name="nOutboundVoiceContacts" />
            <Field topicId="false" id="false" type="number" name="nOutboundAcceptedContacts" />
            <Field topicId="false" id="false" type="number" name="nOutboundActiveVoiceContacts" />
            <Field topicId="false" id="false" type="number" name="nOutboundActiveAcceptedContacts" />
            <Field topicId="false" id="false" type="number" name="nOutboundRejectedContacts" />
            <Field topicId="false" id="false" type="number" name="nOutboundClosedContacts" />
            <Field topicId="false" id="false" type="timestamp" utcvalue="false" name="avgOutboundTalkDuration" />
            <Field topicId="false" id="false" type="timestamp" utcvalue="false" name="activeOutboundTalkDuration" />
            <Field topicId="false" id="false" type="timestamp" utcvalue="false" name="avgOutboundHoldDuration" />
            <Field topicId="false" id="false" type="timestamp" utcvalue="false" name="activeOutboundHoldDuration" />
            <Field topicId="false" id="false" type="timestamp" utcvalue="false" name="longestOutboundTalkDuration" />
            <Field topicId="false" id="false" type="timestamp" utcvalue="false" name="longestOutboundHoldDuration" />
            <Field topicId="false" id="false" type="timestamp" utcvalue="false" name="avgTalkingWindow1" />
            <Field topicId="false" id="false" type="timestamp" utcvalue="false" name="avgHoldWindow1" />
            <Field topicId="false" id="false" type="timestamp" utcvalue="false" name="avgTalkingWindow2" />
            <Field topicId="false" id="false" type="timestamp" utcvalue="false" name="avgHoldWindow2" />
            <Field topicId="false" id="false" type="timestamp" utcvalue="false" name="totalOutboundTalkTime" />
            <Field topicId="false" id="false" type="timestamp" utcvalue="false" name="totalOutboundHoldTime" />
            <Field topicId="false" id="false" type="timestamp" utcvalue="false" name="avgOutboundWorkTime" />
            <Field topicId="false" id="false" type="timestamp" utcvalue="false" name="maxOutboundWorkTime" />
            <Field topicId="false" id="false" type="timestamp" utcvalue="false" name="totalOutboundWorkTime" />
            <Field topicId="false" id="false" type="timestamp" utcvalue="false" name="avgOutboundTalkWindow1" />
            <Field topicId="false" id="false" type="timestamp" utcvalue="false" name="avgOutboundHoldWindow1" />
            <Field topicId="false" id="false" type="timestamp" utcvalue="false" name="avgOutboundTalkWindow2" />
            <Field topicId="false" id="false" type="timestamp" utcvalue="false" name="avgOutboundHoldWindow2" />
        </Object>
    </Topic>
    <Topic name="AgentCSQStats">
        <InitialDataUrl>/realtime/AgentCSQStats</InitialDataUrl>
        <Object name="AgentCSQStats">
            <Field topicId="true" id="true" type="string" name="csqName" />
            <Field topicId="false" id="false" type="number" name="currentWaitingCalls" />
            <Field topicId="false" id="false" type="timestamp" utcvalue="true" name="currentOldest" />
            <Object name="AgentIds">
                <Field topicId="false" id="true" type="string" name="agentId" />
            </Object>
        </Object>
    </Topic>
    <Topic name="VoiceCSQDetailsStats">
        <InitialDataUrl>/realtime/VoiceCSQDetailsStats</InitialDataUrl>
        <Object name="VoiceCSQDetailsStats">
            <Field topicId="true" id="true" type="string" name="agentId" />
            <Field topicId="false" id="false" type="string" utcvalue="false" name="agentName" />
            <Field topicId="false" id="false" type="string" utcvalue="false" name="agentState" />
            <Field topicId="false" id="false" type="string" utcvalue="false" name="skillGroup" />
            <Field topicId="false" id="false" type="timestamp" utcvalue="false" name="agentStateDuration" />
            <Field topicId="false" id="false" type="string" name="reason" />
            <Object name="AgentVoiceCSQNames">
                <Field topicId="false" id="true" type="string" name="agentVoiceCSQName" />
            </Object>
        </Object>
    </Topic>
    <Topic name="ChatAgentStats">
        <InitialDataUrl>/realtime/ChatAgentStats</InitialDataUrl>
        <Object name="ChatAgentStats">
            <Field topicId="true" id="true" type="string" name="agentId" />
            <Field type="string" name="agentName" />
            <Field type="string" name="currentState" />
            <Field type="timestamp" utcvalue="true" name="lastStateChangeTimestamp" />
            <Field type="timestamp" utcvalue="true" name="logonDurationTimestamp" />
            <Field type="number" name="numActiveContacts" />
            <Field type="number" name="numContactsPresented" />
            <Field type="number" name="numContactsHandled" />
            <Field type="number" name="numContactsRNA" />
            <Field type="number" name="numContactsAbandoned" />
            <Field type="number" name="numContactsDeclined" />
            <Field type="string" name="csqsServing" />
            <Field type="number" name="percentageNotReadyDuration" />
            <Field type="number" name="percentageReadyDuration" />
            <Field type="number" name="percentagePartialBusyDuration" />
            <Field type="number" name="percentageBusyDuration" />
        </Object>
    </Topic>
    <Topic name="ChatQueueStatistics">
        <InitialDataUrl>/realtime/ChatQueueStatistics</InitialDataUrl>
        <Object name="ChatQueueStatistics">
            <Field topicId="true" id="true" type="string" name="queueName" />
            <Field topicId="false" id="false" type="number" name="queueId" />
            <Field topicId="false" id="false" type="number" name="agentsLoggedIn" />
            <Field topicId="false" id="false" type="number" name="agentsBusy" />
            <Field topicId="false" id="false" type="number" name="agentsAvailable" />
            <Field topicId="false" id="false" type="number" name="agentsReady" />
            <Field topicId="false" id="false" type="number" name="agentsNotReady" />
            <Field topicId="false" id="false" type="number" name="agentsReserved" />
            <Field topicId="false" id="false" type="number" name="contactsTotal" />
            <Field topicId="false" id="false" type="number" name="contactsQueued" />
            <Field topicId="false" id="false" type="number" name="contactsHandled" />
            <Field topicId="false" id="false" type="number" name="contactsAbandoned" />
            <Field topicId="false" id="false" type="number" name="contactsInProcess" />
        </Object>
    </Topic>
    <Topic name="EmailAgentStats">
        <InitialDataUrl>/realtime/EmailAgentStats</InitialDataUrl>
        <Object name="EmailAgentStats">
            <Field topicId="true" id="true" type="string" name="agentId" />
            <Field type="string" name="agentName" />
            <Field type="string" name="currentState" />
            <Field type="timestamp" utcvalue="true" name="lastStateChangeTimestamp" />
            <Field type="timestamp" utcvalue="true" name="logonDurationTimestamp" />
            <Field type="number" name="numActiveContacts" />
            <Field type="number" name="numContactsPresented" />
            <Field type="number" name="numContactsHandled" />
            <Field type="number" name="numContactsRNA" />
            <Field type="number" name="numContactsAbandoned" />
            <Field type="string" name="csqsServing" />
            <Field type="number" name="percentageNotReadyDuration" />
            <Field type="number" name="percentageReadyDuration" />
            <Field type="number" name="percentagePartialBusyDuration" />
            <Field type="number" name="percentageBusyDuration" />
            <Field type="number" name="numContactsRequeued" />
        </Object>
    </Topic>
    <Topic name="EmailQueueStatistics">
        <InitialDataUrl>/realtime/EmailQueueStatistics</InitialDataUrl>
        <Object name="EmailQueueStatistics">
            <Field topicId="true" id="true" type="string" name="queueName" />
            <Field topicId="false" id="false" type="number" name="queueId" />
            <Field topicId="false" id="false" type="number" name="agentsLoggedIn" />
            <Field topicId="false" id="false" type="number" name="agentsBusy" />
            <Field topicId="false" id="false" type="number" name="agentsAvailable" />
            <Field topicId="false" id="false" type="number" name="agentsReady" />
            <Field topicId="false" id="false" type="number" name="agentsNotReady" />
            <Field topicId="false" id="false" type="number" name="agentsReserved" />
            <Field topicId="false" id="false" type="number" name="contactsTotal" />
            <Field topicId="false" id="false" type="number" name="contactsQueued" />
            <Field topicId="false" id="false" type="number" name="contactsHandled" />
            <Field topicId="false" id="false" type="number" name="contactsAbandoned" />
            <Field topicId="false" id="false" type="number" name="contactsInProcess" />
        </Object>
    </Topic>
</Topics>
```

# v11.6

``` xml
<Topics>
    <Topic name="AgentStateDetailStats">
        <InitialDataUrl>/realtime/AgentStateLog</InitialDataUrl>
        <Object name="AgentStateDetailStats">
            <Field topicId="true" id="true" type="string" name="agentID" />
            <Field topicId="false" id="false" type="string" name="agentState" />
            <Field topicId="false" id="false" type="string" name="wrapupData" />
            <Field topicId="false" id="false" type="string" name="reason" />
            <Field topicId="false" id="false" type="timestamp" utcvalue="false" name="stateDuration" />
            <Object name="AgentStateStartTime">
                <Field topicId="false" id="true" type="timestamp" utcvalue="true" name="startTime" />
            </Object>
        </Object>
    </Topic>
    <Topic name="AgentCallLogDetailStats">
        <InitialDataUrl>/realtime/AgentCallLog</InitialDataUrl>
        <Object name="AgentCallLogDetailStats">
            <Field topicId="true" id="true" type="string" name="agentID" />
            <Field topicId="false" id="false" type="number" name="callType" />
            <Field topicId="false" id="false" type="timestamp" utcvalue="false" name="callDuration" />
            <Field topicId="false" id="false" type="string" name="phoneNumber" />
            <Field topicId="false" id="false" type="number" name="disposition" />
            <Field topicId="false" id="false" type="string" name="wrapUpData" />
            <Field topicId="false" id="false" type="string" name="csqName" />
            <Object name="AgentCallLogStartTime">
                <Field topicId="false" id="true" type="timestamp" utcvalue="true" name="startTime" />
            </Object>
        </Object>
    </Topic>
    <Topic name="VoiceIAQStats">
        <InitialDataUrl>/realtime/VoiceIAQStats</InitialDataUrl>
        <Object name="VoiceIAQStats">
            <Field topicId="true" id="true" type="string" name="esdName" />
            <Field topicId="false" id="false" type="number" name="esdID" />
            <Field topicId="false" id="false" type="number" name="nResourcesLoggedIn" />
            <Field topicId="false" id="false" type="number" name="nTotalContacts" />
            <Field topicId="false" id="false" type="number" name="nHandledContacts" />
            <Field topicId="false" id="false" type="number" name="nAbandonedContacts" />
            <Field topicId="false" id="false" type="number" name="nDequeuedContacts" />
            <Field topicId="false" id="false" type="timestamp" utcvalue="false" name="avgTalkDuration" />
            <Field topicId="false" id="false" type="timestamp" utcvalue="false" name="longestTalkDuration" />
            <Field topicId="false" id="false" type="timestamp" utcvalue="false" name="avgWaitDuration" />
            <Field topicId="false" id="false" type="timestamp" utcvalue="false" name="longestWaitDuration" />
            <Field topicId="false" id="false" type="timestamp" utcvalue="false" name="longestCurrentlyWaitingDuration" />
            <Field topicId="false" id="false" type="number" name="nAvailResources" />
            <Field topicId="false" id="false" type="number" name="nInSessionResources" />
            <Field topicId="false" id="false" type="number" name="nUnavailResources" />
            <Field topicId="false" id="false" type="number" name="nWorkResources" />
            <Field topicId="false" id="false" type="number" name="nSelectedResources" />
            <Field topicId="false" id="false" type="number" name="nWaitingContacts" />
            <Field topicId="false" id="false" type="timestamp" utcvalue="false" name="nAverageHandlingTimeLowThreshold" />
            <Field topicId="false" id="false" type="timestamp" utcvalue="false" name="nAverageHandlingTimeHighThreshold" />
            <Field topicId="false" id="false" type="timestamp" utcvalue="false" name="nAverageWaitingTimeHighThreshold" />
            <Field topicId="false" id="false" type="timestamp" utcvalue="false" name="nAverageWaitingTimeLowThreshold" />
            <Field topicId="false" id="false" type="number" name="nSLAPercentageHighThreshold" />
            <Field topicId="false" id="false" type="number" name="nAbandonedCallsLowThreshold" />
            <Field topicId="false" id="false" type="number" name="nAbandonedCallsHighThreshold" />
            <Field topicId="false" id="false" type="number" name="nDequeuedCallsLowThreshold" />
            <Field topicId="false" id="false" type="number" name="nDequeuedCallsHighThreshold" />
            <Field topicId="false" id="false" type="number" name="nSLAPercentageLowThreshold" />
        </Object>
    </Topic>
    <Topic name="ResourceIAQStats">
        <InitialDataUrl>/realtime/ResourceIAQStats</InitialDataUrl>
        <Object name="ResourceIAQStats">
            <Field topicId="true" id="true" type="string" name="resourceId" />
            <Field topicId="false" id="false" type="string" name="resourceName" />
            <Field topicId="false" id="false" type="number" name="resourceState" />
            <Field topicId="false" id="false" type="string" name="strResourceState" />
            <Field topicId="false" id="false" type="timestamp" utcvalue="false" name="durationInStateMillis" />
            <Field topicId="false" id="false" type="number" name="nHandledContacts" />
            <Field topicId="false" id="false" type="number" name="nPresentedContacts" />
            <Field topicId="false" id="false" type="timestamp" utcvalue="false" name="avgTalkDuration" />
            <Field topicId="false" id="false" type="timestamp" utcvalue="false" name="longestTalkDuration" />
            <Field topicId="false" id="false" type="timestamp" utcvalue="false" name="avgHoldDuration" />
            <Field topicId="false" id="false" type="timestamp" utcvalue="false" name="longestHoldDuration" />
            <Field topicId="false" id="false" type="timestamp" utcvalue="false" name="avgHandleDuration" />
            <Field topicId="false" id="false" type="timestamp" utcvalue="false" name="avgWorkDuration" />
            <Field topicId="false" id="false" type="timestamp" utcvalue="false" name="totalTalkTime" />
            <Field topicId="false" id="false" type="timestamp" utcvalue="false" name="totalHoldTime" />
            <Field topicId="false" id="false" type="timestamp" utcvalue="false" name="maxReadyTime" />
            <Field topicId="false" id="false" type="timestamp" utcvalue="false" name="avgReadyTime" />
            <Field topicId="false" id="false" type="timestamp" utcvalue="false" name="totalReadyTime" />
            <Field topicId="false" id="false" type="timestamp" utcvalue="false" name="maxNotReadyTime" />
            <Field topicId="false" id="false" type="timestamp" utcvalue="false" name="avgNotReadyTime" />
            <Field topicId="false" id="false" type="timestamp" utcvalue="false" name="totalNotReadyTime" />
            <Field topicId="false" id="false" type="timestamp" utcvalue="false" name="maxWorkTime" />
            <Field topicId="false" id="false" type="timestamp" utcvalue="false" name="totalWorkTime" />
            <Field topicId="false" id="false" type="timestamp" utcvalue="false" name="logonDuration" />
            <Field topicId="false" id="false" type="timestamp" utcvalue="false" name="totalReservedTime" />
            <Field topicId="false" id="false" type="timestamp" utcvalue="false" name="otherTime" />
            <Field topicId="false" id="false" type="timestamp" utcvalue="false" name="avgSpeedOfAnswer" />
            <Field topicId="false" id="false" type="string" name="rsrcCurrentStateReason" />
            <Field topicId="false" id="false" type="number" name="nOutboundOfferedContacts" />
            <Field topicId="false" id="false" type="number" name="nOutboundActiveOfferedContacts" />
            <Field topicId="false" id="false" type="number" name="nOutboundTimedOutContacts" />
            <Field topicId="false" id="false" type="number" name="nOutboundVoiceContacts" />
            <Field topicId="false" id="false" type="number" name="nOutboundAcceptedContacts" />
            <Field topicId="false" id="false" type="number" name="nOutboundActiveVoiceContacts" />
            <Field topicId="false" id="false" type="number" name="nOutboundActiveAcceptedContacts" />
            <Field topicId="false" id="false" type="number" name="nOutboundRejectedContacts" />
            <Field topicId="false" id="false" type="number" name="nOutboundClosedContacts" />
            <Field topicId="false" id="false" type="timestamp" utcvalue="false" name="avgOutboundTalkDuration" />
            <Field topicId="false" id="false" type="timestamp" utcvalue="false" name="activeOutboundTalkDuration" />
            <Field topicId="false" id="false" type="timestamp" utcvalue="false" name="avgOutboundHoldDuration" />
            <Field topicId="false" id="false" type="timestamp" utcvalue="false" name="activeOutboundHoldDuration" />
            <Field topicId="false" id="false" type="timestamp" utcvalue="false" name="longestOutboundTalkDuration" />
            <Field topicId="false" id="false" type="timestamp" utcvalue="false" name="longestOutboundHoldDuration" />
            <Field topicId="false" id="false" type="timestamp" utcvalue="false" name="avgTalkingWindow1" />
            <Field topicId="false" id="false" type="timestamp" utcvalue="false" name="avgHoldWindow1" />
            <Field topicId="false" id="false" type="timestamp" utcvalue="false" name="avgTalkingWindow2" />
            <Field topicId="false" id="false" type="timestamp" utcvalue="false" name="avgHoldWindow2" />
            <Field topicId="false" id="false" type="timestamp" utcvalue="false" name="totalOutboundTalkTime" />
            <Field topicId="false" id="false" type="timestamp" utcvalue="false" name="totalOutboundHoldTime" />
            <Field topicId="false" id="false" type="timestamp" utcvalue="false" name="avgOutboundWorkTime" />
            <Field topicId="false" id="false" type="timestamp" utcvalue="false" name="maxOutboundWorkTime" />
            <Field topicId="false" id="false" type="timestamp" utcvalue="false" name="totalOutboundWorkTime" />
            <Field topicId="false" id="false" type="timestamp" utcvalue="false" name="avgOutboundTalkWindow1" />
            <Field topicId="false" id="false" type="timestamp" utcvalue="false" name="avgOutboundHoldWindow1" />
            <Field topicId="false" id="false" type="timestamp" utcvalue="false" name="avgOutboundTalkWindow2" />
            <Field topicId="false" id="false" type="timestamp" utcvalue="false" name="avgOutboundHoldWindow2" />
        </Object>
    </Topic>
    <Topic name="AgentCSQStats">
        <InitialDataUrl>/realtime/AgentCSQStats</InitialDataUrl>
        <Object name="AgentCSQStats">
            <Field topicId="true" id="true" type="string" name="csqName" />
            <Field topicId="false" id="false" type="number" name="currentWaitingCalls" />
            <Field topicId="false" id="false" type="timestamp" utcvalue="true" name="currentOldest" />
            <Object name="AgentIds">
                <Field topicId="false" id="true" type="string" name="agentId" />
            </Object>
        </Object>
    </Topic>
    <Topic name="VoiceCSQDetailsStats">
        <InitialDataUrl>/realtime/VoiceCSQDetailsStats</InitialDataUrl>
        <Object name="VoiceCSQDetailsStats">
            <Field topicId="true" id="true" type="string" name="agentId" />
            <Field topicId="false" id="false" type="string" utcvalue="false" name="agentName" />
            <Field topicId="false" id="false" type="string" utcvalue="false" name="agentState" />
            <Field topicId="false" id="false" type="string" utcvalue="false" name="skillGroup" />
            <Field topicId="false" id="false" type="timestamp" utcvalue="false" name="agentStateDuration" />
            <Field topicId="false" id="false" type="string" name="reason" />
            <Object name="AgentVoiceCSQNames">
                <Field topicId="false" id="true" type="string" name="agentVoiceCSQName" />
            </Object>
        </Object>
    </Topic>
    <Topic name="ChatAgentStats">
        <InitialDataUrl>/realtime/ChatAgentStats</InitialDataUrl>
        <Object name="ChatAgentStats">
            <Field topicId="true" id="true" type="string" name="agentId" />
            <Field type="string" name="agentName" />
            <Field type="string" name="currentState" />
            <Field type="timestamp" utcvalue="true" name="lastStateChangeTimestamp" />
            <Field type="timestamp" utcvalue="true" name="logonDurationTimestamp" />
            <Field type="number" name="numActiveContacts" />
            <Field type="number" name="numContactsPresented" />
            <Field type="number" name="numContactsHandled" />
            <Field type="number" name="numContactsRNA" />
            <Field type="number" name="numContactsAbandoned" />
            <Field type="number" name="numContactsDeclined" />
            <Field type="string" name="csqsServing" />
            <Field type="number" name="percentageNotReadyDuration" />
            <Field type="number" name="percentageReadyDuration" />
            <Field type="number" name="percentagePartialBusyDuration" />
            <Field type="number" name="percentageBusyDuration" />
        </Object>
    </Topic>
    <Topic name="ChatQueueStatistics">
        <InitialDataUrl>/realtime/ChatQueueStatistics</InitialDataUrl>
        <Object name="ChatQueueStatistics">
            <Field topicId="true" id="true" type="string" name="queueName" />
            <Field topicId="false" id="false" type="number" name="queueId" />
            <Field topicId="false" id="false" type="number" name="agentsLoggedIn" />
            <Field topicId="false" id="false" type="number" name="agentsBusy" />
            <Field topicId="false" id="false" type="number" name="agentsAvailable" />
            <Field topicId="false" id="false" type="number" name="agentsReady" />
            <Field topicId="false" id="false" type="number" name="agentsNotReady" />
            <Field topicId="false" id="false" type="number" name="agentsReserved" />
            <Field topicId="false" id="false" type="number" name="contactsTotal" />
            <Field topicId="false" id="false" type="number" name="contactsQueued" />
            <Field topicId="false" id="false" type="number" name="contactsHandled" />
            <Field topicId="false" id="false" type="number" name="contactsAbandoned" />
            <Field topicId="false" id="false" type="number" name="contactsInProcess" />
        </Object>
    </Topic>
    <Topic name="EmailAgentStats">
        <InitialDataUrl>/realtime/EmailAgentStats</InitialDataUrl>
        <Object name="EmailAgentStats">
            <Field topicId="true" id="true" type="string" name="agentId" />
            <Field type="string" name="agentName" />
            <Field type="string" name="currentState" />
            <Field type="timestamp" utcvalue="true" name="lastStateChangeTimestamp" />
            <Field type="timestamp" utcvalue="true" name="logonDurationTimestamp" />
            <Field type="number" name="numActiveContacts" />
            <Field type="number" name="numContactsPresented" />
            <Field type="number" name="numContactsHandled" />
            <Field type="number" name="numContactsRNA" />
            <Field type="number" name="numContactsAbandoned" />
            <Field type="string" name="csqsServing" />
            <Field type="number" name="percentageNotReadyDuration" />
            <Field type="number" name="percentageReadyDuration" />
            <Field type="number" name="percentagePartialBusyDuration" />
            <Field type="number" name="percentageBusyDuration" />
            <Field type="number" name="numContactsRequeued" />
        </Object>
    </Topic>
    <Topic name="EmailQueueStatistics">
        <InitialDataUrl>/realtime/EmailQueueStatistics</InitialDataUrl>
        <Object name="EmailQueueStatistics">
            <Field topicId="true" id="true" type="string" name="queueName" />
            <Field topicId="false" id="false" type="number" name="queueId" />
            <Field topicId="false" id="false" type="number" name="agentsLoggedIn" />
            <Field topicId="false" id="false" type="number" name="agentsBusy" />
            <Field topicId="false" id="false" type="number" name="agentsAvailable" />
            <Field topicId="false" id="false" type="number" name="agentsReady" />
            <Field topicId="false" id="false" type="number" name="agentsNotReady" />
            <Field topicId="false" id="false" type="number" name="agentsReserved" />
            <Field topicId="false" id="false" type="number" name="contactsTotal" />
            <Field topicId="false" id="false" type="number" name="contactsQueued" />
            <Field topicId="false" id="false" type="number" name="contactsHandled" />
            <Field topicId="false" id="false" type="number" name="contactsAbandoned" />
            <Field topicId="false" id="false" type="number" name="contactsInProcess" />
        </Object>
    </Topic>
</Topics>
```

---

# v11.5

``` xml
<Topics>
    <Topic name="AgentStateDetailStats">
        <InitialDataUrl>/realtime/AgentStateLog</InitialDataUrl>
        <Object name="AgentStateDetailStats">
            <Field topicId="true" id="true" type="string" name="agentID" />
            <Field topicId="false" id="false" type="string" name="agentState" />
            <Field topicId="false" id="false" type="string" name="wrapupData" />
            <Field topicId="false" id="false" type="number" name="reasonCode" />
            <Field topicId="false" id="false" type="timestamp" utcvalue="false" name="stateDuration" />
            <Object name="AgentStateStartTime">
                <Field topicId="false" id="true" type="timestamp" utcvalue="true" name="startTime" />
            </Object>
        </Object>
    </Topic>
    <Topic name="VoiceIAQStats">
        <InitialDataUrl>/realtime/VoiceIAQStats</InitialDataUrl>
        <Object name="VoiceIAQStats">
            <Field topicId="true" id="true" type="string" name="esdName" />
            <Field topicId="false" id="false" type="number" name="esdID" />
            <Field topicId="false" id="false" type="number" name="nResourcesLoggedIn" />
            <Field topicId="false" id="false" type="number" name="nTotalContacts" />
            <Field topicId="false" id="false" type="number" name="nHandledContacts" />
            <Field topicId="false" id="false" type="number" name="nAbandonedContacts" />
            <Field topicId="false" id="false" type="number" name="nDequeuedContacts" />
            <Field topicId="false" id="false" type="timestamp" utcvalue="false" name="avgTalkDuration" />
            <Field topicId="false" id="false" type="timestamp" utcvalue="false" name="longestTalkDuration" />
            <Field topicId="false" id="false" type="timestamp" utcvalue="false" name="avgWaitDuration" />
            <Field topicId="false" id="false" type="timestamp" utcvalue="false" name="longestWaitDuration" />
            <Field topicId="false" id="false" type="timestamp" utcvalue="false" name="longestCurrentlyWaitingDuration" />
            <Field topicId="false" id="false" type="number" name="nAvailResources" />
            <Field topicId="false" id="false" type="number" name="nInSessionResources" />
            <Field topicId="false" id="false" type="number" name="nUnavailResources" />
            <Field topicId="false" id="false" type="number" name="nWorkResources" />
            <Field topicId="false" id="false" type="number" name="nSelectedResources" />
            <Field topicId="false" id="false" type="number" name="nWaitingContacts" />
            <Field topicId="false" id="false" type="timestamp" utcvalue="false" name="nAverageHandlingTimeLowThreshold" />
            <Field topicId="false" id="false" type="timestamp" utcvalue="false" name="nAverageHandlingTimeHighThreshold" />
            <Field topicId="false" id="false" type="timestamp" utcvalue="false" name="nAverageWaitingTimeHighThreshold" />
            <Field topicId="false" id="false" type="timestamp" utcvalue="false" name="nAverageWaitingTimeLowThreshold" />
            <Field topicId="false" id="false" type="number" name="nSLAPercentageHighThreshold" />
            <Field topicId="false" id="false" type="number" name="nAbandonedCallsLowThreshold" />
            <Field topicId="false" id="false" type="number" name="nAbandonedCallsHighThreshold" />
            <Field topicId="false" id="false" type="number" name="nDequeuedCallsLowThreshold" />
            <Field topicId="false" id="false" type="number" name="nDequeuedCallsHighThreshold" />
            <Field topicId="false" id="false" type="number" name="nSLAPercentageLowThreshold" />
        </Object>
    </Topic>
    <Topic name="ResourceIAQStats">
        <InitialDataUrl>/realtime/ResourceIAQStats</InitialDataUrl>
        <Object name="ResourceIAQStats">
            <Field topicId="true" id="true" type="string" name="resourceId" />
            <Field topicId="false" id="false" type="string" name="resourceName" />
            <Field topicId="false" id="false" type="number" name="resourceState" />
            <Field topicId="false" id="false" type="string" name="strResourceState" />
            <Field topicId="false" id="false" type="timestamp" utcvalue="false" name="durationInStateMillis" />
            <Field topicId="false" id="false" type="number" name="nHandledContacts" />
            <Field topicId="false" id="false" type="number" name="nPresentedContacts" />
            <Field topicId="false" id="false" type="timestamp" utcvalue="false" name="avgTalkDuration" />
            <Field topicId="false" id="false" type="timestamp" utcvalue="false" name="longestTalkDuration" />
            <Field topicId="false" id="false" type="timestamp" utcvalue="false" name="avgHoldDuration" />
            <Field topicId="false" id="false" type="timestamp" utcvalue="false" name="longestHoldDuration" />
            <Field topicId="false" id="false" type="timestamp" utcvalue="false" name="avgHandleDuration" />
            <Field topicId="false" id="false" type="timestamp" utcvalue="false" name="avgWorkDuration" />
            <Field topicId="false" id="false" type="timestamp" utcvalue="false" name="totalTalkTime" />
            <Field topicId="false" id="false" type="timestamp" utcvalue="false" name="totalHoldTime" />
            <Field topicId="false" id="false" type="timestamp" utcvalue="false" name="maxReadyTime" />
            <Field topicId="false" id="false" type="timestamp" utcvalue="false" name="avgReadyTime" />
            <Field topicId="false" id="false" type="timestamp" utcvalue="false" name="totalReadyTime" />
            <Field topicId="false" id="false" type="timestamp" utcvalue="false" name="maxNotReadyTime" />
            <Field topicId="false" id="false" type="timestamp" utcvalue="false" name="avgNotReadyTime" />
            <Field topicId="false" id="false" type="timestamp" utcvalue="false" name="totalNotReadyTime" />
            <Field topicId="false" id="false" type="timestamp" utcvalue="false" name="maxWorkTime" />
            <Field topicId="false" id="false" type="timestamp" utcvalue="false" name="totalWorkTime" />
            <Field topicId="false" id="false" type="timestamp" utcvalue="false" name="logonDuration" />
            <Field topicId="false" id="false" type="timestamp" utcvalue="false" name="totalReservedTime" />
            <Field topicId="false" id="false" type="timestamp" utcvalue="false" name="otherTime" />
            <Field topicId="false" id="false" type="timestamp" utcvalue="false" name="avgSpeedOfAnswer" />
            <Field topicId="false" id="false" type="number" name="rsrcCurrentStateReasonCode" />
            <Field topicId="false" id="false" type="number" name="nOutboundOfferedContacts" />
            <Field topicId="false" id="false" type="number" name="nOutboundActiveOfferedContacts" />
            <Field topicId="false" id="false" type="number" name="nOutboundTimedOutContacts" />
            <Field topicId="false" id="false" type="number" name="nOutboundVoiceContacts" />
            <Field topicId="false" id="false" type="number" name="nOutboundAcceptedContacts" />
            <Field topicId="false" id="false" type="number" name="nOutboundActiveVoiceContacts" />
            <Field topicId="false" id="false" type="number" name="nOutboundActiveAcceptedContacts" />
            <Field topicId="false" id="false" type="number" name="nOutboundRejectedContacts" />
            <Field topicId="false" id="false" type="number" name="nOutboundClosedContacts" />
            <Field topicId="false" id="false" type="timestamp" utcvalue="false" name="avgOutboundTalkDuration" />
            <Field topicId="false" id="false" type="timestamp" utcvalue="false" name="activeOutboundTalkDuration" />
            <Field topicId="false" id="false" type="timestamp" utcvalue="false" name="avgOutboundHoldDuration" />
            <Field topicId="false" id="false" type="timestamp" utcvalue="false" name="activeOutboundHoldDuration" />
            <Field topicId="false" id="false" type="timestamp" utcvalue="false" name="longestOutboundTalkDuration" />
            <Field topicId="false" id="false" type="timestamp" utcvalue="false" name="longestOutboundHoldDuration" />
            <Field topicId="false" id="false" type="timestamp" utcvalue="false" name="avgTalkingWindow1" />
            <Field topicId="false" id="false" type="timestamp" utcvalue="false" name="avgHoldWindow1" />
            <Field topicId="false" id="false" type="timestamp" utcvalue="false" name="avgTalkingWindow2" />
            <Field topicId="false" id="false" type="timestamp" utcvalue="false" name="avgHoldWindow2" />
            <Field topicId="false" id="false" type="timestamp" utcvalue="false" name="totalOutboundTalkTime" />
            <Field topicId="false" id="false" type="timestamp" utcvalue="false" name="totalOutboundHoldTime" />
            <Field topicId="false" id="false" type="timestamp" utcvalue="false" name="avgOutboundWorkTime" />
            <Field topicId="false" id="false" type="timestamp" utcvalue="false" name="maxOutboundWorkTime" />
            <Field topicId="false" id="false" type="timestamp" utcvalue="false" name="totalOutboundWorkTime" />
            <Field topicId="false" id="false" type="timestamp" utcvalue="false" name="avgOutboundTalkWindow1" />
            <Field topicId="false" id="false" type="timestamp" utcvalue="false" name="avgOutboundHoldWindow1" />
            <Field topicId="false" id="false" type="timestamp" utcvalue="false" name="avgOutboundTalkWindow2" />
            <Field topicId="false" id="false" type="timestamp" utcvalue="false" name="avgOutboundHoldWindow2" />
        </Object>
    </Topic>
    <Topic name="AgentCSQStats">
        <InitialDataUrl>/realtime/AgentCSQStats</InitialDataUrl>
        <Object name="AgentCSQStats">
            <Field topicId="true" id="true" type="string" name="csqName" />
            <Field topicId="false" id="false" type="number" name="currentWaitingCalls" />
            <Field topicId="false" id="false" type="timestamp" utcvalue="true" name="currentOldest" />
            <Object name="AgentIds">
                <Field topicId="false" id="true" type="string" name="agentId" />
            </Object>
        </Object>
    </Topic>
    <Topic name="VoiceCSQDetailsStats">
        <InitialDataUrl>/realtime/VoiceCSQDetailsStats</InitialDataUrl>
        <Object name="VoiceCSQDetailsStats">
            <Field topicId="true" id="true" type="string" name="agentId" />
            <Field topicId="false" id="false" type="string" utcvalue="false" name="agentName" />
            <Field topicId="false" id="false" type="string" utcvalue="false" name="agentState" />
            <Field topicId="false" id="false" type="string" utcvalue="false" name="skillGroup" />
            <Field topicId="false" id="false" type="timestamp" utcvalue="false" name="agentStateDuration" />
            <Field topicId="false" id="false" type="number" name="reasonCode" />
            <Object name="AgentVoiceCSQNames">
                <Field topicId="false" id="true" type="string" name="agentVoiceCSQName" />
            </Object>
        </Object>
    </Topic>
    <Topic name="ChatAgentStats">
        <InitialDataUrl>/realtime/ChatAgentStats</InitialDataUrl>
        <Object name="ChatAgentStats">
            <Field topicId="true" id="true" type="string" name="agentId" />
            <Field type="string" name="agentName" />
            <Field type="string" name="currentState" />
            <Field type="timestamp" utcvalue="true" name="lastStateChangeTimestamp" />
            <Field type="timestamp" utcvalue="true" name="logonDurationTimestamp" />
            <Field type="number" name="numActiveContacts" />
            <Field type="number" name="numContactsPresented" />
            <Field type="number" name="numContactsHandled" />
            <Field type="number" name="numContactsRNA" />
            <Field type="number" name="numContactsAbandoned" />
            <Field type="string" name="csqsServing" />
            <Field type="number" name="percentageNotReadyDuration" />
            <Field type="number" name="percentageReadyDuration" />
            <Field type="number" name="percentagePartialBusyDuration" />
            <Field type="number" name="percentageBusyDuration" />
        </Object>
    </Topic>
    <Topic name="ChatQueueStatistics">
        <InitialDataUrl>/realtime/ChatQueueStatistics</InitialDataUrl>
        <Object name="ChatQueueStatistics">
            <Field topicId="true" id="true" type="string" name="queueName" />
            <Field topicId="false" id="false" type="number" name="queueId" />
            <Field topicId="false" id="false" type="number" name="agentsLoggedIn" />
            <Field topicId="false" id="false" type="number" name="agentsBusy" />
            <Field topicId="false" id="false" type="number" name="agentsAvailable" />
            <Field topicId="false" id="false" type="number" name="agentsReady" />
            <Field topicId="false" id="false" type="number" name="agentsNotReady" />
            <Field topicId="false" id="false" type="number" name="agentsReserved" />
            <Field topicId="false" id="false" type="number" name="contactsTotal" />
            <Field topicId="false" id="false" type="number" name="contactsQueued" />
            <Field topicId="false" id="false" type="number" name="contactsHandled" />
            <Field topicId="false" id="false" type="number" name="contactsAbandoned" />
        </Object>
    </Topic>
    <Topic name="EmailAgentStats">
        <InitialDataUrl>/realtime/EmailAgentStats</InitialDataUrl>
        <Object name="EmailAgentStats">
            <Field topicId="true" id="true" type="string" name="agentId" />
            <Field type="string" name="agentName" />
            <Field type="string" name="currentState" />
            <Field type="timestamp" utcvalue="true" name="lastStateChangeTimestamp" />
            <Field type="timestamp" utcvalue="true" name="logonDurationTimestamp" />
            <Field type="number" name="numActiveContacts" />
            <Field type="number" name="numContactsPresented" />
            <Field type="number" name="numContactsHandled" />
            <Field type="number" name="numContactsRNA" />
            <Field type="number" name="numContactsAbandoned" />
            <Field type="string" name="csqsServing" />
            <Field type="number" name="percentageNotReadyDuration" />
            <Field type="number" name="percentageReadyDuration" />
            <Field type="number" name="percentagePartialBusyDuration" />
            <Field type="number" name="percentageBusyDuration" />
        </Object>
    </Topic>
    <Topic name="EmailQueueStatistics">
        <InitialDataUrl>/realtime/EmailQueueStatistics</InitialDataUrl>
        <Object name="EmailQueueStatistics">
            <Field topicId="true" id="true" type="string" name="queueName" />
            <Field topicId="false" id="false" type="number" name="queueId" />
            <Field topicId="false" id="false" type="number" name="agentsLoggedIn" />
            <Field topicId="false" id="false" type="number" name="agentsBusy" />
            <Field topicId="false" id="false" type="number" name="agentsAvailable" />
            <Field topicId="false" id="false" type="number" name="agentsReady" />
            <Field topicId="false" id="false" type="number" name="agentsNotReady" />
            <Field topicId="false" id="false" type="number" name="agentsReserved" />
            <Field topicId="false" id="false" type="number" name="contactsTotal" />
            <Field topicId="false" id="false" type="number" name="contactsQueued" />
            <Field topicId="false" id="false" type="number" name="contactsHandled" />
            <Field topicId="false" id="false" type="number" name="contactsAbandoned" />
        </Object>
    </Topic>
</Topics>
```

# v11.0

---

# v10.6

``` xml
<Topics>
    <Topic name="AgentStateDetailStats">
        <InitialDataUrl>http://localhost:9080/realtime/AgentStateLog</InitialDataUrl>
        <Object name="AgentStateDetailStats">
            <Field topicId="true" id="true" type="string" name="agentID" />
            <Field topicId="false" id="false" type="string" name="agentState" />
            <Field topicId="false" id="false" type="string" name="wrapupData" />
            <Field topicId="false" id="false" type="number" name="reasonCode" />
            <Field topicId="false" id="false" type="timestamp" utcvalue="false" name="stateDuration" />
            <Object name="AgentStateStartTime">
                <Field topicId="false" id="true" type="timestamp" utcvalue="true" name="startTime" />
            </Object>
        </Object>
    </Topic>
    <Topic name="VoiceIAQStats">
        <InitialDataUrl>http://localhost:9080/realtime/VoiceIAQStats</InitialDataUrl>
        <Object name="VoiceIAQStats">
            <Field topicId="true" id="true" type="string" name="esdName" />
            <Field topicId="false" id="false" type="number" name="esdID" />
            <Field topicId="false" id="false" type="number" name="nResourcesLoggedIn" />
            <Field topicId="false" id="false" type="number" name="nTotalContacts" />
            <Field topicId="false" id="false" type="number" name="nHandledContacts" />
            <Field topicId="false" id="false" type="number" name="nAbandonedContacts" />
            <Field topicId="false" id="false" type="number" name="nDequeuedContacts" />
            <Field topicId="false" id="false" type="timestamp" utcvalue="false" name="avgTalkDuration" />
            <Field topicId="false" id="false" type="timestamp" utcvalue="false" name="longestTalkDuration" />
            <Field topicId="false" id="false" type="timestamp" utcvalue="false" name="avgWaitDuration" />
            <Field topicId="false" id="false" type="timestamp" utcvalue="false" name="longestWaitDuration" />
            <Field topicId="false" id="false" type="timestamp" utcvalue="false" name="longestCurrentlyWaitingDuration" />
            <Field topicId="false" id="false" type="number" name="nAvailResources" />
            <Field topicId="false" id="false" type="number" name="nInSessionResources" />
            <Field topicId="false" id="false" type="number" name="nUnavailResources" />
            <Field topicId="false" id="false" type="number" name="nWorkResources" />
            <Field topicId="false" id="false" type="number" name="nSelectedResources" />
            <Field topicId="false" id="false" type="number" name="nWaitingContacts" />
            <Field topicId="false" id="false" type="timestamp" utcvalue="false" name="nAverageHandlingTimeLowThreshold" />
            <Field topicId="false" id="false" type="timestamp" utcvalue="false" name="nAverageHandlingTimeHighThreshold" />
            <Field topicId="false" id="false" type="timestamp" utcvalue="false" name="nAverageWaitingTimeHighThreshold" />
            <Field topicId="false" id="false" type="timestamp" utcvalue="false" name="nAverageWaitingTimeLowThreshold" />
            <Field topicId="false" id="false" type="number" name="nSLAPercentageHighThreshold" />
            <Field topicId="false" id="false" type="number" name="nAbandonedCallsLowThreshold" />
            <Field topicId="false" id="false" type="number" name="nAbandonedCallsHighThreshold" />
            <Field topicId="false" id="false" type="number" name="nDequeuedCallsLowThreshold" />
            <Field topicId="false" id="false" type="number" name="nDequeuedCallsHighThreshold" />
            <Field topicId="false" id="false" type="number" name="nSLAPercentageLowThreshold" />
        </Object>
    </Topic>
    <Topic name="ResourceIAQStats">
        <InitialDataUrl>http://localhost:9080/realtime/ResourceIAQStats</InitialDataUrl>
        <Object name="ResourceIAQStats">
            <Field topicId="true" id="true" type="string" name="resourceId" />
            <Field topicId="false" id="false" type="string" name="resourceName" />
            <Field topicId="false" id="false" type="number" name="resourceState" />
            <Field topicId="false" id="false" type="string" name="strResourceState" />
            <Field topicId="false" id="false" type="timestamp" utcvalue="false" name="durationInStateMillis" />
            <Field topicId="false" id="false" type="number" name="nHandledContacts" />
            <Field topicId="false" id="false" type="number" name="nPresentedContacts" />
            <Field topicId="false" id="false" type="timestamp" utcvalue="false" name="avgTalkDuration" />
            <Field topicId="false" id="false" type="timestamp" utcvalue="false" name="longestTalkDuration" />
            <Field topicId="false" id="false" type="timestamp" utcvalue="false" name="avgHoldDuration" />
            <Field topicId="false" id="false" type="timestamp" utcvalue="false" name="longestHoldDuration" />
            <Field topicId="false" id="false" type="timestamp" utcvalue="false" name="avgHandleDuration" />
            <Field topicId="false" id="false" type="timestamp" utcvalue="false" name="avgWorkDuration" />
            <Field topicId="false" id="false" type="timestamp" utcvalue="false" name="totalTalkTime" />
            <Field topicId="false" id="false" type="timestamp" utcvalue="false" name="totalHoldTime" />
            <Field topicId="false" id="false" type="timestamp" utcvalue="false" name="maxReadyTime" />
            <Field topicId="false" id="false" type="timestamp" utcvalue="false" name="avgReadyTime" />
            <Field topicId="false" id="false" type="timestamp" utcvalue="false" name="totalReadyTime" />
            <Field topicId="false" id="false" type="timestamp" utcvalue="false" name="maxNotReadyTime" />
            <Field topicId="false" id="false" type="timestamp" utcvalue="false" name="avgNotReadyTime" />
            <Field topicId="false" id="false" type="timestamp" utcvalue="false" name="totalNotReadyTime" />
            <Field topicId="false" id="false" type="timestamp" utcvalue="false" name="maxWorkTime" />
            <Field topicId="false" id="false" type="timestamp" utcvalue="false" name="totalWorkTime" />
            <Field topicId="false" id="false" type="timestamp" utcvalue="false" name="logonDuration" />
            <Field topicId="false" id="false" type="timestamp" utcvalue="false" name="totalReservedTime" />
            <Field topicId="false" id="false" type="timestamp" utcvalue="false" name="otherTime" />
            <Field topicId="false" id="false" type="timestamp" utcvalue="false" name="avgSpeedOfAnswer" />
            <Field topicId="false" id="false" type="number" name="rsrcCurrentStateReasonCode" />
            <Field topicId="false" id="false" type="number" name="nOutboundOfferedContacts" />
            <Field topicId="false" id="false" type="number" name="nOutboundActiveOfferedContacts" />
            <Field topicId="false" id="false" type="number" name="nOutboundTimedOutContacts" />
            <Field topicId="false" id="false" type="number" name="nOutboundVoiceContacts" />
            <Field topicId="false" id="false" type="number" name="nOutboundAcceptedContacts" />
            <Field topicId="false" id="false" type="number" name="nOutboundActiveVoiceContacts" />
            <Field topicId="false" id="false" type="number" name="nOutboundActiveAcceptedContacts" />
            <Field topicId="false" id="false" type="number" name="nOutboundRejectedContacts" />
            <Field topicId="false" id="false" type="number" name="nOutboundClosedContacts" />
            <Field topicId="false" id="false" type="timestamp" utcvalue="false" name="avgOutboundTalkDuration" />
            <Field topicId="false" id="false" type="timestamp" utcvalue="false" name="activeOutboundTalkDuration" />
            <Field topicId="false" id="false" type="timestamp" utcvalue="false" name="avgOutboundHoldDuration" />
            <Field topicId="false" id="false" type="timestamp" utcvalue="false" name="activeOutboundHoldDuration" />
            <Field topicId="false" id="false" type="timestamp" utcvalue="false" name="longestOutboundTalkDuration" />
            <Field topicId="false" id="false" type="timestamp" utcvalue="false" name="longestOutboundHoldDuration" />
            <Field topicId="false" id="false" type="timestamp" utcvalue="false" name="avgTalkingWindow1" />
            <Field topicId="false" id="false" type="timestamp" utcvalue="false" name="avgHoldWindow1" />
            <Field topicId="false" id="false" type="timestamp" utcvalue="false" name="avgTalkingWindow2" />
            <Field topicId="false" id="false" type="timestamp" utcvalue="false" name="avgHoldWindow2" />
            <Field topicId="false" id="false" type="timestamp" utcvalue="false" name="totalOutboundTalkTime" />
            <Field topicId="false" id="false" type="timestamp" utcvalue="false" name="totalOutboundHoldTime" />
            <Field topicId="false" id="false" type="timestamp" utcvalue="false" name="avgOutboundWorkTime" />
            <Field topicId="false" id="false" type="timestamp" utcvalue="false" name="maxOutboundWorkTime" />
            <Field topicId="false" id="false" type="timestamp" utcvalue="false" name="totalOutboundWorkTime" />
            <Field topicId="false" id="false" type="timestamp" utcvalue="false" name="avgOutboundTalkWindow1" />
            <Field topicId="false" id="false" type="timestamp" utcvalue="false" name="avgOutboundHoldWindow1" />
            <Field topicId="false" id="false" type="timestamp" utcvalue="false" name="avgOutboundTalkWindow2" />
            <Field topicId="false" id="false" type="timestamp" utcvalue="false" name="avgOutboundHoldWindow2" />
        </Object>
    </Topic>
    <Topic name="AgentCSQStats">
        <InitialDataUrl>http://localhost:9080/realtime/AgentCSQStats</InitialDataUrl>
        <Object name="AgentCSQStats">
            <Field topicId="true" id="true" type="string" name="csqName" />
            <Field topicId="false" id="false" type="number" name="currentWaitingCalls" />
            <Field topicId="false" id="false" type="timestamp" utcvalue="true" name="currentOldest" />
            <Object name="AgentIds">
                <Field topicId="false" id="true" type="string" name="agentId" />
            </Object>
        </Object>
    </Topic>
    <Topic name="VoiceCSQDetailsStats">
        <InitialDataUrl>http://localhost:9080/realtime/VoiceCSQDetailsStats</InitialDataUrl>
        <Object name="VoiceCSQDetailsStats">
            <Field topicId="true" id="true" type="string" name="agentId" />
            <Field topicId="false" id="false" type="string" utcvalue="false" name="agentName" />
            <Field topicId="false" id="false" type="string" utcvalue="false" name="agentState" />
            <Field topicId="false" id="false" type="string" utcvalue="false" name="skillGroup" />
            <Field topicId="false" id="false" type="timestamp" utcvalue="false" name="agentStateDuration" />
            <Field topicId="false" id="false" type="number" name="reasonCode" />
            <Object name="AgentVoiceCSQNames">
                <Field topicId="false" id="true" type="string" name="agentVoiceCSQName" />
            </Object>
        </Object>
    </Topic>
    <Topic name="ChatAgentStats">
        <InitialDataUrl>http://localhost:9080/realtime/ChatAgentStats</InitialDataUrl>
        <Object name="ChatAgentStats">
            <Field topicId="true" id="true" type="string" name="agentId" />
            <Field type="string" name="agentName" />
            <Field type="string" name="currentState" />
            <Field type="timestamp" utcvalue="true" name="lastStateChangeTimestamp" />
            <Field type="timestamp" utcvalue="true" name="logonDurationTimestamp" />
            <Field type="number" name="numActiveContacts" />
            <Field type="number" name="numContactsPresented" />
            <Field type="number" name="numContactsHandled" />
            <Field type="number" name="numContactsRNA" />
            <Field type="number" name="numContactsAbandoned" />
            <Field type="string" name="csqsServing" />
            <Field type="number" name="percentageNotReadyDuration" />
            <Field type="number" name="percentageReadyDuration" />
            <Field type="number" name="percentagePartialBusyDuration" />
            <Field type="number" name="percentageBusyDuration" />
        </Object>
    </Topic>
    <Topic name="ChatQueueStatistics">
        <InitialDataUrl>http://localhost:9080/realtime/ChatQueueStatistics</InitialDataUrl>
        <Object name="ChatQueueStatistics">
            <Field topicId="true" id="true" type="string" name="queueName" />
            <Field topicId="false" id="false" type="number" name="queueId" />
            <Field topicId="false" id="false" type="number" name="agentsLoggedIn" />
            <Field topicId="false" id="false" type="number" name="agentsBusy" />
            <Field topicId="false" id="false" type="number" name="agentsAvailable" />
            <Field topicId="false" id="false" type="number" name="agentsReady" />
            <Field topicId="false" id="false" type="number" name="agentsNotReady" />
            <Field topicId="false" id="false" type="number" name="agentsReserved" />
            <Field topicId="false" id="false" type="number" name="contactsTotal" />
            <Field topicId="false" id="false" type="number" name="contactsQueued" />
            <Field topicId="false" id="false" type="number" name="contactsHandled" />
            <Field topicId="false" id="false" type="number" name="contactsAbandoned" />
        </Object>
    </Topic>
</Topics>
```

