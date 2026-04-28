export const CPU_INTEL = [
  'Intel Core i3-4005U (Gen4)', 'Intel Core i5-4200U (Gen4)', 'Intel Core i7-4500U (Gen4)',
  'Intel Core i5-5200U (Gen5)', 'Intel Core i7-5500U (Gen5)', 'Intel Core i3-6006U (Gen6)',
  'Intel Core i5-6200U (Gen6)', 'Intel Core i7-6500U (Gen6)', 'Intel Core i7-6700HQ (Gen6)',
  'Intel Core i3-7020U (Gen7)', 'Intel Core i5-7200U (Gen7)', 'Intel Core i7-7500U (Gen7)',
  'Intel Core i7-7700HQ (Gen7)', 'Intel Core i3-8130U (Gen8)', 'Intel Core i5-8250U (Gen8)',
  'Intel Core i5-8265U (Gen8)', 'Intel Core i5-8300H (Gen8)', 'Intel Core i5-8350U (Gen8)',
  'Intel Core i7-8550U (Gen8)', 'Intel Core i7-8565U (Gen8)', 'Intel Core i7-8750H (Gen8)',
  'Intel Core i5-9300H (Gen9)', 'Intel Core i7-9750H (Gen9)', 'Intel Core i3-10110U (Gen10)',
  'Intel Core i5-10210U (Gen10)', 'Intel Core i5-10300H (Gen10)', 'Intel Core i5-1035G1 (Gen10)',
  'Intel Core i7-10510U (Gen10)', 'Intel Core i7-10750H (Gen10)', 'Intel Core i7-1065G7 (Gen10)',
  'Intel Core i3-1115G4 (Gen11)', 'Intel Core i5-1135G7 (Gen11)', 'Intel Core i5-11300H (Gen11)',
  'Intel Core i5-11400H (Gen11)', 'Intel Core i7-1165G7 (Gen11)', 'Intel Core i7-11800H (Gen11)',
  'Intel Core i3-1215U (Gen12)', 'Intel Core i5-1235U (Gen12)', 'Intel Core i5-1240P (Gen12)',
  'Intel Core i5-12500H (Gen12)', 'Intel Core i7-1255U (Gen12)', 'Intel Core i7-1260P (Gen12)',
  'Intel Core i7-12700H (Gen12)'
];

export const CPU_AMD = [
  'AMD Ryzen 3 3200U', 'AMD Ryzen 5 3500U', 'AMD Ryzen 7 3700U', 'AMD Ryzen 3 4300U',
  'AMD Ryzen 5 4500U', 'AMD Ryzen 5 4600H', 'AMD Ryzen 7 4700U', 'AMD Ryzen 7 4800H',
  'AMD Ryzen 9 4900H', 'AMD Ryzen 5 5500U', 'AMD Ryzen 5 5600H', 'AMD Ryzen 7 5700U',
  'AMD Ryzen 7 5800H', 'AMD Ryzen 9 5900HX', 'AMD Ryzen 5 6600H', 'AMD Ryzen 7 6800H',
  'AMD Ryzen 9 6900HX', 'AMD Ryzen 5 7530U', 'AMD Ryzen 7 7730U', 'AMD Ryzen 9 7940HX'
];

export const UPGRADE_TYPES = {
  'RAM': ['Upgrade RAM 4GB→8GB', 'Upgrade RAM 8GB→16GB', 'Upgrade RAM 16GB→32GB', 'Ganti RAM Rusak'],
  'Storage': ['Upgrade SSD 128GB→256GB', 'Upgrade SSD 256GB→512GB', 'Ganti HDD ke SSD', 'Tambah SSD NVMe'],
  'Layar': ['Ganti LCD Pecah', 'Ganti LCD Bergaris', 'Upgrade ke IPS'],
  'Baterai': ['Ganti Baterai Lemah', 'Ganti Charger', 'Perbaikan Port Charger'],
  'Keyboard': ['Ganti Keyboard Rusak', 'Ganti Touchpad'],
  'Hardware': ['Servis Mainboard', 'Ganti Thermal Paste', 'Bersih Kipas', 'Perbaikan Engsel'],
  'Casing': ['Repaint Casing', 'Poles Casing', 'Ganti Back Cover'],
  'Software': ['Instal Windows 10', 'Instal Windows 11', 'Aktivasi Windows', 'Instal Office + Driver'],
  'Lainnya': ['Lainnya (Tulis Manual)']
};

export const ALLOCATION_RULES = {
  restockFromProfit: 0.5,
  tabunganKasFromProfit: 0.3,
  gajiFromProfit: 0.15,
  operasionalFromProfit: 0.05,
};
