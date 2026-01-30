[[_TOC_]]

## Navigation
- [Services-GUIDs](./HTTPS-on-IPPS/Services-GUIDs)

---

# Architecture (IPPS + Monitoring + Reporting)
[[/.attachments/IppsCallMonitoring-6b6f4711-dc09-4700-8641-31112e99f4d3.png|IppsCallMonitoring.png]]

# Https on IIS Service (IPPS_Services)
## Web (IIS)
### Add certificate to IIS
[[/.attachments/obrazek-dc04cdbc-77d7-474f-b1f9-a644c643c728.png|obrazek.png]]
### Create SelfSigned certificate
[[/.attachments/obrazek-207e39df-b95f-47fa-becb-20edcb46c3df.png|obrazek.png]]
### Add Binding
[[/.attachments/obrazek-551915fd-b2b6-46f6-a4b0-4f858f62bfa3.png|obrazek.png]]
[[/.attachments/obrazek-11d495d4-6e4d-48a8-a048-3d71a6c7575f.png|obrazek.png]]
### Update `web.config` (Ipps_Services): **Reporting -> IIS S**, **M -> IIS S**
affect all services 
- binding `NoSecurity`, set security mode to `Transfer`
- set `httpsGetEnabled="true"` in all `serviceBehaviors` / `serviceMetadata`
- set `binding="mexHttpsBinding"` in all services mex endpoints
or redesign web.config only for Reporting and Monitoring
[[/.attachments/obrazek-c51ca9f8-8fdf-42e8-bb2a-8168c0e9dab5.png|obrazek.png]]
[[/.attachments/obrazek-94a00f5e-a78f-45ff-b8c1-dddd3aabdbea.png|obrazek.png]]

# Https on IPPS Service (CallMonitoring)
## Service (CallMonitoring)
### Update `configuration.xml` - use https
Example: 
`<ListenerUrl>https://127.0.0.1:15311</ListenerUrl>`
### Update `configuration.xml` - use https and use domain name from certificate (NOT IP Address)
Example: 
`<IPPSMonitoringServiceUrl>https://win-2nbslssp5ba/2Ring/Ipps_Services/CallMonitoring.svc</IPPSMonitoringServiceUrl>`
[[/.attachments/image-75c4bb64-df3d-491d-b74a-b45667984eb5.png|image.png]]
### **WCF configuration**: be sure about bindings in `App.config` (CallMonitoring.exe.config, ...)
- set httpsGetEnabled to true
- updated service bindingConfiguration to NoSecure1 (or other name)
- updated service mex binding to mexHttpsBinding
- exist wsHttpBinding named NoSecure1 (or other name) and security mode Transport
### **M -> IIS S** line - be sure abount bindings in `App.config` (CallMonitoring.exe.config, ...)
- updated wsHttpBinding named NoSecure (exactly this name) to security mode Transport

All config:
[[/.attachments/image-bda7ec3a-cf02-4207-8f6e-13d34f84b1fa.png|image.png]]


# IPPS/IPPS_Services/IPPS_CallHistory (**IIS S -> M**)
1. Bindings in `web.config` (Ipps_WebAPI, IPPS, IPPS_CallHistory)
- exist wxHttpBinding -> binding WSHttpBinding_IWCMonitor wiht Transport security mode
- exist client endpoint to Monitoring.svc wiht name WSHttpBinding_IWCMonitor and binding WSHttpBinding_IWCMonitor
Example:
[[/.attachments/obrazek-60b2d37b-45b2-4813-bc51-ba5d0c44c496.png|obrazek.png]]
2. Update URL to Service
`Administration` -> `Preferences` -> `CLID` -> `Options` -> 2Ring Monitoring Service Address
Example:
`https://win-2nbslssp5ba:15311/Monitoring/Monitoring.svc`
3. Configure a Port with an SSL Certificate (https://docs.microsoft.com/en-us/dotnet/framework/wcf/feature-details/how-to-configure-a-port-with-an-ssl-certificate)
Example:
`netsh http add sslcert ipport=0.0.0.0:15311 certhash=986a87e4c2e9d1a2f005a0054f8456e8084d9b42 appid={091a70c8-a01d-4d7b-8b48-7363d150803e}`

# Test
## Request from Gadgets
Send Request: (Basic Authorization)
https://win-2nbslssp5ba/2Ring/Ipps_WebAPI/Monitoring/GetStatus?dialogId=123
Expected response:
[[/.attachments/obrazek-a70e216b-6edc-4e06-b339-bbfda0169fcb.png|obrazek.png]]

## Test on Phones (overeni funkcnosti IPPS)
1. Nastartovat monitorovaci hovor
2. Stpustit monitoring pres IPPS
3. Vytathnout z databaze ID pro monitorovaci hovor
SQL Dotaz: SELECT TOP (1000) * FROM [IPPS].[dbo].[clid_MonitoringHistory] order by ID DESC
3.  Vyzkouset URL v prohlizeci nebo nekde, kde nevadi neovereny certifikat
https://192.168.254.148/2Ring/Ipps_CallHistory/Cisco/MonitoringInfo.aspx?silent=true&type=CUCM&id=129 kde
BaseURL = https://192.168.254.148/2Ring/Ipps_Services/
ID = 123 (vytazeno z databaze) 

Vysledek by mel vypadat takto:
[[/.attachments/obrazek-86fb6377-3dab-4584-9659-b763d2941f5f.png|obrazek.png]]

# Known errors
## AuthenticationException: The remote certificate is invalid according to the validation procedure.
--> v certifikatu neni IP adresa, ale domenove jmeno, ale dotaz jde na IP adresu

# Secure on Message
## Service (CallMonitoring)
1. Update `App.config`
[[/.attachments/obrazek-890ffb3e-84bf-4060-82c1-86185e3b4e71.png|obrazek.png]]

## Web (IIS)
1. Update `web.config` (Ipps_WebAPI) - set client certificate, update bindings, update enpoing behavior
[[/.attachments/obrazek-4a7f7ccb-40f5-42d3-917f-18697e71e6ec.png|obrazek.png]]

## Problems
# Keyset does not exist
To view and give the permission:
    Run > mmc > yes
    click on file
    Click on Add/remove snap-in…
    Double click on certificate
    Computer Account
    Next
    Finish
    Ok
    Click on Certificates (Local Computer)
    Click on Personal
    Click Certificates

To give the permission:
    Right Click on the name of certificate
    All Tasks > Manage Private Keys…
    Add and give the privilege (adding IIS_IUSRS, Local Service, Network Service - depends on service user)

# Examples:
CallMonitoring config
```
<system.serviceModel>
    <behaviors>
      <serviceBehaviors>
        <behavior name="TwoRing.Ipps.CallMonitoring.BusinessLogic.WCF.Service.WCFListenerBehavior">
          <serviceMetadata httpGetEnabled="false" httpsGetEnabled="true" />
          <serviceDebug includeExceptionDetailInFaults="true"/>
        </behavior>
      </serviceBehaviors>
    </behaviors>
    <services>
      <service behaviorConfiguration="TwoRing.Ipps.CallMonitoring.BusinessLogic.WCF.Service.WCFListenerBehavior" name="TwoRing.Ipps.CallMonitoring.BusinessLogic.WCF.Service.WCFListener">
        <endpoint address="" binding="wsHttpBinding" bindingConfiguration="NoSecurity1"
                contract="TwoRing.Ipps.CallMonitoring.BusinessLogic.WCF.Service.IWCFListener"
        />
        <endpoint address="mex" binding="mexHttpsBinding" contract="IMetadataExchange"/>
      </service>
    </services>
    <bindings>
      <wsHttpBinding>
        <binding name="NoSecurity1" closeTimeout="00:01:00" openTimeout="00:01:00" receiveTimeout="00:10:00" sendTimeout="00:10:00" bypassProxyOnLocal="false" transactionFlow="false" hostNameComparisonMode="StrongWildcard" maxBufferPoolSize="524288" maxReceivedMessageSize="20971520" messageEncoding="Text" textEncoding="utf-8" useDefaultWebProxy="true" allowCookies="false">
          <readerQuotas maxDepth="32" maxStringContentLength="8192" maxArrayLength="10485760" maxBytesPerRead="4096" maxNameTableCharCount="16384"/>
          <reliableSession ordered="true" inactivityTimeout="00:10:00" enabled="false"/>
          <security mode="TransportWithMessageCredential">
            <transport clientCredentialType="Certificate" proxyCredentialType="None"/>
			<message clientCredentialType="Certificate"/>
          </security>
        </binding>
		  <binding name="NoSecurity" closeTimeout="00:01:00" openTimeout="00:01:00" receiveTimeout="00:10:00" sendTimeout="00:10:00" bypassProxyOnLocal="false" transactionFlow="false" hostNameComparisonMode="StrongWildcard" maxBufferPoolSize="524288" maxReceivedMessageSize="20971520" messageEncoding="Text" textEncoding="utf-8" useDefaultWebProxy="true" allowCookies="false">
			  <readerQuotas maxDepth="32" maxStringContentLength="8192" maxArrayLength="10485760" maxBytesPerRead="4096" maxNameTableCharCount="16384"/>
			  <reliableSession ordered="true" inactivityTimeout="00:10:00" enabled="false"/>
			  <security mode="Transport">
				  <transport clientCredentialType="None" proxyCredentialType="None"/>
			  </security>
		  </binding>
      </wsHttpBinding>
    </bindings>
  </system.serviceModel>
```

Ipps_WebAPI config
```
  <system.serviceModel>
	  <behaviors>
		  <endpointBehaviors>
			  <behavior name="ClientCertificateBehavior">
				  <clientCredentials>
					  <clientCertificate findValue="986a87e4c2e9d1a2f005a0054f8456e8084d9b42" 
                            storeLocation="LocalMachine" 
                            storeName="My" 
                            x509FindType="FindByThumbprint"/>
					  <serviceCertificate>
						  <authentication certificateValidationMode="PeerOrChainTrust"/>
					  </serviceCertificate>
				  </clientCredentials>
			  </behavior>
		  </endpointBehaviors>
	  </behaviors>

    <bindings>
      <wsHttpBinding>
        <binding name="WSHttpBinding_IWCFMonitor">
          <security mode="None" />
        </binding>
		 <binding name="NoSecurity" closeTimeout="00:01:00" openTimeout="00:01:00" receiveTimeout="00:30:00" sendTimeout="00:30:00" bypassProxyOnLocal="false" transactionFlow="false" hostNameComparisonMode="StrongWildcard" maxBufferPoolSize="524288" maxReceivedMessageSize="20971520" messageEncoding="Text" textEncoding="utf-8" useDefaultWebProxy="true" allowCookies="false">
			  <readerQuotas maxDepth="32" maxStringContentLength="8192" maxArrayLength="10485760" maxBytesPerRead="4096" maxNameTableCharCount="16384" />
			  <reliableSession ordered="true" inactivityTimeout="00:10:00" enabled="false" />
			  <security mode="TransportWithMessageCredential">
				  <transport clientCredentialType="Certificate"/>
                  <message clientCredentialType="Certificate"/>
			  </security>
		  </binding>
      </wsHttpBinding>
    </bindings>
    <client>
      <endpoint address="http://127.0.0.1:15311/Monitoring/Monitoring.svc"
        binding="wsHttpBinding"
        bindingConfiguration="NoSecurity"
        behaviorConfiguration="ClientCertificateBehavior"
        contract="MonitorSR.IWCFMonitor" name="WSHttpBinding_IWCFMonitor" />
    </client>
  </system.serviceModel>
```


