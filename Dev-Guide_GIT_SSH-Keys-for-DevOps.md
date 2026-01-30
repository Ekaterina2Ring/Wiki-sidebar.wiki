# Introduction
SSH Keys are needed in order to access DevOps over SSH for example.  

## Generate SSH Keys
Open **Windows PowerShell** as **Administrator**  
Type in the following commands:  
```
ssh-keygen
```
Follow the prompts  
<font color='green'># Location should be C:\Users\your_username/.ssh/id_rsa</font>  
<font color='green'># Do not create a passphrase</font>  

## Upload SSH Keys to TFS
Login to [**DevOps**](https://devops.2ring.com/2Ring/)  
Click on your profile picture in the top right  
Go to **Security** -> **SSH public keys**  
Click **Add**  
Fill out **Description**  
Copy-paste contents of **id_rsa.pub** (everything) into **Key Data**  
Click **Save**  

## Troubleshooting
If you get prompted with the following in VS:  

[[/.attachments/image-8dc3d964-1a18-472e-a3a4-084214727d9f.png|image.png]]  

Type in `yes` and hit OK.  

### Git Debug
You can use these environment variables to get debug information (at least when using ssh).  

[[/.attachments/image-5be6321b-e7b0-440c-8e15-d33129c7ad9e.png|image.png]]