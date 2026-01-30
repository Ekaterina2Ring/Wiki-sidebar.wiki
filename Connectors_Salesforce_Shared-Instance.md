[[_TOC_]]

# Instance
|  |  |
|--|--|
| URL | https://tworing-dev-ed.develop.my.salesforce.com/ |
| Client Id | 3MVG9k02hQhyUgQDL9OAsYW.urLa1IXjG8mq19oTzpqLkvXXbxn4xb6H8iyQ7lugXlMtO_.N_7pAnMMux9kIo |
| Client Secret | 019406E16C1ADA83F1EA23BC22EDEB1CF475929D7DE376208F250F1EEC7A1560 |
| Certificate | ↓↓↓ |
```
-----BEGIN PRIVATE KEY-----
MIIEvQIBADANBgkqhkiG9w0BAQEFAASCBKcwggSjAgEAAoIBAQCmRpV5j8P+XDsG
Hgum0TiHf9OV4qDfXjRCPggRH6OIEiDZ8NEreHWnOKntzjfb3qakxwIKB/edy+Z/
xid6yiE9u97GisvBX0V1OEyMh3mogFjVXPjhQRT0YZMWyz3gBN7f3IZX6sTYTDyj
2CLKBdNyOuUdyt7SE8U1kLHXvBC1ZH2OIsike5ENRR0M0d2Rvc6KGdQsSGjXLJCq
uW7lNsrjcoc3Cc/2YKjMZ2lfjzi74SHeeJwNUyda4dNJD0tzZeA9Z0Nml/wnc1uB
P+o15U/Me2UMaIeVqR7EFzPwmnkispCCsrcr6Zz0UkubZ8DQVEFM2x2bFZ5f+oGs
0SgZrta7AgMBAAECggEASkTy1SZzG/VkY9odyDhhsJxXDPb6dmskmoYMomFocQnv
5IkdVPZsTvIPbOoUpz/vXWCKt6JRZwlBfscqsT0B1gpJepNaaZg9dRtdjdOhcrNJ
epwZirvAOVwwEBleHObwCjv9Qd3aaOa8m06aU3SAuuA1oLYSCvHLv55O4ZbeO7bb
px3hmcCqfLX3N4DH8t3QcOP6HoXzUBrVCn0W3xNP9oLCgwKoEMnWY/rF1dLpjXZH
ssAmKRllvLvKlBDYQD6BrmVCj4+mxkHkt0BVi3+h4mR42ID5+lnIRVzC4hP0vxl6
S3Su8VE1tqxFWv3bUZu1+FPI4Ny0CJ08Ytmj2JTSoQKBgQDXWP22AscNMERVKTT7
xlUUZR2RrGz3kJioB7fHy7NXeM1x6WrgOKYH8rzcvmtda7dYXsWrMPEg+L1nahIZ
krhkfZXPuIqf0YLuyM/Kkmh6X969JRvYniNaO2D5drTx4/YBTQgTjkpBhILFvql9
dhFgyQK5eVf2c6ZWMmKFCOZvkQKBgQDFqh3i+2BvodidTelWfpEKQyudgcoO70x+
YQf0dXNnKEMTK98VEhzlsc3LWp7Yw9aXkCit2AFh6zp06jbZfRACFgnHzVdDkeZK
Btj46Ea7buHxRsXqL9pUNWm2yF6FQCs37rmmuGPxDTv0g4Wv8njkNIclWAs39G7r
7Po0ioCTiwKBgQC+3iJpe0a/+sLmFFLgwWZRYFn37rLaLjAP5l9O185KPkkhqLhQ
qgUG0G/y21fAAqQL0Fw1InjmN3FwwoPuZKvIbcMlzDQZ+RGq4RPDQUcXB/gc/1IS
Cf/djvmhwkQYjWtStdrtslVAgtmBuT7yc35toVwn1lRPnSuWBKxrq3rK8QKBgH6Y
w+d6RHt61vd4zPd+vHosJyUL2VPTY9SVZLjm+HCbUspWkNw365YZWMrjUVVXqHsN
81/UNp52P8xdrZ+B/9y2LLFxDHDUYwAKfrB8Y8Dr9X3IbD3fRCAmzXwpvI/vVz7N
gM4MzsW2Si4Chn739wGBuwTp7NV7kgc8kctQ4aSdAoGAMLUCYpeqA98un3hui6Yx
6jYaJoHtRgfBuHLJsgqZqYln6Jgovwau7relY3ROPJS1g68W0MaAFBkhQyU8P8wd
97DEdTQYY5/BSgQiRcN20trpGIWUCPnuhq4ZffKO6ywvVgVWnG2uek5eit/a32qq
zkGeeAKi5BHBK8TReHU5v4w=
-----END PRIVATE KEY-----
```

# Users
Note: Protoze standard dev instance ma pouze 2 Salesforce licences, tak jsou vytvoreny pouze 2 Users.
| Username | Password  | Profile | Role | Public Group |
|--|--|--|--|--|
| tworing.admin@2ring.dev | TwoRing123- | System Administrator | CEO | Administrators |
| tworing.user@2ring.dev | TwoRing12345- | Standard User | Customer Support, International | Users |

# Service Resources
Note: Service Resource se musel vytvorit pro 'User TwoRing', jinak se nemapoval na ostatni objects, takze to mozna neni tak optional, jak se puvodne myslelo. 'Admin TwoRing' fungovalo spravne, takze mozna souvisi s permissions.
| Name | User | Type |
|--|--|--|
| Admin TwoRing | Admin TwoRing | Agent |
| User TwoRing | User TwoRing | Agent |

# Queues
Note: Vsichni Users jsou ve vsech Queues, pouze se lisi zpusob, jak jsou namapovany.
| Name | Supported Objects | Routing Configuration | Queue Member Type | Queue Members |
|--|--|--|--|--|
| Queue All (Percentage) | Case; Incident; Lead; Work Order | Routing Configuration (Percentage) | Users | Admin TwoRing; User TwoRing |
| Queue All (Unit) | Case; Incident; Lead; Work Order | Routing Configuration (Unit) | Users | Admin TwoRing; User TwoRing |
| Queue Case (Percentage) | Case | Routing Configuration (Percentage) | Role | CEO; Customer Support, International |
| Queue Case (Unit) | Case | Routing Configuration (Unit) | Role | CEO; Customer Support, International |
| Queue Incident (Percentage) | Incident | Routing Configuration (Percentage) | Role and Internal Subordinates | CEO |
| Queue Incident (Unit) | Incident | Routing Configuration (Unit) | Role and Internal Subordinates | CEO |
| Queue Lead (Percentage) | Lead | Routing Configuration (Percentage) | Public Group | Administrators; Users |
| Queue Lead (Unit) | Lead | Routing Configuration (Unit) | Public Group | Administrators; Users |
| Queue WorkOrder (Unit) | Work Order | Routing Configuration (Unit) | Users | Admin TwoRing |

# Presence Configurations
Note: Vsichni Users jsou v Basic Presence Configuration, pouze se lisi zpusob, jak jsou namapovany.
| Name | Capacity | Decline Reasons | Users | Profiles |
|--|--|--|--|--|
| Basic Presence Configuration | 5 | CBA; Coffee | Admin TwoRing | Standard User |

# Presence Statuses
| Name | Type | Service Channels | Profiles |
|--|--|--|--|
| Available (All) | Online | Case Channel; Incident Channel; Lead Channel; WorkOrder Channel | Standard User; System Administrator |
| Available (Case) | Online | Case Channel | Standard User; System Administrator |
| Available (Incident) | Online | Incident Channel | Standard User; System Administrator |
| Available (Lead) | Online | Lead Channel | Standard User; System Administrator |
| Available (WorkOrder) | Online | WorkOrder Channel | Standard User; System Administrator |
| Idle | Busy | N/A | Standard User; System Administrator |

# Service Channels
Note: Vsechny Service Channels jsou Status-based (protoze Tab-based mi neroutoval).
| Name | Object | Interruptible | Capacity Model | Status Field | Values (In-Progress) | Values (Paused) | Values (Completed) |
|--|--|--|--|--|--|--|--|
| Case Channel | Case | False | Status-based | Status | New; Working; Escalated | Paused | Closed |
| Incident Channel | Incident | False | Status-based | Status | New; In Progress; Problem Created | Open | Resolved; Completed; Closed |
| Lead Channel | Lead | True | Status-based | Status | Open - Not Contacted; Working - Contacted | N/A | Closed - Converted; Closed - Not Converted |
| WorkOrder Channel | Work Order | True | Status-based | Status | New; In Progress | On Hold | Completed; Closed; Cannot Complete; Canceled |

# Routing Configurations
Note: Percentage config pouzivaji 'Percentage' Queues a Unit config pouzivaji 'Unit' Queues.
| Name | Capacity (In-Progress) | Capacity (Paused) |
|--|--|--|
| Routing Configuration (Percentage) | 20% | 10% |
| Routing Configuration (Unit) | 2.0 | 1.0 |





