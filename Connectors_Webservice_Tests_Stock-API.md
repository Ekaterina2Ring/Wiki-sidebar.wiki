[[/.attachments/image-f8707bb7-da9b-4b36-8367-5cc35f710896.png|image.png]]
when json metadata is:

Change: 
```
{"data": {
  "path": "d", 
  "value": {
    "inputType": "number",
    "inputFormat": "double",
    "outputFormat": "P1"
    }
  }
}
```

CurrentPrice is:
```
{"data": {
  "path": "c",
  "value": {
    "inputType": "numeric",
    "inputFormat": "double",
    "outputFormat": "C2"
  }
  }}
```

response example:

```
{
    "c": 231.59,
    "d": -1.19, //currency change, tries to parse as a boolean, since it's "1"
    "dp": -0.5112, //0,5% - how to parse correctly?
    "h": 234.28,
    "l": 229.335,
    "o": 234,
    "pc": 232.78,
    "t": 1755288000
}
```