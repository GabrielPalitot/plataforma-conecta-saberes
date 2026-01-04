# EventCreateDto


## Properties

Name | Type | Description | Notes
------------ | ------------- | ------------- | -------------
**title** | **string** |  | [default to undefined]
**spaceId** | **string** |  | [default to undefined]
**eventDescription** | **string** |  | [optional] [default to undefined]
**startTime** | **string** |  | [default to undefined]
**endTime** | **string** |  | [default to undefined]
**eventType** | **string** |  | [default to undefined]
**locationOrLink** | **string** |  | [optional] [default to undefined]
**participantCounts** | [**ParticipantCountsDto**](ParticipantCountsDto.md) |  | [optional] [default to undefined]
**notifyMembers** | **boolean** | notify members? | [optional] [default to undefined]

## Example

```typescript
import { EventCreateDto } from './api';

const instance: EventCreateDto = {
    title,
    spaceId,
    eventDescription,
    startTime,
    endTime,
    eventType,
    locationOrLink,
    participantCounts,
    notifyMembers,
};
```

[[Back to Model list]](../README.md#documentation-for-models) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to README]](../README.md)
