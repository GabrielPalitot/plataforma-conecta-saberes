# ResourceResponseDto


## Properties

Name | Type | Description | Notes
------------ | ------------- | ------------- | -------------
**id** | **string** |  | [default to undefined]
**name** | **string** |  | [default to undefined]
**originalName** | **string** |  | [default to undefined]
**mimeType** | **string** |  | [default to undefined]
**size** | **number** |  | [default to undefined]
**url** | **string** |  | [default to undefined]
**status** | **string** |  | [default to undefined]
**spaceId** | **string** |  | [default to undefined]
**uploaderId** | **string** |  | [default to undefined]
**categoryId** | **string** |  | [default to undefined]
**createdAt** | **string** |  | [default to undefined]
**updatedAt** | **string** |  | [default to undefined]
**uploader** | [**UserResponseDto**](UserResponseDto.md) |  | [optional] [default to undefined]
**category** | [**CategoryResponseDto**](CategoryResponseDto.md) |  | [optional] [default to undefined]

## Example

```typescript
import { ResourceResponseDto } from './api';

const instance: ResourceResponseDto = {
    id,
    name,
    originalName,
    mimeType,
    size,
    url,
    status,
    spaceId,
    uploaderId,
    categoryId,
    createdAt,
    updatedAt,
    uploader,
    category,
};
```

[[Back to Model list]](../README.md#documentation-for-models) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to README]](../README.md)
