import { InventoryItem } from '../App';
import { Package, Layers, AlertTriangle, TrendingDown, DollarSign } from 'lucide-react';

interface StockSummaryProps {
  items: InventoryItem[];
}

export function StockSummary({ items }: StockSummaryProps) {
  const totalItems = items.length;
  const totalQuantity = items.reduce((sum, item) => sum + item.quantity, 0);
  const lowStockItems = items.filter(item => item.quantity <= item.minStock && item.quantity > 0).length;
  const outOfStockItems = items.filter(item => item.quantity === 0).length;
  const totalValue = items.reduce((sum, item) => sum + (item.quantity * item.price), 0);

  // Format nilai total stok agar lebih mudah dipahami
  const formatTotalValue = (value: number) => {
    return `Rp ${value.toLocaleString('id-ID')}`;
  };

  const stats = [
    {
      icon: Package,
      label: 'Stok Jenis Barang',
      value: totalItems.toString(),
      bgColor: 'bg-blue-500',
      iconBg: 'bg-blue-400',
    },
    {
      icon: Layers,
      label: 'Total Kuantitas',
      value: totalQuantity.toString(),
      bgColor: 'bg-emerald-500',
      iconBg: 'bg-emerald-400',
    },
    {
      icon: AlertTriangle,
      label: 'Stok Habis',
      value: outOfStockItems.toString(),
      bgColor: 'bg-pink-500',
      iconBg: 'bg-pink-400',
    },
    {
      icon: TrendingDown,
      label: 'Stok Menipis',
      value: lowStockItems.toString(),
      bgColor: 'bg-orange-500',
      iconBg: 'bg-orange-400',
    },
    {
      icon: DollarSign,
      label: 'Nilai Total Stok',
      value: formatTotalValue(totalValue),
      bgColor: 'bg-purple-500',
      iconBg: 'bg-purple-400',
    },
  ];

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4">
      {stats.map((stat, index) => {
        const Icon = stat.icon;
        return (
          <div
            key={index}
            className={`${stat.bgColor} rounded-xl p-4 text-white shadow-lg hover:shadow-xl transition-shadow`}
          >
            <div className="flex items-center gap-3">
              <div className={`${stat.iconBg} p-3 rounded-lg`}>
                <Icon className="w-6 h-6" />
              </div>
              <div>
                <p className="text-xs opacity-90 mb-1">{stat.label}</p>
                <p className="text-2xl">
                  {stat.value}
                </p>
              </div>
            </div>
          </div>
        );
      })}
    </div>
  );
}