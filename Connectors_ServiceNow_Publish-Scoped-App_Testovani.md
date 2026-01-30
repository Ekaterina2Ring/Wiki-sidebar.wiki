# 1. Publish to the application repository
- toto je finalni testovani, melo by probehnout vzdy pred releasem
- simuluje zakanicke prostredi
- hlavni instance je ven02461
- testovaci instance je ven02460

[Publish to the application repository](https://www.servicenow.com/docs/bundle/zurich-application-development/page/build/applications/task/t_PublishAppsToTheAppRepository.html)


---
# 2. Dev instance (Export - Import)
- toto je pro prubezne testovani, kdyz potrebujeme mit ciste prostredi

## Dev instance
[Service Now Developer portal](https://developer.servicenow.com/dev.do)

## Export
1. Navigate to All > System Applications > My Company's Applications.
2. Click the In Development tab.
3. Open the application record you want to create an update set for.
4. Click the Publish to Update Set related link.
5. Click Publish.
6. Save the update set as an XML file.

[Service  Now Documentation](https://www.servicenow.com/docs/bundle/zurich-application-development/page/build/applications/task/t_PublishApplicationsToAnUpdateSet.html)

## Import
1.  Search in All > System Update Sets > Retrieved Update Sets
2.  Select Import Update Set from XML > select the appropriate XML file > Upload
3.  Open the '2Ring Dashboards and Wallboards for Service Now' Update Set and select Preview Update Set
4.  Select Commit Update Set

---


