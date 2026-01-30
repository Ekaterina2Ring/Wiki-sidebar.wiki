Transformation rules serve as a way to modify a phone number before dialing from SalesForce (Outbound rules) or before searching for it in the SalesForce database (Outbound (for manually dialed numbers, e.g. from Jabber) and Inbound rules).

Syntax:
```
/RegExp/replacement_string/

/(.*)/+$1/
/[^\d]//
````
RegExp - Regular expression, that will be used to search the string (phone number)
replacement_string - String, that will be used to replace what the RegExp found

Each rule must start and end with a single forward slash '/'. RegExp and the replacement string must be separated by a single forward slash '/'. You cannot use any forward slashes '/' as part of the RegExp or replacement string.

If the RegExp is not a valid regular expression, the rule will be ignored when parsing. If the rule is missing any of the three required forward slashes (start, end and between RegExp and the replacement string) or is empty, it will be ignored when parsing. If the rule has more than three forward slashes, it will be ignored when parsing.

All transformation rules are applied and in order, e.g. when making a call from SalesForce, the phone number will be transformed by Outbound Calls - Transformation Rules\Transformation Rule 1, the result of which will than be transformed by Outbound Calls - Transformation Rules\Transformation Rule 2, the result of which will than be transformed by Outbound Calls - Transformation Rules\Transformation Rule 3, the result of which will than be send to the 2Ring Power Tool as a number to make a call to.

The replacement is done using JavaScript String.prototype.replace() - https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/String/replace

Note:
Some special characters seem to be ignored by default when searching in SalesForce, e.g. when searching for phone number '63', SalesForce will return numbers +63 or +(6)3 as well as 63 as matches.