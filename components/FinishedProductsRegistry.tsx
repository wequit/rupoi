
'use client';
import { useState } from 'react';

interface RegistryProduct {
  id: string;
  name: string;
  receiptDate: string;
  orderNumber: string;
  patientName: string;
  disabilityGroup: string;
  inn: string;
  phone: string;
  email: string;
  deliveryDate?: string;
  deliveryDocument?: string;
  status: 'not_delivered' | 'delivered' | 'overdue';
  workshop: string;
  storageLocation: string;
}

interface FinishedProductsRegistryProps {
  filters: {
    patientName: string;
    productType: string;
    dateFrom: string;
    dateTo: string;
    status: string;
    workshop: string;
  };
}

export default function FinishedProductsRegistry({ filters }: FinishedProductsRegistryProps) {
  const [products] = useState<RegistryProduct[]>([
    {
      id: '1',
      name: 'Протез голени модульный с коленным узлом',
      receiptDate: '2024-01-15',
      orderNumber: 'ЗП-2024-0089',
      patientName: 'Асанов Нурбек Талантбекovich',
      disabilityGroup: 'I группа',
      inn: '12345678901234',
      phone: '+996 555 123 456',
      email: 'asanov.n@email.kg',
      status: 'not_delivered',
      workshop: 'Цех №1 - Шорный',
      storageLocation: 'A-15-03'
    },
    {
      id: '2',
      name: 'Ортопедическая обувь индивидуальная (ботинки)',
      receiptDate: '2024-01-10',
      orderNumber: 'ЗО-2024-0156',
      patientName: 'Султанова Айжамал Бакытовна',
      disabilityGroup: 'II группа',
      inn: '23456789012345',
      phone: '+996 700 987 654',
      email: 'sultanova.a@email.kg',
      deliveryDate: '2024-01-14',
      deliveryDocument: 'ВН-2024-0156',
      status: 'delivered',
      workshop: 'Цех №2 - Обувной',
      storageLocation: 'B-08-12'
    },
    {
      id: '3',
      name: 'Микропроцессорный коленный узел C-Leg 4',
      receiptDate: '2023-12-20',
      orderNumber: 'ЗОТ-2024-0034',
      patientName: 'Маматов Эрлан Суйунбекович',
      disabilityGroup: 'I группа',
      inn: '34567890123456',
      phone: '+996 312 456 789',
      email: 'mamatov.e@email.kg',
      status: 'overdue',
      workshop: 'Цех №3 - Оттобок',
      storageLocation: 'C-02-05'
    },
    {
      id: '4',
      name: 'Корсет ортопедический поясничный',
      receiptDate: '2024-01-12',
      orderNumber: 'ЗК-2024-0067',
      patientName: 'Жолдошова Гульмира Абдыкадыровна',
      disabilityGroup: 'III группа',
      inn: '45678901234567',
      phone: '+996 777 234 567',
      email: 'joldoshova.g@email.kg',
      status: 'not_delivered',
      workshop: 'Цех №1 - Шорный',
      storageLocation: 'A-12-08'
    },
    {
      id: '5',
      name: 'Протез предплечья с миоэлектрическим управлением',
      receiptDate: '2024-01-08',
      orderNumber: 'ЗПР-2024-0023',
      patientName: 'Токтосунов Бакыт Алмазбекович',
      disabilityGroup: 'I группа',
      inn: '56789012345678',
      phone: '+996 550 345 678',
      email: 'toktosunov.b@email.kg',
      deliveryDate: '2024-01-13',
      deliveryDocument: 'ВН-2024-0023',
      status: 'delivered',
      workshop: 'Цех №3 - Оттобок',
      storageLocation: 'C-01-15'
    }
  ]);

  const [selectedProduct, setSelectedProduct] = useState<RegistryProduct | null>(null);
  const [showDetailModal, setShowDetailModal] = useState(false);

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'not_delivered': return 'bg-yellow-100 text-yellow-800';
      case 'delivered': return 'bg-green-100 text-green-800';
      case 'overdue': return 'bg-red-100 text-red-800';
      default: return 'bg-gray-100 text-gray-800';
    }
  };

  const getStatusText = (status: string) => {
    switch (status) {
      case 'not_delivered': return 'Не выдано';
      case 'delivered': return 'Выдано';
      case 'overdue': return 'Просрочено хранение';
      default: return status;
    }
  };

  // Filter products based on applied filters
  const filteredProducts = products.filter(product => {
    if (filters.patientName && !product.patientName.toLowerCase().includes(filters.patientName.toLowerCase())) {
      return false;
    }
    if (filters.productType && !product.name.toLowerCase().includes(filters.productType.toLowerCase())) {
      return false;
    }
    if (filters.status && product.status !== filters.status) {
      return false;
    }
    if (filters.workshop && product.workshop !== filters.workshop) {
      return false;
    }
    if (filters.dateFrom && product.receiptDate < filters.dateFrom) {
      return false;
    }
    if (filters.dateTo && product.receiptDate > filters.dateTo) {
      return false;
    }
    return true;
  });

  const handleViewDetails = (product: RegistryProduct) => {
    setSelectedProduct(product);
    setShowDetailModal(true);
  };

  return (
    <div className="space-y-6">
      {/* Statistics Cards */}
      <div className="grid grid-cols-4 gap-4">
        <div className="bg-white p-4 rounded-lg shadow">
          <div className="flex items-center">
            <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center">
              <div className="w-6 h-6 flex items-center justify-center ri-archive-line text-blue-600" />
            </div>
            <div className="ml-4">
              <p className="text-sm font-medium text-gray-600">Всего изделий</p>
              <p className="text-2xl font-semibold text-gray-900">{filteredProducts.length}</p>
            </div>
          </div>
        </div>
        
        <div className="bg-white p-4 rounded-lg shadow">
          <div className="flex items-center">
            <div className="w-12 h-12 bg-yellow-100 rounded-lg flex items-center justify-center">
              <div className="w-6 h-6 flex items-center justify-center ri-time-line text-yellow-600" />
            </div>
            <div className="ml-4">
              <p className="text-sm font-medium text-gray-600">Не выдано</p>
              <p className="text-2xl font-semibold text-gray-900">
                {filteredProducts.filter(p => p.status === 'not_delivered').length}
              </p>
            </div>
          </div>
        </div>
        
        <div className="bg-white p-4 rounded-lg shadow">
          <div className="flex items-center">
            <div className="w-12 h-12 bg-green-100 rounded-lg flex items-center justify-center">
              <div className="w-6 h-6 flex items-center justify-center ri-check-line text-green-600" />
            </div>
            <div className="ml-4">
              <p className="text-sm font-medium text-gray-600">Выдано</p>
              <p className="text-2xl font-semibold text-gray-900">
                {filteredProducts.filter(p => p.status === 'delivered').length}
              </p>
            </div>
          </div>
        </div>
        
        <div className="bg-white p-4 rounded-lg shadow">
          <div className="flex items-center">
            <div className="w-12 h-12 bg-red-100 rounded-lg flex items-center justify-center">
              <div className="w-6 h-6 flex items-center justify-center ri-alert-line text-red-600" />
            </div>
            <div className="ml-4">
              <p className="text-sm font-medium text-gray-600">Просрочено</p>
              <p className="text-2xl font-semibold text-gray-900">
                {filteredProducts.filter(p => p.status === 'overdue').length}
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Registry Table */}
      <div className="bg-white rounded-lg shadow overflow-hidden">
        <div className="overflow-x-auto">
          <table className="min-w-full divide-y divide-gray-200">
            <thead className="bg-gray-50">
              <tr>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Изделие
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Поступление
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Пациент
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Контакты
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Выдача
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Статус
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Действия
                </th>
              </tr>
            </thead>
            <tbody className="bg-white divide-y divide-gray-200">
              {filteredProducts.map((product) => (
                <tr key={product.id} className="hover:bg-gray-50">
                  <td className="px-6 py-4">
                    <div>
                      <div className="text-sm font-medium text-gray-900">{product.name}</div>
                      <div className="text-xs text-gray-500">{product.orderNumber}</div>
                      <div className="text-xs text-gray-500">{product.workshop}</div>
                    </div>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <div className="text-sm text-gray-900">
                      {new Date(product.receiptDate).toLocaleDateString('ru-RU')}
                    </div>
                    <div className="text-xs text-gray-500">Ячейка: {product.storageLocation}</div>
                  </td>
                  <td className="px-6 py-4">
                    <div className="text-sm font-medium text-gray-900">{product.patientName}</div>
                    <div className="text-xs text-gray-500">{product.disabilityGroup}</div>
                    <div className="text-xs text-gray-500">ИНН: {product.inn}</div>
                  </td>
                  <td className="px-6 py-4">
                    <div className="text-sm text-gray-900">{product.phone}</div>
                    <div className="text-xs text-gray-500">{product.email}</div>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    {product.deliveryDate ? (
                      <div>
                        <div className="text-sm text-gray-900">
                          {new Date(product.deliveryDate).toLocaleDateString('ru-RU')}
                        </div>
                        <div className="text-xs text-gray-500">{product.deliveryDocument}</div>
                      </div>
                    ) : (
                      <div className="text-sm text-gray-400">—</div>
                    )}
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <span className={`inline-flex px-2 py-1 text-xs font-semibold rounded-full ${getStatusColor(product.status)}`}>
                      {getStatusText(product.status)}
                    </span>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-right text-sm font-medium">
                    <div className="flex items-center space-x-2">
                      <button
                        onClick={() => handleViewDetails(product)}
                        className="text-blue-600 hover:text-blue-900 cursor-pointer"
                        title="Детали"
                      >
                        <div className="w-4 h-4 flex items-center justify-center ri-eye-line" />
                      </button>
                      {product.status === 'not_delivered' && (
                        <button
                          className="text-green-600 hover:text-green-900 cursor-pointer"
                          title="Выдать пациенту"
                        >
                          <div className="w-4 h-4 flex items-center justify-center ri-hand-heart-line" />
                        </button>
                      )}
                      <button
                        className="text-purple-600 hover:text-purple-900 cursor-pointer"
                        title="Отправить уведомление"
                      >
                        <div className="w-4 h-4 flex items-center justify-center ri-notification-3-line" />
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Product Detail Modal */}
      {showDetailModal && selectedProduct && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
          <div className="bg-white rounded-lg p-6 w-full max-w-3xl mx-4 max-h-[90vh] overflow-y-auto">
            <div className="flex items-center justify-between mb-6">
              <h3 className="text-lg font-semibold text-gray-900">Детали изделия</h3>
              <button
                onClick={() => setShowDetailModal(false)}
                className="text-gray-400 hover:text-gray-600 cursor-pointer"
              >
                <div className="w-6 h-6 flex items-center justify-center ri-close-line" />
              </button>
            </div>

            <div className="grid grid-cols-2 gap-6">
              {/* Product Information */}
              <div className="space-y-4">
                <div>
                  <h4 className="text-sm font-medium text-gray-700 mb-2">Информация об изделии</h4>
                  <div className="bg-gray-50 rounded-lg p-4 space-y-2">
                    <div><strong>Наименование:</strong> {selectedProduct.name}</div>
                    <div><strong>№ заказа:</strong> {selectedProduct.orderNumber}</div>
                    <div><strong>Дата поступления:</strong> {new Date(selectedProduct.receiptDate).toLocaleDateString('ru-RU')}</div>
                    <div><strong>Цех-изготовитель:</strong> {selectedProduct.workshop}</div>
                    <div><strong>Ячейка хранения:</strong> {selectedProduct.storageLocation}</div>
                  </div>
                </div>

                {selectedProduct.deliveryDate && (
                  <div>
                    <h4 className="text-sm font-medium text-gray-700 mb-2">Информация о выдаче</h4>
                    <div className="bg-gray-50 rounded-lg p-4 space-y-2">
                      <div><strong>Дата выдачи:</strong> {new Date(selectedProduct.deliveryDate).toLocaleDateString('ru-RU')}</div>
                      <div><strong>№ накладной:</strong> {selectedProduct.deliveryDocument}</div>
                    </div>
                  </div>
                )}
              </div>

              {/* Patient Information */}
              <div className="space-y-4">
                <div>
                  <h4 className="text-sm font-medium text-gray-700 mb-2">Информация о пациенте</h4>
                  <div className="bg-gray-50 rounded-lg p-4 space-y-2">
                    <div><strong>ФИО:</strong> {selectedProduct.patientName}</div>
                    <div><strong>Группа инвалидности:</strong> {selectedProduct.disabilityGroup}</div>
                    <div><strong>ИНН:</strong> {selectedProduct.inn}</div>
                    <div><strong>Телефон:</strong> {selectedProduct.phone}</div>
                    <div><strong>Email:</strong> {selectedProduct.email}</div>
                  </div>
                </div>

                <div>
                  <h4 className="text-sm font-medium text-gray-700 mb-2">Статус</h4>
                  <div className="bg-gray-50 rounded-lg p-4">
                    <span className={`inline-flex px-3 py-2 text-sm font-semibold rounded-full ${getStatusColor(selectedProduct.status)}`}>
                      {getStatusText(selectedProduct.status)}
                    </span>
                  </div>
                </div>
              </div>
            </div>

            <div className="flex justify-end space-x-3 mt-6">
              <button
                onClick={() => setShowDetailModal(false)}
                className="px-4 py-2 text-sm font-medium text-gray-700 bg-white border border-gray-300 rounded-md hover:bg-gray-50 cursor-pointer whitespace-nowrap"
              >
                Закрыть
              </button>
              {selectedProduct.status === 'not_delivered' && (
                <button className="px-4 py-2 text-sm font-medium text-white bg-green-600 border border-transparent rounded-md hover:bg-green-700 cursor-pointer whitespace-nowrap">
                  Выдать пациенту
                </button>
              )}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
