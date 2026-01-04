# DisciplineResponseDtoWithoutProfessor


## Properties

Name | Type | Description | Notes
------------ | ------------- | ------------- | -------------
**id** | **string** |  | [default to undefined]
**name** | **string** |  | [default to undefined]
**disciplineCode** | **string** |  | [default to undefined]
**courseId** | **string** |  | [default to undefined]
**assignedTo** | **string** |  | [default to undefined]
**createdAt** | **string** |  | [default to undefined]
**updatedAt** | **string** |  | [default to undefined]
**course** | [**CourseBaseResponseDto**](CourseBaseResponseDto.md) | Course details | [optional] [default to undefined]
**collaborationSpacesCount** | **number** |  | [optional] [default to undefined]

## Example

```typescript
import { DisciplineResponseDtoWithoutProfessor } from './api';

const instance: DisciplineResponseDtoWithoutProfessor = {
    id,
    name,
    disciplineCode,
    courseId,
    assignedTo,
    createdAt,
    updatedAt,
    course,
    collaborationSpacesCount,
};
```

[[Back to Model list]](../README.md#documentation-for-models) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to README]](../README.md)
