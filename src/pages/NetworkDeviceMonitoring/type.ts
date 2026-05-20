export interface DeviceData {
  key: React.Key;
  interface: string;
  "snmp.ifBandwidthInUsage32.rate": number;
  "snmp.ifBandwidthOutUsage32.rate": number;
  snmp_host: string;
  status: string;
}

export interface DeviceDetailData {
  key: React.Key;
  interface: string;
  "snmp.ifInErrors": number;
  "snmp.ifInOctets": number;
  "snmp.ifOutErrors": number;
  "snmp.ifOutOctets": number;
  snmp_host: string;
  status: string;
  indexItem:number;
}

