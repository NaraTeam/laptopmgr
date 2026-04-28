# Data Model: Laptop Management System (LaptopMgr)

Dokumen ini merincikan struktur database yang digunakan dalam sistem LaptopMgr. Database menggunakan **PostgreSQL** (via Supabase) dengan fokus pada integritas data inventaris dan otomatisasi arus kas.

## 📊 Entity Relationship Diagram (ERD)

```mermaid
erDiagram
    LAPTOPS ||--o{ UNITS : "model of"
    UNITS ||--o| SALES : "sold as"
    SALES }o--|| BALANCES : "updates"
    WITHDRAWALS }o--|| BALANCES : "deducts"
    PROFILES ||--|| USERS : "extends"

    LAPTOPS {
        uuid id PK
        string brand
        string model
        string processor
        string ram_default
        string storage_default
        string gpu
        string screen
        timestamp created_at
    }

    UNITS {
        uuid id PK
        uuid laptop_id FK
        string serial_number UK
        numeric purchase_price
        numeric additional_cost
        string condition
        string status
        text notes
        timestamp created_at
        timestamp updated_at
    }

    SALES {
        uuid id PK
        uuid unit_id FK, UK
        string customer_name
        string customer_phone
        numeric sale_price
        timestamp sale_date
        numeric total_modal
        numeric profit
        timestamp created_at
    }

    BALANCES {
        uuid id PK
        string fund_type UK "Restock, Kas, Gaji, Operasional"
        numeric balance
        timestamp updated_at
    }

    WITHDRAWALS {
        uuid id PK
        string fund_type FK
        numeric amount
        string description
        timestamp withdrawal_date
        timestamp created_at
    }

    PROFILES {
        uuid id PK "FK to auth.users"
        string full_name
        string role "admin, staff"
        timestamp created_at
    }
```

---

## 📑 Definisi Tabel

### 1. `laptops` (Master Data)
Menyimpan spesifikasi dasar untuk tiap tipe laptop.
| Field | Type | Description |
| :--- | :--- | :--- |
| `id` | UUID | Primary Key |
| `brand` | Text | Merk (e.g., ASUS, Lenovo) |
| `model` | Text | Seri/Model (e.g., ROG, ThinkPad) |
| `processor` | Text | Tipe CPU |
| `ram_default` | Text | Kapasitas RAM bawaan |
| `storage_default` | Text | Kapasitas Storage bawaan |
| `gpu` | Text | Tipe Grafis |
| `screen` | Text | Ukuran/Tipe Layar |

### 2. `units` (Inventory)
Setiap baris mewakili satu unit fisik laptop yang unik berdasarkan Serial Number.
| Field | Type | Description |
| :--- | :--- | :--- |
| `id` | UUID | Primary Key |
| `laptop_id` | UUID | Relasi ke `laptops` |
| `serial_number` | Text | Nomor Seri unik |
| `purchase_price` | Numeric | Harga beli awal (Modal) |
| `additional_cost` | Numeric | Biaya tambahan (Upgrade/Reparasi) |
| `status` | Text | `Available`, `Sold`, `Booked` |

### 3. `sales` (Penjualan)
Mencatat transaksi penjualan unit.
| Field | Type | Description |
| :--- | :--- | :--- |
| `id` | UUID | Primary Key |
| `unit_id` | UUID | Unit yang terjual (1 unit = 1 sale) |
| `sale_price` | Numeric | Harga jual akhir |
| `total_modal` | Numeric | `purchase_price` + `additional_cost` saat terjual |
| `profit` | Numeric | `sale_price` - `total_modal` |

### 4. `balances` (Saldo Kas)
Menampung saldo berjalan untuk tiap pos keuangan.
- **Restock**: Untuk beli unit baru & biaya upgrade.
- **Kas**: Tabungan perusahaan.
- **Gaji**: Jatah gaji/prive owner.
- **Operasional**: Biaya rutin (listrik, wifi, dll).

### 5. `withdrawals` (Pengeluaran)
Mencatat setiap uang yang ditarik dari salah satu `balances`.

---

## ⚙️ Logika Alokasi Profit (Business Logic)

Setiap kali `sales` baru tercatat, sistem akan mendistribusikan `sale_price` ke `balances` dengan rumus:
1. **Dana Restock**: `total_modal` + (50% dari `profit`)
2. **Tabungan Kas**: 30% dari `profit`
3. **Dana Gaji**: 15% dari `profit`
4. **Dana Operasional**: 5% dari `profit`

> [!NOTE]
> Alokasi ini dilakukan secara otomatis melalui *database trigger* atau *service layer* di aplikasi untuk menjamin konsistensi keuangan.
