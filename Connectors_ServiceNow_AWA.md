This is basically the same thing as Omni-Channel in Salesforce.

TLDR:
- Install Plugin
- Configure Service Channel
- Configure Queue
- Configure Assignment Rules
- Configure Presence States

# Setup (Developer)
## AWA
- Navigate to `All` => `Advanced Work Assignment` => `Home`
- Install the plugin

_Kdyby tohle neslo, protoze te to presmeruje do ServiceNow Studia, tak si zmen role na Admin v nastaveni instance._
[[/.attachments/image-0dabb9e2-502b-4661-8481-98c42d04b670.png|image.png]]
## Service Channel
- Navigate to `All` => `Advanced Work Assignment` => `Settings` => `Service Channels`
- Click `New`
- Configure the Service Channel
  Example:
  [[/.attachments/image-fcca8718-42a3-409c-815d-eeb0cab3940d.png|image.png]]
- Click `Submit`
## Queue
- Navigate to `All` => `Advanced Work Assignment` => `Settings` => `Queues`
- Click `New`
- Configure the Queue
  Example:
  [[/.attachments/image-da66bd1e-62d8-450d-8f37-dc05a9e88cc1.png|image.png]]
- Click `Submit`
- Edit the Queue
- Create new Assignment Eligibility
  Example:
  [[/.attachments/image-0cc804b2-ffb0-435c-9c03-c857aa008b3d.png|image.png]]
- Click `Submit`
## Assignment Rules
- Navigate to `All` => `Advanced Work Assignment` => `Settings` => `Assignment Rules`
- Click `New`
- Configure the Assignment Rule
  Example:
  [[/.attachments/image-58354ff0-b1c4-4a18-8ea4-a931ec621b01.png|image.png]]
- Click `Submit`
## Presence States
- Navigate to `All` => `Advanced Work Assignment` => `Settings` => `Presence States`
- Click `Available`
- Configure the Presence State
  Example:
  [[/.attachments/image-6451959e-40a9-4b48-9fea-2146f6913ef8.png|image.png]]
- Click `Update`

# Test
## Work Item
- Navigate to `All` => `Advanced Work Assignment` => `Work Item` => `All`
- Click `New`
- Create a Work Item
  Example:
  [[/.attachments/image-b98185d6-3f2c-47b8-9dd7-97716c1a4c9c.png|image.png]]
- Click `Submit`
## Workspace
- Navigate to `Workspaces` => `Service Operations Workspace`
- Navigate to `Inbox`
- Change status to `Available`

[[/.attachments/image-ea60320f-da7f-4086-929e-5ec385a2d77e.png|image.png]]

Note: If you are available and the work item document matches the utilization condition set on the service channel, you should receive it. If not, you can try updating it or creating a new one manually, e.g. creating a new incident.

# Costs
According to Giga and Tera Sages, for costs people should ask their ServiceNow account manager :)
https://www.servicenow.com/community/itsm-forum/cost-of-advanced-work-assignment-plugins/m-p/2639794

# Request Collection
[[/.attachments/ServiceNow_AWA-5630a9a7-ab35-4ed8-9efb-7792308b4208.json|ServiceNow_AWA.json]]