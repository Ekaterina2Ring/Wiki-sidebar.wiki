# Upstream Works - dcloud

## Step 1.
Open https://dcloud.cisco.com/ and go to catalog tab, there search for Upstream Works.

[[/.attachments/uwf-eac320ed-a983-44f5-8b62-c949567eb786.png|uwf.png]]

Shedule an instance (then wait aproximately 20 hours because Cisco).

## Step 2.
In browser open instance overview and go to Details tab.

[[/.attachments/uwf3-29efca1d-dfdf-469d-8923-3367930ce76c.png|uwf3.png]]

On your PC open Cisco AnyConnect Secure Mobility Client and connect to VPN, insert credentials from your Session Details window.

## Step 3.
Open Remote Desktop Connection a connect to:
- Computer: 198.18.133.63
- Username: DCLOUD\Administrator
- Password: C1sco12345

[[/.attachments/uwf2-9c8b1b13-6649-4fd0-b2ca-564b4b6629ee.png|uwf2.png]]
(This could be found in instnace overview - Resources - Setup guide)

## Step 4.
On remote server open Microsoft SQL Server Management Studio.
Open Secutiy - Login and add new login (right click New Login...).
- Login name: UpstreamDWUser
- Password: UpstreamDWUser
- Uncheck Enforce password policy
- Server roles tab - check sysadmin


## Step 5.

Check InstallParameters.xml

[[/.attachments/image-12bd15f3-81a2-4595-a98a-2c101bb8cf5f.png|image.png]]

You can finally run build.