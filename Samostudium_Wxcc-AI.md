# Links
- API - [Reference - Agent Wellbeing Events | Webex for Developers](https://developer.webex.com/webex-contact-center/docs/api/v1/agent-wellbeing-events)
- API Example - [Record the realtime burnout events | Webex for Developers](https://developer.webex.com/webex-contact-center/docs/api/v1/agent-wellbeing-events/record-the-realtime-burnout-events)
- Cisco AI Assitant Description - [Cisco AI Assistant for Webex Contact Center](https://help.webex.com/en-us/article/nvvv1zb/Cisco-AI-Assistant-for-Webex-Contact-Center?utm_source=chatgpt.com)
- Auto CSAT - [Measure customer satisfaction with Auto CSAT](https://help.webex.com/en-us/article/l59wt8/Measure-customer-satisfaction-with-Auto-CSAT)
- GraphQL Fields - [webex-contact-center-api-samples/reporting-samples/graphql-sample/DataDictionary/CSR.md at main · WebexSamples/webex-contact-center-api-samples · GitHub](https://github.com/WebexSamples/webex-contact-center-api-samples/blob/main/reporting-samples/graphql-sample/DataDictionary/CSR.md)
- Agent Wellbeing - [Improve agent wellbeing and performance with burnout detection and wellness breaks](https://help.webex.com/en-us/article/l5eu0c/Improve-agent-wellbeing-and-performance-with-burnout-detection-and-wellnessbreaks?utm_source=chatgpt.com)




# Virtual Agent Transcript Example

## Redirect to Human Agent
[[/.attachments/image-a1601b2d-e6dc-4cdf-b09c-da519caacfa8.png|image.png]]

## From API 

Summary
```
{"ConversationId":"d1422df8-d868-4706-bccf-8764f462137a","MessageId":"virtual-agent-call-summary","OrgId":"fb1fa834-55ec-4a3f-bccc-c6d18817db9d","StartTimestamp":1761224335928,"EndTimestamp":1761224335928,"ConfigId":"NATIVE_ADVANCED_VIRTUAL_AGENT","LanguageCode":"en-US","InsightProvider":1,"ResponseContent":[{"RawContent":"","HasRawContent":false,"RecognitionResult":null,"VirtualAgentResult":null,"CallInsightsResult":{"Content":"{\u0022hand_off_reason\u0022:\u0022The call was handed off when the bot agent was unable to resolve the tracking issue and transferred to a live human expert.\u0022,\u0022details\u0022:\u0022* Caller provided an incorrect tracking number format and was asked to double-check.\\n* Caller then provided a different alphanumeric tracking ID.\u0022,\u0022call_reason\u0022:\u0022The reason for the call was package tracking assistance.\u0022}","CallInsightType":1},"StreamResponseContentCase":6}]}
```

Naformatovano
```
{
  "ConversationId": "d1422df8-d868-4706-bccf-8764f462137a",
  "MessageId": "virtual-agent-call-summary",
  "OrgId": "fb1fa834-55ec-4a3f-bccc-c6d18817db9d",
  "StartTimestamp": 1761224335928,
  "EndTimestamp": 1761224335928,
  "ConfigId": "NATIVE_ADVANCED_VIRTUAL_AGENT",
  "LanguageCode": "en-US",
  "InsightProvider": 1,
  "ResponseContent": [
    {
      "RawContent": "",
      "HasRawContent": false,
      "RecognitionResult": null,
      "VirtualAgentResult": null,
      "CallInsightsResult": {
        "Content": "{\"hand_off_reason\":\"The call was handed off when the bot agent was unable to resolve the tracking issue and transferred to a live human expert.\",\"details\":\"* Caller provided an incorrect tracking number format and was asked to double-check.\\n* Caller then provided a different alphanumeric tracking ID.\",\"call_reason\":\"The reason for the call was package tracking assistance.\"}",
        "CallInsightType": 1
      },
      "StreamResponseContentCase": 6
    }
  ]
}

```

Naformatovany content:
```
{
  "hand_off_reason": "The call was handed off when the bot agent was unable to resolve the tracking issue and transferred to a live human expert.",
  "details": "* Caller provided an incorrect tracking number format and was asked to double-check.\n* Caller then provided a different alphanumeric tracking ID.",
  "call_reason": "The reason for the call was package tracking assistance."
}
```

Transcript:
[[/.attachments/image-0f289954-772c-4b9a-9337-d6be330c5e9c.png|image.png]]



# No Human Agent


[[/.attachments/image-3aa48db0-7784-4af0-bc04-6e0dfb0a1a81.png|image.png]]