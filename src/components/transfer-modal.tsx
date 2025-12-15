import { useState } from 'react';
import { InventoryItem } from '../App';
import { X, ArrowRight } from 'lucide-react';

interface TransferModalProps {
  item: InventoryItem;
  onTransfer: (id: string, fromLocation: string, toLocation: string, quantity: number) => void;
  onClose: () => void;
}

export function TransferModal({ item, onTransfer, onClose }: TransferModalProps) {
  const [toLocation, setToLocation] = useState('');
  const [transferQuantity, setTransferQuantity] = useState(1);
  const [error, setError] = useState('');

  const locations = [
    'Gudang Utama',
    'Toko Pusat',
    'Cabang Mall',
    'Cabang Plaza',
    'Cabang Supermarket'
  ];

  const availableLocations = locations.filter(loc => loc !== item.location);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setError('');

    if (!toLocation) {
      setError('Pilih lokasi tujuan');
      return;
    }

    if (transferQuantity <= 0) {
      setError('Jumlah harus lebih dari 0');
      return;
    }

    if (transferQuantity > item.quantity) {
      setError(`Stok tidak mencukupi. Tersedia: ${item.quantity} ${item.unit}`);
      return;
    }

    onTransfer(item.id, item.location || 'Tidak diketahui', toLocation, transferQuantity);
    onClose();
  };

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
      <div className="bg-white rounded-lg max-w-lg w-full shadow-xl">
        <div className="flex items-center justify-between p-6 border-b border-gray-200">
          <h2 className="text-gray-900">Pindahkan Produk</h2>
          <button
            onClick={onClose}
            className="p-1 hover:bg-gray-100 rounded"
          >
            <X className="w-5 h-5 text-gray-600" />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="p-6 space-y-4">
          {/* Product Info */}
          <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
            <div className="flex justify-between items-start mb-2">
              <div>
                <p className="text-sm text-blue-600 mb-1">Produk</p>
                <p className="text-gray-900">{item.name}</p>
                {item.brand && (
                  <p className="text-sm text-gray-600">{item.brand}</p>
                )}
              </div>
              <div className="text-right">
                <p className="text-sm text-blue-600 mb-1">Stok Tersedia</p>
                <p className="text-gray-900">{item.quantity} {item.unit}</p>
              </div>
            </div>
          </div>

          {/* Transfer Details */}
          <div className="space-y-4">
            <div className="grid grid-cols-3 gap-2 items-center">
              <div className="col-span-1">
                <label className="block text-sm text-gray-700 mb-1">
                  Dari
                </label>
                <div className="px-3 py-2 bg-gray-100 border border-gray-300 rounded-lg text-gray-700">
                  {item.location || 'Tidak diketahui'}
                </div>
              </div>

              <div className="flex justify-center pt-6">
                <ArrowRight className="w-5 h-5 text-blue-600" />
              </div>

              <div className="col-span-1">
                <label className="block text-sm text-gray-700 mb-1">
                  Ke *
                </label>
                <select
                  required
                  value={toLocation}
                  onChange={(e) => setToLocation(e.target.value)}
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                >
                  <option value="">Pilih</option>
                  {availableLocations.map(loc => (
                    <option key={loc} value={loc}>{loc}</option>
                  ))}
                </select>
              </div>
            </div>

            <div>
              <label className="block text-sm text-gray-700 mb-1">
                Jumlah yang Dipindahkan *
              </label>
              <input
                type="number"
                required
                min="1"
                max={item.quantity}
                value={transferQuantity}
                onChange={(e) => setTransferQuantity(parseInt(e.target.value) || 0)}
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
              />
              <p className="text-xs text-gray-500 mt-1">
                Maksimal: {item.quantity} {item.unit}
              </p>
            </div>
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
              className="flex-1 px-4 py-2 bg-purple-600 text-white rounded-lg hover:bg-purple-700 transition-colors"
            >
              Pindahkan
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}