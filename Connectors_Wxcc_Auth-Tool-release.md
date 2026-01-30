# Auth Tool - build
- run create_package for Wxcc - Auth Tool in buildsdk code workspace
- corresponding zip package will be in `..DWConnectors\Build\Sdk\WxccAuth`

OR

- navigate through terminal to the corresponding folder
- run command:
`dotnet publish Wxcc.Auth.csproj -c Release -p:PublishProfile=FolderProfile -p:PublishSingleFile=true --runtime win-x64 --self-contained false`

Example:
[[/.attachments/image-1d44573f-5a58-431f-935e-785fcf39c728.png|image.png]]
- navigate through File Explorer to the corresponding folder
`..\Tools\Wxcc.Auth\bin\Release\net6.0-windows\win-x64\publish`
- make a zip file of the contents of this folder

# Developers Auth Tool (different ClientID/ClientSecret)
On magni:
- without Dev Client Id and Client Secret
C:\2Ring\Dev\WxccAuthTool

- with Dev Client Id and Client Secret
C:\2Ring\Dev\WxccAuthTool-DevClientId
[[/.attachments/image-60d8b768-5b25-4683-ac0a-6109df748875.png|image.png]]