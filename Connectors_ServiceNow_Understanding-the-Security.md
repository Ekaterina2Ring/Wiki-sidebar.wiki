[[/.attachments/service_now_acl%20(1|service_now_acl (1).png]]-b996a812-4b1b-400d-a9b5-05598b976dad.png)

Note:

- REST ACL (Can the user call the API?)
In a scoped app, we need to create an ACL and add this ACL to the API endpoints.
- Table ACL (Can the user access data?)
When called through a script, we must use secure methods like `GlideRecordSecure` to enforce ACL checks; otherwise, it is called under system access.
- Cross-Scope Privilege (Can the app access that table/object?)

---
Katka nasla pekne videa pro vysvetleni:
[Access controls](https://www.youtube.com/watch?v=vpRf5eRc8ZI&list=PLrhqGp3sUzhvrPxGcTawhMl6v49ACCTlG&index=14)
[Enforcing Tables ACLs](https://www.youtube.com/watch?v=PsYn82ExutY&list=PLrhqGp3sUzhvrPxGcTawhMl6v49ACCTlG&index=15)

---
Good practices and Error handling
[Scripted REST APIs good practices](https://www.servicenow.com/docs/bundle/yokohama-api-reference/page/app-store/good_practices/scripted-rest/concept/scripted-rest-good-practices.html)