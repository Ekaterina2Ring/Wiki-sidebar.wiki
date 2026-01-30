[[_TOC_]]

# URLs
Finesse Desktop: https://uccx125su1.2ring.cz:8445/desktop
Administration: https://uccx125su1.2ring.cz

# Lab Users/Phones
<IMG src="https://cdn.discordapp.com/attachments/472508437301821441/938378230774255617/unknown.png"/>


| CUCM | HW | CIPC | Jabber | Hunt Pilot |
|--|--|--|--|--|
| Support | 6x | 16x | 26x | 60 |
| Development | 90x | 19x | 29x | 90 |
| Lab | 17x | 18x / 28x | 28x | 100 |
| Office | 6x / 9x | - | - | 101 |
| Agents | - | - | 26x / 29x | 102 |

Cisco Finesse Extensions for login: 26x / 28x / 29x
So you can use CIPC + its secondary extension to log into Cisco Finesse.
E.g.: 1ab1, 281


|CUCM| MAC/USERNAME | CUCM IP/FQDN |
|--|--|--|
| CIPC | usernameCIPC | 192.168.254.40 |
| Jabber | uername@2ring.cz | cucm14.2ring.cz |

# ACD Voice

| Queue | Number |
|--|--|
| Main | 1000 |
| Devs | 1090 |
| Lab | 1080 |
| Support | 1060 |

<IMG src="https://cdn.discordapp.com/attachments/472508437301821441/935909279326679110/unknown.png" 
alt="https://cdn.discordapp.com/attachments/472508437301821441/935909279326679110/unknown.png" class="transparent"/>

 CSQs Menu -> Options: 6 = Support, 9 = Development, 8 = Lab

# Chat + Emails
Mame nainstalovany a nastaveny CCP 12.5 (drive SocialMiner):
https://ccp125.2ring.cz/ na UI se asi nedostanete, jelikoz potrebuje whitlest na IP stroje co se pripojuje - je tam povoleny pristup z Odina
192.168.254.55 / ccpadmin/r2A

Mame nastavene 4 CSQs/Skilly pro Chat, prevazne prirazene na Resources se stejnou logikou jako je na Voice channelu.
Novy chat muzete zahajit na https://modi.2ring.cz/chat125.html (old) nebo na magnim https://magni.2ring.cz/CustomPages/chat125.html (new)

Mail ma 1 CSQ/Skill prirazeny na vsech, emailova adresa je mailto:lbc2r.ccp125@email.cz.

Default Finesse layout je upraveny aby se mohli handlovat vsechny channely.
Z pohledu nasich GA, mely by tam vsude byt certifikaty od Odina (+Soitroni jsou take trustovane). 


# Campaigns

## Preview Outbound

### General Configuration

- Navigate to **Uccx Administration** (i.e. https://uccx125su1.2ring.cz/appadmin/main)
- Navigate to **Subsystems** -> **Outbound** -> **General**
- Modify the following (if needed):
  - **Start Time**
  - **End Time**
  - **Outbound Call Timeout**
- Select a CSQ from the list on the right
- Change the **"% of Logged in Agents for Outbound"** value (if needed)
  - **Note:** If you use the default value of 10% and you are the only one logged in, you will never get a campaign call
  - **Note:** The selected value resets to default everytime you select a different CSQ
  - **Note:** The value cannot be changed once the CSQ is assigned, you have to unassign it first
- Click the left pointing triangle to add the CSQ
- Repeat the last three steps for other CSQs (if necessary)
- Click **Update**

Example configuration:
[[/.attachments/image-7494e30e-7d62-43a0-bbf4-83729ba08f48.png|image.png]]

***

### Campaign Configuration

- Navigate to **Uccx Administration** (i.e. https://uccx125su1.2ring.cz/appadmin/main)
- Navigate to **Subsystems** -> **Outbound** -> **Campaigns**
- Click **Add New**
- Set **Campaign Type** to **Agent Based**
- Set **Dialer Type** to **Direct Preview**
- Click **Next**
- Fill out **Campaign Name**
- Modify the following (if needed):
  - **Description**
  - **Start Time**
  - **End Time**
- Assign CSQs available for this campaign
  - **Note:** The list of **Available CSQs** is what is configured in the **General Configuration**
- Click **Add**

**Note:** Do **NOT** enable the campaign yet

Example configuration:
[[/.attachments/image-cf883376-09f4-46f7-b3d5-adc1071c43be.png|image.png]]

#### Import Campaign Contacts

- Navigate to **Uccx Administration** (i.e. https://uccx125su1.2ring.cz/appadmin/main)
- Navigate to **Subsystems** -> **Outbound** -> **Campaigns**
- Select a campaign
- Click **Import Contacts**
- Select a file containing the contacts
  - Note: The file must be a comma-separated list of values
  - Note: The file extension must be **.csv** or **.txt**
- Set the order of Field Names
- Click **Import**
- Close the popup
- Set **Enabled** to **Yes**
- Click **Save**

**Note:** When re-importing contacts, you have to first set **Enabled** to **No**, click **Save**, go back to the configuration, click **Delete All Contacts** and then you can **Import Contacts**

Example of contacts file:
```
Jirka,Jabber,263
Jirka,CIPC,63
```

Example of import configuration:
[[/.attachments/image-b195ea15-e890-4283-bc7a-97d7fcdf1990.png|image.png]]

Example of successful import:
[[/.attachments/image-1ee2c393-e98d-4728-b9fc-346f9ae933f7.png|image.png]]