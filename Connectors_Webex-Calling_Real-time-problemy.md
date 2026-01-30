Po nastevneni [sandboxu](https://devops.2ring.com/2Ring/!ProductBacklog-LBC/_wiki/wikis/!ProductBacklog-LBC.wiki/1429/Sandbox)

## **Reverzni inzenyrstvi:**
Nejlepsi vysledek, ktery jsem ziskal:
https://wapdavis.webex.com/davis/api/v1/orgs/6915fe0f-7e2c-4072-8591-7f18aecc82b0/dashboards/68765536dac94c5f8d7885b2aa828220/charts/08158798b3684c3fb65a18e4a8b11ac1/singlevalue/show

[[/.attachments/image-94a3f5c5-11fd-4f25-8128-c74383752bbb.png|image.png]]

**problem**: v url je jak id dashboardu tak id chartu
[[/.attachments/image-7d168aa0-3bc9-4a11-80a4-fe890d4d6f57.png|image.png]]

Webex k tomu využívá své interní API. Wapdavis, ktery se potom pta Analytics_Pinot (Data Source)

## **wapdavis.webex.com = Frontend API Layer**
This is a Webex internal analytics API gateway.

It powers the dashboards in the Control Hub (and other internal Webex UIs).

You interact with it using /davis/api/v1/... endpoints.

Think of wapdavis as a proxy and orchestration layer for UI-based dashboards and chart definitions.

## **Analytics_Pinot = Data Source (Backend Engine)**
This refers to the Apache Pinot-based backend powering the analytics.

Pinot is a real-time OLAP database optimized for low-latency querying of telemetry, call stats, etc.

It stores tables like cx_queue_stats_realtime, cq_realtime, etc.

---

## **Jeden z moznych duvodu proc PeakAmplify maji ty real-time data:**
[[/.attachments/image-416f3f00-1dbd-4dc2-a156-f11884301576.png|image.png]]