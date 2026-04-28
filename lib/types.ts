export type Role = 'admin' | 'karyawan';

export interface Account {
  username: string;
  pass: string; // Base64 encoded in prototype, we can keep it for now or use plain
  role: Role;
  name: string;
}

export interface Laptop {
  id: string;
  merek: string;
  model: string;
  cpu: string;
  ram: string;
  storage: string;
  lcd: string;
  vga: string;
  kondisi: string;
  modalDefault: number;
  jualDefault: number;
  sumber: string;
  catatan: string;
}

export interface Unit {
  id: string;
  laptopId: string;
  sn: string;
  tglBeli: string;
  hargaModal: number;
  status: 'tersedia' | 'terjual' | 'booking';
  catatan: string;
  upgrades: UpgradeItem[];
}

export interface UpgradeItem {
  id: string;
  tgl: string;
  jenis: string;
  biaya: number;
}

export interface Sale {
  id: string;
  unitId: string;
  laptopId: string;
  hargaJual: number;
  tglJual: string;
  metode: string;
  pembeli: string;
  telp: string;
  garansi: number;
  alokasi: Allocation;
}

export interface Allocation {
  modalUnit: number;
  profit: number;
  restock: number; // 100% modal + 50% profit
  kas: number;     // 30% profit
  gaji: number;    // 15% profit
  operasional: number; // 5% profit
}

export interface Purchase {
  id: string;
  laptopId: string;
  unitId: string;
  tgl: string;
  modal: number;
  sumber: string;
}

export interface Withdrawal {
  id: string;
  pos: keyof Balances;
  amount: number;
  tgl: string;
  kat: string;
  note: string;
}

export interface Balances {
  danaRestock: number;
  tabunganKas: number;
  gaji: number;
  operasional: number;
}

export interface LaptopMgrState {
  laptops: Laptop[];
  units: Unit[];
  sales: Sale[];
  withdrawals: Withdrawal[];
  balances: Balances;
  accounts: Account[];
}
