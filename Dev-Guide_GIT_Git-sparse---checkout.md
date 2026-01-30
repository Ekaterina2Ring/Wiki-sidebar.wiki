https://www.geeksforgeeks.org/how-to-clone-only-a-subdirectory-of-a-git-repository/

https://git-scm.com/docs/git-sparse-checkout

Example on IPPS / TapiReporting
```
PS C:\Projects> git clone --no-checkout https://devops.2ring.com/2Ring/%21ProductBacklog-LBC/_git/Ipps
Cloning into 'Ipps'...
remote: Azure Repos
remote: Found 8008 objects to send. (136 ms)
Receiving objects: 100% (8008/8008), 123.01 MiB | 2.27 MiB/s, done.
Resolving deltas: 100% (4979/4979), done.
PS C:\Projects> cd .\Ipps\
PS C:\Projects\Ipps> git sparse-checkout init
PS C:\Projects\Ipps> git sparse-checkout set Cisco\TAPIReporting
PS C:\Projects\Ipps> git checkout dw_connector
Already on 'dw_connector'
Your branch is up to date with 'origin/dw_connector'.
PS C:\Projects\Ipps> git sparse-checkout list
Cisco/TAPIReporting
PS C:\Projects\Ipps> git sparse-checkout add Lib
PS C:\Projects\Ipps> git sparse-checkout list
Cisco/TAPIReporting
Lib
PS C:\Projects\Ipps> git sparse-checkout add wix
PS C:\Projects\Ipps>

```