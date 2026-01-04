# DashboardApi

All URIs are relative to *http://localhost*

|Method | HTTP request | Description|
|------------- | ------------- | -------------|
|[**dashboardControllerGetAdminDashboardSummary**](#dashboardcontrollergetadmindashboardsummary) | **GET** /Dashboard/admin/summary | |
|[**dashboardControllerGetDashboardData**](#dashboardcontrollergetdashboarddata) | **GET** /Dashboard | |

# **dashboardControllerGetAdminDashboardSummary**
> DashboardControllerGetAdminDashboardSummary200Response dashboardControllerGetAdminDashboardSummary()


### Example

```typescript
import {
    DashboardApi,
    Configuration
} from './api';

const configuration = new Configuration();
const apiInstance = new DashboardApi(configuration);

const { status, data } = await apiInstance.dashboardControllerGetAdminDashboardSummary();
```

### Parameters
This endpoint does not have any parameters.


### Return type

**DashboardControllerGetAdminDashboardSummary200Response**

### Authorization

[bearer](../README.md#bearer)

### HTTP request headers

 - **Content-Type**: Not defined
 - **Accept**: application/json


### HTTP response details
| Status code | Description | Response headers |
|-------------|-------------|------------------|
|**200** | Admin Dashboard Summary Retrieved Successfully |  -  |
|**400** | Bad Request |  -  |
|**404** | Not Found |  -  |
|**500** | Internal Server Error |  -  |

[[Back to top]](#) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to Model list]](../README.md#documentation-for-models) [[Back to README]](../README.md)

# **dashboardControllerGetDashboardData**
> DashboardControllerGetDashboardData200Response dashboardControllerGetDashboardData()


### Example

```typescript
import {
    DashboardApi,
    Configuration
} from './api';

const configuration = new Configuration();
const apiInstance = new DashboardApi(configuration);

const { status, data } = await apiInstance.dashboardControllerGetDashboardData();
```

### Parameters
This endpoint does not have any parameters.


### Return type

**DashboardControllerGetDashboardData200Response**

### Authorization

[bearer](../README.md#bearer)

### HTTP request headers

 - **Content-Type**: Not defined
 - **Accept**: application/json


### HTTP response details
| Status code | Description | Response headers |
|-------------|-------------|------------------|
|**200** | Dashboard Data Retrieved Successfully |  -  |
|**400** | Bad Request |  -  |
|**404** | Not Found |  -  |
|**500** | Internal Server Error |  -  |

[[Back to top]](#) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to Model list]](../README.md#documentation-for-models) [[Back to README]](../README.md)

