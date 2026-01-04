# SpaceMembersApi

All URIs are relative to *http://localhost*

|Method | HTTP request | Description|
|------------- | ------------- | -------------|
|[**spaceMemberControllerAddMemberToSpace**](#spacemembercontrolleraddmembertospace) | **POST** /SpaceMembers/{spaceId}/members | |
|[**spaceMemberControllerFindMembersInSpace**](#spacemembercontrollerfindmembersinspace) | **GET** /SpaceMembers/{spaceId}/members | |
|[**spaceMemberControllerGetMyRole**](#spacemembercontrollergetmyrole) | **GET** /SpaceMembers/{spaceId}/my-role | |
|[**spaceMemberControllerGetStats**](#spacemembercontrollergetstats) | **GET** /SpaceMembers/{spaceId}/stats | |
|[**spaceMemberControllerRemoveMemberFromSpace**](#spacemembercontrollerremovememberfromspace) | **DELETE** /SpaceMembers/{spaceId}/members/{userId} | |
|[**spaceMemberControllerUpdateMemberInSpace**](#spacemembercontrollerupdatememberinspace) | **PUT** /SpaceMembers/{spaceId}/members/upgrade/{userId} | |

# **spaceMemberControllerAddMemberToSpace**
> SpaceMemberControllerAddMemberToSpace204Response spaceMemberControllerAddMemberToSpace(addMemberDto)


### Example

```typescript
import {
    SpaceMembersApi,
    Configuration,
    AddMemberDto
} from './api';

const configuration = new Configuration();
const apiInstance = new SpaceMembersApi(configuration);

let spaceId: string; // (default to undefined)
let addMemberDto: AddMemberDto; //

const { status, data } = await apiInstance.spaceMemberControllerAddMemberToSpace(
    spaceId,
    addMemberDto
);
```

### Parameters

|Name | Type | Description  | Notes|
|------------- | ------------- | ------------- | -------------|
| **addMemberDto** | **AddMemberDto**|  | |
| **spaceId** | [**string**] |  | defaults to undefined|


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
|**204** | Member Added to Collaboration Space Successfully |  -  |
|**400** | Bad Request |  -  |
|**404** | Not Found |  -  |
|**500** | Internal Server Error |  -  |

[[Back to top]](#) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to Model list]](../README.md#documentation-for-models) [[Back to README]](../README.md)

# **spaceMemberControllerFindMembersInSpace**
> SpaceMemberControllerFindMembersInSpace200Response spaceMemberControllerFindMembersInSpace()


### Example

```typescript
import {
    SpaceMembersApi,
    Configuration
} from './api';

const configuration = new Configuration();
const apiInstance = new SpaceMembersApi(configuration);

let spaceId: string; // (default to undefined)
let spaceRole: 'PARTICIPANT' | 'MODERATOR' | 'OWNER'; //Creator ID (optional) (default to undefined)
let includeMember: boolean; //Include member data (optional) (default to undefined)
let search: string; //Search term for SpaceMember name (optional) (default to undefined)
let page: number; //Number of the page to retrieve (optional) (default to 1)
let limit: number; //Number of items per page (optional) (default to 10)

const { status, data } = await apiInstance.spaceMemberControllerFindMembersInSpace(
    spaceId,
    spaceRole,
    includeMember,
    search,
    page,
    limit
);
```

### Parameters

|Name | Type | Description  | Notes|
|------------- | ------------- | ------------- | -------------|
| **spaceId** | [**string**] |  | defaults to undefined|
| **spaceRole** | [**&#39;PARTICIPANT&#39; | &#39;MODERATOR&#39; | &#39;OWNER&#39;**]**Array<&#39;PARTICIPANT&#39; &#124; &#39;MODERATOR&#39; &#124; &#39;OWNER&#39;>** | Creator ID | (optional) defaults to undefined|
| **includeMember** | [**boolean**] | Include member data | (optional) defaults to undefined|
| **search** | [**string**] | Search term for SpaceMember name | (optional) defaults to undefined|
| **page** | [**number**] | Number of the page to retrieve | (optional) defaults to 1|
| **limit** | [**number**] | Number of items per page | (optional) defaults to 10|


### Return type

**SpaceMemberControllerFindMembersInSpace200Response**

### Authorization

[bearer](../README.md#bearer)

### HTTP request headers

 - **Content-Type**: Not defined
 - **Accept**: application/json


### HTTP response details
| Status code | Description | Response headers |
|-------------|-------------|------------------|
|**200** | Members Found in Collaboration Space Successfully |  -  |
|**400** | Bad Request |  -  |
|**404** | Not Found |  -  |
|**500** | Internal Server Error |  -  |

[[Back to top]](#) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to Model list]](../README.md#documentation-for-models) [[Back to README]](../README.md)

# **spaceMemberControllerGetMyRole**
> SpaceMemberControllerGetMyRole200Response spaceMemberControllerGetMyRole()


### Example

```typescript
import {
    SpaceMembersApi,
    Configuration
} from './api';

const configuration = new Configuration();
const apiInstance = new SpaceMembersApi(configuration);

let spaceId: string; // (default to undefined)

const { status, data } = await apiInstance.spaceMemberControllerGetMyRole(
    spaceId
);
```

### Parameters

|Name | Type | Description  | Notes|
|------------- | ------------- | ------------- | -------------|
| **spaceId** | [**string**] |  | defaults to undefined|


### Return type

**SpaceMemberControllerGetMyRole200Response**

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

# **spaceMemberControllerGetStats**
> SpaceMemberControllerGetStats200Response spaceMemberControllerGetStats()


### Example

```typescript
import {
    SpaceMembersApi,
    Configuration
} from './api';

const configuration = new Configuration();
const apiInstance = new SpaceMembersApi(configuration);

let spaceId: string; // (default to undefined)

const { status, data } = await apiInstance.spaceMemberControllerGetStats(
    spaceId
);
```

### Parameters

|Name | Type | Description  | Notes|
|------------- | ------------- | ------------- | -------------|
| **spaceId** | [**string**] |  | defaults to undefined|


### Return type

**SpaceMemberControllerGetStats200Response**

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

# **spaceMemberControllerRemoveMemberFromSpace**
> SpaceMemberControllerAddMemberToSpace204Response spaceMemberControllerRemoveMemberFromSpace()


### Example

```typescript
import {
    SpaceMembersApi,
    Configuration
} from './api';

const configuration = new Configuration();
const apiInstance = new SpaceMembersApi(configuration);

let spaceId: string; // (default to undefined)
let userId: string; // (default to undefined)

const { status, data } = await apiInstance.spaceMemberControllerRemoveMemberFromSpace(
    spaceId,
    userId
);
```

### Parameters

|Name | Type | Description  | Notes|
|------------- | ------------- | ------------- | -------------|
| **spaceId** | [**string**] |  | defaults to undefined|
| **userId** | [**string**] |  | defaults to undefined|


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
|**204** | Member Removed from Collaboration Space Successfully |  -  |
|**400** | Bad Request |  -  |
|**404** | Not Found |  -  |
|**500** | Internal Server Error |  -  |

[[Back to top]](#) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to Model list]](../README.md#documentation-for-models) [[Back to README]](../README.md)

# **spaceMemberControllerUpdateMemberInSpace**
> SpaceMemberControllerAddMemberToSpace204Response spaceMemberControllerUpdateMemberInSpace(updateMemberInSpaceDto)


### Example

```typescript
import {
    SpaceMembersApi,
    Configuration,
    UpdateMemberInSpaceDto
} from './api';

const configuration = new Configuration();
const apiInstance = new SpaceMembersApi(configuration);

let spaceId: string; // (default to undefined)
let userId: string; // (default to undefined)
let updateMemberInSpaceDto: UpdateMemberInSpaceDto; //

const { status, data } = await apiInstance.spaceMemberControllerUpdateMemberInSpace(
    spaceId,
    userId,
    updateMemberInSpaceDto
);
```

### Parameters

|Name | Type | Description  | Notes|
|------------- | ------------- | ------------- | -------------|
| **updateMemberInSpaceDto** | **UpdateMemberInSpaceDto**|  | |
| **spaceId** | [**string**] |  | defaults to undefined|
| **userId** | [**string**] |  | defaults to undefined|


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
|**204** | Member Upgraded to Moderator Role in Collaboration Space Successfully |  -  |
|**400** | Bad Request |  -  |
|**404** | Not Found |  -  |
|**500** | Internal Server Error |  -  |

[[Back to top]](#) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to Model list]](../README.md#documentation-for-models) [[Back to README]](../README.md)

