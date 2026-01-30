# 📘 Scoped App: Secure REST API Access to Child Tables (Excluding `task`)

This guide helps you configure **per-customer access** to specific child tables (e.g., `incident`, `change_request`) derived from `task`, without granting access to the base `task` table.

---

## ✅ Overview

- 🎯 Goal: Allow customers to access specific `task`-derived tables via REST.
- 🛡️ Avoid exposing the `task` table.
- 🔐 Use scoped REST APIs, ACLs, and application access control.

---

## 📦 Step 1: Configure Application Access on Child Tables

1. Go to **System Definition → Tables**.
2. Open the table you want to expose (e.g., `incident` or your custom table).
3. In the **Application Access** section:
   - Check ✅ `Can read`
   - Check ✅ `Can create` (if needed)
   - Check ✅ `Can update` (if needed)
   - Check ✅ `Can delete` (if needed)
   - Check ✅ `Allow access to this table via web services`
   - Check ✅ `Accessible from all application scopes`

💡 These settings allow your Scripted REST API to access the table from within your app or from external clients.

---

## 🔐 Step 2: Create ACLs for the Child Table

1. Navigate to **System Security → Access Control (ACL)**.
2. Click **New** to create a new ACL:
   - Table: Select your child table (e.g., `incident`)
   - Operation: Choose `read`, `write`, etc.
   - Type: `record`
3. Under **Requires Role**, add a custom role (e.g., `x_yourapp.customer_incident`).
4. Optional: Use a **Condition** or **Script** to restrict by customer/user.

📌 You do **not** need to create ACLs for `task`.

---

## 🔧 Step 3: Create a Scripted REST API

1. Go to **System Web Services → Scripted REST APIs**.
2. Click **New**, name your API (e.g., `Customer Incident API`), and select your scoped app.
3. Under **Resources**, create a GET method to return data.

### Example Scripted API Resource (GET):

```javascript
(function process(/*RESTAPIRequest*/ request, /*RESTAPIResponse*/ response) {
  var user = gs.getUser();
  var gr = new GlideRecord('incident');

  // Example: Only return records for the caller's company
  gr.addQuery('company', user.getCompanyID());
  gr.query();

  var result = [];
  while (gr.next()) {
    result.push({
      number: gr.getValue('number'),
      short_description: gr.getValue('short_description'),
      state: gr.getValue('state')
    });
  }

  return result;
})(request, response);
```
---
## 👤 Step 4: Assign Roles to Customers

To allow customers access to specific child tables via your scoped API, you must assign them the appropriate roles.

### 🔹 Steps:

1. Navigate to **User Administration → Users**.
2. Open the user record for the customer.
3. Scroll down to the **Roles** related list.
4. Click **Edit**.
5. Add the custom role used in your ACL, e.g.:
   - `x_yourapp.customer_incident`
6. (Optional) Add additional roles if needed:
   - `rest_api_explorer` — for using REST API Explorer
   - `web_service_admin` — for managing web service access

### 📌 Example:
If your ACL requires the role `x_yourapp.customer_incident`, assign exactly that role to the user.

> 🔐 **Tip:** Avoid giving users elevated roles like `admin` unless absolutely necessary.


