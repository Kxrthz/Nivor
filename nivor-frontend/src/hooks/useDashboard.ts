import {useQuery} from '@tanstack/react-query';import {dashboardApi} from '../lib/api/dashboardApi';import {queryKeys} from '../lib/queryKeys';import {localDateString} from '../lib/utils'
export function useDashboard(){const date=localDateString();return useQuery({queryKey:[...queryKeys.dashboard,date],queryFn:()=>dashboardApi.summary(date)})}
