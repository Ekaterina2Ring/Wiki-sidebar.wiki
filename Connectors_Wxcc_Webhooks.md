Source: https://developer.webex-cx.com/documentation/guides/using-webhooks

Key Points:
- Neni garance, ze webhooky prijdou in-order
- Je teoreticky mozne, ze jeden event prijde vicekrat
- Na vytvoreni subscription je treba user s Administrator role
  `To use the Subscription APIs, the user may be an organization admin, or a partner/delegated admin configuring on behalf of an organization. Additionally, the token must have the cjp:config_write scope.`
  Note: Na Register Subscription, Delete Subscription a Update Subscription je treba `cjp:config_write`
  Note: Na List Event Types, List Subscriptions a Get Subscription je treba `cjp:config_read` 
- Destination URL requirements:
  `Must be HTTPS on an IANA-listed top-level domain name (e.g. .com) with a path (at least /). No query parameters, userinfo, non-443 ports, or fragments allowed. We do not treat this field as sensitive data, so do not use secrets in this URL such as tokens or API keys.`
- System (Webex) muze flagnout subscription jako inactive v pripade 'erroru'
- Existuje nespecifikovany limit na pocet subscriptions, ktery organizace muze mit (neni specifikovano, jestli se do toho pocitaji aj inactive subscriptions)
- Vytvoreni nebo update (cekal bych aj delete, ale neni psano) subscription muze mit az 5min delay nez se to projevi
- Pro https bude treba validni cert - cekam, ze webex mu bude muset trustovat => musi byt issued nejakou public certifikacni authoritou
  `The request will be made only over HTTPS with a valid certificate using TLSv1.2. Self-signed certificates will not work.`
- Webhooky budou prichazet z dynamic IP
- Pokud se pri subscribu vyplni 'secret' parameter, tak webhooky obsahuji 'X-WebexCC-Signature' header, jehoz hodnota se pak da pouzit k verifikaci, ze to prislo z webexu
  `When a Subscription is registered, a secret may be provided. Providing a secret causes our system to include the X-WebexCC-Signature header in webhooks. To verify a webhook, you must supply the unmodified request body and Subscription's secret to the HMAC-SHA256 algorithm, then compare the hex-encoded output with the header's value. If they match, then the webhook is valid. Note that this system relies on the provided secret field being confidential.`
- Response na webhook musi byt 2XX, jinak je to brano jako failure (a predpokladam, ze subscription se da inactive) + reponse musi prijit do 5sec