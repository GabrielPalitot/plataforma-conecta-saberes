# ResourcesApi

All URIs are relative to *http://localhost*

|Method | HTTP request | Description|
|------------- | ------------- | -------------|
|[**resourceControllerApproveResource**](#resourcecontrollerapproveresource) | **PATCH** /resources/{resourceId}/approve | |
|[**resourceControllerCreateCategory**](#resourcecontrollercreatecategory) | **POST** /resources/{spaceId}/categories | |
|[**resourceControllerDeleteCategory**](#resourcecontrollerdeletecategory) | **DELETE** /resources/categories/{categoryId} | |
|[**resourceControllerDeleteResource**](#resourcecontrollerdeleteresource) | **DELETE** /resources/{resourceId} | |
|[**resourceControllerDownloadResource**](#resourcecontrollerdownloadresource) | **GET** /resources/{resourceId}/download | |
|[**resourceControllerListCategories**](#resourcecontrollerlistcategories) | **GET** /resources/{spaceId}/categories | |
|[**resourceControllerListResources**](#resourcecontrollerlistresources) | **GET** /resources/{spaceId} | |
|[**resourceControllerMoveResource**](#resourcecontrollermoveresource) | **PATCH** /resources/{resourceId}/move | |
|[**resourceControllerUpdateCategory**](#resourcecontrollerupdatecategory) | **PATCH** /resources/categories/{categoryId} | |
|[**resourceControllerUpdateResource**](#resourcecontrollerupdateresource) | **PATCH** /resources/{resourceId} | |
|[**resourceControllerUploadFile**](#resourcecontrolleruploadfile) | **POST** /resources/{spaceId}/upload | |

# **resourceControllerApproveResource**
> ResourceControllerUpdateResource200Response resourceControllerApproveResource()


### Example

```typescript
import {
    ResourcesApi,
    Configuration
} from './api';

const configuration = new Configuration();
const apiInstance = new ResourcesApi(configuration);

let resourceId: string; // (default to undefined)

const { status, data } = await apiInstance.resourceControllerApproveResource(
    resourceId
);
```

### Parameters

|Name | Type | Description  | Notes|
|------------- | ------------- | ------------- | -------------|
| **resourceId** | [**string**] |  | defaults to undefined|


### Return type

**ResourceControllerUpdateResource200Response**

### Authorization

[bearer](../README.md#bearer)

### HTTP request headers

 - **Content-Type**: Not defined
 - **Accept**: application/json


### HTTP response details
| Status code | Description | Response headers |
|-------------|-------------|------------------|
|**200** | Arquivo aprovado com sucesso |  -  |
|**400** | Bad Request |  -  |
|**404** | Not Found |  -  |
|**500** | Internal Server Error |  -  |

[[Back to top]](#) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to Model list]](../README.md#documentation-for-models) [[Back to README]](../README.md)

# **resourceControllerCreateCategory**
> ResourceControllerCreateCategory201Response resourceControllerCreateCategory(createCategoryDto)


### Example

```typescript
import {
    ResourcesApi,
    Configuration,
    CreateCategoryDto
} from './api';

const configuration = new Configuration();
const apiInstance = new ResourcesApi(configuration);

let spaceId: string; // (default to undefined)
let createCategoryDto: CreateCategoryDto; //

const { status, data } = await apiInstance.resourceControllerCreateCategory(
    spaceId,
    createCategoryDto
);
```

### Parameters

|Name | Type | Description  | Notes|
|------------- | ------------- | ------------- | -------------|
| **createCategoryDto** | **CreateCategoryDto**|  | |
| **spaceId** | [**string**] |  | defaults to undefined|


### Return type

**ResourceControllerCreateCategory201Response**

### Authorization

[bearer](../README.md#bearer)

### HTTP request headers

 - **Content-Type**: application/json
 - **Accept**: application/json


### HTTP response details
| Status code | Description | Response headers |
|-------------|-------------|------------------|
|**201** | Categoria criada com sucesso |  -  |
|**400** | Bad Request |  -  |
|**404** | Not Found |  -  |
|**500** | Internal Server Error |  -  |

[[Back to top]](#) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to Model list]](../README.md#documentation-for-models) [[Back to README]](../README.md)

# **resourceControllerDeleteCategory**
> SpaceMemberControllerAddMemberToSpace204Response resourceControllerDeleteCategory()


### Example

```typescript
import {
    ResourcesApi,
    Configuration
} from './api';

const configuration = new Configuration();
const apiInstance = new ResourcesApi(configuration);

let categoryId: string; // (default to undefined)

const { status, data } = await apiInstance.resourceControllerDeleteCategory(
    categoryId
);
```

### Parameters

|Name | Type | Description  | Notes|
|------------- | ------------- | ------------- | -------------|
| **categoryId** | [**string**] |  | defaults to undefined|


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
|**204** | Removed Category |  -  |
|**400** | Bad Request |  -  |
|**404** | Not Found |  -  |
|**500** | Internal Server Error |  -  |

[[Back to top]](#) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to Model list]](../README.md#documentation-for-models) [[Back to README]](../README.md)

# **resourceControllerDeleteResource**
> SpaceMemberControllerAddMemberToSpace204Response resourceControllerDeleteResource()


### Example

```typescript
import {
    ResourcesApi,
    Configuration
} from './api';

const configuration = new Configuration();
const apiInstance = new ResourcesApi(configuration);

let resourceId: string; // (default to undefined)

const { status, data } = await apiInstance.resourceControllerDeleteResource(
    resourceId
);
```

### Parameters

|Name | Type | Description  | Notes|
|------------- | ------------- | ------------- | -------------|
| **resourceId** | [**string**] |  | defaults to undefined|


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
|**204** | Arquivo removido ou rejeitado |  -  |
|**400** | Bad Request |  -  |
|**404** | Not Found |  -  |
|**500** | Internal Server Error |  -  |

[[Back to top]](#) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to Model list]](../README.md#documentation-for-models) [[Back to README]](../README.md)

# **resourceControllerDownloadResource**
> ResourceControllerDownloadResource200Response resourceControllerDownloadResource()


### Example

```typescript
import {
    ResourcesApi,
    Configuration
} from './api';

const configuration = new Configuration();
const apiInstance = new ResourcesApi(configuration);

let resourceId: string; // (default to undefined)

const { status, data } = await apiInstance.resourceControllerDownloadResource(
    resourceId
);
```

### Parameters

|Name | Type | Description  | Notes|
|------------- | ------------- | ------------- | -------------|
| **resourceId** | [**string**] |  | defaults to undefined|


### Return type

**ResourceControllerDownloadResource200Response**

### Authorization

[bearer](../README.md#bearer)

### HTTP request headers

 - **Content-Type**: Not defined
 - **Accept**: application/json


### HTTP response details
| Status code | Description | Response headers |
|-------------|-------------|------------------|
|**200** | Url for Download |  -  |
|**400** | Bad Request |  -  |
|**404** | Not Found |  -  |
|**500** | Internal Server Error |  -  |

[[Back to top]](#) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to Model list]](../README.md#documentation-for-models) [[Back to README]](../README.md)

# **resourceControllerListCategories**
> ResourceControllerListCategories200Response resourceControllerListCategories()


### Example

```typescript
import {
    ResourcesApi,
    Configuration
} from './api';

const configuration = new Configuration();
const apiInstance = new ResourcesApi(configuration);

let spaceId: string; // (default to undefined)

const { status, data } = await apiInstance.resourceControllerListCategories(
    spaceId
);
```

### Parameters

|Name | Type | Description  | Notes|
|------------- | ------------- | ------------- | -------------|
| **spaceId** | [**string**] |  | defaults to undefined|


### Return type

**ResourceControllerListCategories200Response**

### Authorization

[bearer](../README.md#bearer)

### HTTP request headers

 - **Content-Type**: Not defined
 - **Accept**: application/json


### HTTP response details
| Status code | Description | Response headers |
|-------------|-------------|------------------|
|**200** | Operação realizada com sucesso. |  -  |
|**400** | Bad Request |  -  |
|**404** | Not Found |  -  |
|**500** | Internal Server Error |  -  |

[[Back to top]](#) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to Model list]](../README.md#documentation-for-models) [[Back to README]](../README.md)

# **resourceControllerListResources**
> ResourceControllerListResources200Response resourceControllerListResources()


### Example

```typescript
import {
    ResourcesApi,
    Configuration
} from './api';

const configuration = new Configuration();
const apiInstance = new ResourcesApi(configuration);

let spaceId: string; // (default to undefined)
let categoryId: string; //Category ID or Root for filter (optional) (default to undefined)
let status: 'PENDING' | 'APPROVED' | 'REJECTED'; //Filter by status (PENDING/APPROVED/REJECTED) (optional) (default to undefined)
let search: string; //Search by file name (optional) (default to undefined)

const { status, data } = await apiInstance.resourceControllerListResources(
    spaceId,
    categoryId,
    status,
    search
);
```

### Parameters

|Name | Type | Description  | Notes|
|------------- | ------------- | ------------- | -------------|
| **spaceId** | [**string**] |  | defaults to undefined|
| **categoryId** | [**string**] | Category ID or Root for filter | (optional) defaults to undefined|
| **status** | [**&#39;PENDING&#39; | &#39;APPROVED&#39; | &#39;REJECTED&#39;**]**Array<&#39;PENDING&#39; &#124; &#39;APPROVED&#39; &#124; &#39;REJECTED&#39;>** | Filter by status (PENDING/APPROVED/REJECTED) | (optional) defaults to undefined|
| **search** | [**string**] | Search by file name | (optional) defaults to undefined|


### Return type

**ResourceControllerListResources200Response**

### Authorization

[bearer](../README.md#bearer)

### HTTP request headers

 - **Content-Type**: Not defined
 - **Accept**: application/json


### HTTP response details
| Status code | Description | Response headers |
|-------------|-------------|------------------|
|**200** | Operação realizada com sucesso. |  -  |
|**400** | Bad Request |  -  |
|**404** | Not Found |  -  |
|**500** | Internal Server Error |  -  |

[[Back to top]](#) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to Model list]](../README.md#documentation-for-models) [[Back to README]](../README.md)

# **resourceControllerMoveResource**
> SpaceMemberControllerAddMemberToSpace204Response resourceControllerMoveResource(moveResourceDto)


### Example

```typescript
import {
    ResourcesApi,
    Configuration,
    MoveResourceDto
} from './api';

const configuration = new Configuration();
const apiInstance = new ResourcesApi(configuration);

let resourceId: string; // (default to undefined)
let moveResourceDto: MoveResourceDto; //

const { status, data } = await apiInstance.resourceControllerMoveResource(
    resourceId,
    moveResourceDto
);
```

### Parameters

|Name | Type | Description  | Notes|
|------------- | ------------- | ------------- | -------------|
| **moveResourceDto** | **MoveResourceDto**|  | |
| **resourceId** | [**string**] |  | defaults to undefined|


### Return type

**SpaceMemberControllerAddMemberToSpace204Response**

### Authorization

[bearer](../README.md#bearer)

### HTTP request headers

 - **Content-Type**: application/json
 - **Accept**: application/json


### HTTP response details
| Status code | Description | Response headers |
|-------------|-------------|------------------|
|**204** | New Category Registered |  -  |
|**400** | Bad Request |  -  |
|**404** | Not Found |  -  |
|**500** | Internal Server Error |  -  |

[[Back to top]](#) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to Model list]](../README.md#documentation-for-models) [[Back to README]](../README.md)

# **resourceControllerUpdateCategory**
> ResourceControllerCreateCategory201Response resourceControllerUpdateCategory(updateCategoryDto)


### Example

```typescript
import {
    ResourcesApi,
    Configuration,
    UpdateCategoryDto
} from './api';

const configuration = new Configuration();
const apiInstance = new ResourcesApi(configuration);

let categoryId: string; // (default to undefined)
let updateCategoryDto: UpdateCategoryDto; //

const { status, data } = await apiInstance.resourceControllerUpdateCategory(
    categoryId,
    updateCategoryDto
);
```

### Parameters

|Name | Type | Description  | Notes|
|------------- | ------------- | ------------- | -------------|
| **updateCategoryDto** | **UpdateCategoryDto**|  | |
| **categoryId** | [**string**] |  | defaults to undefined|


### Return type

**ResourceControllerCreateCategory201Response**

### Authorization

[bearer](../README.md#bearer)

### HTTP request headers

 - **Content-Type**: application/json
 - **Accept**: application/json


### HTTP response details
| Status code | Description | Response headers |
|-------------|-------------|------------------|
|**200** | Operação realizada com sucesso. |  -  |
|**400** | Bad Request |  -  |
|**404** | Not Found |  -  |
|**500** | Internal Server Error |  -  |

[[Back to top]](#) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to Model list]](../README.md#documentation-for-models) [[Back to README]](../README.md)

# **resourceControllerUpdateResource**
> ResourceControllerUpdateResource200Response resourceControllerUpdateResource(updateResourceDto)


### Example

```typescript
import {
    ResourcesApi,
    Configuration,
    UpdateResourceDto
} from './api';

const configuration = new Configuration();
const apiInstance = new ResourcesApi(configuration);

let resourceId: string; // (default to undefined)
let updateResourceDto: UpdateResourceDto; //

const { status, data } = await apiInstance.resourceControllerUpdateResource(
    resourceId,
    updateResourceDto
);
```

### Parameters

|Name | Type | Description  | Notes|
|------------- | ------------- | ------------- | -------------|
| **updateResourceDto** | **UpdateResourceDto**|  | |
| **resourceId** | [**string**] |  | defaults to undefined|


### Return type

**ResourceControllerUpdateResource200Response**

### Authorization

[bearer](../README.md#bearer)

### HTTP request headers

 - **Content-Type**: application/json
 - **Accept**: application/json


### HTTP response details
| Status code | Description | Response headers |
|-------------|-------------|------------------|
|**200** | Operação realizada com sucesso. |  -  |
|**400** | Bad Request |  -  |
|**404** | Not Found |  -  |
|**500** | Internal Server Error |  -  |

[[Back to top]](#) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to Model list]](../README.md#documentation-for-models) [[Back to README]](../README.md)

# **resourceControllerUploadFile**
> ResourceControllerUpdateResource200Response resourceControllerUploadFile()


### Example

```typescript
import {
    ResourcesApi,
    Configuration
} from './api';

const configuration = new Configuration();
const apiInstance = new ResourcesApi(configuration);

let spaceId: string; // (default to undefined)
let file: File; // (default to undefined)
let categoryId: string; //ID for category (optional) (default to undefined)

const { status, data } = await apiInstance.resourceControllerUploadFile(
    spaceId,
    file,
    categoryId
);
```

### Parameters

|Name | Type | Description  | Notes|
|------------- | ------------- | ------------- | -------------|
| **spaceId** | [**string**] |  | defaults to undefined|
| **file** | [**File**] |  | defaults to undefined|
| **categoryId** | [**string**] | ID for category | (optional) defaults to undefined|


### Return type

**ResourceControllerUpdateResource200Response**

### Authorization

[bearer](../README.md#bearer)

### HTTP request headers

 - **Content-Type**: multipart/form-data
 - **Accept**: application/json


### HTTP response details
| Status code | Description | Response headers |
|-------------|-------------|------------------|
|**201** | Upload realizado com sucesso. Pode estar PENDING ou APPROVED. |  -  |
|**400** | Bad Request |  -  |
|**404** | Not Found |  -  |
|**500** | Internal Server Error |  -  |

[[Back to top]](#) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to Model list]](../README.md#documentation-for-models) [[Back to README]](../README.md)

