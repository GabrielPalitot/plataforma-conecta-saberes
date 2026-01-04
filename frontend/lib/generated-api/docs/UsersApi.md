# UsersApi

All URIs are relative to *http://localhost*

|Method | HTTP request | Description|
|------------- | ------------- | -------------|
|[**usersControllerCreateUser**](#userscontrollercreateuser) | **POST** /users | |
|[**usersControllerFindAllUsers**](#userscontrollerfindallusers) | **GET** /users | |
|[**usersControllerGetProfile**](#userscontrollergetprofile) | **GET** /users/me | |
|[**usersControllerUpdateProfile**](#userscontrollerupdateprofile) | **PATCH** /users/me | |
|[**usersControllerUpdateUser**](#userscontrollerupdateuser) | **PATCH** /users/{id} | |

# **usersControllerCreateUser**
> UsersControllerGetProfile200Response usersControllerCreateUser(userCreateDto)


### Example

```typescript
import {
    UsersApi,
    Configuration,
    UserCreateDto
} from './api';

const configuration = new Configuration();
const apiInstance = new UsersApi(configuration);

let userCreateDto: UserCreateDto; //

const { status, data } = await apiInstance.usersControllerCreateUser(
    userCreateDto
);
```

### Parameters

|Name | Type | Description  | Notes|
|------------- | ------------- | ------------- | -------------|
| **userCreateDto** | **UserCreateDto**|  | |


### Return type

**UsersControllerGetProfile200Response**

### Authorization

No authorization required

### HTTP request headers

 - **Content-Type**: application/json
 - **Accept**: application/json


### HTTP response details
| Status code | Description | Response headers |
|-------------|-------------|------------------|
|**201** | User Created Successfully |  -  |
|**400** | Bad Request |  -  |
|**404** | Not Found |  -  |
|**500** | Internal Server Error |  -  |

[[Back to top]](#) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to Model list]](../README.md#documentation-for-models) [[Back to README]](../README.md)

# **usersControllerFindAllUsers**
> UsersControllerFindAllUsers200Response usersControllerFindAllUsers()


### Example

```typescript
import {
    UsersApi,
    Configuration
} from './api';

const configuration = new Configuration();
const apiInstance = new UsersApi(configuration);

let userRoles: Array<'STUDENT' | 'PROFESSOR' | 'ADMIN'>; // (optional) (default to undefined)
let search: string; //Search for name or email (optional) (default to undefined)
let excludeSpaceId: string; //Space ID to exclude users from (optional) (default to undefined)
let page: number; //Number of the page to retrieve (optional) (default to 1)
let limit: number; //Number of items per page (optional) (default to 10)

const { status, data } = await apiInstance.usersControllerFindAllUsers(
    userRoles,
    search,
    excludeSpaceId,
    page,
    limit
);
```

### Parameters

|Name | Type | Description  | Notes|
|------------- | ------------- | ------------- | -------------|
| **userRoles** | **Array<&#39;STUDENT&#39; &#124; &#39;PROFESSOR&#39; &#124; &#39;ADMIN&#39;>** |  | (optional) defaults to undefined|
| **search** | [**string**] | Search for name or email | (optional) defaults to undefined|
| **excludeSpaceId** | [**string**] | Space ID to exclude users from | (optional) defaults to undefined|
| **page** | [**number**] | Number of the page to retrieve | (optional) defaults to 1|
| **limit** | [**number**] | Number of items per page | (optional) defaults to 10|


### Return type

**UsersControllerFindAllUsers200Response**

### Authorization

[bearer](../README.md#bearer)

### HTTP request headers

 - **Content-Type**: Not defined
 - **Accept**: application/json


### HTTP response details
| Status code | Description | Response headers |
|-------------|-------------|------------------|
|**200** | Users Retrieved Successfully |  -  |
|**400** | Bad Request |  -  |
|**404** | Not Found |  -  |
|**500** | Internal Server Error |  -  |

[[Back to top]](#) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to Model list]](../README.md#documentation-for-models) [[Back to README]](../README.md)

# **usersControllerGetProfile**
> UsersControllerGetProfile200Response usersControllerGetProfile()


### Example

```typescript
import {
    UsersApi,
    Configuration
} from './api';

const configuration = new Configuration();
const apiInstance = new UsersApi(configuration);

const { status, data } = await apiInstance.usersControllerGetProfile();
```

### Parameters
This endpoint does not have any parameters.


### Return type

**UsersControllerGetProfile200Response**

### Authorization

[bearer](../README.md#bearer)

### HTTP request headers

 - **Content-Type**: Not defined
 - **Accept**: application/json


### HTTP response details
| Status code | Description | Response headers |
|-------------|-------------|------------------|
|**200** | Current User Profile |  -  |
|**400** | Bad Request |  -  |
|**404** | Not Found |  -  |
|**500** | Internal Server Error |  -  |

[[Back to top]](#) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to Model list]](../README.md#documentation-for-models) [[Back to README]](../README.md)

# **usersControllerUpdateProfile**
> UsersControllerGetProfile200Response usersControllerUpdateProfile(updateProfileDto)


### Example

```typescript
import {
    UsersApi,
    Configuration,
    UpdateProfileDto
} from './api';

const configuration = new Configuration();
const apiInstance = new UsersApi(configuration);

let updateProfileDto: UpdateProfileDto; //

const { status, data } = await apiInstance.usersControllerUpdateProfile(
    updateProfileDto
);
```

### Parameters

|Name | Type | Description  | Notes|
|------------- | ------------- | ------------- | -------------|
| **updateProfileDto** | **UpdateProfileDto**|  | |


### Return type

**UsersControllerGetProfile200Response**

### Authorization

[bearer](../README.md#bearer)

### HTTP request headers

 - **Content-Type**: application/json
 - **Accept**: application/json


### HTTP response details
| Status code | Description | Response headers |
|-------------|-------------|------------------|
|**200** | Profile Updated Successfully |  -  |
|**400** | Bad Request |  -  |
|**404** | Not Found |  -  |
|**500** | Internal Server Error |  -  |

[[Back to top]](#) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to Model list]](../README.md#documentation-for-models) [[Back to README]](../README.md)

# **usersControllerUpdateUser**
> UsersControllerGetProfile200Response usersControllerUpdateUser(updateUserDto)


### Example

```typescript
import {
    UsersApi,
    Configuration,
    UpdateUserDto
} from './api';

const configuration = new Configuration();
const apiInstance = new UsersApi(configuration);

let id: string; // (default to undefined)
let updateUserDto: UpdateUserDto; //

const { status, data } = await apiInstance.usersControllerUpdateUser(
    id,
    updateUserDto
);
```

### Parameters

|Name | Type | Description  | Notes|
|------------- | ------------- | ------------- | -------------|
| **updateUserDto** | **UpdateUserDto**|  | |
| **id** | [**string**] |  | defaults to undefined|


### Return type

**UsersControllerGetProfile200Response**

### Authorization

[bearer](../README.md#bearer)

### HTTP request headers

 - **Content-Type**: application/json
 - **Accept**: application/json


### HTTP response details
| Status code | Description | Response headers |
|-------------|-------------|------------------|
|**200** | User Updated Successfully |  -  |
|**400** | Bad Request |  -  |
|**404** | Not Found |  -  |
|**500** | Internal Server Error |  -  |

[[Back to top]](#) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to Model list]](../README.md#documentation-for-models) [[Back to README]](../README.md)

