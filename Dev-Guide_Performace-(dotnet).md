# Dev-Guide_Performace (dotnet)

## Navigation


Debug memory  
https://learn.microsoft.com/en-us/dotnet/core/diagnostics/debug-memory-leak  

Install tool:  
`dotnet tool install --global dotnet-counters`  

Show dotnet programs:  
`dotnet-counters ps`  

Start monitoring  
`dotnet-counters monitor --refresh-interval 1 -p [id]`  