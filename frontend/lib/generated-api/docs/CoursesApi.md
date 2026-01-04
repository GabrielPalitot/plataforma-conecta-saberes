# CoursesApi

All URIs are relative to *http://localhost*

|Method | HTTP request | Description|
|------------- | ------------- | -------------|
|[**courseControllerCreateCourse**](#coursecontrollercreatecourse) | **POST** /Courses | |
|[**courseControllerCreateDisciplineForCourse**](#coursecontrollercreatedisciplineforcourse) | **POST** /Courses/{courseId}/disciplines | |
|[**courseControllerDeleteCourse**](#coursecontrollerdeletecourse) | **DELETE** /Courses/{id} | |
|[**courseControllerFindCourseById**](#coursecontrollerfindcoursebyid) | **GET** /Courses/{id} | |
|[**courseControllerFindCourses**](#coursecontrollerfindcourses) | **GET** /Courses | |
|[**courseControllerUpdateCourse**](#coursecontrollerupdatecourse) | **PUT** /Courses/{id} | |

# **courseControllerCreateCourse**
> CourseControllerCreateCourse201Response courseControllerCreateCourse(courseCreateDto)


### Example

```typescript
import {
    CoursesApi,
    Configuration,
    CourseCreateDto
} from './api';

const configuration = new Configuration();
const apiInstance = new CoursesApi(configuration);

let courseCreateDto: CourseCreateDto; //

const { status, data } = await apiInstance.courseControllerCreateCourse(
    courseCreateDto
);
```

### Parameters

|Name | Type | Description  | Notes|
|------------- | ------------- | ------------- | -------------|
| **courseCreateDto** | **CourseCreateDto**|  | |


### Return type

**CourseControllerCreateCourse201Response**

### Authorization

[bearer](../README.md#bearer)

### HTTP request headers

 - **Content-Type**: application/json
 - **Accept**: application/json


### HTTP response details
| Status code | Description | Response headers |
|-------------|-------------|------------------|
|**201** | Course Created Successfully |  -  |
|**400** | Invalid course data provided. |  -  |
|**404** | Not Found |  -  |
|**500** | Internal Server Error |  -  |

[[Back to top]](#) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to Model list]](../README.md#documentation-for-models) [[Back to README]](../README.md)

# **courseControllerCreateDisciplineForCourse**
> CourseControllerFindCourseById200Response courseControllerCreateDisciplineForCourse(disciplineCreateForCourseDto)


### Example

```typescript
import {
    CoursesApi,
    Configuration,
    DisciplineCreateForCourseDto
} from './api';

const configuration = new Configuration();
const apiInstance = new CoursesApi(configuration);

let courseId: string; // (default to undefined)
let disciplineCreateForCourseDto: DisciplineCreateForCourseDto; //

const { status, data } = await apiInstance.courseControllerCreateDisciplineForCourse(
    courseId,
    disciplineCreateForCourseDto
);
```

### Parameters

|Name | Type | Description  | Notes|
|------------- | ------------- | ------------- | -------------|
| **disciplineCreateForCourseDto** | **DisciplineCreateForCourseDto**|  | |
| **courseId** | [**string**] |  | defaults to undefined|


### Return type

**CourseControllerFindCourseById200Response**

### Authorization

[bearer](../README.md#bearer)

### HTTP request headers

 - **Content-Type**: application/json
 - **Accept**: application/json


### HTTP response details
| Status code | Description | Response headers |
|-------------|-------------|------------------|
|**200** | Discipline Added to Course Successfully |  -  |
|**400** | Bad Request |  -  |
|**404** | Not Found |  -  |
|**500** | Internal Server Error |  -  |

[[Back to top]](#) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to Model list]](../README.md#documentation-for-models) [[Back to README]](../README.md)

# **courseControllerDeleteCourse**
> SpaceMemberControllerAddMemberToSpace204Response courseControllerDeleteCourse()


### Example

```typescript
import {
    CoursesApi,
    Configuration
} from './api';

const configuration = new Configuration();
const apiInstance = new CoursesApi(configuration);

let id: string; // (default to undefined)

const { status, data } = await apiInstance.courseControllerDeleteCourse(
    id
);
```

### Parameters

|Name | Type | Description  | Notes|
|------------- | ------------- | ------------- | -------------|
| **id** | [**string**] |  | defaults to undefined|


### Return type

**SpaceMemberControllerAddMemberToSpace204Response**

### Authorization

[bearer](../README.md#bearer)

### HTTP request headers

 - **Content-Type**: Not defined
 - **Accept**: application/json


### HTTP response details
| Status code | Description | Response headers |
|-------------|-------------|------------------|
|**204** | Course Deleted Successfully |  -  |
|**400** | Bad Request |  -  |
|**404** | Not Found |  -  |
|**500** | Internal Server Error |  -  |

[[Back to top]](#) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to Model list]](../README.md#documentation-for-models) [[Back to README]](../README.md)

# **courseControllerFindCourseById**
> CourseControllerFindCourseById200Response courseControllerFindCourseById()


### Example

```typescript
import {
    CoursesApi,
    Configuration
} from './api';

const configuration = new Configuration();
const apiInstance = new CoursesApi(configuration);

let id: string; // (default to undefined)

const { status, data } = await apiInstance.courseControllerFindCourseById(
    id
);
```

### Parameters

|Name | Type | Description  | Notes|
|------------- | ------------- | ------------- | -------------|
| **id** | [**string**] |  | defaults to undefined|


### Return type

**CourseControllerFindCourseById200Response**

### Authorization

[bearer](../README.md#bearer)

### HTTP request headers

 - **Content-Type**: Not defined
 - **Accept**: application/json


### HTTP response details
| Status code | Description | Response headers |
|-------------|-------------|------------------|
|**200** | Course Retrieved Successfully |  -  |
|**400** | Bad Request |  -  |
|**404** | Not Found |  -  |
|**500** | Internal Server Error |  -  |

[[Back to top]](#) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to Model list]](../README.md#documentation-for-models) [[Back to README]](../README.md)

# **courseControllerFindCourses**
> CourseControllerFindCourses200Response courseControllerFindCourses()


### Example

```typescript
import {
    CoursesApi,
    Configuration
} from './api';

const configuration = new Configuration();
const apiInstance = new CoursesApi(configuration);

let courseCode: string; //Filter by course code (optional) (default to undefined)
let creatorId: string; //Filter by creator ID (optional) (default to undefined)
let includeDisciplines: boolean; //Include disciplines in the response (optional) (default to undefined)
let includeCreator: boolean; //Include creator details in the response (optional) (default to undefined)
let search: string; //Search term for discipline name (optional) (default to undefined)
let page: number; //Number of the page to retrieve (optional) (default to 1)
let limit: number; //Number of items per page (optional) (default to 10)

const { status, data } = await apiInstance.courseControllerFindCourses(
    courseCode,
    creatorId,
    includeDisciplines,
    includeCreator,
    search,
    page,
    limit
);
```

### Parameters

|Name | Type | Description  | Notes|
|------------- | ------------- | ------------- | -------------|
| **courseCode** | [**string**] | Filter by course code | (optional) defaults to undefined|
| **creatorId** | [**string**] | Filter by creator ID | (optional) defaults to undefined|
| **includeDisciplines** | [**boolean**] | Include disciplines in the response | (optional) defaults to undefined|
| **includeCreator** | [**boolean**] | Include creator details in the response | (optional) defaults to undefined|
| **search** | [**string**] | Search term for discipline name | (optional) defaults to undefined|
| **page** | [**number**] | Number of the page to retrieve | (optional) defaults to 1|
| **limit** | [**number**] | Number of items per page | (optional) defaults to 10|


### Return type

**CourseControllerFindCourses200Response**

### Authorization

[bearer](../README.md#bearer)

### HTTP request headers

 - **Content-Type**: Not defined
 - **Accept**: application/json


### HTTP response details
| Status code | Description | Response headers |
|-------------|-------------|------------------|
|**200** | Courses Retrieved Successfully |  -  |
|**400** | Bad Request |  -  |
|**404** | Not Found |  -  |
|**500** | Internal Server Error |  -  |

[[Back to top]](#) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to Model list]](../README.md#documentation-for-models) [[Back to README]](../README.md)

# **courseControllerUpdateCourse**
> CourseControllerFindCourseById200Response courseControllerUpdateCourse(courseUpdateDto)


### Example

```typescript
import {
    CoursesApi,
    Configuration,
    CourseUpdateDto
} from './api';

const configuration = new Configuration();
const apiInstance = new CoursesApi(configuration);

let id: string; // (default to undefined)
let courseUpdateDto: CourseUpdateDto; //

const { status, data } = await apiInstance.courseControllerUpdateCourse(
    id,
    courseUpdateDto
);
```

### Parameters

|Name | Type | Description  | Notes|
|------------- | ------------- | ------------- | -------------|
| **courseUpdateDto** | **CourseUpdateDto**|  | |
| **id** | [**string**] |  | defaults to undefined|


### Return type

**CourseControllerFindCourseById200Response**

### Authorization

[bearer](../README.md#bearer)

### HTTP request headers

 - **Content-Type**: application/json
 - **Accept**: application/json


### HTTP response details
| Status code | Description | Response headers |
|-------------|-------------|------------------|
|**200** | Course Updated Successfully |  -  |
|**400** | Bad Request |  -  |
|**404** | Not Found |  -  |
|**500** | Internal Server Error |  -  |

[[Back to top]](#) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to Model list]](../README.md#documentation-for-models) [[Back to README]](../README.md)

