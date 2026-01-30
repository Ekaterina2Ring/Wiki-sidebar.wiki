# 1. Creating Scoped App
- go to ServiceNow studio
- click '+' icon 
- click App
- click Continue
- tady se vytvari user roles
- click Continue
- click View App details 
  -> save scope for connector
https://www.servicenow.com/docs/bundle/yokohama-application-development/page/build/app-engine-studio/concept/aes-overview.html

# 2. Creating Scripted REST API
- go to ServiceNow studio
- click '+' icon 
- click File
- click Scripted REST API
- click Continue
- fill in Name (Parameter API)
- fill in API ID (parameter)
- click Submit

# 3. Creating Scripted REST Resource
- go to ServiceNow studio
- go to Scripted REST API where you for which you want add the resource
- click New
- fill in Name (State)
- change HTTP method to POST
- fill in Relative path (/state)
- fill in Script with your desired script
- click Submit

# 4. Creating Script Include
- go to ServiceNow studio
- click '+' icon 
- click File
- click Script Include
- click Continue
- fill in Name (ParameterHelper)
- fill in Script with your desired script
- click Submit

# 5. Creating Role
- go to ServiceNow studio
- click '+' icon
- click File
- click Role
- click Continue
- fill in Suffix (connector)
- take note of the role Name (x_1585739_2ring_0.connector)
- click Submit

# 6. Creating Users
- go to ServiceNow instance
- click All
- in Filter window type Users
- click Users
- click New
- fill in User ID (connector_user)
- click Submit

# 7. Creating Access Control
- before you can create ACL, you have to have security_admin role
- go to ServiceNow instance
- in top-right corner click profile icon
- click Elevate role
- check security_admin
- click Update

## 7.1.Scoped Access Control
- go to ServiceNow studio
- click '+' icon
- click File
- click Access Control
- click Continue
- as Type choose REST_Endpoint
- fill in Name (REST_API_ACL)
- under Role double click Insert a new row...
- find a role for which you want to add this ACL (x_1585739_2ring_0.connector)
- click Submit

## 7.2. Global Access Control
- go to ServiceNow instance
- in top-right corner click globe icon
- switch to Global if already not
- click All
- in Filter window type Access Control
- click Access Control (ACL)
- click New
- as Type choose record (means table)
- as Operation choose read
- as Name choose table for which you want to add ACL (sys_choice) in second window type *
- find a role for which you want to add this ACL (x_1585739_2ring_0.connector)
- click Submit
[[/.attachments/image-6acaefd9-57d6-4307-8d36-e888f15e489e.png|image.png]]


# 8. Setting Up User Roles
- go to ServiceNow instance
- click All
- in Filter window type Users
- click Users
- find and open your user (connector_user)
- click Roles Tab
- click Edit...
- add desired roles (x_1585739_2ring_0.connector)
- click Save
- click Set Password 
- click Generate
- take note of the password
- click Save Password
- uncheck Password needs reset
- click Update

# 9. Setting Up ACL for Scripted REST API and Resource


# 8. Making request


