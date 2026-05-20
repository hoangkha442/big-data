export type Data = {
    hostname: string,
    name: string,
    status: string,
    x?: number,
    y?: number,
    width?: number,
    height?: number
}

export type ArrayLength = {
    index: number,
    value: number
}

export type InfraHost = {
    hostname: string;
    CPU: string;
    RAM: string;
    DISK: string;
    IOWAIT: string;
    LOAD15: string;
    Apps: string[]
}

export type HostInfo = {
    hostname: string;
    CPU_Cores: string;
    CPU_Logical_Cores: string;
    total_memory: string;
    ip: string;
    DISK: string
}

export type MergeData = {
    hostname: string;
    CPU?: string;
    RAM?: string;
    DISK?: string;
    IOWAIT?: string;
    LOAD15?: string;
    Apps?: string[];
    CPU_Cores?: string;
    CPU_Logical_Cores?: string;
    total_memory?: string;
    ip?: string;
    x?: number;
    y?: number;
    height?: number;
    width?: number;
    Role?: string;
    Team?: string;
    Zone?: string;
}

export type FieldData = {
    item: string;
    key: string;
    width?: number;
    height?: number;
    layer?: number;
    x?: number;
    y?: number;
}

export type FilterData = {
    field: string,
    value: string
}