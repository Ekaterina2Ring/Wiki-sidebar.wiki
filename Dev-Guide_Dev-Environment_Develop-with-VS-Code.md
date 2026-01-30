[For testing use this branch](https://devops.2ring.com/2Ring/!ProductBacklog-LBC/_git/DWConnectors?version=GBVsCodeDevelopment%2Fsetup_workspace)  
# Connectors in VS Code
Guide how to work with connectors solutions in VS Code  
## Requirements

 - VS Code [Visual Studio Code - Code Editing. Redefined](https://code.visualstudio.com/)
 - .NET SDK [Download .NET (Linux, macOS, and Windows) (microsoft.com)](https://dotnet.microsoft.com/en-us/download)

### Extensions in VS Code
 - C#
 - C# Dev Kit
 - IntelliCode for C# Dev Kit
 - SQL Database Projects

## Tour de VS Code
- checkout to branch `VsCodeDevelopment/setup_workspace`  

- open workspace `ConnectorsSdk.code-workspace` located in `C:\TFS\DWConnectors\Workspaces`  
-  in the explorer on the left panel you should see `Solution Explorer`  
[[/.attachments/image-d8c21713-597a-4779-9da6-4bf32c48460c.png|image.png]]
	- if not press Ctrl+Shift+P and type .NET: Open Solution  


- if you click on Testing you should see Testing projects and you can run tests    
[[/.attachments/image-77d84cfb-a56b-42f8-a457-70d6e321f64e.png|image.png]]  

- if you click on Database Projects you should see Database Projects  
[[/.attachments/image-d328d95a-77f9-453e-b517-0cd71f2f7045.png|image.png]]  

## Run and Debug
On the panel on the left side click Run and Debug, click on drop down and select C# then select project and click on green play button or press F5 to debug or Ctrl + F5 to run without debug  
[[/.attachments/image-dd33840b-6619-4ff7-a73b-1c9ee441b4b3.png|image.png]]


