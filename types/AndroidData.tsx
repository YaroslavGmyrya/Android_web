export type AndroidData = {
  latitude: number;
  longitude: number;
  numberitude: number;
  altitude: number;
  accuracy: number;
  speed: number;
  time: number;

  net_type: string;
  signal_lvl: string;
  band: number; // JSON обычно number, не Int32Array
  earfcn: number;
  mcc: string;
  mnc: string;
  pci: number;
  tac: number;
  bandwidth: number;
  operator: string;

  asu_level: number;
  cqi: number;
  rsrp: number;
  rsrq: number;
  rssi: number;
  rssnr: number;
  timing_advance: number;

  bsic: number;
  arfcn: number;
  lac: number;
  mcc_gsm: string;
  mnc_gsm: string;
  psc: number;
  dbm: number;
  rssi_gsm: number;
  timing_advance_gsm: number;
  ber: number;
  asu_level_gsm: number;
};