# Questions

- We use **agent:login** and **agent:logout** to decide whether to fetch new information from agent sessions (due to licensing).
- What is meant by "Reserved - System State" (ringing?)
- What is "EngagedOther"?
- From the API (during synchronization), what data will be coming? Will it be everything as before, or only the “new” states?
- How will task events be adjusted?
    - They don’t include agentId, see screenshot.
    - How do we recognize **RONA**? Currently, we get **task:connect**, then agent events, and then **task:connect** again (without any relation to the agent).
    - Other scenarios?
- Will those events always be sent on change? Or is it necessary to remember the state, so there’s something to fall back on, e.g., with hold-done?

[[/.attachments/image-b9d97ad7-20bb-43e5-bd5f-bd43a64401a5.png|image.png]]

# Proposal
[[/.attachments/image-d8f472fd-d131-4567-8f9d-c46afb8bce7c.png|image.png]]