The application uses 3 types of MS Dynamics 365 templates - Session, Application Tab and Notification. When creating a template, it is possible to use placeholders instead of or in combination with static values. All placeholders are then replaced with values, when the template is used to create a session, application tab or notification. Placeholders have the following syntax: **{value}**

The application uses the following templates:
- Session
  - Generic type template
- Application Tab
  - Entity Record type template
- Notification
  - Call
  - Error

Template configuration is a two part endeavor - MS Dynamics 365 configuration and server configuration.

# MS Dynamics 365 Configuration
## Session Template

This template is used for session creation and has the following requirements:
- Its **Type** field has to have the value **Generic**
- Its **Title** field has to include the **{sessionTitle}** placeholder

Note: Additional placeholders can be used, more about that [here](#server-configuration).

Example:

[[/.attachments/image-1334e505-176f-46ed-b1f8-7c0a2d83b36e.png|image.png]]

## Application Tab Template

This template is used to display entity records and has the following requirements:
- Its **Page Type** field has to have the value **Entity Record**
- Its **Title** field has to have the value **{entityName}**
- Its **entityId** parameter has to have the value **{entityId}**
- Its **entityName** field has to have the value **{entityType}**
- It cannot contain any additional placeholders

Example:

[[/.attachments/image-12c3f245-228e-406d-99da-0a399677dfb5.png|image.png]]
[[/.attachments/image-5b70cd07-b61d-4b84-8a3b-73f1eb0dd32e.png|image.png]]

## Notification Template - Call

This template is used to display a notification on incoming calls and has the following requirements:
- Its **Accept Button** field has to have the value **Accept**

Note: Additional placeholders can be used, more about that [here](#server-configuration).

Example:

[[/.attachments/image-81d15ed1-2c36-459c-a8b6-73dd53a7d58d.png|image.png]]

## Notification Template - Error

This template is used to display a notification when an error occurs while invoking MS Dynamics 365 API and has the following requirements:
- Its **Title** field has to have the value **{errorTitle}**
- It has to have exactly one **Notification Field** and its value has to be **{errorText}**
- It cannot contain any additional placeholders

Example:

[[/.attachments/image-8f86ec74-f4e3-4486-a580-e5c012a41ca4.png|image.png]]
[[/.attachments/image-a336f110-3c40-4f8c-bb74-31ada56261bb.png|image.png]]

# Server Configuration

Template configuration can be found in the config_msdynamics.json file.

## Session Template

Template configuration is located in templates.sessions.default in the configuration file.
It has the following properties:
- **name:** Unique name of the session template created in MS Dynamics 365
- **variables:** Array of 2Ring Gadgets call variables, that will be used to replace additional placeholders used in the session template

Note: The names of additional placeholders have to match the names of 2Ring Gadgets call variables

Example:

```json
{
  "name": "tworing_voice",
  "variables": [
    "fromNumber"
  ]
}
```

## Application Tab Template

Template configuration is located in templates.applicationTabs.entity in the configuration file.
It has the following properties:
- **name:** Unique name of the application tab template created in MS Dynamics 365

Example:

```json
{
  "name": "tworing_entity_detail"
}
```

## Notification Template - Call

Template configuration is located in templates.notifications.call in the configuration file.
It has the following properties:
- **name:** Unique name of the notification template created in MS Dynamics 365
- **variables:** Array of 2Ring Gadgets call variables, that will be used to replace additional placeholders used in the session template

Note: The names of additional placeholders have to match the names of 2Ring Gadgets call variables

Example:

```json
{
  "name": "tworing_notification_call",
  "variables": [
    "fromNumber",
    "callType"
  ]
}
```

## Notification Template - Error

Template configuration is located in templates.notifications.error in the configuration file.
It has the following properties:
- **name:** Unique name of the notification template created in MS Dynamics 365

Example:

```json
{
  "name": "tworing_notification_error"
}
```
