# CollaborationSpacesApi

All URIs are relative to *http://localhost*

|Method | HTTP request | Description|
|------------- | ------------- | -------------|
|[**collaborationSpaceControllerAddWallPost**](#collaborationspacecontrolleraddwallpost) | **POST** /CollaborationSpaces/{id}/wallPost | |
|[**collaborationSpaceControllerCreateCollaborationSpace**](#collaborationspacecontrollercreatecollaborationspace) | **POST** /CollaborationSpaces | |
|[**collaborationSpaceControllerDeleteSpace**](#collaborationspacecontrollerdeletespace) | **DELETE** /CollaborationSpaces/{spaceId} | |
|[**collaborationSpaceControllerFindCollaborationSpaceById**](#collaborationspacecontrollerfindcollaborationspacebyid) | **GET** /CollaborationSpaces/{id} | |
|[**collaborationSpaceControllerFindCollaborationSpaces**](#collaborationspacecontrollerfindcollaborationspaces) | **GET** /CollaborationSpaces | |
|[**collaborationSpaceControllerFindEventsForSpace**](#collaborationspacecontrollerfindeventsforspace) | **GET** /CollaborationSpaces/{spaceId}/events | |
|[**collaborationSpaceControllerFindWallPost**](#collaborationspacecontrollerfindwallpost) | **GET** /CollaborationSpaces/wallPost/{postId} | |
|[**collaborationSpaceControllerFindWallPostsForSpace**](#collaborationspacecontrollerfindwallpostsforspace) | **GET** /CollaborationSpaces/{spaceId}/wall-posts | |
|[**collaborationSpaceControllerGetSpaceStats**](#collaborationspacecontrollergetspacestats) | **GET** /CollaborationSpaces/{id}/stats | |
|[**collaborationSpaceControllerRemoveWallPost**](#collaborationspacecontrollerremovewallpost) | **DELETE** /CollaborationSpaces/wallPost/{postId} | |
|[**collaborationSpaceControllerUpdateCollaborationSpace**](#collaborationspacecontrollerupdatecollaborationspace) | **PUT** /CollaborationSpaces/{id} | |
|[**collaborationSpaceControllerUpdateWallPost**](#collaborationspacecontrollerupdatewallpost) | **PUT** /CollaborationSpaces/wallPost/{postId} | |

# **collaborationSpaceControllerAddWallPost**
> CollaborationSpaceControllerAddWallPost200Response collaborationSpaceControllerAddWallPost(wallPostCreateDto)


### Example

```typescript
import {
    CollaborationSpacesApi,
    Configuration,
    WallPostCreateDto
} from './api';

const configuration = new Configuration();
const apiInstance = new CollaborationSpacesApi(configuration);

let id: string; // (default to undefined)
let wallPostCreateDto: WallPostCreateDto; //

const { status, data } = await apiInstance.collaborationSpaceControllerAddWallPost(
    id,
    wallPostCreateDto
);
```

### Parameters

|Name | Type | Description  | Notes|
|------------- | ------------- | ------------- | -------------|
| **wallPostCreateDto** | **WallPostCreateDto**|  | |
| **id** | [**string**] |  | defaults to undefined|


### Return type

**CollaborationSpaceControllerAddWallPost200Response**

### Authorization

[bearer](../README.md#bearer)

### HTTP request headers

 - **Content-Type**: application/json
 - **Accept**: application/json


### HTTP response details
| Status code | Description | Response headers |
|-------------|-------------|------------------|
|**200** | Wall Post Added Successfully |  -  |
|**400** | Bad Request |  -  |
|**404** | Not Found |  -  |
|**500** | Internal Server Error |  -  |

[[Back to top]](#) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to Model list]](../README.md#documentation-for-models) [[Back to README]](../README.md)

# **collaborationSpaceControllerCreateCollaborationSpace**
> CollaborationSpaceControllerCreateCollaborationSpace201Response collaborationSpaceControllerCreateCollaborationSpace(collaborationSpaceCreateDto)


### Example

```typescript
import {
    CollaborationSpacesApi,
    Configuration,
    CollaborationSpaceCreateDto
} from './api';

const configuration = new Configuration();
const apiInstance = new CollaborationSpacesApi(configuration);

let collaborationSpaceCreateDto: CollaborationSpaceCreateDto; //

const { status, data } = await apiInstance.collaborationSpaceControllerCreateCollaborationSpace(
    collaborationSpaceCreateDto
);
```

### Parameters

|Name | Type | Description  | Notes|
|------------- | ------------- | ------------- | -------------|
| **collaborationSpaceCreateDto** | **CollaborationSpaceCreateDto**|  | |


### Return type

**CollaborationSpaceControllerCreateCollaborationSpace201Response**

### Authorization

[bearer](../README.md#bearer)

### HTTP request headers

 - **Content-Type**: application/json
 - **Accept**: application/json


### HTTP response details
| Status code | Description | Response headers |
|-------------|-------------|------------------|
|**201** | Collaboration Space Created Successfully |  -  |
|**400** | Bad Request |  -  |
|**404** | Not Found |  -  |
|**500** | Internal Server Error |  -  |

[[Back to top]](#) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to Model list]](../README.md#documentation-for-models) [[Back to README]](../README.md)

# **collaborationSpaceControllerDeleteSpace**
> SpaceMemberControllerAddMemberToSpace204Response collaborationSpaceControllerDeleteSpace()


### Example

```typescript
import {
    CollaborationSpacesApi,
    Configuration
} from './api';

const configuration = new Configuration();
const apiInstance = new CollaborationSpacesApi(configuration);

let spaceId: string; // (default to undefined)

const { status, data } = await apiInstance.collaborationSpaceControllerDeleteSpace(
    spaceId
);
```

### Parameters

|Name | Type | Description  | Notes|
|------------- | ------------- | ------------- | -------------|
| **spaceId** | [**string**] |  | defaults to undefined|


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
|**204** | Collaboration Space Deleted Successfully |  -  |
|**400** | Bad Request |  -  |
|**404** | Not Found |  -  |
|**500** | Internal Server Error |  -  |

[[Back to top]](#) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to Model list]](../README.md#documentation-for-models) [[Back to README]](../README.md)

# **collaborationSpaceControllerFindCollaborationSpaceById**
> CollaborationSpaceControllerFindCollaborationSpaceById200Response collaborationSpaceControllerFindCollaborationSpaceById()


### Example

```typescript
import {
    CollaborationSpacesApi,
    Configuration
} from './api';

const configuration = new Configuration();
const apiInstance = new CollaborationSpacesApi(configuration);

let id: string; // (default to undefined)

const { status, data } = await apiInstance.collaborationSpaceControllerFindCollaborationSpaceById(
    id
);
```

### Parameters

|Name | Type | Description  | Notes|
|------------- | ------------- | ------------- | -------------|
| **id** | [**string**] |  | defaults to undefined|


### Return type

**CollaborationSpaceControllerFindCollaborationSpaceById200Response**

### Authorization

[bearer](../README.md#bearer)

### HTTP request headers

 - **Content-Type**: Not defined
 - **Accept**: application/json


### HTTP response details
| Status code | Description | Response headers |
|-------------|-------------|------------------|
|**200** | Collaboration Space Retrieved Successfully |  -  |
|**400** | Bad Request |  -  |
|**404** | Not Found |  -  |
|**500** | Internal Server Error |  -  |

[[Back to top]](#) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to Model list]](../README.md#documentation-for-models) [[Back to README]](../README.md)

# **collaborationSpaceControllerFindCollaborationSpaces**
> CollaborationSpaceControllerFindCollaborationSpaces200Response collaborationSpaceControllerFindCollaborationSpaces()


### Example

```typescript
import {
    CollaborationSpacesApi,
    Configuration
} from './api';

const configuration = new Configuration();
const apiInstance = new CollaborationSpacesApi(configuration);

let spaceName: string; // (optional) (default to undefined)
let creatorId: string; // (optional) (default to undefined)
let disciplineId: string; // (optional) (default to undefined)
let courseId: string; //Filter by Course ID (optional) (default to undefined)
let memberId: string; //Filter by user membership in the space (optional) (default to undefined)
let isActive: boolean; // (optional) (default to undefined)
let includeDiscipline: boolean; //Include discipline details in the response (optional) (default to undefined)
let includeCreator: boolean; //Include creator details in the response (optional) (default to undefined)
let includeMembers: boolean; //Include members in the response (optional) (default to undefined)
let includeWallPosts: boolean; //Include wall posts in the response (optional) (default to undefined)
let includeNextEvent: boolean; //Include events in the response (optional) (default to undefined)
let search: string; //Search term for space name or description (optional) (default to undefined)
let page: number; //Number of the page to retrieve (optional) (default to 1)
let limit: number; //Number of items per page (optional) (default to 10)

const { status, data } = await apiInstance.collaborationSpaceControllerFindCollaborationSpaces(
    spaceName,
    creatorId,
    disciplineId,
    courseId,
    memberId,
    isActive,
    includeDiscipline,
    includeCreator,
    includeMembers,
    includeWallPosts,
    includeNextEvent,
    search,
    page,
    limit
);
```

### Parameters

|Name | Type | Description  | Notes|
|------------- | ------------- | ------------- | -------------|
| **spaceName** | [**string**] |  | (optional) defaults to undefined|
| **creatorId** | [**string**] |  | (optional) defaults to undefined|
| **disciplineId** | [**string**] |  | (optional) defaults to undefined|
| **courseId** | [**string**] | Filter by Course ID | (optional) defaults to undefined|
| **memberId** | [**string**] | Filter by user membership in the space | (optional) defaults to undefined|
| **isActive** | [**boolean**] |  | (optional) defaults to undefined|
| **includeDiscipline** | [**boolean**] | Include discipline details in the response | (optional) defaults to undefined|
| **includeCreator** | [**boolean**] | Include creator details in the response | (optional) defaults to undefined|
| **includeMembers** | [**boolean**] | Include members in the response | (optional) defaults to undefined|
| **includeWallPosts** | [**boolean**] | Include wall posts in the response | (optional) defaults to undefined|
| **includeNextEvent** | [**boolean**] | Include events in the response | (optional) defaults to undefined|
| **search** | [**string**] | Search term for space name or description | (optional) defaults to undefined|
| **page** | [**number**] | Number of the page to retrieve | (optional) defaults to 1|
| **limit** | [**number**] | Number of items per page | (optional) defaults to 10|


### Return type

**CollaborationSpaceControllerFindCollaborationSpaces200Response**

### Authorization

[bearer](../README.md#bearer)

### HTTP request headers

 - **Content-Type**: Not defined
 - **Accept**: application/json


### HTTP response details
| Status code | Description | Response headers |
|-------------|-------------|------------------|
|**200** | Collaboration Spaces Retrieved Successfully |  -  |
|**400** | Bad Request |  -  |
|**404** | Not Found |  -  |
|**500** | Internal Server Error |  -  |

[[Back to top]](#) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to Model list]](../README.md#documentation-for-models) [[Back to README]](../README.md)

# **collaborationSpaceControllerFindEventsForSpace**
> CollaborationSpaceControllerFindEventsForSpace200Response collaborationSpaceControllerFindEventsForSpace()


### Example

```typescript
import {
    CollaborationSpacesApi,
    Configuration
} from './api';

const configuration = new Configuration();
const apiInstance = new CollaborationSpacesApi(configuration);

let spaceId: string; // (default to undefined)
let eventId: string; // (optional) (default to undefined)
let title: string; // (optional) (default to undefined)
let createdBy: string; // (optional) (default to undefined)
let startTimeFrom: string; // (optional) (default to undefined)
let startTimeTo: string; // (optional) (default to undefined)
let endTimeFrom: string; // (optional) (default to undefined)
let endTimeTo: string; // (optional) (default to undefined)
let onlyUpcoming: boolean; // (optional) (default to undefined)
let orderDirection: 'asc' | 'desc'; //Order direction for sorting events (optional) (default to undefined)
let includeSpace: boolean; //Include CollaborationSpace info for Event (optional) (default to undefined)
let search: string; //Search term for discipline name (optional) (default to undefined)
let page: number; //Number of the page to retrieve (optional) (default to 1)
let limit: number; //Number of items per page (optional) (default to 10)

const { status, data } = await apiInstance.collaborationSpaceControllerFindEventsForSpace(
    spaceId,
    eventId,
    title,
    createdBy,
    startTimeFrom,
    startTimeTo,
    endTimeFrom,
    endTimeTo,
    onlyUpcoming,
    orderDirection,
    includeSpace,
    search,
    page,
    limit
);
```

### Parameters

|Name | Type | Description  | Notes|
|------------- | ------------- | ------------- | -------------|
| **spaceId** | [**string**] |  | defaults to undefined|
| **eventId** | [**string**] |  | (optional) defaults to undefined|
| **title** | [**string**] |  | (optional) defaults to undefined|
| **createdBy** | [**string**] |  | (optional) defaults to undefined|
| **startTimeFrom** | [**string**] |  | (optional) defaults to undefined|
| **startTimeTo** | [**string**] |  | (optional) defaults to undefined|
| **endTimeFrom** | [**string**] |  | (optional) defaults to undefined|
| **endTimeTo** | [**string**] |  | (optional) defaults to undefined|
| **onlyUpcoming** | [**boolean**] |  | (optional) defaults to undefined|
| **orderDirection** | [**&#39;asc&#39; | &#39;desc&#39;**]**Array<&#39;asc&#39; &#124; &#39;desc&#39;>** | Order direction for sorting events | (optional) defaults to undefined|
| **includeSpace** | [**boolean**] | Include CollaborationSpace info for Event | (optional) defaults to undefined|
| **search** | [**string**] | Search term for discipline name | (optional) defaults to undefined|
| **page** | [**number**] | Number of the page to retrieve | (optional) defaults to 1|
| **limit** | [**number**] | Number of items per page | (optional) defaults to 10|


### Return type

**CollaborationSpaceControllerFindEventsForSpace200Response**

### Authorization

[bearer](../README.md#bearer)

### HTTP request headers

 - **Content-Type**: Not defined
 - **Accept**: application/json


### HTTP response details
| Status code | Description | Response headers |
|-------------|-------------|------------------|
|**200** | Events for Collaboration Space Retrieved Successfully |  -  |
|**400** | Bad Request |  -  |
|**404** | Not Found |  -  |
|**500** | Internal Server Error |  -  |

[[Back to top]](#) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to Model list]](../README.md#documentation-for-models) [[Back to README]](../README.md)

# **collaborationSpaceControllerFindWallPost**
> CollaborationSpaceControllerFindWallPost200Response collaborationSpaceControllerFindWallPost()


### Example

```typescript
import {
    CollaborationSpacesApi,
    Configuration
} from './api';

const configuration = new Configuration();
const apiInstance = new CollaborationSpacesApi(configuration);

let postId: string; // (default to undefined)

const { status, data } = await apiInstance.collaborationSpaceControllerFindWallPost(
    postId
);
```

### Parameters

|Name | Type | Description  | Notes|
|------------- | ------------- | ------------- | -------------|
| **postId** | [**string**] |  | defaults to undefined|


### Return type

**CollaborationSpaceControllerFindWallPost200Response**

### Authorization

[bearer](../README.md#bearer)

### HTTP request headers

 - **Content-Type**: Not defined
 - **Accept**: application/json


### HTTP response details
| Status code | Description | Response headers |
|-------------|-------------|------------------|
|**200** | Wall Post Retrieved Successfully |  -  |
|**400** | Bad Request |  -  |
|**404** | Not Found |  -  |
|**500** | Internal Server Error |  -  |

[[Back to top]](#) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to Model list]](../README.md#documentation-for-models) [[Back to README]](../README.md)

# **collaborationSpaceControllerFindWallPostsForSpace**
> CollaborationSpaceControllerFindWallPostsForSpace200Response collaborationSpaceControllerFindWallPostsForSpace()


### Example

```typescript
import {
    CollaborationSpacesApi,
    Configuration
} from './api';

const configuration = new Configuration();
const apiInstance = new CollaborationSpacesApi(configuration);

let spaceId: string; // (default to undefined)
let creatorId: string; //Creator ID (optional) (default to undefined)
let includeCreator: boolean; //Include Creator data entity details (optional) (default to undefined)
let includeAttachments: boolean; //Include Attachments data entity details (optional) (default to undefined)
let search: string; //Search term for discipline name (optional) (default to undefined)
let page: number; //Number of the page to retrieve (optional) (default to 1)
let limit: number; //Number of items per page (optional) (default to 10)

const { status, data } = await apiInstance.collaborationSpaceControllerFindWallPostsForSpace(
    spaceId,
    creatorId,
    includeCreator,
    includeAttachments,
    search,
    page,
    limit
);
```

### Parameters

|Name | Type | Description  | Notes|
|------------- | ------------- | ------------- | -------------|
| **spaceId** | [**string**] |  | defaults to undefined|
| **creatorId** | [**string**] | Creator ID | (optional) defaults to undefined|
| **includeCreator** | [**boolean**] | Include Creator data entity details | (optional) defaults to undefined|
| **includeAttachments** | [**boolean**] | Include Attachments data entity details | (optional) defaults to undefined|
| **search** | [**string**] | Search term for discipline name | (optional) defaults to undefined|
| **page** | [**number**] | Number of the page to retrieve | (optional) defaults to 1|
| **limit** | [**number**] | Number of items per page | (optional) defaults to 10|


### Return type

**CollaborationSpaceControllerFindWallPostsForSpace200Response**

### Authorization

[bearer](../README.md#bearer)

### HTTP request headers

 - **Content-Type**: Not defined
 - **Accept**: application/json


### HTTP response details
| Status code | Description | Response headers |
|-------------|-------------|------------------|
|**200** | WallPosts retrieved successfully |  -  |
|**400** | Bad Request |  -  |
|**404** | Not Found |  -  |
|**500** | Internal Server Error |  -  |

[[Back to top]](#) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to Model list]](../README.md#documentation-for-models) [[Back to README]](../README.md)

# **collaborationSpaceControllerGetSpaceStats**
> CollaborationSpaceControllerGetSpaceStats200Response collaborationSpaceControllerGetSpaceStats()


### Example

```typescript
import {
    CollaborationSpacesApi,
    Configuration
} from './api';

const configuration = new Configuration();
const apiInstance = new CollaborationSpacesApi(configuration);

let id: string; // (default to undefined)

const { status, data } = await apiInstance.collaborationSpaceControllerGetSpaceStats(
    id
);
```

### Parameters

|Name | Type | Description  | Notes|
|------------- | ------------- | ------------- | -------------|
| **id** | [**string**] |  | defaults to undefined|


### Return type

**CollaborationSpaceControllerGetSpaceStats200Response**

### Authorization

[bearer](../README.md#bearer)

### HTTP request headers

 - **Content-Type**: Not defined
 - **Accept**: application/json


### HTTP response details
| Status code | Description | Response headers |
|-------------|-------------|------------------|
|**200** | Collaboration Space Stats Retrieved Successfully |  -  |
|**400** | Bad Request |  -  |
|**404** | Not Found |  -  |
|**500** | Internal Server Error |  -  |

[[Back to top]](#) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to Model list]](../README.md#documentation-for-models) [[Back to README]](../README.md)

# **collaborationSpaceControllerRemoveWallPost**
> SpaceMemberControllerAddMemberToSpace204Response collaborationSpaceControllerRemoveWallPost()


### Example

```typescript
import {
    CollaborationSpacesApi,
    Configuration
} from './api';

const configuration = new Configuration();
const apiInstance = new CollaborationSpacesApi(configuration);

let postId: string; // (default to undefined)

const { status, data } = await apiInstance.collaborationSpaceControllerRemoveWallPost(
    postId
);
```

### Parameters

|Name | Type | Description  | Notes|
|------------- | ------------- | ------------- | -------------|
| **postId** | [**string**] |  | defaults to undefined|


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
|**204** | Wall Post Removed Successfully |  -  |
|**400** | Bad Request |  -  |
|**404** | Not Found |  -  |
|**500** | Internal Server Error |  -  |

[[Back to top]](#) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to Model list]](../README.md#documentation-for-models) [[Back to README]](../README.md)

# **collaborationSpaceControllerUpdateCollaborationSpace**
> CollaborationSpaceControllerCreateCollaborationSpace201Response collaborationSpaceControllerUpdateCollaborationSpace(collaborationSpaceUpdateDto)


### Example

```typescript
import {
    CollaborationSpacesApi,
    Configuration,
    CollaborationSpaceUpdateDto
} from './api';

const configuration = new Configuration();
const apiInstance = new CollaborationSpacesApi(configuration);

let id: string; // (default to undefined)
let collaborationSpaceUpdateDto: CollaborationSpaceUpdateDto; //

const { status, data } = await apiInstance.collaborationSpaceControllerUpdateCollaborationSpace(
    id,
    collaborationSpaceUpdateDto
);
```

### Parameters

|Name | Type | Description  | Notes|
|------------- | ------------- | ------------- | -------------|
| **collaborationSpaceUpdateDto** | **CollaborationSpaceUpdateDto**|  | |
| **id** | [**string**] |  | defaults to undefined|


### Return type

**CollaborationSpaceControllerCreateCollaborationSpace201Response**

### Authorization

[bearer](../README.md#bearer)

### HTTP request headers

 - **Content-Type**: application/json
 - **Accept**: application/json


### HTTP response details
| Status code | Description | Response headers |
|-------------|-------------|------------------|
|**200** | Collaboration Space Updated Successfully |  -  |
|**400** | Bad Request |  -  |
|**404** | Not Found |  -  |
|**500** | Internal Server Error |  -  |

[[Back to top]](#) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to Model list]](../README.md#documentation-for-models) [[Back to README]](../README.md)

# **collaborationSpaceControllerUpdateWallPost**
> CollaborationSpaceControllerAddWallPost200Response collaborationSpaceControllerUpdateWallPost(wallPostUpdateDto)


### Example

```typescript
import {
    CollaborationSpacesApi,
    Configuration,
    WallPostUpdateDto
} from './api';

const configuration = new Configuration();
const apiInstance = new CollaborationSpacesApi(configuration);

let postId: string; // (default to undefined)
let wallPostUpdateDto: WallPostUpdateDto; //

const { status, data } = await apiInstance.collaborationSpaceControllerUpdateWallPost(
    postId,
    wallPostUpdateDto
);
```

### Parameters

|Name | Type | Description  | Notes|
|------------- | ------------- | ------------- | -------------|
| **wallPostUpdateDto** | **WallPostUpdateDto**|  | |
| **postId** | [**string**] |  | defaults to undefined|


### Return type

**CollaborationSpaceControllerAddWallPost200Response**

### Authorization

[bearer](../README.md#bearer)

### HTTP request headers

 - **Content-Type**: application/json
 - **Accept**: application/json


### HTTP response details
| Status code | Description | Response headers |
|-------------|-------------|------------------|
|**200** | Wall Post Updated Successfully |  -  |
|**400** | Bad Request |  -  |
|**404** | Not Found |  -  |
|**500** | Internal Server Error |  -  |

[[Back to top]](#) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to Model list]](../README.md#documentation-for-models) [[Back to README]](../README.md)

