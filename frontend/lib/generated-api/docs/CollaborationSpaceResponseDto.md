# CollaborationSpaceResponseDto


## Properties

Name | Type | Description | Notes
------------ | ------------- | ------------- | -------------
**id** | **string** |  | [default to undefined]
**spaceName** | **string** |  | [default to undefined]
**description** | **string** |  | [optional] [default to undefined]
**disciplineId** | **string** |  | [default to undefined]
**creatorId** | **string** |  | [default to undefined]
**isActive** | **boolean** |  | [default to undefined]
**createdAt** | **string** |  | [default to undefined]
**updatedAt** | **string** |  | [default to undefined]
**discipline** | [**DisciplineResponseDtoWithoutProfessor**](DisciplineResponseDtoWithoutProfessor.md) |  | [optional] [default to undefined]
**creator** | [**UserResponseDto**](UserResponseDto.md) |  | [optional] [default to undefined]
**members** | [**Array&lt;SpaceMemberResponseDto&gt;**](SpaceMemberResponseDto.md) | Members of the collaboration space | [optional] [default to undefined]
**membersCount** | **number** | Number of members in the collaboration space | [optional] [default to undefined]
**wallPosts** | [**Array&lt;WallPostResponseDto&gt;**](WallPostResponseDto.md) | Wall posts in the collaboration space | [optional] [default to undefined]
**nextEvent** | [**Array&lt;EventBaseResponseDto&gt;**](EventBaseResponseDto.md) | Events in the collaboration space | [optional] [default to undefined]
**currentUserRole** | **string** | Role of User in the collaboration space | [optional] [default to undefined]

## Example

```typescript
import { CollaborationSpaceResponseDto } from './api';

const instance: CollaborationSpaceResponseDto = {
    id,
    spaceName,
    description,
    disciplineId,
    creatorId,
    isActive,
    createdAt,
    updatedAt,
    discipline,
    creator,
    members,
    membersCount,
    wallPosts,
    nextEvent,
    currentUserRole,
};
```

[[Back to Model list]](../README.md#documentation-for-models) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to README]](../README.md)
