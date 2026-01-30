# Set environment variable with certificates
1. open file
```
sudo nano ~/.bashrc
```
2. add to the end
```
export MOUNTS_PATH=/home/dita/etc
```
3. close and save file

4. add to the current session (run in terminal)
```
export MOUNTS_PATH=/home/dita/etc
```


# Generate certificate
### create certificates on `etc` directory
```
# interactive
openssl req -x509 -newkey rsa:4096 -keyout key.pem -out cert.pem -sha256 -days 3650 -nodes

# non-interactive and 10 years expiration
openssl req -x509 -newkey rsa:4096 -keyout key.pem -out cert.pem -sha256 -days 3650 -nodes -subj "/C=XX/ST=StateName/L=CityName/O=CompanyName/OU=CompanySectionName/CN=CommonNameOrHostname"
```
### copy certificate to files used by WHL
```
cp cert.pem tls.crt
cp key.pem tls.key
```

# NGROK
Install by documentation
Run
```
ngrok http --domain=still-shepherd-grand.ngrok-free.app 5000
```

# Environment variables
https://tecadmin.net/setting-up-environment-variables-on-ubuntu/



