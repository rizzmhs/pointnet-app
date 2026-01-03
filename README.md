# POINNET - One-Stop Digital Hub Solution

## Deskripsi
POINNET adalah aplikasi mobile berbasis web yang dirancang untuk mengtransformasi pengalaman pengguna di warnet modern. Dengan pendekatan User-Centered Design, aplikasi ini menyediakan solusi seamless untuk booking PC, pemesanan makanan, dan komunikasi dengan operator warnet.

## Fitur Utama

### 1. Smart Billing
- **Booking PC**: Pesan PC dari rumah tanpa antre
- **Paket Regular**: GTX 1650, 16GB RAM untuk gaming casual
- **Paket VIP**: RTX 4060, 32GB RAM, SSD untuk gaming kompetitif
- **Transparansi Spesifikasi**: Lihat detail PC sebelum booking

### 2. E-Menu (Pemesanan Makanan)
- **Katalog Lengkap**: Makanan, minuman, dan snack dengan foto
- **Kategori Terorganisir**: Mudah mencari menu favorit
- **Pemesanan Mandiri**: Pesan langsung dari meja komputer
- **Antar ke Meja**: Tidak perlu meninggalkan game

### 3. Chat Operator
- **Bantuan Teknis Instan**: Komunikasi langsung dengan operator
- **Privasi Terjaga**: Tidak perlu berteriak memanggil
- **History Chat**: Melihat riwayat percakapan

### 4. Profil Pengguna
- **Manajemen Akun**: Edit profil dan pengaturan
- **Riwayat Transaksi**: Lihat semua pesanan dan transaksi
- **Saldo Digital**: Kelola saldo untuk pembayaran

## Teknologi Stack

### Frontend
- **HTML5**: Struktur semantic web
- **CSS3 + Tailwind**: Styling modern dan responsive
- **JavaScript (Vanilla)**: Logika aplikasi tanpa framework
- **LocalStorage**: Penyimpanan data sementara

### Design System
- **Typography**: Inter (Google Fonts)
- **Color Palette**: Dark theme dengan aksen amber
- **Icons**: Heroicons
- **Components**: Cards, Buttons, Forms, Modals

## Struktur Aplikasi

```
poinnet-app/
├── index.html              # Landing page
├── app.html               # Main application
├── main.js                # Core JavaScript
├── architecture.md        # Dokumentasi arsitektur
├── resources/             # Assets folder
│   ├── hero-bg.png       # Hero background
│   ├── pc-gaming.png     # Gaming PC image
│   ├── mie-instan.png    # Food image
│   ├── kentang-goreng.png # Food image
│   ├── es-teh.png        # Drink image
│   └── burger.png        # Food image
└── README.md             # Dokumentasi
```

## User Flow

### 1. Landing Page
- Informasi produk dan fitur
- Call-to-action untuk mulai menggunakan
- Statistik pengguna dan validasi riset

### 2. Dashboard
- Overview saldo dan PC aktif
- Quick access ke semua fitur
- Riwayat pesanan terakhir

### 3. Smart Billing
- Pilih paket (Regular/VIP)
- Lihat spesifikasi PC
- Proses pembayaran

### 4. E-Menu
- Browse menu berdasarkan kategori
- Pilih makanan/minuman
- Konfirmasi pemesanan

### 5. Chat Admin
- Kirim pesan ke operator
- Terima respons real-time
- Lihat history chat

### 6. Profil
- Edit informasi pribadi
- Lihat riwayat transaksi
- Kelola pengaturan akun

## Design Thinking Process

### 1. Empathize
- Survei 10 responden pengunjung warnet
- Mayoritas mahasiswa/usia kerja (17-25 tahun)
- 72.7% tertarik dengan fitur booking dari rumah

### 2. Define
- **User Persona**: Mahasiswa 20 tahun, gamer 3x seminggu
- **Problem Statement**: Kebutuhan efisiensi transaksi tanpa mengganggu game

### 3. Ideate
- **Smart Billing**: Eliminate antrean fisik
- **E-Menu**: Pesan makanan dari meja
- **Chat Operator**: Bantuan teknis dengan privasi

### 4. Prototype
- Wireframe dan mock-up design
- Interactive prototype dengan HTML/CSS/JS
- Testing usability

### 5. Testing
- Rencana usability testing
- Validasi solusi dengan pengguna nyata
- Iterasi berdasarkan feedback

## Target Market

### Demografi
- **Usia**: 17-25 tahun
- **Profesi**: Mahasiswa dan pekerja muda
- **Frekuensi**: 3x seminggu ke warnet
- **Interest**: Gaming kompetitif (Dota 2, Valorant, Mobile Legends)

### Pain Points
- Antrean di kasir untuk top-up
- Harus meninggalkan game untuk pesan makanan
- Ketidakpastian ketersediaan PC
- Tidak ada transparansi spesifikasi PC

## Keunggulan POINNET

### Bagi Pengguna
- **Efisiensi Waktu**: Tidak perlu antre atau meninggalkan game
- **Transparansi**: Lihat spesifikasi PC sebelum booking
- **Kenyamanan**: Pesan makanan dari meja dengan privasi

### Bagi Pemilik Warnet
- **Otomatisasi**: Kurangi beban kerja kasir manual
- **Data Terstruktur**: Pencatatan transaksi yang rapi
- **Potensi Omzet**: Meningkatkan penjualan F&B

## Cara Penggunaan

### Instalasi
1. Clone atau download repository
2. Buka `index.html` di browser
3. Untuk development, gunakan local server:
   ```bash
   python -m http.server 8000
   ```

### Navigasi
- **Landing Page**: Scroll untuk melihat fitur
- **Masuk Aplikasi**: Klik tombol "Masuk Aplikasi"
- **Dashboard**: Akses semua fitur dari sini
- **Smart Billing**: Pilih paket dan booking PC
- **E-Menu**: Browse dan pesan makanan
- **Chat Admin**: Komunikasi dengan operator
- **Profil**: Kelola akun dan lihat history

## Data Structure

### User Data
```javascript
{
  id: number,
  name: string,
  email: string,
  balance: number,
  isLoggedIn: boolean
}
```

### Orders
```javascript
{
  id: number,
  type: 'billing' | 'food',
  item: string,
  price: number,
  status: 'pending' | 'success' | 'failed',
  timestamp: Date
}
```

### Food Data
```javascript
{
  id: number,
  name: string,
  price: number,
  category: 'food' | 'drink' | 'snack',
  image: string,
  description: string
}
```

## Responsive Design
- **Mobile-first**: Optimized untuk smartphone
- **Breakpoints**: sm (640px), md (768px), lg (1024px)
- **Touch-friendly**: Button dan interaksi mudah diakses
- **Performance**: Loading cepat dengan gambar optimized

## Future Enhancements
- Integrasi dengan payment gateway
- Sistem loyalty dan rewards
- Multi-language support
- Admin dashboard untuk operator
- Real-time PC status monitoring
- Push notifications

## Kontribusi
Proyek ini dikembangkan untuk memenuhi tugas Interaksi Manusia dan Komputer (IMK) dengan pendekatan User-Centered Design.

## Lisensi
Proyek ini dikembangkan untuk tujuan edukasi dan demonstrasi.

## Tim Pengembang
- Rizal Muhammad Rosyid (2023150053)
- Andrian Maulana (2023150061)
- Muchammad Azil Muarif (2023150066)
- Hafid Nur Karim (2023150071)
- Rosyid Maulana (2023150079)

---

**POINNET** - Transformasi warnet modern dengan teknologi yang user-centric.