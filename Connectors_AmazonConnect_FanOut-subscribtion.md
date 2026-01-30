- To get data we use GetRecords request. It has [limitations](https://docs.aws.amazon.com/streams/latest/dev/service-sizes-and-limits.html#kds-api-limits-data):
[[/.attachments/image-6f2ba35a-2310-47ef-9df1-93d96c90a5cd.png|image.png]]

- So we switch to SubscribeToShard request. **Price info [here](https://aws.amazon.com/kinesis/data-streams/pricing/?nc=sn&loc=3#Pricing_by_Region)**. This request is only available for enchanced fan-out consumers.
<IMG  src="https://devops.2ring.com/2Ring/7d8860b8-b595-44e5-8f7b-556599736291/_apis/wit/attachments/6a0242b3-95c3-489e-8648-7447d67006bb?fileName=image.png"/>

- [Differences](https://docs.aws.amazon.com/streams/latest/dev/enhanced-consumers.html#enhanced-consumers-differences):
[[/.attachments/image-52fa0f3f-3438-4521-9ba8-6f19c211d8b7.png|image.png]]

- How it works:
https://docs.aws.amazon.com/streams/latest/dev/enhanced-consumers.html
<IMG  src="https://docs.aws.amazon.com/images/streams/latest/dev/images/enhanced_fan-out.png"  alt="Workflow diagram showing enhanced fan-out architecture with two shards and two consumers. Each of the two consumers is using enhanced fan-out to receive data from both shards of the stream."/>





