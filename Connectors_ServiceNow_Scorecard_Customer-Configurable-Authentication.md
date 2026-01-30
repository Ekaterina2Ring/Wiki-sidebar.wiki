
# Customer-Configurable Authentication for REST Messages in Scoped Applications

## 1. Why Session Authentication Fails in Scoped Apps

Even if you're admin, session authentication (using `sn_ws.RESTMessageV2`) doesn't inherit your login context in a scoped Scripted REST API. It lacks an `Authorization` header and will return `"User Not Authenticated"`.

## 2. Use a REST Message with Placeholders

Define a REST Message in your scoped app with placeholders like:

```
https://${base_url}/api/data/${resource_id}
```

Leave authentication type as **"No Authentication"** for now.

---
## 3. Configure Per-Customer Authentication Settings
### Option 1 - Property Config
### Create a system porperty

1. Go to **Create Application File → System Property**
2. Configure:
   - **Suffix**: `scorecard.auth`
   - **Type**: `String`
   - **Value**: `basic:d4ea23da83d2e650b766cb96feaad322`
   - **Description**:  
     `The auth configuration alias to use for RESTMessageV2 call for get Scorecard value. Examples: basic:[sys_id_of_basic_auth_configuration] or [oauth2:sys_id_of_oauth_auth_configuration].`


### Set Authentification Dynamically in Script
```
    var authPropertyValue = gs.getProperty('x_99546_dw.scorecard.auth');
    var auth_type = '';
    var auth_profile = '';

    if (authPropertyValue != null && authPropertyValue.trim() !== '') {
        var parts = authPropertyValue.split(':');

        if (parts.length === 2) {
            auth_type = parts[0].trim();
            auth_profile = parts[1].trim();
        } else {
            gs.warn('Input does not contain exactly one colon separator.');
            response.setStatus(401);
            response.setBody({
                error: 'Auth credentials not found'
            });
            return;
        }
    } else {
        response.setStatus(401);
        response.setBody({
            error: 'Auth credentials not found'
        });
        return;
    }

    var indicatorSysId = request.queryParams.sys_id;

    // Zavolání externího REST API (PA Scorecard API)
    var r = new sn_ws.RESTMessageV2('PA Scorecard API', 'Default GET');
    r.setAuthenticationProfile(auth_type, auth_profile);

```
### Problemy: 
- musi se ve scirptu upravit scoped prefix (asi bude jiny v dev instancich a v produkcni instanci) -> nachylne na chybu
- nedari se mi vytvorit `Basic Auth Configuration` mimo scoped applikaci
- musi se zjistit sys_id (lze: hambac u nazvu profilu -> copy sys_id) a nastavit property rucne (umim jen ve scoped aplikaci) nebo vytvorit nejake UI pro vyplneni uzivatelem

---
### Option 2 - Table config

### Create a config table (e.g., `x_your_scope_auth_config`) with fields:

- `customer_name` (String)
- `auth_type` (Choice: `basic`, `oauth`, `custom_token`)
- `username` (String)
- `password` (Password2)
- `oauth_profile` (Reference to OAuth Profile)
- `token_generator` (Reference to Script Include)

### Set Authentication Dynamically in Script

Example in Scripted REST API or Script Include:

```javascript
var msg = new sn_ws.RESTMessageV2('My Integration API', 'Default GET');
msg.setStringParameterNoEscape('base_url', customerUrl);
msg.setStringParameterNoEscape('resource_id', resourceId);

var cfg = new GlideRecord('x_your_scope_auth_config');
cfg.get('customer_name', 'acme');

if (cfg.auth_type == 'basic') {
  var token = GlideStringUtil.base64Encode(cfg.username + ':' + cfg.password);
  msg.setRequestHeader('Authorization', 'Basic ' + token);
} else if (cfg.auth_type == 'oauth') {
  msg.setAuthenticationProfile('oauth2', cfg.oauth_profile);
} else if (cfg.auth_type == 'custom_token') {
  var tokenGen = new global[cfg.token_generator]();
  var token = tokenGen.getToken();
  msg.setRequestHeader('Authorization', 'Bearer ' + token);
}

var response = msg.execute();
```

### Security Best Practices

- Use **Password2** fields, never plain text
- Restrict config table access using **ACLs**
- Avoid hardcoded admin credentials
- Use least-privilege accounts and document role requirements

### Problemy:
- slozite nastaveni, nevyzkouseno
- nejde ciste pres ServiceNow auth profily, coz by jim mohlo vadit

