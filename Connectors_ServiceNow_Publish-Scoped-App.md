Vydavani nove verze

[Recertifying your app with code changes](https://www.servicenow.com/community/app-publisher-blog/recertifying-your-app-with-code-changes/ba-p/2477671)

1. [Certification Self-Test](https://dev.azure.com/tworing/LBC/_wiki/wikis/LBC.wiki/357/Certification-Self-Test)

2. [Testovani](https://dev.azure.com/tworing/LBC/_wiki/wikis/LBC.wiki/861/Testovani)

3. [Publish an application to the ServiceNow Store](https://www.servicenow.com/docs/bundle/zurich-application-development/page/build/applications/task/t_PublishAppsToTheServiceNowStore.html)

Vydani nove verze pokud nejsou zmeny v kodu, ale jen vysel novy SN

[Recertifying your app for new ServiceNow releases](https://www.servicenow.com/community/app-publisher-blog/recertifying-your-app-for-new-servicenow-releases/ba-p/2477648)

---
ServiceNow recommends to –

1.  **Keep the backup update set of this certified application version 1.0.2** , else the application cannot be restored.

    
3.  **For all future enhancements, do not delete any files**. Deletion entries are not packaged as part of the scoped application. Instead of delete, set the Active field of the record to false. For the tables with no Active field e.g.
   
    
5.  "sys_properties", recommend to update the description field with a message like "This file is deprecated and is no longer required." or similar message. Delete actions are not captured to avoid data loss to the customers who installed this app. 
    
    
7.  Once an app has been published to Store, there may be scenarios where you may want to modify some of the field values in TPP (Technology Partner Portal) under App Review or Listing Review sections. This is possible via the change request process. For more details, refer to this [blog](https://tpp.servicenow.com/sn_appstore_store.do#!/tpp/help?article=KB0030353 "https://tpp.servicenow.com/sn_appstore_store.do#!/tpp/help?article=KB0030353").
    
    
9.  To publish a newer version with code changes, resubmit the app for certification. Please refer to the [Guide to Recertify Your Application](https://www.servicenow.com/community/app-publisher-blog/recertifying-your-app-with-code-changes/ba-p/2477671 "https://www.servicenow.com/community/app-publisher-blog/recertifying-your-app-with-code-changes/ba-p/2477671").
    
    
11.  Please refer to the [Release cetification for new ServiceNow releases](https://www.servicenow.com/community/app-publisher-blog/recertifying-your-app-for-new-servicenow-releases/ba-p/2477648 "https://www.servicenow.com/community/app-publisher-blog/recertifying-your-app-for-new-servicenow-releases/ba-p/2477648") article to submit the application for Release certification.
