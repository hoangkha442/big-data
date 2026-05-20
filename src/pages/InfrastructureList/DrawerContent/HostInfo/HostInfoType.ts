export interface HostInfoType {
    IP: string;
    host_name: string;
    kernel_release: string;
    memory: number;
    num_cores: number;
    os_platform: string;
    os_version: string;
  }
  
  export interface Details {
    keyName: string;
    value: string;
  }
  
  export interface StyledIconProps {
      active: boolean;
    }