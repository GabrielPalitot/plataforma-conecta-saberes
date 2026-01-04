# CourseResponseDto


## Properties

Name | Type | Description | Notes
------------ | ------------- | ------------- | -------------
**id** | **string** |  | [default to undefined]
**name** | **string** |  | [default to undefined]
**creatorId** | **string** |  | [default to undefined]
**courseCode** | **string** |  | [default to undefined]
**createdAt** | **string** |  | [default to undefined]
**updatedAt** | **string** |  | [default to undefined]
**disciplines** | [**Array&lt;DisciplineBaseResponseDto&gt;**](DisciplineBaseResponseDto.md) |  | [optional] [default to undefined]
**creator** | [**UserResponseDto**](UserResponseDto.md) | Creator details | [optional] [default to undefined]
**disciplineCount** | **number** |  | [optional] [default to undefined]

## Example

```typescript
import { CourseResponseDto } from './api';

const instance: CourseResponseDto = {
    id,
    name,
    creatorId,
    courseCode,
    createdAt,
    updatedAt,
    disciplines,
    creator,
    disciplineCount,
};
```

[[Back to Model list]](../README.md#documentation-for-models) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to README]](../README.md)
