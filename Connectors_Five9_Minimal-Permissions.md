# Overview
## Supervisor API
Note: `User can view text data` je potreba pouze, aby chodili z WebSocketu non-voice data.

[[/.attachments/image-cb0c4fbc-4484-456a-8316-a0439c6abc7f.png|image.png]]
## Reporting API
[[/.attachments/image-9a73a27e-e74f-48c4-9062-2aa4e2b86410.png|image.png]]  
[[/.attachments/image-270ec9d7-51c4-413a-ae64-1a8826c70cac.png|image.png]]

# Supervisor API
## General Requests
### Login
Endpoint: `https://app.five9.com/appsvcs/rs/svc/auth/login`  
Permissions:  
- Supervisor  
  - User can access Supervisor application

### Login State
Endpoint: `https://app-scl.five9.com/supsvcs/rs/svc/supervisors/4447998/login_state`  
Permissions:
- Supervisor
  - User can access Supervisor application

### Logout
Endpoint: `https://app.five9.com/appsvcs/rs/svc/auth/logout`  
Permissions:
- Supervisor
  - User can access Supervisor application

### Maintenance Notices
Endpoint: `https://app-scl.five9.com/supsvcs/rs/svc/supervisors/4447998/maintenance_notices`  
Permissions:
- Supervisor
  - User can access Supervisor application

### Metadata (not used)
Endpoint: `https://app.five9.com/appsvcs/rs/svc/auth/metadata`  
Permissions:
- Supervisor
  - User can access Supervisor application

### Session Start
Endpoint: `https://app-scl.five9.com/supsvcs/rs/svc/supervisors/4447998/session_start?force=true`  
Permissions:
- Supervisor
  - User can access Supervisor application

### Session Stop
Endpoint: `https://app-scl.five9.com/supsvcs/rs/svc/supervisors/4447998/session_stop`  
Permissions:
- Supervisor
  - User can access Supervisor application

### Station Restart
Endpoint: `https://app-scl.five9.com/supsvcs/rs/svc/supervisors/4447998/station/restart`  
Permissions:
- Supervisor
  - User can access Supervisor application

### Statistics Filter Settings
Endpoint: `https://app-scl.five9.com/supsvcs/rs/svc/supervisors/4447998/stats_filter_settings`  
Permissions:
- Supervisor
  - User can access Supervisor application
  - User can view all agent groups data
  - User can view all skills data

Note: `User can view all agent groups data` je potreba pouze, pokud se v requestu posle `groupsSelectionType` = `ALL`  
Note: `User can view all skills data` je potreba pouze, pokud se v requestu posle `skillsSelectionType` = `ALL`  

### Statistics Metadata (not used)
Endpoint: `https://app-scl.five9.com/supsvcs/rs/svc/supervisors/4447998/stats_metadata`  
Permissions:
- Supervisor
  - User can access Supervisor application

### Request Full Statistics
Endpoint: `https://app-scl.five9.com/supsvcs/rs/svc/supervisors/4447998/request_full_statistics`  
Permissions:
- Supervisor
  - User can access Supervisor application

## Parameter Requests
### Agent Groups
Endpoint: `https://app-scl.five9.com/supsvcs/rs/svc/orgs/131249/agent_groups`  
Permissions:
- Supervisor
  - User can access Supervisor application

### Agent States (Agents Logged In)
Endpoint: `https://app-scl.five9.com/supsvcs/rs/svc/orgs/131249/agent_states`  
Permissions:
- Supervisor
  - User can access Supervisor application

### Agents
Endpoint: `https://app-scl.five9.com/supsvcs/rs/svc/supervisors/4447998/agents?include=skills`  
Permissions:  
- Supervisor
  - User can access Supervisor application
  - User can view all agent groups data
  - User can view all skills data

### Campaign Profiles
Endpoint: `https://app-scl.five9.com/supsvcs/rs/svc/orgs/131249/campaign_profiles`  
Permissions:  
- Supervisor
  - User can access Supervisor application

### Campaigns
Endpoint: `https://app-scl.five9.com/supsvcs/rs/svc/orgs/131249/campaigns`  
Permissions:  
- Supervisor
  - User can access Supervisor application

### Dialing Lists
Endpoint: `https://app-scl.five9.com/supsvcs/rs/svc/orgs/131249/lists`  
Permissions:  
- Supervisor
  - User can access Supervisor application

### Dispositions
Endpoint: `https://app-scl.five9.com/supsvcs/rs/svc/orgs/131249/dispositions`  
Permissions:  
- Supervisor
  - User can access Supervisor application

### Reason Codes
Endpoint: `https://app-scl.five9.com/supsvcs/rs/svc/orgs/131249/reason_codes`  
Permissions:  
- Supervisor
  - User can access Supervisor application

### Skills
Endpoint: `https://app-scl.five9.com/supsvcs/rs/svc/orgs/131249/skills`  
Permissions:  
- Supervisor
  - User can access Supervisor application

### Users
Endpoint: `https://app-scl.five9.com/supsvcs/rs/svc/orgs/131249/users`  
Permissions:  
- Supervisor
  - User can access Supervisor application

# Reporting API
## General Requests
### API Limits
Endpoint: `https://api.five9.com/wsadmin/v12/AdminWebService`  
Method: `getCallCountersState`  
Permissions:  
- Administrator
  - User can use Administrator Services
  - Limited Permissions
    - None

### Is Report Running 
Endpoint: `https://api.five9.com/wsadmin/v12/AdminWebService`  
Method: `isReportRunning`  
Permissions:  
- Administrator
  - User can use Administrator Services
  - Limited Permissions
    - None
- Reporting
  - None

### Report Result
Endpoint: `https://api.five9.com/wsadmin/v12/AdminWebService`  
Method: `getReportResult`  
Permissions:  
- Administrator
  - User can use Administrator Services
  - Limited Permissions
    - None
- Reporting
  - None

### Run Report
Endpoint: `https://api.five9.com/wsadmin/v12/AdminWebService`  
Method: `runReport`  
Permissions:  
- Administrator
  - User can use Administrator Services
  - Limited Permissions
    - None
- Reporting  
  - None

## Parameter Requests
### Call Variable Groups
Endpoint: `https://api.five9.com/wsadmin/v12/AdminWebService`  
Method: `getCallVariableGroups`  
Permissions:  
- Administrator
  - User can use Administrator Services
  - Limited Permissions
    - User can edit call variables

### Connectors
Endpoint: `https://api.five9.com/wsadmin/v12/AdminWebService`  
Method: `getWebConnectors`  
Permissions:  
- Administrator
  - User can use Administrator Services
  - Limited Permissions
    - User can edit connectors

### IVR Scripts
Endpoint: `https://api.five9.com/wsadmin/v12/AdminWebService`  
Method: `getIVRScripts`  
Permissions:  
- Administrator
  - User can use Administrator Services
  - Limited Permissions
    - User can edit IVR scripts

### Prompts
Endpoint: `https://api.five9.com/wsadmin/v12/AdminWebService`  
Method: `getPrompts`  
Permissions:  
- Administrator
  - User can use Administrator Services
  - Limited Permissions
    - User can edit prompts

### User Profiles
Endpoint: `https://api.five9.com/wsadmin/v12/AdminWebService`  
Method: `getUserProfiles`  
Permissions:
- Administrator
  - User can use Administrator Services
  - Limited Permissions
    - User can manage users, except administrator users
      - Users and user profiles