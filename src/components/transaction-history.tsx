import { useState } from 'react';
import { Transaction } from '../App';
import { ArrowDownCircle, ArrowUpCircle, ArrowLeftRight, Search, Filter } from 'lucide-react';

interface TransactionHistoryProps {
  transactions: Transaction[];
}

export function TransactionHistory({ transactions }: TransactionHistoryProps) {
  const [searchTerm, setSearchTerm] = useState('');
  const [filterType, setFilterType] = useState<'all' | 'masuk' | 'keluar'>('all');

  const filteredTransactions = transactions.filter(transaction => {
    const matchesSearch = transaction.itemName.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         (transaction.notes && transaction.notes.toLowerCase().includes(searchTerm.toLowerCase()));
    const matchesType = filterType === 'all' || transaction.type === filterType;
    return matchesSearch && matchesType;
  });

  const getTypeIcon = (type: string) => {
    switch (type) {
      case 'masuk':
        return <ArrowDownCircle className="w-5 h-5 text-emerald-600" />;
      case 'keluar':
        return <ArrowUpCircle className="w-5 h-5 text-red-600" />;
      default:
        return null;
    }
  };

  const getTypeBadge = (type: string) => {
    switch (type) {
      case 'masuk':
        return 'bg-emerald-100 text-emerald-700';
      case 'keluar':
        return 'bg-red-100 text-red-700';
      default:
        return 'bg-gray-100 text-gray-700';
    }
  };

  const getTypeLabel = (type: string) => {
    switch (type) {
      case 'masuk':
        return 'Barang Masuk';
      case 'keluar':
        return 'Barang Keluar';
      default:
        return type;
    }
  };

  return (
    <div>
      <div className="flex items-center gap-4 mb-6">
        <div className="flex-1 max-w-md relative">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
          <input
            type="text"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            placeholder="Cari transaksi..."
            className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-500"
          />
        </div>
        <div className="flex items-center gap-2">
          <Filter className="w-5 h-5 text-gray-500" />
          <select
            value={filterType}
            onChange={(e) => setFilterType(e.target.value as any)}
            className="px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-500"
          >
            <option value="all">Semua Transaksi</option>
            <option value="masuk">Barang Masuk</option>
            <option value="keluar">Barang Keluar</option>
          </select>
        </div>
      </div>

      <div className="overflow-x-auto">
        <table className="w-full">
          <thead className="bg-gray-50">
            <tr>
              <th className="px-6 py-3 text-left text-xs text-purple-600 uppercase tracking-wider">
                Tanggal & Waktu
              </th>
              <th className="px-6 py-3 text-left text-xs text-purple-600 uppercase tracking-wider">
                Tipe
              </th>
              <th className="px-6 py-3 text-left text-xs text-purple-600 uppercase tracking-wider">
                Nama Barang
              </th>
              <th className="px-6 py-3 text-left text-xs text-purple-600 uppercase tracking-wider">
                Jumlah
              </th>
              <th className="px-6 py-3 text-left text-xs text-purple-600 uppercase tracking-wider">
                Keterangan
              </th>
              <th className="px-6 py-3 text-left text-xs text-purple-600 uppercase tracking-wider">
                Operator
              </th>
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-200">
            {filteredTransactions.map((transaction) => (
              <tr key={transaction.id} className="hover:bg-gray-50">
                <td className="px-6 py-4">
                  <div>
                    <div className="text-sm text-gray-900">
                      {new Date(transaction.createdAt).toLocaleDateString('id-ID', {
                        day: '2-digit',
                        month: 'short',
                        year: 'numeric'
                      })}
                    </div>
                    <div className="text-xs text-gray-500">
                      {new Date(transaction.createdAt).toLocaleTimeString('id-ID', {
                        hour: '2-digit',
                        minute: '2-digit'
                      })}
                    </div>
                  </div>
                </td>
                <td className="px-6 py-4">
                  <div className="flex items-center gap-2">
                    {getTypeIcon(transaction.type)}
                    <span className={`inline-flex px-3 py-1 text-xs rounded-full ${getTypeBadge(transaction.type)}`}>
                      {getTypeLabel(transaction.type)}
                    </span>
                  </div>
                </td>
                <td className="px-6 py-4">
                  <span className="text-gray-900">{transaction.itemName}</span>
                </td>
                <td className="px-6 py-4">
                  <span className={`${transaction.type === 'keluar' ? 'text-red-600' : 'text-emerald-600'}`}>
                    {transaction.type === 'keluar' ? '-' : '+'}
                    {transaction.quantity} {transaction.unit}
                  </span>
                </td>
                <td className="px-6 py-4">
                  <span className="text-sm text-gray-600">{transaction.notes || '-'}</span>
                </td>
                <td className="px-6 py-4">
                  <span className="text-sm text-gray-700">{transaction.createdBy}</span>
                </td>
              </tr>
            ))}
          </tbody>
        </table>

        {filteredTransactions.length === 0 && (
          <div className="text-center py-12">
            <div className="text-gray-400 mb-2">
              {searchTerm || filterType !== 'all' ? (
                <p>Tidak ada transaksi yang sesuai dengan filter</p>
              ) : (
                <p>Belum ada riwayat transaksi</p>
              )}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}