Subscription Manager is an internal-only tool, which provides a simple GUI to:
- View current and maximum subscription count for an organization
- View a list of current subscriptions and their details
- Remove a current subscription

Note:
It does not provide the ability to register or update subscriptions.

Note:
The API endpoint used can be changed in appsettings.json. Default is `https://api.wxcc-eu2.cisco.com/v1/subscriptions`

How to use:
- Run Wxcc.SubscriptionManager.exe
- Fill out the Access Token (like you would for a manual request) and click `Continue`
[[/.attachments/obrazek-b8dc623c-492a-407e-81b3-8829ad5108bc.png|obrazek.png]]
- After a successful response to the API, the following will be displayed:
  1. Current and maximum subscription count for the organization
  2. List of current subscriptions and their details
     - Name - Name of the subscription
     - Destination - Url to which Webhook events are posted
     - Events - Comma-separated list of Webhook events the subscription is subscribed to
     - Status - Whether the subscription is active or not
  3. Action to remove the subscription
  4. Action to refresh the view (makes a new request to the API)

[[/.attachments/image-475b7b1e-082f-4341-be5d-98cdeedf7446.png|image.png]]