# EventParticipationsApi

All URIs are relative to *http://localhost*

|Method | HTTP request | Description|
|------------- | ------------- | -------------|
|[**eventParticipationControllerCancelParticipation**](#eventparticipationcontrollercancelparticipation) | **DELETE** /EventParticipations/{eventId}/cancel | |
|[**eventParticipationControllerGetEventParticipants**](#eventparticipationcontrollergeteventparticipants) | **GET** /EventParticipations/events/{eventId}/participants | |
|[**eventParticipationControllerGetParticipation**](#eventparticipationcontrollergetparticipation) | **GET** /EventParticipations/participations/me | |
|[**eventParticipationControllerParticipateEvent**](#eventparticipationcontrollerparticipateevent) | **POST** /EventParticipations/{eventId}/participate | |

# **eventParticipationControllerCancelParticipation**
> SpaceMemberControllerAddMemberToSpace204Response eventParticipationControllerCancelParticipation()


### Example

```typescript
import {
    EventParticipationsApi,
    Configuration
} from './api';

const configuration = new Configuration();
const apiInstance = new EventParticipationsApi(configuration);

let eventId: string; // (default to undefined)

const { status, data } = await apiInstance.eventParticipationControllerCancelParticipation(
    eventId
);
```

### Parameters

|Name | Type | Description  | Notes|
|------------- | ------------- | ------------- | -------------|
| **eventId** | [**string**] |  | defaults to undefined|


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
|**204** | Event Participation Canceled Successfully |  -  |
|**400** | Bad Request |  -  |
|**404** | Not Found |  -  |
|**500** | Internal Server Error |  -  |

[[Back to top]](#) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to Model list]](../README.md#documentation-for-models) [[Back to README]](../README.md)

# **eventParticipationControllerGetEventParticipants**
> EventParticipationControllerGetEventParticipants200Response eventParticipationControllerGetEventParticipants()


### Example

```typescript
import {
    EventParticipationsApi,
    Configuration
} from './api';

const configuration = new Configuration();
const apiInstance = new EventParticipationsApi(configuration);

let eventId: string; // (default to undefined)
let page: number; //Page number (optional) (default to undefined)
let limit: number; //Number of items per page (optional) (default to undefined)

const { status, data } = await apiInstance.eventParticipationControllerGetEventParticipants(
    eventId,
    page,
    limit
);
```

### Parameters

|Name | Type | Description  | Notes|
|------------- | ------------- | ------------- | -------------|
| **eventId** | [**string**] |  | defaults to undefined|
| **page** | [**number**] | Page number | (optional) defaults to undefined|
| **limit** | [**number**] | Number of items per page | (optional) defaults to undefined|


### Return type

**EventParticipationControllerGetEventParticipants200Response**

### Authorization

[bearer](../README.md#bearer)

### HTTP request headers

 - **Content-Type**: Not defined
 - **Accept**: application/json


### HTTP response details
| Status code | Description | Response headers |
|-------------|-------------|------------------|
|**200** | Event Participants Fetched Successfully |  -  |
|**400** | Bad Request |  -  |
|**404** | Not Found |  -  |
|**500** | Internal Server Error |  -  |

[[Back to top]](#) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to Model list]](../README.md#documentation-for-models) [[Back to README]](../README.md)

# **eventParticipationControllerGetParticipation**
> EventParticipationControllerGetParticipation200Response eventParticipationControllerGetParticipation()


### Example

```typescript
import {
    EventParticipationsApi,
    Configuration
} from './api';

const configuration = new Configuration();
const apiInstance = new EventParticipationsApi(configuration);

const { status, data } = await apiInstance.eventParticipationControllerGetParticipation();
```

### Parameters
This endpoint does not have any parameters.


### Return type

**EventParticipationControllerGetParticipation200Response**

### Authorization

[bearer](../README.md#bearer)

### HTTP request headers

 - **Content-Type**: Not defined
 - **Accept**: application/json


### HTTP response details
| Status code | Description | Response headers |
|-------------|-------------|------------------|
|**200** | Event Participation Fetched Successfully |  -  |
|**400** | Bad Request |  -  |
|**404** | Not Found |  -  |
|**500** | Internal Server Error |  -  |

[[Back to top]](#) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to Model list]](../README.md#documentation-for-models) [[Back to README]](../README.md)

# **eventParticipationControllerParticipateEvent**
> EventParticipationControllerParticipateEvent201Response eventParticipationControllerParticipateEvent(eventParticipationCreateDto)


### Example

```typescript
import {
    EventParticipationsApi,
    Configuration,
    EventParticipationCreateDto
} from './api';

const configuration = new Configuration();
const apiInstance = new EventParticipationsApi(configuration);

let eventId: string; // (default to undefined)
let eventParticipationCreateDto: EventParticipationCreateDto; //

const { status, data } = await apiInstance.eventParticipationControllerParticipateEvent(
    eventId,
    eventParticipationCreateDto
);
```

### Parameters

|Name | Type | Description  | Notes|
|------------- | ------------- | ------------- | -------------|
| **eventParticipationCreateDto** | **EventParticipationCreateDto**|  | |
| **eventId** | [**string**] |  | defaults to undefined|


### Return type

**EventParticipationControllerParticipateEvent201Response**

### Authorization

[bearer](../README.md#bearer)

### HTTP request headers

 - **Content-Type**: application/json
 - **Accept**: application/json


### HTTP response details
| Status code | Description | Response headers |
|-------------|-------------|------------------|
|**201** | Event Participation Created Successfully |  -  |
|**400** | Bad Request |  -  |
|**404** | Not Found |  -  |
|**500** | Internal Server Error |  -  |

[[Back to top]](#) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to Model list]](../README.md#documentation-for-models) [[Back to README]](../README.md)

