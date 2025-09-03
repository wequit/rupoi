'use client';
import { useState } from 'react';

interface OverdueProduct {
  id: string;
  name: string;
  orderNumber: string;
  patientName: string;
  phone: string;
  email: string;
  receiptDate: string;
  daysInStorage: number;
  status: 'warning' | 'critical' | 'expired';
  lastNotification?: string;
  notificationCount: number;
  storageLocation: string;
  workshop: string;
}

export default function OverdueStorageControl() {
  const [filter, setFilter] = useState<'all' | 'warning' | 'critical' | 'expired'>('all');
  const [selectedProducts, setSelectedProducts] = useState<string[]>([]);
  const [showNotificationModal, setShowNotificationModal] = useState(false);

  const overdueProducts: OverdueProduct[] = [
    {
      id: '1',
      name: 'Протез голени модульный с коленным узлом',
      orderNumber: 'ЗП-2024-0067',
      patientName: 'Токтосунов Бакыт Алмазбекович',
      phone: '+996 555 789 123',
      email: 'toktosunov.b@email.kg',
      receiptDate: '2023-11-15',
      daysInStorage: 62,
      status: 'critical',
      lastNotification: '2024-01-10',
      notificationCount: 3,
      storageLocation: 'A-12-05',
      workshop: 'Цех №1 - Шорный'
    },
    {
      id: '2',
      name: 'Ортопедическая обувь индивидуальная',
      orderNumber: 'ЗО-2024-0089',
      patientName: 'Жолдошова Гульмира Абдыкадыровна',
      phone: '+996 700 456 789',
      email: 'joldoshova.g@email.kg',
      receiptDate: '2023-12-10',
      daysInStorage: 37,
      status: 'warning',
      lastNotification: '2024-01-08',
      notificationCount: 1,
      storageLocation: 'B-08-15',
      workshop: 'Цех №2 - Обувной'
    },
    {
      id: '3',
      name: 'Корсет ортопедический поясничный',
      orderNumber: 'ЗК-2024-0023',
      patientName: 'Садыков Нуржан Муратбекович',
      phone: '+996 312 654 321',
      email: 'sadykov.n@email.kg',
      receiptDate: '2023-10-20',
      daysInStorage: 88,
      status: 'expired',
      lastNotification: '2024-01-05',
      notificationCount: 5,
      storageLocation: 'A-15-08',
      workshop: 'Цех №1 - Шорный'
    },
    {
      id: '4',
      name: 'Микропроцессорный коленный узел C-Leg',
      orderNumber: 'ЗОТ-2024-0015',
      patientName: 'Мамбетова Айжан Токтогуловна',
      phone: '+996 777 321 654',
      email: 'mambetova.a@email.kg',
      receiptDate: '2023-12-05',
      daysInStorage: 42,
      status: 'warning',
      lastNotification: '2024-01-12',
      notificationCount: 2,
      storageLocation: 'C-03-12',
      workshop: 'Цех №3 - Оттобок'
    },
    {
      id: '5',
      name: 'Протез предплечья механический',
      orderNumber: 'ЗПР-2024-0034',
      patientName: 'Усубалиев Эмир Бакытжанович',
      phone: '+996 550 987 456',
      email: 'usubaliev.e@email.kg',
      receiptDate: '2023-10-10',
      daysInStorage: 98,
      status: 'expired',
      lastNotification: '2024-01-01',
      notificationCount: 6,
      storageLocation: 'A-18-03',
      workshop: 'Цех №1 - Шорный'
    }
  ];

  const getStatusInfo = (status: string, days: number) => {
    switch (status) {
      case 'warning':
        return {
          color: 'bg-yellow-100 text-yellow-800 border-yellow-200',
          text: `${days} дней (внимание!)`,
          priority: 'Желтый индикатор',
          description: 'На складе свыше 30 дней'
        };
      case 'critical':
        return {
          color: 'bg-red-100 text-red-800 border-red-200',
          text: `${days} дней (критично!)`,
          priority: 'Красный индикатор',
          description: 'На складе свыше 60 дней'
        };
      case 'expired':
        return {
          color: 'bg-purple-100 text-purple-800 border-purple-200',
          text: `${days} дней (просрочено!)`,
          priority: 'Критическая просрочка',
          description: 'Требуется срочное решение'
        };
      default:
        return {
          color: 'bg-gray-100 text-gray-800 border-gray-200',
          text: `${days} дней`,
          priority: 'Нормальное хранение',
          description: 'В пределах нормы'
        };
    }
  };

  const filteredProducts = overdueProducts.filter(product => {
    if (filter === 'all') return true;
    return product.status === filter;
  });

  const stats = {
    total: overdueProducts.length,
    warning: overdueProducts.filter(p => p.status === 'warning').length,
    critical: overdueProducts.filter(p => p.status === 'critical').length,
    expired: overdueProducts.filter(p => p.status === 'expired').length
  };

  const handleSelectProduct = (productId: string) => {
    setSelectedProducts(prev => 
      prev.includes(productId) 
        ? prev.filter(id => id !== productId)
        : [...prev, productId]
    );
  };

  const handleSelectAll = () => {
    setSelectedProducts(
      selectedProducts.length === filteredProducts.length 
        ? [] 
        : filteredProducts.map(p => p.id)
    );
  };

  const handleMassNotification = () => {
    setShowNotificationModal(true);
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-xl font-semibold text-gray-900">Контроль просроченного хранения</h2>
          <p className="text-sm text-gray-600 mt-1">Мониторинг изделий с превышением сроков хранения</p>
        </div>
        <div className="flex items-center space-x-3">
          <button
            onClick={handleMassNotification}
            disabled={selectedProducts.length === 0}
            className="bg-orange-600 text-white px-4 py-2 rounded-lg hover:bg-orange-700 disabled:bg-gray-400 flex items-center space-x-2 cursor-pointer whitespace-nowrap"
          >
            <div className="w-4 h-4 flex items-center justify-center ri-notification-badge-line" />
            <span>Массовые уведомления ({selectedProducts.length})</span>
          </button>
        </div>
      </div>

      {/* Statistics Cards */}
      <div className="grid grid-cols-4 gap-4">
        <button
          onClick={() => setFilter('all')}
          className={`p-4 rounded-lg border-2 text-left transition-all cursor-pointer ${
            filter === 'all' ? 'border-blue-500 bg-blue-50' : 'border-gray-200 bg-white hover:bg-gray-50'
          }`}
        >
          <div className="flex items-center">
            <div className="w-12 h-12 bg-gray-100 rounded-lg flex items-center justify-center">
              <div className="w-6 h-6 flex items-center justify-center ri-archive-line text-gray-600" />
            </div>
            <div className="ml-4">
              <p className="text-sm font-medium text-gray-600">Всего просроченных</p>
              <p className="text-2xl font-semibold text-gray-900">{stats.total}</p>
            </div>
          </div>
        </button>
        
        <button
          onClick={() => setFilter('warning')}
          className={`p-4 rounded-lg border-2 text-left transition-all cursor-pointer ${
            filter === 'warning' ? 'border-yellow-500 bg-yellow-50' : 'border-gray-200 bg-white hover:bg-gray-50'
          }`}
        >
          <div className="flex items-center">
            <div className="w-12 h-12 bg-yellow-100 rounded-lg flex items-center justify-center">
              <div className="w-6 h-6 flex items-center justify-center ri-error-warning-line text-yellow-600" />
            </div>
            <div className="ml-4">
              <p className="text-sm font-medium text-gray-600">30+ дней</p>
              <p className="text-2xl font-semibold text-gray-900">{stats.warning}</p>
            </div>
          </div>
        </button>
        
        <button
          onClick={() => setFilter('critical')}
          className={`p-4 rounded-lg border-2 text-left transition-all cursor-pointer ${
            filter === 'critical' ? 'border-red-500 bg-red-50' : 'border-gray-200 bg-white hover:bg-gray-50'
          }`}
        >
          <div className="flex items-center">
            <div className="w-12 h-12 bg-red-100 rounded-lg flex items-center justify-center">
              <div className="w-6 h-6 flex items-center justify-center ri-alarm-warning-line text-red-600" />
            </div>
            <div className="ml-4">
              <p className="text-sm font-medium text-gray-600">60+ дней</p>
              <p className="text-2xl font-semibold text-gray-900">{stats.critical}</p>
            </div>
          </div>
        </button>
        
        <button
          onClick={() => setFilter('expired')}
          className={`p-4 rounded-lg border-2 text-left transition-all cursor-pointer ${
            filter === 'expired' ? 'border-purple-500 bg-purple-50' : 'border-gray-200 bg-white hover:bg-gray-50'
          }`}
        >
          <div className="flex items-center">
            <div className="w-12 h-12 bg-purple-100 rounded-lg flex items-center justify-center">
              <div className="w-6 h-6 flex items-center justify-center ri-alert-fill text-purple-600" />
            </div>
            <div className="ml-4">
              <p className="text-sm font-medium text-gray-600">90+ дней</p>
              <p className="text-2xl font-semibold text-gray-900">{stats.expired}</p>
            </div>
          </div>
        </button>
      </div>

      {/* Overdue Products Table */}
      <div className="bg-white rounded-lg shadow overflow-hidden">
        <div className="p-4 border-b border-gray-200">
          <div className="flex items-center justify-between">
            <h3 className="text-lg font-medium text-gray-900">
              Просроченные изделия ({filteredProducts.length})
            </h3>
            <label className="flex items-center space-x-2">
              <input
                type="checkbox"
                checked={selectedProducts.length === filteredProducts.length && filteredProducts.length > 0}
                onChange={handleSelectAll}
                className="rounded border-gray-300"
              />
              <span className="text-sm text-gray-600">Выбрать все</span>
            </label>
          </div>
        </div>
        
        <div className="overflow-x-auto">
          <table className="min-w-full divide-y divide-gray-200">
            <thead className="bg-gray-50">
              <tr>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Выбор
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Изделие
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Пациент
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Контакты
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Хранение
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Уведомления
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Действия
                </th>
              </tr>
            </thead>
            <tbody className="bg-white divide-y divide-gray-200">
              {filteredProducts.map((product) => {
                const statusInfo = getStatusInfo(product.status, product.daysInStorage);
                
                return (
                  <tr key={product.id} className={`hover:bg-gray-50 ${
                    product.status === 'expired' ? 'bg-red-25' :
                    product.status === 'critical' ? 'bg-red-25' :
                    product.status === 'warning' ? 'bg-yellow-25' : ''
                  }`}>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <input
                        type="checkbox"
                        checked={selectedProducts.includes(product.id)}
                        onChange={() => handleSelectProduct(product.id)}
                        className="rounded border-gray-300"
                      />
                    </td>
                    <td className="px-6 py-4">
                      <div>
                        <div className="text-sm font-medium text-gray-900">{product.name}</div>
                        <div className="text-xs text-gray-500">{product.orderNumber}</div>
                        <div className="text-xs text-gray-500">{product.workshop}</div>
                        <div className="text-xs text-gray-500">Ячейка: {product.storageLocation}</div>
                      </div>
                    </td>
                    <td className="px-6 py-4">
                      <div className="text-sm font-medium text-gray-900">{product.patientName}</div>
                    </td>
                    <td className="px-6 py-4">
                      <div className="text-sm text-gray-900">{product.phone}</div>
                      <div className="text-xs text-gray-500">{product.email}</div>
                    </td>
                    <td className="px-6 py-4">
                      <div className="space-y-2">
                        <span className={`inline-flex px-2 py-1 text-xs font-semibold rounded-full border ${statusInfo.color}`}>
                          {statusInfo.text}
                        </span>
                        <div className="text-xs text-gray-500">
                          Поступило: {new Date(product.receiptDate).toLocaleDateString('ru-RU')}
                        </div>
                        <div className={`text-xs font-medium ${
                          product.status === 'expired' ? 'text-purple-600' :
                          product.status === 'critical' ? 'text-red-600' :
                          'text-yellow-600'
                        }`}>
                          {statusInfo.priority}
                        </div>
                      </div>
                    </td>
                    <td className="px-6 py-4">
                      <div className="text-sm">
                        <div className="text-gray-900">Отправлено: {product.notificationCount}</div>
                        {product.lastNotification && (
                          <div className="text-xs text-gray-500">
                            Последнее: {new Date(product.lastNotification).toLocaleDateString('ru-RU')}
                          </div>
                        )}
                      </div>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-right text-sm font-medium">
                      <div className="flex items-center space-x-2">
                        <button
                          className="text-blue-600 hover:text-blue-900 cursor-pointer"
                          title="Связаться с пациентом"
                        >
                          <div className="w-4 h-4 flex items-center justify-center ri-phone-line" />
                        </button>
                        <button
                          className="text-orange-600 hover:text-orange-900 cursor-pointer"
                          title="Отправить уведомление"
                        >
                          <div className="w-4 h-4 flex items-center justify-center ri-mail-send-line" />
                        </button>
                        <button
                          className="text-green-600 hover:text-green-900 cursor-pointer"
                          title="Записать на выдачу"
                        >
                          <div className="w-4 h-4 flex items-center justify-center ri-calendar-check-line" />
                        </button>
                        <button
                          className="text-red-600 hover:text-red-900 cursor-pointer"
                          title="Критическое решение"
                        >
                          <div className="w-4 h-4 flex items-center justify-center ri-alert-line" />
                        </button>
                      </div>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </div>

      {/* Mass Notification Modal */}
      {showNotificationModal && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
          <div className="bg-white rounded-lg p-6 w-full max-w-2xl mx-4">
            <div className="flex items-center justify-between mb-6">
              <h3 className="text-lg font-semibold text-gray-900">
                Массовая отправка уведомлений ({selectedProducts.length} получателей)
              </h3>
              <button
                onClick={() => setShowNotificationModal(false)}
                className="text-gray-400 hover:text-gray-600 cursor-pointer"
              >
                <div className="w-6 h-6 flex items-center justify-center ri-close-line" />
              </button>
            </div>

            <div className="space-y-6">
              <div>
                <h4 className="text-sm font-medium text-gray-700 mb-2">Получатели уведомлений:</h4>
                <div className="max-h-32 overflow-y-auto bg-gray-50 rounded-lg p-3">
                  {filteredProducts
                    .filter(p => selectedProducts.includes(p.id))
                    .map(product => (
                      <div key={product.id} className="text-sm text-gray-700 mb-1">
                        {product.patientName} - {product.orderNumber}
                      </div>
                    ))}
                </div>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Тип уведомления</label>
                <div className="space-y-2">
                  <label className="flex items-center">
                    <input type="radio" name="notificationType" value="sms" className="mr-2" defaultChecked />
                    <span className="text-sm">Только SMS</span>
                  </label>
                  <label className="flex items-center">
                    <input type="radio" name="notificationType" value="email" className="mr-2" />
                    <span className="text-sm">Только Email</span>
                  </label>
                  <label className="flex items-center">
                    <input type="radio" name="notificationType" value="both" className="mr-2" />
                    <span className="text-sm">SMS + Email</span>
                  </label>
                </div>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Тип сообщения</label>
                <select className="w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm pr-8">
                  <option value="urgent">Срочное напоминание о получении изделия</option>
                  <option value="warning">Предупреждение о просрочке хранения</option>
                  <option value="final">Финальное уведомление (последнее предупреждение)</option>
                  <option value="appointment">Приглашение записаться на получение</option>
                  <option value="custom">Пользовательское сообщение</option>
                </select>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Текст сообщения</label>
                <textarea
                  rows={4}
                  className="w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm"
                  placeholder="ВНИМАНИЕ! Ваше изделие ожидает получения в РУПОИ уже более 30 дней. Просим Вас в кратчайшие сроки обратиться для получения готового изделия..."
                />
                <div className="text-sm text-gray-500 mt-1">
                  Максимум 500 символов
                </div>
              </div>

              <div className="bg-yellow-50 p-4 rounded-lg">
                <div className="text-sm text-yellow-800">
                  <strong>Важно:</strong> Массовая рассылка будет отправлена всем выбранным получателям одновременно. 
                  Убедитесь в корректности контактных данных.
                </div>
              </div>
            </div>

            <div className="flex justify-end space-x-3 mt-6">
              <button
                onClick={() => setShowNotificationModal(false)}
                className="px-4 py-2 text-sm font-medium text-gray-700 bg-white border border-gray-300 rounded-md hover:bg-gray-50 cursor-pointer whitespace-nowrap"
              >
                Отменить
              </button>
              <button className="px-4 py-2 text-sm font-medium text-white bg-orange-600 border border-transparent rounded-md hover:bg-orange-700 cursor-pointer whitespace-nowrap">
                Отправить уведомления
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}