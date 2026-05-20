// export const search1 = `index="multicheck"
// | table URL, Response_Time, status,Method, location, isp_provider, interval, _time
// | rename "URL" as "Url", "Response_Time" as Response_Time, "status" as status, Method as Method, location as location, isp_provider as isp_provider, interval as interval
// | where Url NOT NULL

// import { Search } from "../../components/SearchForm/TimeSelect";

type Search = {
    search: string;
    name: string;
};
// `
export const distributedTrace = `index=otel [search index="otel" trace_id="0f768d4451624fba9a882589c3c28210" 
| fields trace_id
| dedup trace_id
| head 500
| table trace_id
| format] 
| eval new_end_time = strftime(end_time/pow(10,9), "%Y-%m-%d %H:%M:%S.%Q")
| eval new_start_time = strftime(start_time/pow(10,9), "%Y-%m-%d %H:%M:%S.%Q")
| eval duration = round((end_time - start_time) * 1000 / pow(10,9), 5)
| eventstats min(start_time) as min_start_time
| eval absolute_start_time = round((start_time - min_start_time) * 1000/ pow(10,9), 5)
| table parent_span_id span_id name trace_id new_start_time new_end_time absolute_start_time duration attributes.http.status_code service.name 
| sort absolute_start_time, -duration`;

export const serviceGraph = `| from datamodel:"APM_Otel.otel"
| fields span_id parent_span_id service.name
| rename service.name as servicename 
|join left=L right=R
where L.span_id=R.parent_span_id
[| from datamodel:"APM_Otel.otel" | fields span_id parent_span_id service.name| rename service.name as servicename ]
|stats values(R.servicename)  by L.servicename
| rename values(R.servicename) as dest_service , L.servicename as src_service`;

export const serviceInfor = `| from datamodel:"APM_Otel.otel"
| fields trace_id status.code status service.name
| rename status.code as statuscode
| eval status = if(statuscode == "STATUS_CODE_UNSET" or statuscode == "STATUS_CODE_OK" or isnull(statuscode), "ok", "notok")
|stats count by status service.name
| eventstats sum(count) by service.name  
| rename sum(count) as total, service.name  as service
| where status = "ok" 
| eval percentage=round(count*100/total, 2)
|table service  percentage
|join service[| from datamodel:"APM_Otel.otel"
| eval duration=round((end_time-start_time)/pow(10,9),5)
| fields span_id parent_span_id service.name duration
|rename service.name as service
|stats avg(duration) count min(_time) by service
|rename avg(duration) as avg, count as total_request, min(_time) as minTime
|eval latency =round(avg,3)
|eval currentTime = now()
| eval reqs = round(total_request/(currentTime - minTime), 3)
|table service latency, reqs]`

export const serviceGraphReq = `| from datamodel:"APM_Otel.otel"
|fields status.code service.name
| rename status.code as statuscode
| eval status = if(statuscode == "STATUS_CODE_UNSET" or statuscode == "STATUS_CODE_OK" or isnull(statuscode), "ok", "notok")
|stats count by status service.name
| eventstats sum(count) by service.name  
| rename sum(count) as total, service.name  as src_service
| where status = "ok" 
| eval errorRate=round(count*100/total, 2)
|table src_service  errorRate
|join src_service[| from datamodel:"APM_Otel.otel"
|join type=left left=L right=R where L.span_id=R.parent_span_id
[| from datamodel:"APM_Otel.otel" | fields span_id parent_span_id service.name]
|stats values(R.service.name)  by L.service.name
| rename values(R.service.name) as dest_service , L.service.name as src_service] 
| join type=left src_service[| from datamodel:"APM_Otel.otel"
| eval duration=(end_time-start_time)/pow(10,9)
|rename service.name as src_service
|stats avg(duration) count min(_time) by src_service
|rename avg(duration) as avg, count as total_request, min(_time) as minTime
|eval latency =round(avg,3)
|eval currentTime = now()
| eval reqs = round(total_request/(currentTime - minTime), 3)
|table src_service latency,reqs]
|table src_service	dest_service reqs latency errorRate`;

export const traceTable = `| datamodel APM_Otel otel search
| fields name attributes.db.statement attributes.http.method attributes.http.target attributes.http.url service.name end_time start_time attributes.http.status_code trace_id parent_span_id span_id
| eval endTime = strftime(end_time/pow(10,9),"%Y-%m-%d %H:%M:%S.%Q")
| eval startTime = strftime(start_time/pow(10,9),"%Y-%m-%d %H:%M:%S.%Q")
| eval duration=round((end_time-start_time)/pow(10,9),3)
|search name=*
|rename attributes.db.statement as dbstatement attributes.http.method as method attributes.http.target as target attributes.http.url as url
|eval null=NULL()
|eval temp=coalesce(null,dbstatement,target,url)
|eval trace=coalesce(temp,name)
| eventstats  count(span_id) as span by trace_id
|table parent_span_id span_id name trace_id startTime endTime duration attributes.http.status_code service.name method trace span 
|rename attributes.http.status_code as status, service.name as serviceName
| sort -startTime`;

export const iconService = `index=otel 
|rename attributes.db.instance as instance attributes.http.method as method attributes.http.target as target attributes.messaging.system as system
|eval isdb=if(isnull(instance),"NOTDB","DB")
|eval isqueue=if(isnull(system),"NOTQUEUE","QUEUE")
|stats c by service.name isdb isqueue`;

export const typeService = `| from datamodel:"APM_Otel.otel"
|fields service.name tag::service.name
|dedup service.name 
|rename tag::service.name as type
|eval type_service = if(isnull(type),"Other",type)
|table service.name type_service
|rename service.name as service_name`


// export const infraTable = `| makeresults 
// | eval hostname="host3"
// | eval cpu=45
// | eval io= 3
// |eval load15=0.9
// | collect index="apm_infra" sourcetype=host_info`

export const infraHost = `| from datamodel:"APM_IM.host_metric" 
| search hostname=*
| stats avg(CPU.CPU_Usage) avg(CPU.Disk_Usage) avg(CPU.Memory_Usage) avg(iowait) avg(load.Load15) values(tag::hostname) values(key_tag) values(values_tag) by hostname  
| rename avg(CPU.CPU_Usage) as CPU_Usage , avg(CPU.Disk_Usage) as Disk_Usage, avg(CPU.Memory_Usage) as Memory_Usage, avg(iowait) as iowait, avg(load.Load15) as Load15 values(tag::hostname) as Apps  values(key_tag) as key_tag values(values_tag) as values_tag
| eval CPU=round(CPU_Usage,3)
| eval RAM=round(Memory_Usage,3)
| eval DISK=round(Disk_Usage,3)
| eval IOWAIT=round(iowait,3)
| eval LOAD15=round(Load15,3)
| table hostname CPU RAM DISK IOWAIT LOAD15 Apps key_tag values_tag`

export const hostInfo = `| from datamodel:"APM_IM.host_info"
|dedup hostname
| fields disk./dev/loop0  disk./dev/loop1  disk./dev/loop2  disk./dev/loop3  disk./dev/loop4  disk./dev/loop5  disk./dev/loop6  disk./dev/loop7  disk./dev/loop8  disk./dev/loop9  disk./dev/mapper/ubuntu--vg-ubuntu--lv  disk./dev/sda2 core.CPU_Cores ,  core.CPU_Logical_Cores total_memory ip.ens160 hostname
|rename disk./dev/loop0 as loop0 disk./dev/loop1 as loop1 disk./dev/loop2 as loop2 disk./dev/loop3 as loop3 disk./dev/loop4 as loop4 disk./dev/loop5 as loop5 disk./dev/loop6 as loop6 disk./dev/loop7 as loop7 disk./dev/loop8 as loop8 disk./dev/loop9 as loop9 disk./dev/mapper/ubuntu--vg-ubuntu--lv as mapper disk./dev/sda2 as  sda2
| eval loop0_tmp=if(isnull(loop0),0,loop0)
| eval  loop1_tmp=if(isnull(loop1),0,loop1)
| eval DISK=round(loop0_tmp + loop1_tmp + loop2 + loop3 + loop4 + loop5 + loop6 + loop7 + loop8 + loop9 + mapper + sda2,3) 
|table hostname, core.CPU_Cores ,  core.CPU_Logical_Cores total_memory ip.ens160 DISK
|rename core.CPU_Cores as  CPU_Cores,  core.CPU_Logical_Cores as CPU_Logical_Cores  ip.ens160 as ip`

export const mapNDM = `index="ndm_observability" sourcetype=ndm_obser name=b'snmp.rem_mac'
| eval rem_port_desc=coalesce(rem_port_desc, "Unknown")
|join left=L right=R
where L.snmp_host=R.snmp_host L.id=R.id [|search index="ndm_observability" sourcetype=ndm_obser name=b'snmp.loc_port_id']
|stats c by L.snmp_host R.loc_port_desc L.rem_platform L.rem_port_desc
|rename L.snmp_host as src_device R.loc_port_desc as src_port L.rem_platform as dest_device L.rem_port_desc as dest_port`

export const bandWidthEchart = `index="ndm_observability" sourcetype=ndm_obser name=snmp.ifBandwidthInUsage.rate OR name=snmp.ifBandwidthOutUsage.rate snmp_host="*"
|timechart avg(value) by name`

export const interfaceErrorEchart = `index="ndm_observability" sourcetype=ndm_obser name="b'snmp.ifInErrors'"  snmp_host="*"
|join left=L right=R 
where L.snmp_host=R.snmp_host L.interface_index=R.interface_index [|search index="ndm_observability" sourcetype=ndm_obser name="b'snmp.ifOutErrors'"]
|rename L.value as valuein , R.value as valueout
|eval value=valuein+ valueout
|timechart avg(value)`

export const discardEchart = `index="ndm_observability" sourcetype=ndm_obser name=b'snmp.ifInDiscards' OR name=b'snmp.ifOutDiscards' snmp_host="*"
|timechart avg(value) by name`

export const inUsageByDeviceEchart = `index="ndm_observability" sourcetype=ndm_obser name=snmp.ifBandwidthInUsage.rate 
|timechart avg(value) by  snmp_host`

export const outUsageByDeviceEchart = `index="ndm_observability" sourcetype=ndm_obser name=snmp.ifBandwidthInUsage.rate OR name=snmp.ifBandwidthOutUsage.rate
|timechart avg(value) by  snmp_host`

export const bandWidthInUsage = `|from datamodel:APM_NDM.ifBandwidthInUsage
|stats avg(value) as BandwidthIn by snmp_host
|eval BandwidthIn=round(BandwidthIn,2)`

export const bandWidthOutUsage = `|from datamodel:APM_NDM.ifBandwidthOutUsage
|stats avg(value) as BandwidthOut by snmp_host
|eval BandwidthOut=round(BandwidthOut,2)`

export const Interface = `|from datamodel:APM_NDM.NDM_Metric 
|search name="b'snmp.ifHCOutOctets'" OR  name="b'snmp.ifHCInOctets'"OR name="b'snmp.ifInErrors'" OR name="b'snmp.ifOutErrors'" snmp_host="*"
| stats sum(value) as avg_value  by interface_index name snmp_host
|eval avg_value=round(avg_value,2)
|join left=L right=R 
where L.snmp_host=R.snmp_host L.interface_index=R.id [|from datamodel:APM_NDM.loc_port_id]
|rename L.interface_index as interface_index R.loc_port_desc as loc_port_desc L.name as name L.avg_value as avg_value R.snmp_host as snmp_host
|join left=A right=B
where A.snmp_host=B.snmp_host A.interface_index=B.interface_index [|from datamodel:APM_NDM.ifAdminStatus
|eval status=case(value=1,"UP",value=2,"DOWN",value=3,"TEST")
|sort-_time
|dedup interface_index snmp_host
|table interface_index status snmp_host]
|table A.interface_index A.loc_port_desc  A.name A.avg_value A.snmp_host B.status
|rename A.interface_index as interface_index A.loc_port_desc as loc_port_desc  A.name as type A.avg_value as  avg_value A.snmp_host as snmp_host B.status as status`
export const traceByHostTable = `| datamodel APM_Otel otel search
| fields name attributes.db.statement attributes.http.method attributes.http.target attributes.http.url service.name end_time start_time attributes.http.status_code trace_id parent_span_id span_id
| eval endTime = strftime(end_time/pow(10,9),"%Y-%m-%d %H:%M:%S.%Q")
| eval startTime = strftime(start_time/pow(10,9),"%Y-%m-%d %H:%M:%S.%Q")
| eval duration=round((end_time-start_time)/pow(10,3),3)
|search name=*
|rename attributes.db.statement as dbstatement attributes.http.method as method attributes.http.target as target attributes.http.url as url
|eval null=NULL()
|eval temp=coalesce(null,dbstatement,target,url)
|eval trace=coalesce(temp,name)
| eventstats  count(span_id) as span by trace_id
|table parent_span_id span_id name trace_id startTime endTime duration attributes.http.status_code service.name method trace span 
|rename attributes.http.status_code as status, service.name as serviceName
| sort -startTime`

export const TraceChartQuery = (traceId: string): Search => {
    const thisTraceChart = {
        search: `|from datamodel:"APM_Otel.otel" 
        | fields name attributes.db.statement attributes.http.method attributes.http.target attributes.http.url service.name end_time start_time attributes.http.status_code trace_id parent_span_id span_id status.code
        | rename status.code as statuscode
        | eval span_status = if(statuscode == "STATUS_CODE_UNSET" or statuscode == "STATUS_CODE_OK" or isnull(statuscode), "ok", "notok")
        | eval endTime = strftime(end_time/pow(10,9),"%Y-%m-%d %H:%M:%S.%Q")
        | eval startTime = strftime(start_time/pow(10,9),"%Y-%m-%d %H:%M:%S.%Q")
        | eval duration=round((end_time-start_time) *1000/pow(10,9),3)
        |search name=*  trace_id=${traceId}
        |rename attributes.db.statement as dbstatement attributes.http.method as method attributes.http.target as target attributes.http.url as url
        |eval null=NULL()
        |eval temp=coalesce(null,dbstatement,target,url)
        |eval trace=coalesce(temp,name)
        | eventstats min(start_time) as min_start_time
        | eventstats  count(span_id) as span_count by parent_span_id trace_id
        | eval absolute_start_time = round((start_time - min_start_time) * 1000/ pow(10,9), 5)
        |table parent_span_id span_id name trace_id startTime endTime absolute_start_time duration attributes.http.status_code service.name method trace span_count span_status
        |rename attributes.http.status_code as status, service.name as serviceName
        | sort absolute_start_time, -duration`,
        name: 'TraceChart',
    }
    return thisTraceChart
}

export const ServiceTraceQuery = (service: string): Search => {
    const thisServiceTrace = {
        search: `| from datamodel:"APM_Otel.otel"
        | fields name attributes.db.statement attributes.http.method attributes.http.target attributes.http.url service.name end_time start_time attributes.http.status_code trace_id parent_span_id span_id status.code
        | rename status.code as statuscode
        | eval span_status = if(statuscode == "STATUS_CODE_UNSET" or statuscode == "STATUS_CODE_OK" or isnull(statuscode), "ok", "notok")
        | eval endTime = strftime(end_time/pow(10,9),"%Y-%m-%d %H:%M:%S.%Q")
        | eval startTime = strftime(start_time/pow(10,9),"%Y-%m-%d %H:%M:%S.%Q")
        | eval duration=round((end_time-start_time)/pow(10,3),3)
        |search name=*
        |rename attributes.db.statement as dbstatement attributes.http.method as method attributes.http.target as target attributes.http.url as url
        |eval null=NULL()
        |eval temp=coalesce(null,dbstatement,target,url)
        |eval trace=coalesce(temp,name)
        | eventstats  count(span_id) as span by trace_id
        |table parent_span_id span_id name trace_id startTime endTime duration attributes.http.status_code service.name method trace span span_status
        |rename attributes.http.status_code as status, service.name as serviceName
        | where serviceName = "${service}"
        | sort -startTime`,
        name: 'ServiceTrace'
    }
    return thisServiceTrace
}

export const RequestChartQuery = (service: string): Search => {
    const thisRequestChart = {
        search: `| datamodel APM_Otel otel search
        |fields service.name status.code
        |search service.name="${service}"
        | rename status.code as statuscode
        | eval status = if(statuscode == "STATUS_CODE_UNSET" or statuscode == "STATUS_CODE_OK" or isnull(statuscode), "Hit", "Error")
        | eval statusError = if(status="Error",1,0)
        | eval statusHit = if(status="Hit",1,0)
        | timechart sum(statusError) as Error, sum(statusHit) as Hit`,
        name: 'RequestChart'
    }
    return thisRequestChart
}

export const LatencyChartQuery = (service: string): Search => {
    const thisLatencyChart = {
        search: `| from datamodel:"APM_Otel.otel"
        | fields span_id parent_span_id service.name end_time start_time
        | eval duration=round((end_time-start_time)/pow(10,6),5)
        
        |rename service.name as service
        |search service ="${service}"
        | timechart  perc50(duration) perc75(duration) perc90(duration) perc95(duration) max(duration) by service`,
        name: 'LatencyChart'
    }
    return thisLatencyChart
}

export const ErrorChartQuery = (service: string): Search => {
    const thisErrorChart = {
        search: `| datamodel APM_Otel otel search
        |fields service.name status.code
        |search service.name="${service}"
        | rename status.code as statuscode
        | eval status = if(statuscode == "STATUS_CODE_UNSET" or statuscode == "STATUS_CODE_OK" or isnull(statuscode), "Hit", "Error")
        | table _time status
        | eval status = if(status="Error",1,0)
        | timechart sum(status) as Error`,
        name: 'ErrorChart'
    }
    return thisErrorChart
}

export const SpanDetailsQuery = (span: string): Search => {
    const thisSpanDetails = {
        search: `| from datamodel:"APM_Otel.otel" |search name*
        | fields span_id
        | where span_id = "${span}"`,
        name: 'SpanDetails',
    }
    return thisSpanDetails
}


export const HostPlatFormQuery = (hostname: string): Search => {
    const searchQuery = `| from datamodel:"APM_IM.platform_info"
      |fields hostname os_name kernel_name processor kernel_release kernel_version machine hardware_platform
      |dedup hostname
      |search hostname=${hostname}
      |table hostname os_name kernel_name processor kernel_release kernel_version machine hardware_platform`;

    return {
        search: searchQuery,
        name: 'HostPlatForm',
    };
};

export const HostCPUQuery = (hostname: string): Search => {
    const searchQuery = `| from datamodel:"APM_IM.cpu_info"
      |dedup hostname
      |search hostname=${hostname}
      |table Vendor_ID hostname "CPU_Cores" "CPU_Frequency(MHz)" CPU_Logical_Processors Cache_Size Family Model Model_Name Stepping
      |rename CPU_Frequency(MHz) as "CPU_Frequency"`;

    return {
        search: searchQuery,
        name: 'HostCPU',
    };
};

export const HostMemoryQuery = (hostname: string): Search => {
    const searchQuery = `| from datamodel:"APM_IM.mem_info"
      |dedup hostname
      |search hostname=${hostname}
      |table hostname memory_total swap_total`;

    return {
        search: searchQuery,
        name: 'HostMemory',
    };
};

export const HostDiskQuery = (hostname: string): Search => {
    const searchQuery = `| from datamodel:"APM_IM.disk_info"
      |dedup Device Mountpoint
      |search hostname=${hostname}
      |table Device Mountpoint Total_Space hostname`;

    return {
        search: searchQuery,
        name: 'HostDisk',
    };
};

export const ProcessesQuery = (hostname: string): Search => {
    const searchQuery = `| from datamodel:"APM_IM.process_info"
      |stats avg(cpu_percent) as cp avg(memory_usage) as mem_usage avg(memory_percent) as mem_per by name username hostname
      | where hostname = "${hostname}"
      | eval CPU_PERCENT = round(cp,3) 
      | eval MEMORY_USAGE = mem_usage
      | eval MEMORY_PERCENT = round(mem_per,3)
      |table name username hostname CPU_PERCENT MEMORY_USAGE MEMORY_PERCENT`;

    return {
        search: searchQuery,
        name: 'Processes',
    };
};

export const CpuUsageQuery = (hostname: string): Search => {
    const searchQuery = `| index="apm_infra" sourcetype="host_metric"  hostname=${hostname}
      | timechart avg(CPU.CPU_Usage)
      | rename avg(CPU.CPU_Usage) as cpu_usage
      | eval avg_cpu_usage = round(cpu_usage,3)
      | table _time avg_cpu_usage`;

    return {
        search: searchQuery,
        name: 'CpuUsage',
    };
};

export const MemoryUsageQuery = (hostname: string): Search => {
    const searchQuery = `| index="apm_infra" sourcetype=process_info
      | where hostname = "${hostname}" |stats avg(memory_usage) by name
      |rename avg(memory_usage) as avg_memory_usage`;

    return {
        search: searchQuery,
        name: 'MemoryUsage',
    };
};

export const LoadAveragesQuery = (hostname: string): Search => {
    const searchQuery = `| index="apm_infra" sourcetype="host_metric"  hostname=${hostname}
      | timechart avg(load.Load1) avg(load.Load5) avg(load.Load15)
      | rename avg(load.Load1) as avg_loadLoad1 avg(load.Load5) as avg_loadLoad5 avg(load.Load15) as avg_loadLoad15
      | eval avg_load_Load1 = round(avg_loadLoad1,2) 
      | eval avg_load_Load5 = round(avg_loadLoad5,2) 
      | eval avg_load_Load15 = round(avg_loadLoad15,2)
      | table _time avg_load_Load1 avg_load_Load5 avg_load_Load15`;

    return {
        search: searchQuery,
        name: 'LoadAverages',
    };
};
