# CommentResponseDto


## Properties

Name | Type | Description | Notes
------------ | ------------- | ------------- | -------------
**id** | **string** |  | [default to undefined]
**content** | **string** |  | [default to undefined]
**postId** | **string** |  | [default to undefined]
**authorId** | **string** |  | [default to undefined]
**createdAt** | **string** |  | [default to undefined]
**updatedAt** | **string** |  | [default to undefined]
**author** | [**UserResponseDto**](UserResponseDto.md) | Creator details | [optional] [default to undefined]
**authorSpaceRole** | **string** |  | [optional] [default to undefined]

## Example

```typescript
import { CommentResponseDto } from './api';

const instance: CommentResponseDto = {
    id,
    content,
    postId,
    authorId,
    createdAt,
    updatedAt,
    author,
    authorSpaceRole,
};
```

[[Back to Model list]](../README.md#documentation-for-models) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to README]](../README.md)
