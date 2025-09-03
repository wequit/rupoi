
'use client';
import { useState } from 'react';
import Header from '@/components/Header';
import ProductReceipt from '@/components/ProductReceipt';
import FinishedProductsRegistry from '@/components/FinishedProductsRegistry';
import WarehouseFilters from '@/components/WarehouseFilters';
import NotificationSystem from '@/components/NotificationSystem';
import AppointmentScheduling from '@/components/AppointmentScheduling';
import ProductDeliveryProcess from '@/components/ProductDeliveryProcess';
import OverdueStorageControl from '@/components/OverdueStorageControl';

const warehouseTabs = [
  { id: 'receipt', name: 'Поступление продукции', icon: 'ri-inbox-line' },
  { id: 'registry', name: 'Реестр готовой продукции', icon: 'ri-list-check' },
  { id: 'appointments', name: 'Предварительная запись', icon: 'ri-calendar-check-line' },
  { id: 'delivery', name: 'Процедура выдачи', icon: 'ri-hand-heart-line' },
  { id: 'overdue', name: 'Контроль просрочки', icon: 'ri-alarm-warning-line' },
  { id: 'notifications', name: 'Уведомления пациентов', icon: 'ri-notification-3-line' }
];

export default function WarehousePage() {
  const [activeTab, setActiveTab] = useState('receipt');
  const [filters, setFilters] = useState({
    patientName: '',
    productType: '',
    dateFrom: '',
    dateTo: '',
    status: '',
    workshop: ''
  });

  const stats = {
    totalProducts: 342,
    readyForDelivery: 89,
    delivered: 253,
    overdue: 47,
    appointmentsToday: 12,
    deliveryInProgress: 5
  };

  const renderTabContent = () => {
    switch (activeTab) {
      case 'receipt':
        return <ProductReceipt />;
      case 'registry':
        return <FinishedProductsRegistry filters={filters} />;
      case 'appointments':
        return <AppointmentScheduling />;
      case 'delivery':
        return <ProductDeliveryProcess />;
      case 'overdue':
        return <OverdueStorageControl />;
      case 'notifications':
        return <NotificationSystem />;
      default:
        return <ProductReceipt />;
    }
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <Header />
      
      {/* Page Header */}
      <div className="bg-white border-b border-gray-200">
        <div className="px-6 py-4">
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-2xl font-bold text-gray-900">Склад готовой продукции</h1>
              <p className="text-sm text-gray-600 mt-1">Управление приемкой, хранением и выдачей готовых изделий</p>
            </div>
            <div className="flex items-center space-x-6">
              <div className="text-center">
                <div className="text-2xl font-bold text-blue-600">{stats.totalProducts}</div>
                <div className="text-xs text-gray-500">Всего изделий</div>
              </div>
              <div className="text-center">
                <div className="text-2xl font-bold text-green-600">{stats.readyForDelivery}</div>
                <div className="text-xs text-gray-500">Готово к выдаче</div>
              </div>
              <div className="text-center">
                <div className="text-2xl font-bold text-gray-600">{stats.delivered}</div>
                <div className="text-xs text-gray-500">Выдано</div>
              </div>
              <div className="text-center">
                <div className="text-2xl font-bold text-red-600">{stats.overdue}</div>
                <div className="text-xs text-gray-500">Просрочено</div>
              </div>
              <div className="text-center">
                <div className="text-2xl font-bold text-purple-600">{stats.appointmentsToday}</div>
                <div className="text-xs text-gray-500">Записи сегодня</div>
              </div>
              <div className="text-center">
                <div className="text-2xl font-bold text-orange-600">{stats.deliveryInProgress}</div>
                <div className="text-xs text-gray-500">Выдача идет</div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Navigation Tabs */}
      <div className="bg-white border-b border-gray-200">
        <div className="px-6">
          <nav className="flex space-x-8">
            {warehouseTabs.map((tab) => (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={`flex items-center space-x-2 py-4 px-1 border-b-2 font-medium text-sm whitespace-nowrap cursor-pointer ${
                  activeTab === tab.id
                    ? 'border-blue-500 text-blue-600'
                    : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
                }`}
              >
                <div className={`w-5 h-5 flex items-center justify-center ${tab.icon}`} />
                <span>{tab.name}</span>
              </button>
            ))}
          </nav>
        </div>
      </div>

      {/* Filters for Registry Tab */}
      {activeTab === 'registry' && (
        <WarehouseFilters filters={filters} setFilters={setFilters} />
      )}

      {/* Main Content */}
      <div className="p-6">
        {renderTabContent()}
      </div>
    </div>
  );
}
