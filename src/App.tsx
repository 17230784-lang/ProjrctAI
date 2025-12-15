import { useState } from 'react';
import { InventoryList } from './components/inventory-list';
import { AddItemForm } from './components/add-item-form';
import { StockSummary } from './components/stock-summary';
import { LoginPage } from './components/login-page';
import { Glasses, LogOut, User } from 'lucide-react';
import { toast, Toaster } from 'sonner@2.0.3';
import { PackagePlus, PackageMinus } from 'lucide-react';
import { TransactionHistory } from './components/transaction-history';
import { StockInModal } from './components/stock-in-modal';
import { StockOutModal } from './components/stock-out-modal';

export interface InventoryItem {
  id: string;
  name: string;
  category: string;
  quantity: number;
  unit: string;
  minStock: number;
  price: number;
  brand?: string;
  location?: string;
  lastUpdated: string;
}

export interface Transaction {
  id: string;
  type: 'masuk' | 'keluar';
  itemName: string;
  itemId: string;
  quantity: number;
  unit: string;
  location?: string;
  notes?: string;
  createdBy: string;
  createdAt: string;
}

export default function App() {
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [username, setUsername] = useState('');
  const [items, setItems] = useState<InventoryItem[]>([
    // Single Vision (SV) - Lensa Tunggal
    { id: '1', name: 'SV CR 1.5 MC', category: 'Lensa', brand: 'Essilor', location: 'Gudang Utama', quantity: 25, unit: 'pcs', minStock: 10, price: 200000, lastUpdated: new Date().toISOString() },
    { id: '2', name: 'SV CR 1.5 MC', category: 'Lensa', brand: 'Hoya', location: 'Toko Pusat', quantity: 8, unit: 'pcs', minStock: 10, price: 200000, lastUpdated: new Date().toISOString() },
    { id: '3', name: 'SV CR 1.56 MC', category: 'Lensa', brand: 'Essilor', location: 'Gudang Utama', quantity: 20, unit: 'pcs', minStock: 10, price: 250000, lastUpdated: new Date().toISOString() },
    { id: '4', name: 'SV CR 1.6 MC', category: 'Lensa', brand: 'Essilor', location: 'Gudang Utama', quantity: 15, unit: 'pcs', minStock: 10, price: 300000, lastUpdated: new Date().toISOString() },
    { id: '5', name: 'SV Photocromic 1.5 MC', category: 'Lensa', brand: 'Transitions', location: 'Gudang Utama', quantity: 5, unit: 'pcs', minStock: 10, price: 400000, lastUpdated: new Date().toISOString() },
    { id: '6', name: 'SV Blue Safe 1.56 MC', category: 'Lensa', brand: 'Essilor', location: 'Toko Pusat', quantity: 18, unit: 'pcs', minStock: 10, price: 450000, lastUpdated: new Date().toISOString() },
    { id: '7', name: 'SV Photocromic Bluecoat 1.56 MC', category: 'Lensa', brand: 'Transitions', location: 'Gudang Utama', quantity: 0, unit: 'pcs', minStock: 10, price: 550000, lastUpdated: new Date().toISOString() },
    { id: '8', name: 'SV Blue Taft (Polycarbonate)', category: 'Lensa', brand: 'Polycarbonate', location: 'Gudang Utama', quantity: 12, unit: 'pcs', minStock: 10, price: 550000, lastUpdated: new Date().toISOString() },
    { id: '9', name: 'SV Blue Save 1.67 MC', category: 'Lensa', brand: 'Essilor', location: 'Toko Pusat', quantity: 3, unit: 'pcs', minStock: 10, price: 675000, lastUpdated: new Date().toISOString() },
    { id: '10', name: 'SV Blue Chromic One Drive', category: 'Lensa', brand: 'Transitions', location: 'Gudang Utama', quantity: 10, unit: 'pcs', minStock: 10, price: 875000, lastUpdated: new Date().toISOString() },
    { id: '11', name: 'SV CR 1.5 MC (Premium)', category: 'Lensa', brand: 'Hoya', location: 'Gudang Utama', quantity: 22, unit: 'pcs', minStock: 10, price: 350000, lastUpdated: new Date().toISOString() },
    { id: '12', name: 'SV CR 1.56 MC (Premium)', category: 'Lensa', brand: 'Hoya', location: 'Cabang Mall', quantity: 6, unit: 'pcs', minStock: 10, price: 550000, lastUpdated: new Date().toISOString() },
    { id: '13', name: 'SV CR 1.6 MC (Premium)', category: 'Lensa', brand: 'Hoya', location: 'Gudang Utama', quantity: 14, unit: 'pcs', minStock: 10, price: 650000, lastUpdated: new Date().toISOString() },
    { id: '14', name: 'SV CR 1.67 MC', category: 'Lensa', brand: 'Hoya', location: 'Gudang Utama', quantity: 8, unit: 'pcs', minStock: 10, price: 1000000, lastUpdated: new Date().toISOString() },
    { id: '15', name: 'SV Photocromic 1.56 MC', category: 'Lensa', brand: 'Transitions', location: 'Toko Pusat', quantity: 0, unit: 'pcs', minStock: 10, price: 450000, lastUpdated: new Date().toISOString() },
    { id: '16', name: 'SV Photocromic Bluecoat 1.67 MC', category: 'Lensa', brand: 'Transitions', location: 'Gudang Utama', quantity: 7, unit: 'pcs', minStock: 10, price: 1550000, lastUpdated: new Date().toISOString() },
    
    // Kryptok (KR) - Lensa Bifokal
    { id: '17', name: 'KR CR 1.56 MC', category: 'Lensa', brand: 'Essilor', location: 'Gudang Utama', quantity: 16, unit: 'pcs', minStock: 10, price: 395000, lastUpdated: new Date().toISOString() },
    { id: '18', name: 'KR CR 1.56 MC (Standard)', category: 'Lensa', brand: 'Hoya', location: 'Toko Pusat', quantity: 4, unit: 'pcs', minStock: 10, price: 325000, lastUpdated: new Date().toISOString() },
    { id: '19', name: 'KR CR 1.5 MC', category: 'Lensa', brand: 'Essilor', location: 'Gudang Utama', quantity: 19, unit: 'pcs', minStock: 10, price: 300000, lastUpdated: new Date().toISOString() },
    
    // Bifocal (BF) - Lensa Bifokal
    { id: '20', name: 'BF CR 1.5 MC', category: 'Lensa', brand: 'Essilor', location: 'Gudang Utama', quantity: 13, unit: 'pcs', minStock: 10, price: 400000, lastUpdated: new Date().toISOString() },
    { id: '21', name: 'BF CR 1.56 MC', category: 'Lensa', brand: 'Essilor', location: 'Toko Pusat', quantity: 11, unit: 'pcs', minStock: 10, price: 565000, lastUpdated: new Date().toISOString() },
    { id: '22', name: 'BF CR 1.6 MC', category: 'Lensa', brand: 'Essilor', location: 'Gudang Utama', quantity: 2, unit: 'pcs', minStock: 10, price: 585000, lastUpdated: new Date().toISOString() },
    { id: '23', name: 'BF CR 1.56 MC (Standard)', category: 'Lensa', brand: 'Hoya', location: 'Cabang Mall', quantity: 9, unit: 'pcs', minStock: 10, price: 375000, lastUpdated: new Date().toISOString() },
    { id: '24', name: 'BF CR 1.5 MC (Standard)', category: 'Lensa', brand: 'Hoya', location: 'Gudang Utama', quantity: 17, unit: 'pcs', minStock: 10, price: 350000, lastUpdated: new Date().toISOString() },
    
    // Progressive (Prog) - Lensa Progresif
    { id: '25', name: 'Prog CR 1.5 MC (Reguler)', category: 'Lensa', brand: 'Essilor', location: 'Gudang Utama', quantity: 10, unit: 'pcs', minStock: 10, price: 600000, lastUpdated: new Date().toISOString() },
    { id: '26', name: 'Prog CR 1.5 MC (Short) FLEXI', category: 'Lensa', brand: 'Essilor', location: 'Toko Pusat', quantity: 6, unit: 'pcs', minStock: 10, price: 670000, lastUpdated: new Date().toISOString() },
    { id: '27', name: 'Prog CR 1.5 Photocromic MC', category: 'Lensa', brand: 'Transitions', location: 'Gudang Utama', quantity: 5, unit: 'pcs', minStock: 10, price: 750000, lastUpdated: new Date().toISOString() },
    { id: '28', name: 'Prog Blue Chromic One Drive', category: 'Lensa', brand: 'Transitions', location: 'Gudang Utama', quantity: 0, unit: 'pcs', minStock: 10, price: 1575000, lastUpdated: new Date().toISOString() },
    { id: '29', name: 'Prog CR 1.5 MC (Short) Blue Ray', category: 'Lensa', brand: 'Essilor', location: 'Toko Pusat', quantity: 7, unit: 'pcs', minStock: 10, price: 975000, lastUpdated: new Date().toISOString() },
    { id: '30', name: 'Prog CR 1.5 MC (Premium)', category: 'Lensa', brand: 'Hoya', location: 'Gudang Utama', quantity: 12, unit: 'pcs', minStock: 10, price: 785000, lastUpdated: new Date().toISOString() },
    { id: '31', name: 'Prog CR 1.5 Photocromic MC (Premium)', category: 'Lensa', brand: 'Transitions', location: 'Gudang Utama', quantity: 4, unit: 'pcs', minStock: 10, price: 1325000, lastUpdated: new Date().toISOString() },
    { id: '32', name: 'Prog CR 1.5 MC (Standard)', category: 'Lensa', brand: 'Hoya', location: 'Cabang Mall', quantity: 15, unit: 'pcs', minStock: 10, price: 500000, lastUpdated: new Date().toISOString() },
    { id: '33', name: 'Prog Flexi Photocromic BCL', category: 'Lensa', brand: 'Transitions', location: 'Gudang Utama', quantity: 3, unit: 'pcs', minStock: 10, price: 1500000, lastUpdated: new Date().toISOString() },
    
    // Standard Lensa
    { id: '34', name: 'SV CR 1.5 MC (Standard)', category: 'Lensa', brand: 'Standard', location: 'Gudang Utama', quantity: 30, unit: 'pcs', minStock: 10, price: 150000, lastUpdated: new Date().toISOString() },
  ]);
  const [transactions, setTransactions] = useState<Transaction[]>([
    // Transaksi Barang Masuk
    {
      id: 'trx001',
      type: 'masuk',
      itemName: 'SV CR 1.5 MC',
      itemId: '1',
      quantity: 50,
      unit: 'pcs',
      location: 'Gudang Utama',
      notes: 'Pembelian dari supplier utama',
      createdBy: 'Admin',
      createdAt: new Date('2024-12-10T08:30:00').toISOString(),
    },
    {
      id: 'trx002',
      type: 'masuk',
      itemName: 'SV Blue Safe 1.56 MC',
      itemId: '6',
      quantity: 30,
      unit: 'pcs',
      location: 'Toko Pusat',
      notes: 'Restok bulanan',
      createdBy: 'Admin',
      createdAt: new Date('2024-12-11T09:15:00').toISOString(),
    },
    {
      id: 'trx003',
      type: 'masuk',
      itemName: 'Prog CR 1.5 MC (Premium)',
      itemId: '30',
      quantity: 20,
      unit: 'pcs',
      location: 'Gudang Utama',
      notes: 'Stok baru dari distributor',
      createdBy: 'Admin',
      createdAt: new Date('2024-12-12T10:00:00').toISOString(),
    },
    {
      id: 'trx004',
      type: 'masuk',
      itemName: 'BF CR 1.56 MC',
      itemId: '21',
      quantity: 25,
      unit: 'pcs',
      location: 'Toko Pusat',
      notes: 'Pengadaan barang baru',
      createdBy: 'Admin',
      createdAt: new Date('2024-12-13T11:20:00').toISOString(),
    },
    
    // Transaksi Barang Keluar
    {
      id: 'trx005',
      type: 'keluar',
      itemName: 'SV CR 1.5 MC',
      itemId: '1',
      quantity: 10,
      unit: 'pcs',
      location: 'Gudang Utama',
      notes: 'Penjualan ke pelanggan retail',
      createdBy: 'Kasir 1',
      createdAt: new Date('2024-12-13T14:30:00').toISOString(),
    },
    {
      id: 'trx006',
      type: 'keluar',
      itemName: 'SV Photocromic 1.5 MC',
      itemId: '5',
      quantity: 5,
      unit: 'pcs',
      location: 'Gudang Utama',
      notes: 'Order khusus untuk klinik mata',
      createdBy: 'Admin',
      createdAt: new Date('2024-12-13T15:00:00').toISOString(),
    },
    {
      id: 'trx007',
      type: 'keluar',
      itemName: 'SV Blue Save 1.67 MC',
      itemId: '9',
      quantity: 2,
      unit: 'pcs',
      location: 'Toko Pusat',
      notes: 'Penjualan langsung',
      createdBy: 'Kasir 2',
      createdAt: new Date('2024-12-14T10:15:00').toISOString(),
    },
    {
      id: 'trx008',
      type: 'keluar',
      itemName: 'Prog Flexi Photocromic BCL',
      itemId: '33',
      quantity: 3,
      unit: 'pcs',
      location: 'Gudang Utama',
      notes: 'Pesanan online customer premium',
      createdBy: 'Admin',
      createdAt: new Date('2024-12-14T13:45:00').toISOString(),
    },
    {
      id: 'trx009',
      type: 'masuk',
      itemName: 'KR CR 1.56 MC',
      itemId: '17',
      quantity: 15,
      unit: 'pcs',
      location: 'Gudang Utama',
      notes: 'Pembelian tambahan',
      createdBy: 'Admin',
      createdAt: new Date('2024-12-15T11:00:00').toISOString(),
    },
    {
      id: 'trx010',
      type: 'keluar',
      itemName: 'SV CR 1.5 MC',
      itemId: '2',
      quantity: 3,
      unit: 'pcs',
      location: 'Toko Pusat',
      notes: 'Penjualan walk-in customer',
      createdBy: 'Kasir 1',
      createdAt: new Date('2024-12-15T14:20:00').toISOString(),
    },
  ]);
  const [activeTab, setActiveTab] = useState<'stock' | 'transaction'>('stock');

  const [showAddForm, setShowAddForm] = useState(false);
  const [showStockInModal, setShowStockInModal] = useState(false);
  const [showStockOutModal, setShowStockOutModal] = useState(false);

  const handleLogin = (user: string, password: string) => {
    setIsLoggedIn(true);
    setUsername(user);
  };

  const handleLogout = () => {
    setIsLoggedIn(false);
    setUsername('');
  };

  const handleAddItem = (item: Omit<InventoryItem, 'id' | 'lastUpdated'>) => {
    const newItem: InventoryItem = {
      ...item,
      id: Date.now().toString(),
      lastUpdated: new Date().toISOString(),
    };
    setItems([...items, newItem]);
    setShowAddForm(false);
  };

  const handleUpdateQuantity = (id: string, newQuantity: number) => {
    setItems(items.map(item => 
      item.id === id 
        ? { ...item, quantity: newQuantity, lastUpdated: new Date().toISOString() }
        : item
    ));
  };

  const handleDeleteItem = (id: string) => {
    setItems(items.filter(item => item.id !== id));
  };

  const handleEditItem = (id: string, updatedItem: Partial<InventoryItem>) => {
    setItems(items.map(item =>
      item.id === id
        ? { ...item, ...updatedItem, lastUpdated: new Date().toISOString() }
        : item
    ));
  };

  const handleTransferItem = (id: string, fromLocation: string, toLocation: string, quantity: number) => {
    // Function removed - transfer feature disabled
  };

  const handleStockIn = (itemId: string, quantity: number, notes: string) => {
    const item = items.find(i => i.id === itemId);
    if (!item) return;

    setItems(items.map(i => 
      i.id === itemId 
        ? { ...i, quantity: i.quantity + quantity, lastUpdated: new Date().toISOString() }
        : i
    ));

    const transaction: Transaction = {
      id: Date.now().toString(),
      type: 'masuk',
      itemName: item.name,
      itemId: itemId,
      quantity: quantity,
      unit: item.unit,
      location: item.location,
      notes: notes,
      createdBy: username,
      createdAt: new Date().toISOString(),
    };
    setTransactions([transaction, ...transactions]);

    toast.success(`${quantity} ${item.unit} ${item.name} berhasil ditambahkan`);
  };

  const handleStockOut = (itemId: string, quantity: number, notes: string) => {
    const item = items.find(i => i.id === itemId);
    if (!item) return;

    if (quantity > item.quantity) {
      toast.error('Stok tidak mencukupi');
      return;
    }

    setItems(items.map(i => 
      i.id === itemId 
        ? { ...i, quantity: i.quantity - quantity, lastUpdated: new Date().toISOString() }
        : i
    ));

    const transaction: Transaction = {
      id: Date.now().toString(),
      type: 'keluar',
      itemName: item.name,
      itemId: itemId,
      quantity: quantity,
      unit: item.unit,
      location: item.location,
      notes: notes,
      createdBy: username,
      createdAt: new Date().toISOString(),
    };
    setTransactions([transaction, ...transactions]);

    toast.success(`${quantity} ${item.unit} ${item.name} berhasil dikeluarkan`);
  };

  if (!isLoggedIn) {
    return <LoginPage onLogin={handleLogin} />;
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <Toaster position="top-right" richColors />
      <header className="bg-gradient-to-r from-cyan-400 to-cyan-500 shadow-lg">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="bg-white p-2 rounded-lg shadow-md">
                <Glasses className="w-6 h-6 text-cyan-500" />
              </div>
              <h1 className="text-white tracking-wide">STOK TOKO BARANG OPTIK</h1>
            </div>
            <div className="flex items-center gap-3">
              <div className="flex items-center gap-2 px-4 py-2 bg-white/20 backdrop-blur-sm rounded-lg border border-white/30">
                <User className="w-4 h-4 text-white" />
                <span className="text-sm text-white">{username}</span>
              </div>
              <button
                onClick={handleLogout}
                className="flex items-center gap-2 px-4 py-2 bg-white/20 backdrop-blur-sm rounded-lg border border-white/30 hover:bg-white/30 transition-colors text-white"
              >
                <LogOut className="w-4 h-4" />
                <span className="hidden sm:inline">Logout</span>
              </button>
            </div>
          </div>
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
        <StockSummary items={items} />
        
        <div className="bg-white rounded-2xl shadow-md p-6 mt-6">
          <div className="flex items-center gap-4 mb-6 border-b border-gray-200 pb-4">
            <button 
              onClick={() => setActiveTab('stock')}
              className={`px-4 py-2 transition-colors ${
                activeTab === 'stock' 
                  ? 'text-purple-600 border-b-2 border-purple-600' 
                  : 'text-gray-500 hover:text-gray-700'
              }`}
            >
              Manajemen Stok
            </button>
            <button 
              onClick={() => setActiveTab('transaction')}
              className={`px-4 py-2 transition-colors ${
                activeTab === 'transaction' 
                  ? 'text-purple-600 border-b-2 border-purple-600' 
                  : 'text-gray-500 hover:text-gray-700'
              }`}
            >
              Riwayat Transaksi
            </button>
          </div>

          {activeTab === 'stock' && (
            <>
              <div className="flex items-center justify-between mb-6">
                <div className="flex-1 max-w-md">
                  <input
                    type="text"
                    placeholder="Cari barang, atau kategori..."
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-500"
                  />
                </div>
                <div className="flex gap-2 ml-4">
                  <button
                    onClick={() => setShowStockInModal(true)}
                    className="flex items-center gap-2 bg-emerald-600 text-white px-4 py-2 rounded-lg hover:bg-emerald-700 transition-colors shadow-md"
                  >
                    <PackagePlus className="w-4 h-4" />
                    Barang Masuk
                  </button>
                  <button
                    onClick={() => setShowStockOutModal(true)}
                    className="flex items-center gap-2 bg-red-600 text-white px-4 py-2 rounded-lg hover:bg-red-700 transition-colors shadow-md"
                  >
                    <PackageMinus className="w-4 h-4" />
                    Barang Keluar
                  </button>
                  <button
                    onClick={() => setShowAddForm(true)}
                    className="bg-purple-600 text-white px-6 py-2 rounded-lg hover:bg-purple-700 transition-colors shadow-md"
                  >
                    + Tambah Barang
                  </button>
                </div>
              </div>

              <InventoryList
                items={items}
                onUpdateQuantity={handleUpdateQuantity}
                onDeleteItem={handleDeleteItem}
                onEditItem={handleEditItem}
                onTransferItem={handleTransferItem}
              />
            </>
          )}

          {activeTab === 'transaction' && (
            <TransactionHistory transactions={transactions} />
          )}
        </div>
      </main>

      {showAddForm && (
        <AddItemForm
          onAdd={handleAddItem}
          onClose={() => setShowAddForm(false)}
        />
      )}

      {showStockInModal && (
        <StockInModal
          items={items}
          onStockIn={handleStockIn}
          onClose={() => setShowStockInModal(false)}
        />
      )}

      {showStockOutModal && (
        <StockOutModal
          items={items}
          onStockOut={handleStockOut}
          onClose={() => setShowStockOutModal(false)}
        />
      )}
    </div>
  );
}