# NGROK

1. download here https://ngrok.com/download  
2. extract  
3. open command line and go to folder, where you extracted ngrok  
4. sign up here https://dashboard.ngrok.com/  
5. verify email  
6. go to https://dashboard.ngrok.com/get-started/your-authtoken  
7. run `ngrok authtoken YOUR_AUTHTOKEN`  
8. run `ngrok http --host-header=rewrite https://YOUR_DOMAIN/`  
example: `ngrok http --host-header=rewrite https://dlbmullerm.soitron.as/`  
9. done :-)   