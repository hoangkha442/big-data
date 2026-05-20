export type HostCPUType = {
    Vendor_ID: string,
    hostname: string,
    CPU_Cores: string,
    CPU_Frequency: string,
    CPU_Logical_Processors: string,
    Cache_Size: string,
    Family: string,
    Model: string,
    Model_Name: string,
    Stepping: string
}

export type HostMemory = {
    memory_total: string,
    swap_total: string
}

export type HostPlatFormType = {
    hostname: string,
    os_name: string,
    kernel_name: string,
    processor: string,
    kernel_release: string,
    kernel_version: string,
    machine: string,
    hardware_platform: string,
}

export type Process = {
    name: string,
    username: string,
    hostname?: string,
    CPU_PERCENT: number,
    MEMORY_USAGE: number,
    MEMORY_PERCENT: number
}

export type Trace_Data_Type = {
    name: string;
    startTime: Date;
    duration: string;
    status: string;
    trace_id: string;
    serviceName: string;
    type_service: string;
    span: number
    type?: string,
    method: string
};