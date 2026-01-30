# How to Execute a Script in ServiceNow (Background Script)

This guide explains how to run a script that creates Access Control Rules (ACLs) in ServiceNow.

---

## 📍 Step-by-Step Instructions

### 1. Navigate to Background Scripts
- Open the Application Navigator
- Go to **System Definition > Scripts - Background**

> You can also go directly to the URL: `/sys.scripts.do`

---

### 2. Paste the Script
- Copy the ACL script into the large **Script** input field

---

### 3. Modify the Script (if needed)
- Replace `your_custom_role` with your actual role name
- Update table and field names if needed

---

### 4. Execute the Script
- Click the **Run Script** button

---

### 5. Check Output
- Review the messages at the bottom or under **System Logs > All**
- Verify created ACLs under **System Security > Access Control (ACL)**

---

⚠️ **Warning:** Scripts run with full admin access. Test in a **development or sub-production instance** before using in production.
