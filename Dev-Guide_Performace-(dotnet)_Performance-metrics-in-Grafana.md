### 1. Dotnet-counters
1. Install dotnet-counters `dotnet tool install --global dotnet-counters` https://learn.microsoft.com/en-us/dotnet/core/diagnostics/dotnet-counters#using-diagnostic-port  
1. Run the program you want to test and ensure it lasts enough. e.g. run in the console `dotnet run -c Release`  
2. In the other console run `dotnet-counters ps` to get all process IDs or `dotnet-counters ps | grep dotnet` (for VS Code console) / `dotnet-counters ps | Select-String "dotnet"` (for PowerShell) to get only dotnet PIDs. The output for both:  
[[/.attachments/image-9c87d814-b347-4f94-8c41-b75eca74dae5.png|image.png]]

[[/.attachments/image-7633c1be-694b-431e-88f8-058e50cb3cf1.png|image.png]]  

Copy PID for the next command.  

4. Collect the data to the file: `dotnet-counters collect --format json --interval 1 --duration 60 --counters System.Runtime[cpu-usage,working-set,gc-heap-size] --process-id <INSERT PID>`  
List of metrics: https://learn.microsoft.com/en-us/dotnet/core/diagnostics/built-in-metrics  

5. After the app stops, you'll get the metrics in the same directory you're working in. If you didn't change the `--format` and `--output` flags for the data file, it would be named "counters.json".   

### 2. Grafana standalone
1. To output graphical results in Grafana, you need to install it https://grafana.com/grafana/download?platform=windows  
3. Download the zip file  
4. Go to properties of the zip file, check unblock checkbox, and click OK.  
5. Unzip and open  
6. (Skip, only applicable if you have problems running it on 3000) Go to conf folder, copy `sample.ini` to `custom.ini`. Uncommit (remove ";") http_port. And rewrite it to something different.  
7. Open terminal and start the grafana server:    
```
cd "~\grafana-enterprise-11.2.2.windows-amd64\grafana-v11.2.2\bin"

.\grafana-server.exe
```
8. Open in browser `http://localhost:3000/`  ### 3. Grafana config Infinity plugin

1. Install the necessary plugin using instructions here: https://grafana.com/grafana/plugins/yesoreyeram-infinity-datasource/?tab=installation  
**OR**  
1. Open grafana & on the left panel go to Administration -> Plugins and data -> Plugins.  
1. Search for Infinity plugin (use search). Click it  
1. Install.  
1. Click Add new data source    
[[/.attachments/image-3fd22563-d1be-454b-bf76-2c3c41db5ba4.png|image.png]]  
1. Click Save & Test  

### 4. Dashboard
1. Open localhost  
1. Create the dashboard: Dashboards -> New -> New Dashboard  
1. Click Add visualisation  
1. Select the data source you created [using infinity plugin](#grafana-config-infinity-plugin)  
1. Configure the dashboard:  
* Select the "Inline" source, and add the file you want to visualize.
[[/.attachments/image-01065630-9c1a-4017-b71f-596336e2846d.png|image.png]]
* Add Format "Time Series"
* Add columns you need. Don't forget about timestamp.
* Refresh a dashboard to get results.


> Tips to compare results.
>> For a better view, go to explore [[/.attachments/image-d26ed154-c8f6-47d3-a747-181485519443.png|image.png]]
>> Split [[/.attachments/image-79ec56d8-519e-4690-b764-53bf49df5f6c.png|image.png]]
>> Unsync all views [[/.attachments/image-36e5074c-6b40-4e49-bdef-cc206df6c1de.png|image.png]]
>> Now you can easily compare 2 files




<details>
  <summary>Another way to do the same in Grafana</summary>

 ### 3. Start server

> **Note**: Server is needed only for JSON API plugin. **Skip for Infinity plugin.** Cloud grafana works only with servers/APIs/DBs, so for it to see files, you need to start a server.
1. Go to the directory in which you want to share files. 
2. `npm install -g http-server` -> `http-server -p 8000`
3. `ngrok http 8000` or using iis

### 3. Grafana config JSON plugin
1. On the left panel go to Administration -> Plugins and data -> Plugins
1. Search for JSON API plugin (use search). Click it.
1. Click install 
1. Click Add new data source
[[/.attachments/image-6ef9abd2-6cf7-4ea7-9962-79640d363784.png|image.png]]
1. Fill in your ngrok server details and add the file you want to share in the path:
6.1. Rename it to your liking
6.2. make it default (not to search for later)
6.3. Add Url + file you want to visualize (e.g. `https://2a67-62-201-22-3.ngrok-free.app/counter.json`)
6.4. Test the connection
[[/.attachments/image-756e2519-8be1-4b8e-a6ff-91a3fdc6c4d5.png|image.png]]

### 4. Grafna Dashboard Creation
1. [Set up](#grafana-local-set-up) and make [new config](#grafana-config-infinity-plugin) or [old config](#grafana-config-JSON-plugin) (Skip if already did before)
1. Open localhost
1. Create the dashboard: Dashboards -> New -> New Dashboard
1. Click Add visualisation
1. Select the data source you created [using json API plugin](#grafana-config-JSON-plugin)
1. Configure the dashboard:
5.1. Add query 
5.2. Choose Fileds
5.3. Enter the path for the field you want grafana to follow. More about JsonPath here: https://grafana.com/docs/plugins/marcusolsson-json-datasource/latest/jsonpath/
5.4. Choose type (can be auto, works pretty good)
[[/.attachments/image-edb609d2-2643-49dd-a980-527f5d71e12f.png|image.png]]
5.5. add group by filter:
[[/.attachments/image-f86a4a55-e223-4933-8e6e-d3614cd99266.png|image.png]]

> **Note**: Don't forget to add timestamp field to Fields in add 5. Otherwise, Grafana won't output any data.

</details>








