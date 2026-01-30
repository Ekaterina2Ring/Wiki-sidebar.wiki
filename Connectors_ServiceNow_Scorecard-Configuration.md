# Scorecard Configuration

## Navigation
- [Customer-Configurable-Authentication](./Scorecard-Configuration/Customer%2DConfigurable-Authentication)

---

# Scripted REST Resource
## Step 1. Get sys_uuid
table 'pa_indicators'

## Step 2. Call PA Scorecard API
### Use sn_ws.RESTMessageV2
Additional configuration: Add REST Message to Scoped Application
- In navigation, go to `System Web Services > Outbound > REST Message`
- Create a New REST Message
  - Click New
  - Fill in: 
    - Name: e.g., PA Scorecard API
    - Application: Select your scoped app (e.g., x_your_scope)
    - Endpoint: \${instance_url}/api/now/pa/scorecards?sysparm_uuid=${indicator_sys_id}
  - Save the record
- Add HTTP Methods (e.g., Default GET)
After saving, add a REST Message Function:
  - Name: Default GET
  - HTTP Method: GET
  - Endpoint: leave as ${REST Message endpoint} (auto-filled)
  - Authentication type:
    Basic Auth: Choose or create a credential record (e.g., admin) or OAuth 2.0: Select an existing profile (if using OAuth)
  - Save the function
- Use in Script (Scoped App)
```
var rm = new sn_ws.RESTMessageV2('PA Scorecard API', 'Default GET');
rm.setStringParameterNoEscape('instance_url', gs.getProperty('glide.servlet.uri'));
rm.setStringParameterNoEscape('indicator_sys_id', 'YOUR_INDICATOR_SYS_ID');

var response = rm.execute();
var body = response.getBody();
gs.info('Scorecard response: ' + body);
```


----

Script:
```
(function process(request, response) {

    // 1. Získání názvu indikátoru z parametru
    var indicatorName = request.queryParams.name;
    if (!indicatorName) {
        response.setStatus(400);
        response.setBody({ error: "Missing required parameter: name" });
        return;
    }

    // 2. Vyhledání sys_id indikátoru
    var indicatorGR = new GlideRecord('pa_indicators');
    indicatorGR.addQuery('name', indicatorName);
    indicatorGR.setLimit(1);
    indicatorGR.query();

    if (!indicatorGR.next()) {
        response.setStatus(404);
        response.setBody({ error: "Indicator not found: " + indicatorName });
        return;
    }

    var indicatorSysId = indicatorGR.getUniqueValue();

    // 3. Zavolání externího REST API (PA Scorecard API)
    var r = new sn_ws.RESTMessageV2('PA Scorecard API', 'Default GET');
    r.setStringParameterNoEscape('instance_url', gs.getProperty('glide.servlet.uri'));
    r.setStringParameterNoEscape('indicator_sys_id', indicatorSysId);

    try {
        var resp = r.execute();
        var statusCode = resp.getStatusCode();
        var body = resp.getBody();

        response.setStatus(statusCode);
        response.setBody(JSON.parse(body));

    } catch (ex) {
        response.setStatus(500);
        response.setBody({ 
			data:  data,
			error: 'Exception during REST call: ' + ex.message });
    }
})(request, response);
```