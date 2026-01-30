#Manual Request

Background na telefonu se da nastavit nasledujicim requestem:

**Type:** POST
**URL:** http://*phone_ip*/CGI/Execute
**Headers:**
- Content-Type: text/xml
- Authorization: Basic *username:password*

**Body:**
```xml
XML=
<setBackground>
  <background>
    <image>http://192.168.254.191/lewd_3.png</image>
    <icon>http://192.168.254.191/lewd_3_icon.png</icon>
  </background>
</setBackground>
```

Example Request:
[[/.attachments/image-615394d3-96c8-481e-b161-354106c6afe3.png|image.png]]
[[/.attachments/image-f9d790b5-d83d-4411-9a7c-1377f11f9733.png|image.png]]
[[/.attachments/image-d4572817-243e-444e-a6c2-2db0a396088d.png|image.png]]

Example Response:
[[/.attachments/image-faf03de6-f529-40cd-934b-3ca470d58540.png|image.png]]

Note:
- Telefon musi mit Phone Personalization enabled (CUCM Device Config)
- Telefon musi mit Web Access enabled (CUCM Device Config)
- Telefon musi trustovat CUCM certifikatu (uzivatel se overuje vuci CUCM pres https)
- Telefon musi mit pristup na adresu, kde se nachazeji obrazky a trustovat certifikatu (pokud je pouzite https)
- Uzivatel pouzity pro Authorization musi mit pod spravou telefon a CTI role
- <image> a <icon> musi mit pixel perfect velikost (e.g. 640x480 a 123x111 pro 8961, 9951 a 9971 - https://www.cisco.com/c/en/us/td/docs/voice_ip_comm/cuipph/9971_9951_8961/10_0/english/adminguide/P567_BK_A27DADFD_00_adminguide-8961-9951-9971-10_0/P567_BK_A27DADFD_00_adminguide-8961-9951-9971-10_0_chapter_01100.html#CUIP_RF_CEDFDBA1_00)
- Funguji jak PNG, tak JPG obrazky (alespon na 9951 a 8961)

# 8961 Issue

Problem s 8961 byl ten, ze **Domain Name** melo hodnotu **wr**, misto **2ring.cz**. To pak zpusobilo to, ze **CUCM Server1** nebyl aktivni a pridal se **CUCM Server2** s hodnotou **192.168.254.40** a kdyz se checkovalo, jestli user ma prava na telefon, tak se request delal na https://192.168.254.40/... coz pak vyhodilo SSL / TLS chybu, pac certificate je invalid pro IP.

[[/.attachments/image-359f459f-68ef-423b-a5bf-bc4328a33fb1.png|image.png]]

# HTTPS Issue:

Pokud se pouzije HTTPS v adrese obrazku, tak je nutne, aby cely certificate chain (pouze root nestaci), byl uploadnuty v CUCM tomcat-trust storu, jinak prijde nasledujici odpoved:

[[/.attachments/image-8445ac14-344c-4417-bcdf-062fbf2c7167.png|image.png]]

Phone Log:

[[/.attachments/image-f8019980-1b98-4c96-af6e-1ec9b8e7628a.png|image.png]]

Success:

[[/.attachments/image-c896b179-2369-489d-9f29-63ba7ebbad5e.png|image.png]]