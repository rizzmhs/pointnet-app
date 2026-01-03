# POINNET - One-Stop Digital Hub Solution
## Arsitektur Aplikasi

### Teknologi Stack
- **Frontend**: HTML5, CSS3 (Tailwind), JavaScript (Vanilla)
- **Storage**: LocalStorage (untuk data sementara)
- **Design**: Modern Gaming Aesthetic

### Struktur File
```
/
├── index.html              # Landing page
├── app.html               # Main application
├── main.js                # Core JavaScript
├── resources/             # Assets folder
│   ├── hero-bg.jpg       # Hero background
│   ├── pc-gaming.jpg     # PC gaming images
│   └── food/             # Food images
└── README.md             # Documentation
```

### Fitur Utama
1. **Smart Billing**
   - Paket Regular (2 jam, 3 jam, 5 jam)
   - Paket VIP (2 jam, 3 jam, 5 jam)
   - Real-time booking system

2. **E-Menu (Food & Beverage)**
   - Katalog makanan dengan foto
   - Kategori: Makanan, Minuman, Snack
   - Pemesanan langsung dari aplikasi

3. **Chat Operator**
   - Chat interface dengan admin
   - Notifikasi real-time
   - History chat

4. **User Profile**
   - Informasi pengguna
   - Riwayat transaksi
   - Pengaturan akun

### Alur Pengguna (User Flow)
1. **Landing Page**: Informasi produk dan call-to-action
2. **Login/Register**: Autentikasi pengguna
3. **Dashboard**: Beranda dengan quick access
4. **Smart Billing**: Pilih paket → Detail → Pembayaran
5. **E-Menu**: Browse menu → Pesan → Pembayaran
6. **Chat**: Komunikasi dengan operator
7. **Profile**: Kelola akun dan lihat history

### Data Structure (LocalStorage)
```javascript
// Users
{
  id: string,
  name: string,
  email: string,
  balance: number,
  isLoggedIn: boolean
}

// Orders
{
  id: string,
  userId: string,
  type: 'billing' | 'food',
  items: array,
  total: number,
  status: 'pending' | 'success' | 'failed',
  timestamp: date
}

// Chat Messages
{
  id: string,
  userId: string,
  message: string,
  timestamp: date,
  isFromUser: boolean
}
```

### Design System
- **Primary Colors**: Dark theme (slate-900, slate-800)
- **Accent**: Amber (amber-500, amber-600)
- **Typography**: Inter (sans-serif)
- **Components**: Cards, Buttons, Forms, Modals
- **Icons**: Heroicons

### Responsive Design
- Mobile-first approach
- Breakpoints: sm (640px), md (768px), lg (1024px)
- Touch-friendly interface
- Optimized for gaming environment