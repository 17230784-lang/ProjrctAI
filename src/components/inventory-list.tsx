import { useState } from 'react';
import { InventoryItem } from '../App';
import { Search, Pencil, Trash2, Plus, Minus, AlertCircle, Glasses } from 'lucide-react';
import { EditItemModal } from './edit-item-modal';

interface InventoryListProps {
  items: InventoryItem[];
  onUpdateQuantity: (id: string, newQuantity: number) => void;
  onDeleteItem: (id: string) => void;
  onEditItem: (id: string, updatedItem: Partial<InventoryItem>) => void;
  onTransferItem: (id: string, fromLocation: string, toLocation: string, quantity: number) => void;
}

export function InventoryList({ items, onUpdateQuantity, onDeleteItem, onEditItem, onTransferItem }: InventoryListProps) {
  const [searchTerm, setSearchTerm] = useState('');
  const [filterCategory, setFilterCategory] = useState('all');
  const [editingItem, setEditingItem] = useState<InventoryItem | null>(null);

  const categories = ['all', ...Array.from(new Set(items.map(item => item.category)))];

  const filteredItems = items.filter(item => {
    const matchesSearch = item.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         item.category.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         (item.brand && item.brand.toLowerCase().includes(searchTerm.toLowerCase()));
    const matchesCategory = filterCategory === 'all' || item.category === filterCategory;
    return matchesSearch && matchesCategory;
  });

  const getCategoryColor = (category: string) => {
    const colors: Record<string, string> = {
      'Frame': 'bg-cyan-100 text-cyan-700',
      'Lensa': 'bg-cyan-100 text-cyan-700',
      'Kacamata Jadi': 'bg-cyan-100 text-cyan-700',
      'Aksesoris': 'bg-cyan-100 text-cyan-700',
      'Softlens': 'bg-cyan-100 text-cyan-700',
      'Contact Lens': 'bg-cyan-100 text-cyan-700',
    };
    return colors[category] || 'bg-gray-100 text-gray-700';
  };

  const getStockStatus = (item: InventoryItem) => {
    if (item.quantity === 0) {
      return { label: 'Habis', color: 'bg-pink-100 text-pink-600' };
    } else if (item.quantity <= item.minStock) {
      return { label: 'Menipis', color: 'bg-orange-100 text-orange-600' };
    }
    return { label: 'Aman', color: 'bg-emerald-100 text-emerald-600' };
  };

  return (
    <div>
      <div className="overflow-x-auto">
        <table className="w-full">
          <thead className="bg-gray-50">
            <tr>
              <th className="px-6 py-3 text-left text-xs text-purple-600 uppercase tracking-wider">
                Nama Barang
              </th>
              <th className="px-6 py-3 text-left text-xs text-purple-600 uppercase tracking-wider">
                Kategori
              </th>
              <th className="px-6 py-3 text-left text-xs text-purple-600 uppercase tracking-wider">
                Stok
              </th>
              <th className="px-6 py-3 text-left text-xs text-purple-600 uppercase tracking-wider">
                Min. Stok
              </th>
              <th className="px-6 py-3 text-left text-xs text-purple-600 uppercase tracking-wider">
                Harga
              </th>
              <th className="px-6 py-3 text-left text-xs text-purple-600 uppercase tracking-wider">
                Status
              </th>
              <th className="px-6 py-3 text-left text-xs text-purple-600 uppercase tracking-wider">
                Terakhir Update
              </th>
              <th className="px-6 py-3 text-left text-xs text-purple-600 uppercase tracking-wider">
                Aksi
              </th>
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-200">
            {filteredItems.map((item) => {
              const status = getStockStatus(item);
              return (
                <tr key={item.id} className="hover:bg-gray-50">
                  <td className="px-6 py-4">
                    <span className="text-gray-900">{item.name}</span>
                  </td>
                  <td className="px-6 py-4">
                    <span className={`inline-flex px-3 py-1 text-xs rounded-full ${getCategoryColor(item.category)}`}>
                      {item.category}
                    </span>
                  </td>
                  <td className="px-6 py-4">
                    <span className="text-gray-900">{item.quantity} {item.unit}</span>
                  </td>
                  <td className="px-6 py-4">
                    <span className="text-gray-600">{item.minStock} {item.unit}</span>
                  </td>
                  <td className="px-6 py-4">
                    <span className="text-emerald-600">Rp {item.price.toLocaleString('id-ID')}</span>
                  </td>
                  <td className="px-6 py-4">
                    <span className={`inline-flex px-3 py-1 text-xs rounded-full ${status.color}`}>
                      {status.label}
                    </span>
                  </td>
                  <td className="px-6 py-4">
                    <span className="text-sm text-gray-600">
                      {new Date(item.lastUpdated).toLocaleDateString('id-ID')}
                    </span>
                  </td>
                  <td className="px-6 py-4">
                    <div className="flex items-center gap-2">
                      <button
                        onClick={() => setEditingItem(item)}
                        className="p-2 hover:bg-purple-50 rounded text-purple-600"
                        title="Edit"
                      >
                        <Pencil className="w-4 h-4" />
                      </button>
                      <button
                        onClick={() => {
                          if (confirm(`Apakah Anda yakin ingin menghapus ${item.name}?`)) {
                            onDeleteItem(item.id);
                          }
                        }}
                        className="p-2 hover:bg-red-50 rounded text-red-600"
                        title="Hapus"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>

        {filteredItems.length === 0 && (
          <div className="text-center py-12">
            <Glasses className="w-12 h-12 text-gray-400 mx-auto mb-4" />
            <p className="text-gray-500">Tidak ada produk ditemukan</p>
          </div>
        )}
      </div>

      {editingItem && (
        <EditItemModal
          item={editingItem}
          onSave={(updatedItem) => {
            onEditItem(editingItem.id, updatedItem);
            setEditingItem(null);
          }}
          onClose={() => setEditingItem(null)}
        />
      )}
    </div>
  );
}