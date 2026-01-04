# EventUpdateDto


## Properties

Name | Type | Description | Notes
------------ | ------------- | ------------- | -------------
**title** | **string** |  | [optional] [default to undefined]
**eventDescription** | **string** |  | [optional] [default to undefined]
**startTime** | **string** |  | [optional] [default to undefined]
**endTime** | **string** |  | [optional] [default to undefined]
**eventType** | **string** |  | [optional] [default to undefined]
**locationOrLink** | **string** |  | [optional] [default to undefined]
**participantCounts** | [**ParticipantCountsDto**](ParticipantCountsDto.md) |  | [optional] [default to undefined]

## Example

```typescript
import { EventUpdateDto } from './api';

const instance: EventUpdateDto = {
    title,
    eventDescription,
    startTime,
    endTime,
    eventType,
    locationOrLink,
    participantCounts,
};
```

[[Back to Model list]](../README.md#documentation-for-models) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to README]](../README.md)
