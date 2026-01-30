https://resources.docs.salesforce.com/latest/latest/en-us/sfdc/pdf/service_presence_administrators.pdf#console_lex_service_setup_omnichannel

TLDR:
1. Configure [Omni-Channel](#omni-channel)
1. Configure [Service Resources](#service-resources)
1. Configure [Routing Configurations](#routing-configurations)
1. Configure [Queues](#queues)
1. Configure [Service Channels](#service-channels)
1. Configure [Presence Statuses](#presence-statuses)
1. Configure [Presence Decline Reasons](#presence-decline-reasons)
1. Configure [Presence Configuration](#presence-configuration)
1. Configure Omni-Channel for [Lightning App](https://devops.2ring.com/2Ring/!ProductBacklog-LBC/_wiki/wikis/!ProductBacklog-LBC.wiki/906/Lightning-App)

# Omni-Channel
1. Navigate to `Setup` => `Platform Tools` => `Feature Settings` => `Service` => `Omni-Channel` => `Omni-Channel Settings`
1. Configure the Omni-Channel
   - Check `Enable Omni-Channel`
   - Check `Enable Status-Based Capacity Mode`
   - Click `Save`
   - Check `Enhanced Omni-Channel Routing` (in the top right)
   - Click `Continue` (if prompted)

Example:
[[/.attachments/image-a6006ad2-e752-461e-9247-3e88b04d2d3d.png|image.png]]

---

# Service Resources
This might be optional, however, Users without `System Administrator` Role were not properly configured for omni-channel routing  until a Service Resource was created for them.

1. Navigate to `Setup` => `Platform Tools` => `Feature Settings` => `Service` => `Omni-Channel` => `Omni-Channel Home`
1. Click `Service Resources` in `Set Up Agents` section
1. Click `New` (in the top right)
1. Configure Service Resource
   - Information
     - Fill out `Name`
     - Set `User`
     - Set `Resource Type` to `Agent`
     - Check `Active`

   Example:
   [[/.attachments/image-a739f93f-a56d-47e9-8be8-00569c1a3b86.png|image.png]]

1. Click `Save`

---

# Routing Configurations
1. Navigate to `Setup` => `Platform Tools` => `Feature Settings` => `Service` => `Omni-Channel` => `Routing Configurations`
1. Click `New` (not `Create New View`)
1. Configure the Routing Configuration
   - Basic Information
     - Fill out `Routing Configuration Name`
     - Fill out `Developer Name`
   - Routing Settings
     - Fill out `Routing Priority`
     - Set `Routing Model`
     - Set `Capacity Type` (if needed)
   - Size for In-Progress Work Items
     - Fill out `Units of Capacity for In-Progress Work Items` or `Percentage of Capacity for In-Progress Work Items`
   - Size for Paused Work Items
     - Fill out `Units of Capacity for Paused Work Items` or `Percentage of Capacity for Paused Work Items`

   Example:
   [[/.attachments/image-2d7a4ab2-7a91-436c-b2a2-81a19f181d6f.png|image.png]]

1. Click `Save`

---

# Queues
1. Navigate to `Setup` => `Administration` => `Users` => `Queues`
1. Click `New` (not `Create New View`)
1. Configure the Queue
   - Queue Name and Email Address
     - Fill out `Label`
     - Fill out `Queue Name`
   - Configuration with Omni-Channel Routing
     - Set `Routing Configuration`
   - Supported Objects
     - Select objects, that can be owned by the Queue
   - Queue Members
     - Select queue members
       Note: This can be Users, Public Groups, Roles or Roles and Internal Subordinates

    Example:
    [[/.attachments/image-33108d30-7960-4534-8af2-545ab58d8380.png|image.png]]

1. Click `Save`

---

# Service Channels
1. Navigate to `Setup` => `Platform Tools` => `Feature Settings` => `Service` => `Omni-Channel` => `Service Channels`
1. Click `New` (not `Create New View`)
1. Configure the Service Channel
   - Basic Information
     - Fill out `Service Channel Name`
     - Fill out `Developer Name`
     - Set `Salesforce Object`
     - Set `Is Interruptible` (if needed)
   - Capacity Settings
     - Set `Capacity Model` to `Status-based`
     - Set `Status Field`
     - Set `Values for In-Progress`
     - Set `Values for Paused`
     - Set `Values for Completed`

     Note: Only `In-Progress` items can be routed (i think)
     Note: `Paused` status in the example is custom.

     Example:
     [[/.attachments/image-d38d8481-d819-4ef7-8a51-611bf0eb88f1.png|image.png]]

1. Click `Save`

---

# Presence Statuses
1. Navigate to `Setup` => `Platform Tools` => `Feature Settings` => `Service` => `Omni-Channel` => `Presence Statuses`
1. Click `New` (not `Create New View`)
1. Configure the Presence Status
   - Basic Information
     - Fill out `Status Name`
     - Fill out `Developer Name`
   - Status Options
     - Choose `Online` or `Busy`
   - Service Channels (only available for Online statuses)
     - Select channels for which will the Online status apply
   
   Example:
   [[/.attachments/image-1d25ae24-be3e-4eb7-9e51-8d4389d76d70.png|image.png]]

1. Click `Save`
1. Navigate to `Setup` => `Administration` => `Users` => `Profiles`
1. Select a Profile to associate Presence Statuses with
1. Navigate to `Enabled Service Presence Status Access` section
1. Click `Edit`
1. Assign Presence Statuses
1. Click `Save`

---

# Presence Decline Reasons
This is optional.

1. Navigate to `Setup` => `Platform Tools` => `Feature Settings` => `Service` => `Omni-Channel` => `Presence Decline Reasons`
1. Click `New` (not `Create New View`)
1. Configure the Presence Decline Reason
   - Basic Information
     - Fill out `Presence Decline Reason Name`
     - Fill out `Developer Name`

   Example:
   [[/.attachments/image-6572429a-3e74-4c27-8161-c10b5df2bd08.png|image.png]]

1. Click `Save`

---

# Presence Configuration
This is optional. All agents belong to `default_presence_config` (Developer Name) by default.

1. Navigate to `Setup` => `Platform Tools` => `Feature Settings` => `Service` => `Omni-Channel` => `Presence Configurations`
1. Click `New` (not `Create New View`)
1. Configure the Presence Configuration
   - Basic Information
     - Fill out `Presence Configuration Name`
     - Fill out `Developer Name`
     - Fill out `Capacity`
     - Fill out `Interruptible Capacity` (if needed)
     - Check `Allow agents to decline work requests` (if needed)
     - Check `Allow agents to choose a decline reason` (if needed and Presence Decline Reasons are configured)
   - Assign Decline Reasons (only available if agents can choose a decline reason)
     - Select decline reasons agents can use to decline a work request
   - Assign Users
     - Select users (agents) that will be using this configuration
   - Assign Profiles
     - Select profiles that will be using this configuration
   
   Example:
   [[/.attachments/image-a296f8e3-c57d-4851-aa11-2d156d4fe601.png|image.png]]

1. Click `Save`

# Case
By default, you cannot set a closed Status while editing a Case object.

## Enable Closed Statuses
1. Navigate to `Setup` => `Platform Tools` => `Feature Settings` => `Service` => `Support Processes`
1. Click `New`
1. Configure the Support Process
   - Support Process
     - Set `Existing Support Process` to `--Master--`
     - Fill out `Support Process Name`

     Example:
     [[/.attachments/image-8f4cd1cc-2f81-4773-b0ff-a38074faa723.png|image.png]]

1. Click `Save`

   Example:
   [[/.attachments/image-e19cfc1e-5a4c-4362-9c38-ea14e0c33c52.png|image.png]]

1. Navigate to `Setup` => `Platform Tools` => `Feature Settings` => `Service` => `Support Settings`
1. Click `Edit`
1. Configure the Support Settings
   - Support Settings
     - Check `Show Closed Statuses in Case Status Field`
1. Click `Save`
1. Refresh the App where you are editing Case objects

# Lightning App

For agents to be able to handle work routed through omni-channel, you have to create a new app or edit an existing one and configure omni-channel for it.

## Create App
Note: You should configure either Omni-Channel sidebar or utility item, not both (according to Salesforce documentation).

1. Navigate to `Setup` => `Platform Tools` => `Apps` => `App Manager`
1. Click `New Lightning App` (in the top right)
1. Configure the App
   - App Details
     - Fill out `App Name`
     - Fill out `Developer Name`

     Example:
     [[/.attachments/image-9c9b8ce0-43a9-411d-b8d9-7199e4dc4e0b.png|image.png]]

   - App Options
     - App Personalization Settings
       - Check `Use Omni-Channel sidebar`

     Example:
     [[/.attachments/image-6c677223-df6d-4244-8f34-3bb3fc74091f.png|image.png]]

   - Utility Items (Desktop Only)
     - Click `Add Utility Item`
     - Select `Omni-Channel`

     Example:
     [[/.attachments/image-b1385cd4-67c9-485c-b1ad-32f4159a6a09.png|image.png]]

   - Navigation Items
     - Select navigation items you want to appear in the app as tabs

     Example:
     [[/.attachments/image-ac14fc53-6ba5-4c44-908b-788f371ed350.png|image.png]]

   - User profiles
     - Select user profiles that should be able to access the app

     Example:
     [[/.attachments/image-9eb2dbf2-2d67-4573-8f01-1b7940f46ac4.png|image.png]]

1. Click `Save & Finish`

## Edit App
Note: You should configure either Omni-Channel sidebar or utility item, not both (according to Salesforce documentation).

1. Navigate to `Setup` => `Platform Tools` => `Apps` => `App Manager`
1. Edit an app (`Edit` button under the menu on the right side of the row)
1. Configure the App
   - App Options
     - App Personalization Settings
       - Check `Use Omni-Channel sidebar`

     Example:
     [[/.attachments/image-20e1b706-28c6-45a5-841f-c8f93fc5ac2a.png|image.png]]

   - Utility Items (Desktop Only)
     - Click `Add Utility Item`
     - Select `Omni-Channel`

     Example:
     [[/.attachments/image-896e8909-cc5c-4cb4-a2d6-a4b13e7352bc.png|image.png]]

1. Click `Save`