1. a potom tu mas este postup ako vygenerujes spravny certifikat pre IIS:
Enroll SSL certificate and use it on the Default Web Site
- In the Search programs and files box, type mmc.exe, and press ENTER.
- On the File menu, click Add/Remove Snap-in.
- In the list of available snap-ins, click Certificates, and then click Add.
- Click Computer account, and click Next.
- Click Local computer, and click Finish.
- Click OK.
- In the console tree, double-click Certificates (Local Computer), and then double-click Personal.
- Right-click Personal, point to All Tasks, and then click Request New Certificate to start the Certificate Enrollment wizard.
- Click Next. Click Next.
- Select the Web Server template. Click the warning icon below More information is required to enroll for this certificate. Click here to configure these settings.
- In the Subject name area under Type, click Common Name.
- In the Subject name area under Value, enter the fully qualified domain name of the server (e.g. dbasivakp.soitron.as), and then click Add.
- In the Alternative name area under Type, click DNS.
- In the Alternative name area under Value, enter the fully qualified domain name of the server, and then click Add.
- Under private key -> key options -> make private key exportable
- OK, Enroll, Finish.
- Assign this certificate to the Default Web Site HTTPS binding. (IIS -> Sites -> Default web site -> bindings(in action panel on the right) -> add… -> https port 443 -> select ssl certificate)