# CommentsApi

All URIs are relative to *http://localhost*

|Method | HTTP request | Description|
|------------- | ------------- | -------------|
|[**commentControllerCreateComment**](#commentcontrollercreatecomment) | **POST** /Comments/{postId} | |
|[**commentControllerDeleteComment**](#commentcontrollerdeletecomment) | **DELETE** /Comments/{id} | |
|[**commentControllerGetComments**](#commentcontrollergetcomments) | **GET** /Comments/{postId} | |
|[**commentControllerUpdateComment**](#commentcontrollerupdatecomment) | **PATCH** /Comments/{id} | |

# **commentControllerCreateComment**
> CommentControllerCreateComment201Response commentControllerCreateComment(createCommentDto)


### Example

```typescript
import {
    CommentsApi,
    Configuration,
    CreateCommentDto
} from './api';

const configuration = new Configuration();
const apiInstance = new CommentsApi(configuration);

let postId: string; // (default to undefined)
let createCommentDto: CreateCommentDto; //

const { status, data } = await apiInstance.commentControllerCreateComment(
    postId,
    createCommentDto
);
```

### Parameters

|Name | Type | Description  | Notes|
|------------- | ------------- | ------------- | -------------|
| **createCommentDto** | **CreateCommentDto**|  | |
| **postId** | [**string**] |  | defaults to undefined|


### Return type

**CommentControllerCreateComment201Response**

### Authorization

[bearer](../README.md#bearer)

### HTTP request headers

 - **Content-Type**: application/json
 - **Accept**: application/json


### HTTP response details
| Status code | Description | Response headers |
|-------------|-------------|------------------|
|**201** | Comment Created Successfully |  -  |
|**400** | Bad Request |  -  |
|**404** | Not Found |  -  |
|**500** | Internal Server Error |  -  |

[[Back to top]](#) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to Model list]](../README.md#documentation-for-models) [[Back to README]](../README.md)

# **commentControllerDeleteComment**
> SpaceMemberControllerAddMemberToSpace204Response commentControllerDeleteComment()


### Example

```typescript
import {
    CommentsApi,
    Configuration
} from './api';

const configuration = new Configuration();
const apiInstance = new CommentsApi(configuration);

let id: string; // (default to undefined)

const { status, data } = await apiInstance.commentControllerDeleteComment(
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
|**204** | Operação realizada com sucesso. |  -  |
|**400** | Bad Request |  -  |
|**404** | Not Found |  -  |
|**500** | Internal Server Error |  -  |

[[Back to top]](#) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to Model list]](../README.md#documentation-for-models) [[Back to README]](../README.md)

# **commentControllerGetComments**
> CommentControllerGetComments200Response commentControllerGetComments()


### Example

```typescript
import {
    CommentsApi,
    Configuration
} from './api';

const configuration = new Configuration();
const apiInstance = new CommentsApi(configuration);

let postId: string; // (default to undefined)

const { status, data } = await apiInstance.commentControllerGetComments(
    postId
);
```

### Parameters

|Name | Type | Description  | Notes|
|------------- | ------------- | ------------- | -------------|
| **postId** | [**string**] |  | defaults to undefined|


### Return type

**CommentControllerGetComments200Response**

### Authorization

[bearer](../README.md#bearer)

### HTTP request headers

 - **Content-Type**: Not defined
 - **Accept**: application/json


### HTTP response details
| Status code | Description | Response headers |
|-------------|-------------|------------------|
|**200** | Comments Retrieved Successfully |  -  |
|**400** | Bad Request |  -  |
|**404** | Not Found |  -  |
|**500** | Internal Server Error |  -  |

[[Back to top]](#) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to Model list]](../README.md#documentation-for-models) [[Back to README]](../README.md)

# **commentControllerUpdateComment**
> CommentControllerCreateComment201Response commentControllerUpdateComment(updateCommentDto)


### Example

```typescript
import {
    CommentsApi,
    Configuration,
    UpdateCommentDto
} from './api';

const configuration = new Configuration();
const apiInstance = new CommentsApi(configuration);

let id: string; // (default to undefined)
let updateCommentDto: UpdateCommentDto; //

const { status, data } = await apiInstance.commentControllerUpdateComment(
    id,
    updateCommentDto
);
```

### Parameters

|Name | Type | Description  | Notes|
|------------- | ------------- | ------------- | -------------|
| **updateCommentDto** | **UpdateCommentDto**|  | |
| **id** | [**string**] |  | defaults to undefined|


### Return type

**CommentControllerCreateComment201Response**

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

