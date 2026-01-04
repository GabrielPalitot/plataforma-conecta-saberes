# EventParticipationResponseDto


## Properties

Name | Type | Description | Notes
------------ | ------------- | ------------- | -------------
**id** | **string** |  | [default to undefined]
**eventId** | **string** |  | [default to undefined]
**studentId** | **string** |  | [default to undefined]
**participationStatus** | **string** |  | [default to undefined]
**confirmationAt** | **string** |  | [default to undefined]
**createdAt** | **string** |  | [default to undefined]
**updatedAt** | **string** |  | [default to undefined]
**student** | [**UserWithSpaceRoleDto**](UserWithSpaceRoleDto.md) | Student of the event participation | [optional] [default to undefined]
**event** | [**Array&lt;EventBaseResponseDto&gt;**](EventBaseResponseDto.md) | Event of the event participation | [optional] [default to undefined]

## Example

```typescript
import { EventParticipationResponseDto } from './api';

const instance: EventParticipationResponseDto = {
    id,
    eventId,
    studentId,
    participationStatus,
    confirmationAt,
    createdAt,
    updatedAt,
    student,
    event,
};
```

[[Back to Model list]](../README.md#documentation-for-models) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to README]](../README.md)
