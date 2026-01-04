# EventResponseDto


## Properties

Name | Type | Description | Notes
------------ | ------------- | ------------- | -------------
**id** | **string** |  | [default to undefined]
**title** | **string** |  | [default to undefined]
**spaceId** | **string** |  | [default to undefined]
**eventDescription** | **string** |  | [optional] [default to undefined]
**startTime** | **string** |  | [default to undefined]
**endTime** | **string** |  | [default to undefined]
**eventType** | **string** |  | [default to undefined]
**locationOrLink** | **string** |  | [optional] [default to undefined]
**createdById** | **string** |  | [default to undefined]
**participantCounts** | [**ParticipantCountsDto**](ParticipantCountsDto.md) |  | [optional] [default to undefined]
**createdAt** | **string** |  | [default to undefined]
**updatedAt** | **string** |  | [default to undefined]
**myParticipationStatus** | **string** |  | [optional] [default to undefined]
**creator** | [**UserResponseDto**](UserResponseDto.md) |  | [optional] [default to undefined]
**collaborationSpace** | [**CollaborationSpaceResponseDto**](CollaborationSpaceResponseDto.md) |  | [optional] [default to undefined]

## Example

```typescript
import { EventResponseDto } from './api';

const instance: EventResponseDto = {
    id,
    title,
    spaceId,
    eventDescription,
    startTime,
    endTime,
    eventType,
    locationOrLink,
    createdById,
    participantCounts,
    createdAt,
    updatedAt,
    myParticipationStatus,
    creator,
    collaborationSpace,
};
```

[[Back to Model list]](../README.md#documentation-for-models) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to README]](../README.md)
