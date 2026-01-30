## Search with/without diacritics
Bad function  
```
ALTER FUNCTION [dbo].[GetStringWithoutAccent] 
(
    @Input NVARCHAR(1024)
)
RETURNS NVARCHAR(1024)
AS
BEGIN
	RETURN (SELECT CONVERT(VARCHAR(1024),@Input) COLLATE SQL_Latin1_General_CP1_CI_AI)
END
```
Correct is  
```
RETURN (SELECT convert(varchar(1024),@Input) collate Cyrillic_General_CI_AI)
```  