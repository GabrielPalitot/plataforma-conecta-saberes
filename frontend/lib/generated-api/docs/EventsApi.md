# EventsApi

All URIs are relative to *http://localhost*

|Method | HTTP request | Description|
|------------- | ------------- | -------------|
|[**eventControllerCreateEvent**](#eventcontrollercreateevent) | **POST** /Events | |
|[**eventControllerDeleteEvent**](#eventcontrollerdeleteevent) | **DELETE** /Events/{id} | |
|[**eventControllerGetAllEvents**](#eventcontrollergetallevents) | **GET** /Events | |
|[**eventControllerGetEventById**](#eventcontrollergeteventbyid) | **GET** /Events/{id} | |
|[**eventControllerGetMyEvents**](#eventcontrollergetmyevents) | **GET** /Events/my-events/me | |
|[**eventControllerUpdateEvent**](#eventcontrollerupdateevent) | **PUT** /Events/{id} | |

# **eventControllerCreateEvent**
> EventControllerCreateEvent201Response eventControllerCreateEvent(eventCreateDto)


### Example

```typescript
import {
    EventsApi,
    Configuration,
    EventCreateDto
} from './api';

const configuration = new Configuration();
const apiInstance = new EventsApi(configuration);

let eventCreateDto: EventCreateDto; //

const { status, data } = await apiInstance.eventControllerCreateEvent(
    eventCreateDto
);
```

### Parameters

|Name | Type | Description  | Notes|
|------------- | ------------- | ------------- | -------------|
| **eventCreateDto** | **EventCreateDto**|  | |


### Return type

**EventControllerCreateEvent201Response**

### Authorization

[bearer](../README.md#bearer)

### HTTP request headers

 - **Content-Type**: application/json
 - **Accept**: application/json


### HTTP response details
| Status code | Description | Response headers |
|-------------|-------------|------------------|
|**201** | Event Created Successfully |  -  |
|**400** | Bad Request |  -  |
|**404** | Not Found |  -  |
|**500** | Internal Server Error |  -  |

[[Back to top]](#) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to Model list]](../README.md#documentation-for-models) [[Back to README]](../README.md)

# **eventControllerDeleteEvent**
> SpaceMemberControllerAddMemberToSpace204Response eventControllerDeleteEvent()


### Example

```typescript
import {
    EventsApi,
    Configuration
} from './api';

const configuration = new Configuration();
const apiInstance = new EventsApi(configuration);

let id: string; // (default to undefined)

const { status, data } = await apiInstance.eventControllerDeleteEvent(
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
|**204** | Event Deleted Successfully |  -  |
|**400** | Bad Request |  -  |
|**404** | Not Found |  -  |
|**500** | Internal Server Error |  -  |

[[Back to top]](#) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to Model list]](../README.md#documentation-for-models) [[Back to README]](../README.md)

# **eventControllerGetAllEvents**
> CollaborationSpaceControllerFindEventsForSpace200Response eventControllerGetAllEvents()


### Example

```typescript
import {
    EventsApi,
    Configuration
} from './api';

const configuration = new Configuration();
const apiInstance = new EventsApi(configuration);

let eventId: string; // (optional) (default to undefined)
let title: string; // (optional) (default to undefined)
let spaceId: string; // (optional) (default to undefined)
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

const { status, data } = await apiInstance.eventControllerGetAllEvents(
    eventId,
    title,
    spaceId,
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
| **eventId** | [**string**] |  | (optional) defaults to undefined|
| **title** | [**string**] |  | (optional) defaults to undefined|
| **spaceId** | [**string**] |  | (optional) defaults to undefined|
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
|**200** | Events Retrieved Successfully |  -  |
|**400** | Bad Request |  -  |
|**404** | Not Found |  -  |
|**500** | Internal Server Error |  -  |

[[Back to top]](#) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to Model list]](../README.md#documentation-for-models) [[Back to README]](../README.md)

# **eventControllerGetEventById**
> EventControllerGetEventById200Response eventControllerGetEventById()


### Example

```typescript
import {
    EventsApi,
    Configuration
} from './api';

const configuration = new Configuration();
const apiInstance = new EventsApi(configuration);

let id: string; // (default to undefined)

const { status, data } = await apiInstance.eventControllerGetEventById(
    id
);
```

### Parameters

|Name | Type | Description  | Notes|
|------------- | ------------- | ------------- | -------------|
| **id** | [**string**] |  | defaults to undefined|


### Return type

**EventControllerGetEventById200Response**

### Authorization

[bearer](../README.md#bearer)

### HTTP request headers

 - **Content-Type**: Not defined
 - **Accept**: application/json


### HTTP response details
| Status code | Description | Response headers |
|-------------|-------------|------------------|
|**200** | Event Retrieved Successfully |  -  |
|**400** | Bad Request |  -  |
|**404** | Not Found |  -  |
|**500** | Internal Server Error |  -  |

[[Back to top]](#) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to Model list]](../README.md#documentation-for-models) [[Back to README]](../README.md)

# **eventControllerGetMyEvents**
> EventControllerGetMyEvents200Response eventControllerGetMyEvents()


### Example

```typescript
import {
    EventsApi,
    Configuration
} from './api';

const configuration = new Configuration();
const apiInstance = new EventsApi(configuration);

const { status, data } = await apiInstance.eventControllerGetMyEvents();
```

### Parameters
This endpoint does not have any parameters.


### Return type

**EventControllerGetMyEvents200Response**

### Authorization

[bearer](../README.md#bearer)

### HTTP request headers

 - **Content-Type**: Not defined
 - **Accept**: application/json


### HTTP response details
| Status code | Description | Response headers |
|-------------|-------------|------------------|
|**200** | All Events Retrieved Successfully |  -  |
|**400** | Bad Request |  -  |
|**404** | Not Found |  -  |
|**500** | Internal Server Error |  -  |

[[Back to top]](#) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to Model list]](../README.md#documentation-for-models) [[Back to README]](../README.md)

# **eventControllerUpdateEvent**
> EventControllerCreateEvent201Response eventControllerUpdateEvent(eventUpdateDto)


### Example

```typescript
import {
    EventsApi,
    Configuration,
    EventUpdateDto
} from './api';

const configuration = new Configuration();
const apiInstance = new EventsApi(configuration);

let id: string; // (default to undefined)
let eventUpdateDto: EventUpdateDto; //

const { status, data } = await apiInstance.eventControllerUpdateEvent(
    id,
    eventUpdateDto
);
```

### Parameters

|Name | Type | Description  | Notes|
|------------- | ------------- | ------------- | -------------|
| **eventUpdateDto** | **EventUpdateDto**|  | |
| **id** | [**string**] |  | defaults to undefined|


### Return type

**EventControllerCreateEvent201Response**

### Authorization

[bearer](../README.md#bearer)

### HTTP request headers

 - **Content-Type**: application/json
 - **Accept**: application/json


### HTTP response details
| Status code | Description | Response headers |
|-------------|-------------|------------------|
|**200** | Event Updated Successfully |  -  |
|**400** | Bad Request |  -  |
|**404** | Not Found |  -  |
|**500** | Internal Server Error |  -  |

[[Back to top]](#) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to Model list]](../README.md#documentation-for-models) [[Back to README]](../README.md)

