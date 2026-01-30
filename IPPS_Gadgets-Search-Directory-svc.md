[[_TOC_]]

# Test function
Postman Requests (Basic Authorization):
```
GET http://172.23.235.197/2Ring/IPPS_Services/Directory.svc/Contacts
```
With OData Filter
```
http://172.23.235.197/2Ring/IPPS_Services/Directory.svc/Contacts?$filter=Name eq 'Adam'
```

Note: 
Replace `http://172.23.235.197/2Ring` with real PATH
[[/.attachments/image-4b0e51a8-b772-41e7-8f56-df2b474b5c1d.png|image.png]]

Response (example)
[[/.attachments/image-26e2e146-10ca-49de-b0a4-2579a06a688b.png|image.png]]

# Resources
- virtual Windows Server 2019 + MS SQL 2019

|dir_number count|Response time (average)|Win Server consumed memory (GB)| IIS consumed memeory (MB)|
|--|--|--|--|
| 34268 | 1 s    | 3.5 | 500-600 |
| 39410 | 1.3 s   | 3.5 | 500-600 |
| 17    |< 100 ms| 3   | 70 |



