# GIT SSH
###Generating rsa keys
- check if you have keys in `~/.ssh/` directory if yes go to step **Add public key to devops** otherwise continue
- generate them with command `ssh-keygen`

```
Generating public/private rsa key pair.
Enter file in which to save the key (C:\Users\username/.ssh/id_rsa):
```
- press enter
- enter passphrase

```
Enter passphrase (empty for no passphrase):
Enter same passphrase again:
```
- files and fingerprint are generate

```
Your identification has been saved in C:\Users\username/.ssh/id_rsa.
Your public key has been saved in C:\Users\username/.ssh/id_rsa.pub.
The key fingerprint is:
SHA256:FHK6WjcUkcfQjdorarzlak1Ob/x7AmqQmmx5ryYYV+8 username@LOCAL-HOSTNAME
The key's randomart image is:
+---[RSA 3072]----+
|      . ** o     |
|       +.o= .    |
|      . o+       |
|      .+. .      |
|     .ooS  .     |
|  . .oo.=.o      |
|   =.= O.= .     |
|  . B BoE + . .  |
|   . *+*o. .o+   |
+----[SHA256]-----+
```
###Add public key to devops

- go to security 
[[/.attachments/image-73877ee4-cd58-4f86-8312-ea5a35f112ac.png|image.png]]
- ssh public keys
[[/.attachments/image-88842b95-9e0f-40b2-8dc2-1b661b201fa0.png|image.png]]
- then click add
- choose name and copy content of public key to public data 
  - you can use `cat id_rsa.pub` in `~/.ssh/` directory to show content
- save
- to test it type `ssh -T git@devops.2ring.com`

- If this was the first time connecting you should receive the following output:

```
The authenticity of host 'ssh.dev.azure.com (<IP>)' can't be established.
RSA key fingerprint is SHA256:ohD8VZEXGWo6Ez8GSEJQ9WpafgLFsOfLOtGGQCQo6Og.
This key is not known by any other names
Are you sure you want to continue connecting (yes/no/[fingerprint])?
```
- Compare the given fingerprint with the fingerprints offered on the aforementioned settings page. Proceed only if they match!
[[/.attachments/image-db4960ce-d159-4706-85c7-2a562c127f21.png|image.png]]

- If everything is configured correctly the output should look like this:

```
remote: Shell access is not supported.
```

More details are here https://learn.microsoft.com/en-us/azure/devops/repos/git/use-ssh-keys-to-authenticate?view=azure-devops