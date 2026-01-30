Chat Flow (Dita ma orignalni draw.io diagram):
[[/.attachments/image-0f53259d-c565-4edb-9ff5-dbf06068e54d.png|image.png]]

NOTES:
- Event **task_reservation_timeout** se chova stejne jako **task_reservation_rejected**

----
# Events
https://developers.zoom.us/docs/api/contact-center/events/#tag/contact_center/

|Event | In Use |Note|
|--|--|--|
| contact_center.asset_created​ | 🔴 | |
| contact_center.asset_deleted​​ | 🔴 | |
| contact_center.asset_updated​​ | 🔴 | |
| contact_center.business_hours_created | 🔴 | |
| contact_center.business_hours_deleted | 🔴 | |
| contact_center.business_hours_updated | 🔴 | |
| contact_center.call_control_make_call_executed​ | 🔴 | |
| contact_center.closure_created | 🔴 | |
| contact_center.closure_deleted | 🔴 | |
| contact_center.closure_updated | 🔴 | |
| contact_center.cx_engagement_end_data_ready​ | 🔴 | |
| contact_center.engagement_consumer_answered | 🔴 | Outbound |
| contact_center.engagement_consumer_ended | 🔴 | Outbound |
| contact_center.engagement_consumer_notified | 🔴 | Outbound |
| contact_center.engagement_consumer_sent_file​​ | 🔴 | |
| contact_center.engagement_consumer_sent_message​ | 🔴 | |
| contact_center.engagement_disposition_added | 🔴 | |
| contact_center.engagement_email_transcript_completed | 🔴 | |
| contact_center.engagement_ended | 🟢 | |
| contact_center.engagement_messaging_transcript_completed | 🔴 | |
| contact_center.engagement_monitor_ended | 🟢 | |
| contact_center.engagement_monitor_started | 🟢 | |
| contact_center.engagement_note_added | 🔴 | |
| contact_center.engagement_started | 🟢 | |
| contact_center.engagement_survey_status | 🔴 | |
| contact_center.engagement_takeover_started | 🔴 | |
| contact_center.engagement_transfer_accepted | 🔴 | |
| contact_center.engagement_transfer_canceled | 🔴 | |
| contact_center.engagement_transfer_completed | 🔴 | |
| contact_center.engagement_transfer_initiated | 🔴 | |
| contact_center.engagement_transfer_queued | 🔴 | |
| contact_center.engagement_transfer_rejected | 🔴 | |
| contact_center.engagement_transfer_reserved | 🔴 | |
| contact_center.engagement_transfer_timeout | 🔴 | |
| contact_center.engagement_upgrade_completed | 🟢 | |
| contact_center.engagement_upgrade_expired | 🔴 | |
| contact_center.engagement_upgrade_initiated | 🔴 | |
| contact_center.engagement_user_answered  | 🔴 | |
| contact_center.engagement_user_dtmf_sent | 🔴 | |
| contact_center.engagement_user_ended | 🔴 | |
| contact_center.engagement_user_hold | 🟢 | |
| contact_center.engagement_user_muted | 🔴 | |
| contact_center.engagement_user_sent_file​ | 🔴 | |
| contact_center.engagement_user_sent_message​ | 🔴 | |
| contact_center.engagement_user_unhold | 🟢 | |
| contact_center.engagement_user_unmuted | 🔴 | |
| contact_center.engagement_wrap_up_ended | 🟢 | |
| contact_center.engagement_wrap_up_started | 🟢 | |
| contact_center.inbox_message_assigned | 🔴 | Voicemail |
| contact_center.inbox_message_deleted | 🔴 | Voicemail |
| contact_center.inbox_message_downloaded | 🔴 | Voicemail |
| contact_center.inbox_message_opened | 🔴 | Voicemail |
| contact_center.inbox_message_received | 🔴 | Voicemail |
| contact_center.inbox_message_reopened | 🔴 | Voicemail |
| contact_center.inbox_message_resolved | 🔴 | Voicemail |
| contact_center.message_status​​ | 🔴 | |
| contact_center.outbound_campaign_dialer_status | 🔴 | |
| contact_center.queue_agent_assigned | 🟢 | |
| contact_center.queue_agent_unassigned | 🟢 | |
| contact_center.queue_created | 🟢 | |
| contact_center.queue_deleted | 🟢 | |
| contact_center.queue_inbound_sla_updated | 🔴 | |
| contact_center.queue_operating_hours_updated | 🔴 | |
| contact_center.queue_scheduled_callback_created​​ | 🔴 | |
| contact_center.queue_supervisor_assigned | 🔴 | |
| contact_center.queue_supervisor_unassigned | 🔴 | |
| contact_center.recording_completed | 🔴 | |
| contact_center.recording_deleted | 🔴 | |
| contact_center.recording_paused | 🔴 | |
| contact_center.recording_permanently_deleted | 🔴 | |
| contact_center.recording_resumed | 🔴 | |
| contact_center.recording_started | 🔴 | |
| contact_center.recording_stopped | 🔴 | |
| contact_center.recording_transcript_completed | 🔴 | |
| contact_center.task_canceled | 🟢 | |
| contact_center.task_completed | 🟢 | |
| contact_center.task_created | 🟢 | |
| contact_center.task_deleted | 🟢 | |
| contact_center.task_entered_queue | 🟢 | |
| contact_center.task_exited_queue | 🟢 | |
| contact_center.task_reservation_accepted | 🟢 | |
| contact_center.task_reservation_canceled | 🟢 | |
| contact_center.task_reservation_completed | 🟢 | |
| contact_center.task_reservation_created | 🟢 | |
| contact_center.task_reservation_rejected | 🟢 | |
| contact_center.task_reservation_timeout | 🟢 | |
| contact_center.task_updated | 🟢 | |
| contact_center.team_created | 🟢 | |
| contact_center.team_deleted | 🟢 | |
| contact_center.team_members_assigned | 🟢 | |
| contact_center.team_members_unassigned | 🟢 | |
| contact_center.team_moved​ | 🔴 | |
| contact_center.team_updated​ | 🔴 | |
| contact_center.user_created | 🟢 | |
| contact_center.user_deleted | 🟢 | |
| contact_center.user_login | 🔴 | |
| contact_center.user_logout | 🔴 | |
| contact_center.user_opt_in | 🟢 | |
| contact_center.user_opt_out | 🟢 | |
| contact_center.user_phone_numbers_assigned​​ | 🔴 | |
| contact_center.user_phone_numbers_unassigned​​ | 🔴 | |
| contact_center.user_skills_assigned​ | 🔴 | |
| contact_center.user_skills_unassigned​​ | 🔴 | |
| contact_center.user_status_changed | 🟢 | |
| contact_center.user_updated | 🔴 | |
| contact_center.voicemail_transcript_completed | 🔴 | |

---

# Simple Call Flow

## Agent Ended Chat

Created chat (customer)
```
engagement_started
task_created
task_entered_queue
```

Agent change state Not Ready -> Ready
```
task_reservation_created
```

Agent accept chat
```
task_reservation_accepted
```
Agent end chat
```
task_reservation_completed
task_completed
engagement_wrap_up_started
engagement_ended
```

Agent save and close wrapup
```
engagement_wrap_up_ended

```

## Customer Ended Chat
Created chat (customer)
```
engagement_started
task_created
task_entered_queue
```

Agent change state Not Ready -> Ready
```
task_reservation_created
```

Agent accept chat
```
task_reservation_accepted
```

Customer end chat
```
engagement_ended
task_completed
task_reservation_completed
engagement_wrap_up_started
```

Agent save and close wrapup
```
engagement_wrap_up_ended
```