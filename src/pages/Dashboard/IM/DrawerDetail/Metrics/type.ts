export type CPU_USAGE = {
    _time: string,
    avg_cpu_usage: string
}

export type Load_Averages = {
    _time: string,
    avg_load_Load1: string,
    avg_load_Load5: string,
    avg_load_Load15: string
}

export type Memory_Usage = {
    name: string,
    avg_memory_usage: string,
}
export type Memory_Data_Render = {
    name: string,
    size?: number,
    value?: number,
    children?: any[]
}