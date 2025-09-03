
'use client';
import { useState } from 'react';

interface Product {
  id: string;
  name: string;
  receiptDate: string;
  orderNumber: string;
  patientName: string;
  workshop: string;
  documentNumber: string;
  status: 'new' | 'ready' | 'delivered';
  photos: string[];
  storageLocation: string;
  inventoryNumber?: string;
}

export default function ProductReceipt() {
  const [products, setProducts] = useState<Product[]>([
    {
      id: '1',
      name: 'Протез голени модульный с коленным узлом',
      receiptDate: '2024-01-15T14:30',
      orderNumber: 'ЗП-2024-0089',
      patientName: 'Асанов Нурбек Талантбекович',
      workshop: 'Цех №1 - Шорный',
      documentNumber: 'НКЛ-001-2024',
      status: 'new',
      photos: [],
      storageLocation: 'A-15-03',
      inventoryNumber: 'ИН-2024-0089'
    },
    {
      id: '2',
      name: 'Ортопедическая обувь индивидуальная (ботинки)',
      receiptDate: '2024-01-15T11:15',
      orderNumber: 'ЗО-2024-0156',
      patientName: 'Султанова Айжамал Бакытовна',
      workshop: 'Цех №2 - Обувной',
      documentNumber: 'НКЛ-002-2024',
      status: 'ready',
      photos: [],
      storageLocation: 'B-08-12'
    },
    {
      id: '3',
      name: 'Микропроцессорный коленный узел C-Leg 4',
      receiptDate: '2024-01-14T16:45',
      orderNumber: 'ЗОТ-2024-0034',
      patientName: 'Маматов Эрлан Суйунбекович',
      workshop: 'Цех №3 - Оттобок',
      documentNumber: 'НКЛ-003-2024',
      status: 'delivered',
      photos: [],
      storageLocation: 'C-02-05',
      inventoryNumber: 'ИН-2024-0034'
    }
  ]);

  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);
  const [showReceiptModal, setShowReceiptModal] = useState(false);

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'new': return 'bg-yellow-100 text-yellow-800';
      case 'ready': return 'bg-green-100 text-green-800';
      case 'delivered': return 'bg-gray-100 text-gray-800';
      default: return 'bg-gray-100 text-gray-800';
    }
  };

  const getStatusText = (status: string) => {
    switch (status) {
      case 'new': return 'Новое поступление';
      case 'ready': return 'Готово к выдаче';
      case 'delivered': return 'Выдано пациенту';
      default: return status;
    }
  };

  const handleProductReceipt = (productId: string) => {
    const product = products.find(p => p.id === productId);
    if (product) {
      setSelectedProduct(product);
      setShowReceiptModal(true);
    }
  };

  const updateProductStatus = (productId: string, newStatus: 'new' | 'ready' | 'delivered') => {
    setProducts(prev => prev.map(product => 
      product.id === productId ? { ...product, status: newStatus } : product
    ));
  };

  return (
    <div className="space-y-6">
      {/* Header with Actions */}
      <div className="flex items-center justify-between">
        <h2 className="text-xl font-semibold text-gray-900">Поступление готовой продукции</h2>
        <button
          onClick={() => setShowReceiptModal(true)}
          className="bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 flex items-center space-x-2 cursor-pointer whitespace-nowrap"
        >
          <div className="w-4 h-4 flex items-center justify-center ri-add-line" />
          <span>Принять изделие</span>
        </button>
      </div>

      {/* Products List */}
      <div className="bg-white rounded-lg shadow overflow-hidden">
        <div className="overflow-x-auto">
          <table className="min-w-full divide-y divide-gray-200">
            <thead className="bg-gray-50">
              <tr>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Изделие
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Дата поступления
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Заказ / Пациент
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Цех-изготовитель
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Накладная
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
              {products.map((product) => (
                <tr key={product.id} className="hover:bg-gray-50">
                  <td className="px-6 py-4">
                    <div>
                      <div className="text-sm font-medium text-gray-900">{product.name}</div>
                      {product.inventoryNumber && (
                        <div className="text-xs text-gray-500">Инв. № {product.inventoryNumber}</div>
                      )}
                      <div className="text-xs text-gray-500">Ячейка: {product.storageLocation}</div>
                    </div>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <div className="text-sm text-gray-900">
                      {new Date(product.receiptDate).toLocaleDateString('ru-RU')}
                    </div>
                    <div className="text-xs text-gray-500">
                      {new Date(product.receiptDate).toLocaleTimeString('ru-RU', { hour: '2-digit', minute: '2-digit' })}
                    </div>
                  </td>
                  <td className="px-6 py-4">
                    <div className="text-sm font-medium text-gray-900">{product.orderNumber}</div>
                    <div className="text-xs text-gray-600">{product.patientName}</div>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <div className="text-sm text-gray-900">{product.workshop}</div>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <div className="text-sm text-gray-900">{product.documentNumber}</div>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <span className={`inline-flex px-2 py-1 text-xs font-semibold rounded-full ${getStatusColor(product.status)}`}>
                      {getStatusText(product.status)}
                    </span>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-right text-sm font-medium">
                    <div className="flex items-center space-x-2">
                      <button
                        onClick={() => handleProductReceipt(product.id)}
                        className="text-blue-600 hover:text-blue-900 cursor-pointer"
                        title="Детали поступления"
                      >
                        <div className="w-4 h-4 flex items-center justify-center ri-eye-line" />
                      </button>
                      {product.status === 'new' && (
                        <button
                          onClick={() => updateProductStatus(product.id, 'ready')}
                          className="text-green-600 hover:text-green-900 cursor-pointer"
                          title="Готово к выдаче"
                        >
                          <div className="w-4 h-4 flex items-center justify-center ri-check-line" />
                        </button>
                      )}
                      {product.status === 'ready' && (
                        <button
                          onClick={() => updateProductStatus(product.id, 'delivered')}
                          className="text-purple-600 hover:text-purple-900 cursor-pointer"
                          title="Выдать пациенту"
                        >
                          <div className="w-4 h-4 flex items-center justify-center ri-hand-heart-line" />
                        </button>
                      )}
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Receipt Modal */}
      {showReceiptModal && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
          <div className="bg-white rounded-lg p-6 w-full max-w-2xl mx-4">
            <div className="flex items-center justify-between mb-6">
              <h3 className="text-lg font-semibold text-gray-900">
                {selectedProduct ? 'Детали поступления' : 'Приемка изделия'}
              </h3>
              <button
                onClick={() => setShowReceiptModal(false)}
                className="text-gray-400 hover:text-gray-600 cursor-pointer"
              >
                <div className="w-6 h-6 flex items-center justify-center ri-close-line" />
              </button>
            </div>

            <div className="space-y-6">
              {/* Product Info */}
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700">Наименование изделия</label>
                  <input
                    type="text"
                    className="mt-1 block w-full border-gray-300 rounded-md shadow-sm px-3 py-2"
                    value={selectedProduct?.name || ''}
                    readOnly={!!selectedProduct}
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700">№ заказа/наряда</label>
                  <input
                    type="text"
                    className="mt-1 block w-full border-gray-300 rounded-md shadow-sm px-3 py-2"
                    value={selectedProduct?.orderNumber || ''}
                    readOnly={!!selectedProduct}
                  />
                </div>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700">ФИО пациента</label>
                  <input
                    type="text"
                    className="mt-1 block w-full border-gray-300 rounded-md shadow-sm px-3 py-2"
                    value={selectedProduct?.patientName || ''}
                    readOnly={!!selectedProduct}
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700">Цех-изготовитель</label>
                  <input
                    type="text"
                    className="mt-1 block w-full border-gray-300 rounded-md shadow-sm px-3 py-2"
                    value={selectedProduct?.workshop || ''}
                    readOnly={!!selectedProduct}
                  />
                </div>
              </div>

              {/* Quality Control */}
              <div className="border-t pt-4">
                <h4 className="text-md font-medium text-gray-900 mb-4">Входной контроль качества</h4>
                <div className="space-y-3">
                  <label className="flex items-center">
                    <input type="checkbox" className="rounded border-gray-300 mr-2" />
                    <span className="text-sm">Сверка с сопроводительной накладной</span>
                  </label>
                  <label className="flex items-center">
                    <input type="checkbox" className="rounded border-gray-300 mr-2" />
                    <span className="text-sm">Визуальный осмотр на дефекты</span>
                  </label>
                  <label className="flex items-center">
                    <input type="checkbox" className="rounded border-gray-300 mr-2" />
                    <span className="text-sm">Проверка комплектности</span>
                  </label>
                  <label className="flex items-center">
                    <input type="checkbox" className="rounded border-gray-300 mr-2" />
                    <span className="text-sm">Фотофиксация готового изделия</span>
                  </label>
                </div>
              </div>

              {/* Storage Location */}
              <div className="grid grid-cols-3 gap-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700">Ячейка хранения</label>
                  <input
                    type="text"
                    className="mt-1 block w-full border-gray-300 rounded-md shadow-sm px-3 py-2"
                    placeholder="A-15-03"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700">Инвентарный номер</label>
                  <input
                    type="text"
                    className="mt-1 block w-full border-gray-300 rounded-md shadow-sm px-3 py-2"
                    placeholder="ИН-2024-XXXX"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700">Срок хранения</label>
                  <input
                    type="date"
                    className="mt-1 block w-full border-gray-300 rounded-md shadow-sm px-3 py-2"
                  />
                </div>
              </div>
            </div>

            <div className="flex justify-end space-x-3 mt-6">
              <button
                onClick={() => setShowReceiptModal(false)}
                className="px-4 py-2 text-sm font-medium text-gray-700 bg-white border border-gray-300 rounded-md hover:bg-gray-50 cursor-pointer whitespace-nowrap"
              >
                Отменить
              </button>
              <button className="px-4 py-2 text-sm font-medium text-white bg-blue-600 border border-transparent rounded-md hover:bg-blue-700 cursor-pointer whitespace-nowrap">
                Принять на склад
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
