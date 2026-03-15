
export interface Device {
  id: string;
  brand: 'Samsung' | 'Realme' | 'Honor' | 'Xiaomi' | 'Generic';
  model: string;
  codename: string;
  image: string;
  protocol: 'Odin' | 'Fastboot' | 'Sahara' | 'MTK';
}

export interface Firmware {
  id: string;
  name: string;
  version: string;
  size: string;
  type: 'Official' | 'Custom ROM' | 'Recovery';
}

export const devices: Device[] = [
  {
    id: 'samsung-j2-core',
    brand: 'Samsung',
    model: 'Galaxy J2 Core (SM-J260F)',
    codename: 'j2corelte',
    image: 'https://images.unsplash.com/photo-1610945415295-d9bbf067e59c?auto=format&fit=crop&q=80&w=200',
    protocol: 'Odin'
  },
  {
    id: 'realme-c33',
    brand: 'Realme',
    model: 'Realme C33',
    codename: 'RMX3624',
    image: 'https://images.unsplash.com/photo-1598327105666-5b89351aff23?auto=format&fit=crop&q=80&w=200',
    protocol: 'MTK'
  },
  {
    id: 'honor-10-lite',
    brand: 'Honor',
    model: 'Honor 10 Lite',
    codename: 'HRY-LX1',
    image: 'https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?auto=format&fit=crop&q=80&w=200',
    protocol: 'Fastboot'
  },
  {
    id: 'xiaomi-redmi-note-10',
    brand: 'Xiaomi',
    model: 'Redmi Note 10',
    codename: 'mojito',
    image: 'https://images.unsplash.com/photo-1598327105666-5b89351aff23?auto=format&fit=crop&q=80&w=200',
    protocol: 'Fastboot'
  }
];

export const firmwares: Record<string, Firmware[]> = {
  'samsung-j2-core': [
    { id: 'fw-1', name: 'J260FXXU1ASH2_OXY1ASH2', version: 'Android 8.1 Oreo', size: '1.2 GB', type: 'Official' },
    { id: 'fw-2', name: 'LineageOS 17.1 (Unofficial)', version: 'Android 10', size: '650 MB', type: 'Custom ROM' },
    { id: 'fw-3', name: 'TWRP Recovery 3.3.1', version: '3.3.1-0', size: '24 MB', type: 'Recovery' },
  ],
  'realme-c33': [
    { id: 'fw-4', name: 'RMX3624_12.A.65', version: 'RealmeUI S Edition', size: '3.4 GB', type: 'Official' },
    { id: 'fw-5', name: 'Pixel Experience (GSI)', version: 'Android 13', size: '1.8 GB', type: 'Custom ROM' },
  ],
  'honor-10-lite': [
    { id: 'fw-6', name: 'HRY-LX1 9.1.0.201', version: 'EMUI 9.1', size: '2.8 GB', type: 'Official' },
    { id: 'fw-7', name: 'OpenKirin AOSP', version: 'Android 9', size: '1.1 GB', type: 'Custom ROM' },
  ],
  'xiaomi-redmi-note-10': [
    { id: 'fw-8', name: 'miui_MOJITOGlobal_V13.0.5.0', version: 'MIUI 13', size: '2.9 GB', type: 'Official' },
    { id: 'fw-9', name: 'Evolution X', version: 'Android 13', size: '1.6 GB', type: 'Custom ROM' },
  ]
};

export const getLogsForProtocol = (protocol: string, step: number): string => {
  const timestamp = new Date().toLocaleTimeString('ru-RU');
  
  const odinLogs = [
    `<START> SetupConnection...`,
    `<START> Initialization...`,
    `<START> Get PIT for mapping...`,
    `<START> Firmware update start...`,
    `<START> boot.img`,
    `<START> recovery.img`,
    `<START> system.img`,
    `<START> userdata.img`,
    `<START> modem.bin`,
    `<START> cache.img`,
    `<START> RQT_CLOSE !!`,
    `<START> RES OK !!`,
    `<START> Removed!!`
  ];

  const mtkLogs = [
    `BROM_DLL_V5. init()`,
    `Searching for Device... Found!`,
    `Handshake... OK`,
    `Loading Download Agent... OK`,
    `Reading Flash Info... OK`,
    `Formatting Address 0x000... OK`,
    `Download Boot Loader... OK`,
    `Download System Image...`,
    `Download Vendor Image...`,
    `Verifying Checksum...`,
    `Download UserData...`,
    `All Done! Result: 0`
  ];

  const fastbootLogs = [
    `Sending 'boot' (65536 KB)... OKAY [ 0.203s]`,
    `Writing 'boot'... OKAY [ 0.110s]`,
    `Sending 'recovery' (65536 KB)... OKAY [ 0.230s]`,
    `Writing 'recovery'... OKAY [ 0.150s]`,
    `Sending sparse 'system' 1/4 (524288 KB)... OKAY [ 15.203s]`,
    `Writing 'system' 1/4... OKAY [ 3.110s]`,
    `Sending sparse 'system' 2/4 (524288 KB)... OKAY [ 14.503s]`,
    `Writing 'system' 2/4... OKAY [ 3.050s]`,
    `Erasing 'userdata'... OKAY [ 0.400s]`,
    `Rebooting...`
  ];

  let logs = protocol === 'Odin' ? odinLogs : protocol === 'MTK' ? mtkLogs : fastbootLogs;
  return `[${timestamp}] ${logs[step % logs.length]}`;
};
