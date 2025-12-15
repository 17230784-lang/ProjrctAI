import { useState } from 'react';
import { InventoryItem } from '../App';
import { X, PackagePlus } from 'lucide-react';

interface StockInModalProps {
  items: InventoryItem[];
  onStockIn: (itemId: string, quantity: number, notes: string) => void;
  onClose: () => void;
}

export function StockInModal({ items, onStockIn, onClose }: StockInModalProps) {
  const [selectedItemId, setSelectedItemId] = useState('');
  const [quantity, setQuantity] = useState(1);
  const [notes, setNotes] = useState('');
  const [error, setError] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setError('');

    if (!selectedItemId) {
      setError('Pilih barang terlebih dahulu');
      return;
    }

    if (quantity <= 0) {
      setError('Jumlah harus lebih dari 0');
      return;
    }

    onStockIn(selectedItemId, quantity, notes);
    onClose();
  };

  const selectedItem = items.find(item => item.id === selectedItemId);

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
      <div className="bg-white rounded-lg max-w-lg w-full shadow-xl">
        <div className="flex items-center justify-between p-6 border-b border-gray-200">
          <div className="flex items-center gap-3">
            <div className="bg-emerald-100 p-2 rounded-lg">
              <PackagePlus className="w-5 h-5 text-emerald-600" />
            </div>
            <h2 className="text-gray-900">Barang Masuk</h2>
          </div>
          <button
            onClick={onClose}
            className="p-1 hover:bg-gray-100 rounded"
          >
            <X className="w-5 h-5 text-gray-600" />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="p-6 space-y-4">
          <div>
            <label className="block text-sm text-gray-700 mb-1">
              Pilih Barang *
            </label>
            <select
              required
              value={selectedItemId}
              onChange={(e) => setSelectedItemId(e.target.value)}
              className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-emerald-500"
            >
              <option value="">-- Pilih Barang --</option>
              {items.map(item => (
                <option key={item.id} value={item.id}>
                  {item.name} - {item.location} (Stok: {item.quantity} {item.unit})
                </option>
              ))}
            </select>
          </div>

          {selectedItem && (
            <div className="bg-emerald-50 border border-emerald-200 rounded-lg p-4">
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <p className="text-xs text-emerald-600 mb-1">Kategori</p>
                  <p className="text-sm text-gray-900">{selectedItem.category}</p>
                </div>
                <div>
                  <p className="text-xs text-emerald-600 mb-1">Stok Sekarang</p>
                  <p className="text-sm text-gray-900">{selectedItem.quantity} {selectedItem.unit}</p>
                </div>
              </div>
            </div>
          )}

          <div>
            <label className="block text-sm text-gray-700 mb-1">
              Jumlah Masuk *
            </label>
            <input
              type="number"
              required
              min="1"
              value={quantity}
              onChange={(e) => setQuantity(parseInt(e.target.value) || 0)}
              className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-emerald-500"
              placeholder="Masukkan jumlah"
            />
          </div>

          <div>
            <label className="block text-sm text-gray-700 mb-1">
              Keterangan
            </label>
            <textarea
              value={notes}
              onChange={(e) => setNotes(e.target.value)}
              className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-emerald-500 resize-none"
              rows={3}
              placeholder="Misal: Pembelian dari supplier, restok, dll"
            />
          </div>

          {error && (
            <div className="bg-red-50 border border-red-200 text-red-700 px-4 py-3 rounded-lg text-sm">
              {error}
            </div>
          )}

          <div className="flex gap-3 pt-4">
            <button
              type="button"
              onClick={onClose}
              className="flex-1 px-4 py-2 border border-gray-300 rounded-lg hover:bg-gray-50 transition-colors"
            >
              Batal
            </button>
            <button
              type="submit"
              className="flex-1 px-4 py-2 bg-emerald-600 text-white rounded-lg hover:bg-emerald-700 transition-colors"
            >
              Simpan Barang Masuk
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}