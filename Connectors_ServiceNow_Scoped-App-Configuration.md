# 1. Creating Scoped App
- Go to ServiceNow Studio.
- Click the '+' icon.
- Click **App.**
- Click **Continue.**
- Create user roles.
- Click **Continue.**
- Click **View App Details**.
-> Save the scope for the connector.
> Note: [Video how to create App](https://www.servicenow.com/docs/bundle/yokohama-application-development/page/build/app-engine-studio/concept/aes-overview.html)
---

# 2. Creating Scripted REST API
- Go to ServiceNow Studio.
- Click the '+' icon.
- Click **File.**
- Click **Scripted REST API**.
- Click **Continue.**
- Fill in the **Name** (Parameter API).
- Fill in the **API ID** (parameter).
- Click **Submit.**
---

# 3. Creating Scripted REST Resource
- Go to ServiceNow Studio.
- Navigate to the Scripted REST API for which you want to add the resource.
- Click **New.**
- Fill in the **Name** (State).
- Change the HTTP method to **POST.**
- Fill in the **Relative Path** (/state).
- Add your desired script in the **Script** field.
- Click **Submit.**

> Note: [Scripted REST APIs](https://www.servicenow.com/docs/bundle/yokohama-api-reference/page/integrate/custom-web-services/concept/c_CustomWebServices.html)
---

# 4. Creating Script Include
- Go to ServiceNow Studio.
- Click the '+' icon.
- Click **File.**
- Click **Script Include**.
- Click **Continue.**
- Fill in the **Name** (ParameterHelper).
- Add your desired script in the **Script** field.
- Click **Submit.**
---

# 5. Creating Role
- Go to ServiceNow Studio.
- Click the '+' icon.
- Click **File.**
- Click **Role.**
- Click **Continue.**
- Fill in the **Suffix** (connector).
- Take note of the role name (x_1585739_2ring_0.connector).
- Click **Submit.**
---

# 6. Creating Users
- Go to the ServiceNow instance.
- Click **All.**
- In the filter window, type **Users.**
- Click **Users.**
- Click **New.**
- Fill in the **User ID** (connector_user).
- Click **Submit.**
---

# 7. Creating Access Control
- Before creating ACLs, ensure you have the security_admin role.
- Go to the ServiceNow instance.
- In the top-right corner, click the profile icon.
- Click **Elevate Role**.
- Check **security_admin**.
- Click **Update.**
---

## 7.1. Scoped Access Control
- Go to ServiceNow Studio.
- Click the '+' icon.
- Click **File.**
- Click **Access Control**.
- Click **Continue.**
- Set **Type** to **REST_Endpoint.**
- Fill in the **Name** (REST_API_ACL).
- Under Role, double-click **Insert a new row....**
- Find the role for which you want to add this ACL (x_1585739_2ring_0.connector).
- Click **Submit.**
---

## 7.2. Global Access Control
- Go to the ServiceNow instance.
- In the top-right corner, click the globe icon.
- Switch to **Global** if not already selected.
- Click All.
- In the filter window, type **Access Control**.
- Click **Access Control (ACL)**.
- Click **New.**
- Set **Type** to **record** (table).
- Set **Operation** to **read.**
- Set **Name** to the table for which you want to add ACL (sys_choice). In the second window, type `*`.
- Find the role for which you want to add this ACL (x_1585739_2ring_0.connector).
- Click **Submit.**

[[/.attachments/image-6acaefd9-57d6-4307-8d36-e888f15e489e.png|image.png]]

> Note: [How to set up ACLs is written here](https://www.servicenow.com/docs/bundle/yokohama-platform-security/page/administer/contextual-security/concept/exploring-access-control-list.html)
---

# 8. Setting Up User Roles
- Go to the ServiceNow instance.
- Click **All.**
- In the filter window, type **Users.**
- Click **Users.**
- Find and open your user (connector_user).
- Click the **Roles** tab.
- Click **Edit....**
- Add the desired roles (x_1585739_2ring_0.connector).
- Click **Save.**
- Click **Set Password**.
- Click **Generate.**
- Take note of the password.
- Click **Save Password**.
- Uncheck **Password Needs Reset**.
- Click **Update.**
---

# 9. Setting Up ACL for Scripted REST API and Resource
- Go to ServiceNow Studio.
- Navigate to the Scripted REST API.
- Choose the API for which you want to add ACL.
- In the **Security** tab, click the lock icon.
- Remove **Scripted REST External Default**.
- Add your ACL (REST_API_ACL).
- Click **Update.**

[[/.attachments/image-b88e1b2c-0abb-43b6-96d4-6613b70a8d54.png|image.png]]

- Go to the Scripted REST Resource.
- Choose the resource for which you want to add ACL.
- In the **Security** tab, click the lock icon.
- Remove **Scripted REST External Default**.
- Add your ACL (REST_API_ACL), or leave it empty to inherit ACL from the Scripted REST API.
- Click **Update.**

[[/.attachments/image-12555799-98d1-425e-968a-b785618a6bf5.png|image.png]]

---

# 10. Making request
// TODO

