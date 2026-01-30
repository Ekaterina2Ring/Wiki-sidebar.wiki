## Task Flow 
The following task flow describes task behavior in our lab. It's possible it can differ based on Wxcc configuration, i.e. the behavior can be different for customers.

[[/.attachments/image-fb6289f0-604e-415f-8f99-5b901b5e7aef.png|image.png]]
** chat only: 
- If a conversation has been closed on the customer side while the task was `Queued`, then the task will be Ended in a short period of time (few seconds).
- If a task has been `Offered` to an Agent and the Agent didn't Accept the task in a timely manner (RONA), then the task will be `Queued` until it is `Offered` to an Agent again (no matter if the conversation was closed on the customer side or not).