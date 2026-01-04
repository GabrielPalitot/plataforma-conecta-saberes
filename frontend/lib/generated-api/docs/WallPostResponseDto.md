# WallPostResponseDto


## Properties

Name | Type | Description | Notes
------------ | ------------- | ------------- | -------------
**id** | **string** |  | [default to undefined]
**spaceId** | **string** |  | [default to undefined]
**authorId** | **string** |  | [default to undefined]
**content** | **string** |  | [default to undefined]
**attachmentUrl** | **string** |  | [optional] [default to undefined]
**isPinned** | **boolean** |  | [default to undefined]
**createdAt** | **string** |  | [default to undefined]
**updatedAt** | **string** |  | [default to undefined]
**creator** | [**UserResponseDto**](UserResponseDto.md) | Author of the wall post | [optional] [default to undefined]
**space** | [**Array&lt;CollaborationSpaceBaseResponseDto&gt;**](CollaborationSpaceBaseResponseDto.md) | Collaboration Space of the wall post | [optional] [default to undefined]
**authorSpaceRole** | **string** | Role of the author in the space | [optional] [default to undefined]
**attachments** | [**Array&lt;ResourceResponseDto&gt;**](ResourceResponseDto.md) | Attachments of the wall post | [optional] [default to undefined]
**commentsCount** | **number** |  | [default to undefined]

## Example

```typescript
import { WallPostResponseDto } from './api';

const instance: WallPostResponseDto = {
    id,
    spaceId,
    authorId,
    content,
    attachmentUrl,
    isPinned,
    createdAt,
    updatedAt,
    creator,
    space,
    authorSpaceRole,
    attachments,
    commentsCount,
};
```

[[Back to Model list]](../README.md#documentation-for-models) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to README]](../README.md)
