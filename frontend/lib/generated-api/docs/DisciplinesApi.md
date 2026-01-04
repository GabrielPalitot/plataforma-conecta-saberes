# DisciplinesApi

All URIs are relative to *http://localhost*

|Method | HTTP request | Description|
|------------- | ------------- | -------------|
|[**disciplineControllerCreateDiscipline**](#disciplinecontrollercreatediscipline) | **POST** /Disciplines | |
|[**disciplineControllerDeleteDiscipline**](#disciplinecontrollerdeletediscipline) | **DELETE** /Disciplines/{id} | |
|[**disciplineControllerFind**](#disciplinecontrollerfind) | **GET** /Disciplines | |
|[**disciplineControllerFindById**](#disciplinecontrollerfindbyid) | **GET** /Disciplines/{id} | |
|[**disciplineControllerUpdateDiscipline**](#disciplinecontrollerupdatediscipline) | **PUT** /Disciplines/{id} | |

# **disciplineControllerCreateDiscipline**
> DisciplineControllerCreateDiscipline201Response disciplineControllerCreateDiscipline(disciplineCreateDto)


### Example

```typescript
import {
    DisciplinesApi,
    Configuration,
    DisciplineCreateDto
} from './api';

const configuration = new Configuration();
const apiInstance = new DisciplinesApi(configuration);

let disciplineCreateDto: DisciplineCreateDto; //

const { status, data } = await apiInstance.disciplineControllerCreateDiscipline(
    disciplineCreateDto
);
```

### Parameters

|Name | Type | Description  | Notes|
|------------- | ------------- | ------------- | -------------|
| **disciplineCreateDto** | **DisciplineCreateDto**|  | |


### Return type

**DisciplineControllerCreateDiscipline201Response**

### Authorization

[bearer](../README.md#bearer)

### HTTP request headers

 - **Content-Type**: application/json
 - **Accept**: application/json


### HTTP response details
| Status code | Description | Response headers |
|-------------|-------------|------------------|
|**201** | Discipline Created Successfully |  -  |
|**400** | Bad Request |  -  |
|**404** | Not Found |  -  |
|**500** | Internal Server Error |  -  |

[[Back to top]](#) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to Model list]](../README.md#documentation-for-models) [[Back to README]](../README.md)

# **disciplineControllerDeleteDiscipline**
> SpaceMemberControllerAddMemberToSpace204Response disciplineControllerDeleteDiscipline()


### Example

```typescript
import {
    DisciplinesApi,
    Configuration
} from './api';

const configuration = new Configuration();
const apiInstance = new DisciplinesApi(configuration);

let id: string; // (default to undefined)

const { status, data } = await apiInstance.disciplineControllerDeleteDiscipline(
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
|**200** | Discipline Deleted Successfully |  -  |
|**400** | Bad Request |  -  |
|**404** | Not Found |  -  |
|**500** | Internal Server Error |  -  |

[[Back to top]](#) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to Model list]](../README.md#documentation-for-models) [[Back to README]](../README.md)

# **disciplineControllerFind**
> DisciplineControllerFind200Response disciplineControllerFind()


### Example

```typescript
import {
    DisciplinesApi,
    Configuration
} from './api';

const configuration = new Configuration();
const apiInstance = new DisciplinesApi(configuration);

let courseId: string; //Filter by Course ID (optional) (default to undefined)
let assignedTo: string; //Filter by Assigned To (User ID) (optional) (default to undefined)
let includeCourse: boolean; //Include course entity details (optional) (default to undefined)
let includedAssignedTo: boolean; //Include assignedTo (user) entity details (optional) (default to undefined)
let search: string; //Search term for discipline name (optional) (default to undefined)
let page: number; //Number of the page to retrieve (optional) (default to 1)
let limit: number; //Number of items per page (optional) (default to 10)

const { status, data } = await apiInstance.disciplineControllerFind(
    courseId,
    assignedTo,
    includeCourse,
    includedAssignedTo,
    search,
    page,
    limit
);
```

### Parameters

|Name | Type | Description  | Notes|
|------------- | ------------- | ------------- | -------------|
| **courseId** | [**string**] | Filter by Course ID | (optional) defaults to undefined|
| **assignedTo** | [**string**] | Filter by Assigned To (User ID) | (optional) defaults to undefined|
| **includeCourse** | [**boolean**] | Include course entity details | (optional) defaults to undefined|
| **includedAssignedTo** | [**boolean**] | Include assignedTo (user) entity details | (optional) defaults to undefined|
| **search** | [**string**] | Search term for discipline name | (optional) defaults to undefined|
| **page** | [**number**] | Number of the page to retrieve | (optional) defaults to 1|
| **limit** | [**number**] | Number of items per page | (optional) defaults to 10|


### Return type

**DisciplineControllerFind200Response**

### Authorization

[bearer](../README.md#bearer)

### HTTP request headers

 - **Content-Type**: Not defined
 - **Accept**: application/json


### HTTP response details
| Status code | Description | Response headers |
|-------------|-------------|------------------|
|**200** | Disciplines Retrieved Successfully |  -  |
|**400** | Bad Request |  -  |
|**404** | Not Found |  -  |
|**500** | Internal Server Error |  -  |

[[Back to top]](#) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to Model list]](../README.md#documentation-for-models) [[Back to README]](../README.md)

# **disciplineControllerFindById**
> DisciplineControllerCreateDiscipline201Response disciplineControllerFindById()


### Example

```typescript
import {
    DisciplinesApi,
    Configuration
} from './api';

const configuration = new Configuration();
const apiInstance = new DisciplinesApi(configuration);

let id: string; // (default to undefined)

const { status, data } = await apiInstance.disciplineControllerFindById(
    id
);
```

### Parameters

|Name | Type | Description  | Notes|
|------------- | ------------- | ------------- | -------------|
| **id** | [**string**] |  | defaults to undefined|


### Return type

**DisciplineControllerCreateDiscipline201Response**

### Authorization

[bearer](../README.md#bearer)

### HTTP request headers

 - **Content-Type**: Not defined
 - **Accept**: application/json


### HTTP response details
| Status code | Description | Response headers |
|-------------|-------------|------------------|
|**200** | Discipline Retrieved Successfully |  -  |
|**400** | Bad Request |  -  |
|**404** | Not Found |  -  |
|**500** | Internal Server Error |  -  |

[[Back to top]](#) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to Model list]](../README.md#documentation-for-models) [[Back to README]](../README.md)

# **disciplineControllerUpdateDiscipline**
> DisciplineControllerCreateDiscipline201Response disciplineControllerUpdateDiscipline(disciplineUpdateDto)


### Example

```typescript
import {
    DisciplinesApi,
    Configuration,
    DisciplineUpdateDto
} from './api';

const configuration = new Configuration();
const apiInstance = new DisciplinesApi(configuration);

let id: string; // (default to undefined)
let disciplineUpdateDto: DisciplineUpdateDto; //

const { status, data } = await apiInstance.disciplineControllerUpdateDiscipline(
    id,
    disciplineUpdateDto
);
```

### Parameters

|Name | Type | Description  | Notes|
|------------- | ------------- | ------------- | -------------|
| **disciplineUpdateDto** | **DisciplineUpdateDto**|  | |
| **id** | [**string**] |  | defaults to undefined|


### Return type

**DisciplineControllerCreateDiscipline201Response**

### Authorization

[bearer](../README.md#bearer)

### HTTP request headers

 - **Content-Type**: application/json
 - **Accept**: application/json


### HTTP response details
| Status code | Description | Response headers |
|-------------|-------------|------------------|
|**200** | Discipline Updated Successfully |  -  |
|**400** | Bad Request |  -  |
|**404** | Not Found |  -  |
|**500** | Internal Server Error |  -  |

[[Back to top]](#) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to Model list]](../README.md#documentation-for-models) [[Back to README]](../README.md)

