import { MergeData } from "@pigdata/types/IMType";

export const arrayOfMergeData: MergeData[] = [
    {
        hostname: "Host1",
        CPU: "Intel",
        RAM: "8GB",
        DISK: "500GB",
        IOWAIT: "10%",
        LOAD15: "2.5",
        Apps: ["App1", "App2"],
        CPU_Cores: "4",
        CPU_Logical_Cores: "8",
        total_memory: "16GB",
        ip: "192.168.1.1",
    },
    {
        hostname: "Host2",
        CPU: "AMD",
        RAM: "16GB",
        DISK: "1TB",
        IOWAIT: "5%",
        LOAD15: "1.8",
        Apps: ["App3", "App4"],
        CPU_Cores: "6",
        CPU_Logical_Cores: "12",
        total_memory: "32GB",
        ip: "192.168.1.2",
    },

    {
        hostname: "Host10",
        CPU: "Intel",
        RAM: "4GB",
        DISK: "250GB",
        IOWAIT: "8%",
        LOAD15: "3.2",
        Apps: ["App18", "App19"],
        CPU_Cores: "2",
        CPU_Logical_Cores: "4",
        total_memory: "8GB",
        ip: "192.168.1.10",
    },
];