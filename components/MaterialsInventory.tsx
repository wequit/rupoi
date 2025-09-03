'use client';

import { useState } from 'react';

export default function MaterialsInventory() {
  const [selectedCategory, setSelectedCategory] = useState<'main_materials' | 'components' | 'consumables' | 'tools' | 'equipment'>('main_materials');
  const [filterCritical, setFilterCritical] = useState(false);
  const [selectedMaterial, setSelectedMaterial] = useState<string | null>(null);

  const categories = [
    { id: 'main_materials', name: 'Основные материалы', icon: 'ri-tools-fill' },
    { id: 'components', name: 'Комплектующие', icon: 'ri-settings-3-line' },
    { id: 'consumables', name: 'Расходные материалы', icon: 'ri-drop-line' },
    { id: 'tools', name: 'Инструменты', icon: 'ri-hammer-line' },
    { id: 'equipment', name: 'Оборудование', icon: 'ri-computer-line' }
  ];

  const inventory = {
    main_materials: [
      {
        id: 'leather_001',
        name: 'Кожа натуральная (толщина 2-3мм)',
        category: 'Основной материал',
        unit: 'м²',
        currentStock: 45.5,
        minStock: 20,
        maxStock: 100,
        pricePerUnit: 2500,
        supplier: 'ОсОО "КыргызКожа"',
        lastDelivery: '2025-01-08',
        nextDelivery: '2025-01-25',
        usagePerMonth: 15.2,
        reservedStock: 8.5,
        location: 'Склад А-1, стеллаж 12',
        expiryDate: null,
        criticalLevel: false
      },
      {
        id: 'plastic_001',
        name: 'Полипропилен термопластичный',
        category: 'Формовочный пластик',
        unit: 'кг',
        currentStock: 8.2,
        minStock: 15,
        maxStock: 50,
        pricePerUnit: 850,
        supplier: 'ТОО "ПластикАзия"',
        lastDelivery: '2024-12-20',
        nextDelivery: '2025-01-20',
        usagePerMonth: 12.5,
        reservedStock: 3.0,
        location: 'Склад Б-2, полка 5',
        expiryDate: null,
        criticalLevel: true
      },
      {
        id: 'metal_001',
        name: 'Трубки титановые Ø22мм',
        category: 'Металлические заготовки',
        unit: 'м.п.',
        currentStock: 125.8,
        minStock: 50,
        maxStock: 200,
        pricePerUnit: 1200,
        supplier: 'ОАО "ТитанСплав"',
        lastDelivery: '2025-01-10',
        nextDelivery: '2025-02-15',
        usagePerMonth: 18.5,
        reservedStock: 12.0,
        location: 'Склад В-1, стойка 3',
        expiryDate: null,
        criticalLevel: false
      }
    ],
    components: [
      {
        id: 'knee_001',
        name: 'Коленный модуль 3R80',
        category: 'Механические узлы',
        unit: 'шт',
        currentStock: 3,
        minStock: 5,
        maxStock: 15,
        pricePerUnit: 45000,
        supplier: 'Otto Bock (Германия)',
        lastDelivery: '2024-12-15',
        nextDelivery: '2025-02-01',
        usagePerMonth: 2,
        reservedStock: 2,
        location: 'Склад Г-1, сейф 1',
        expiryDate: null,
        criticalLevel: true
      },
      {
        id: 'foot_001',
        name: 'Стопа протезная SACH',
        category: 'Протезные стопы',
        unit: 'шт',
        currentStock: 12,
        minStock: 8,
        maxStock: 25,
        pricePerUnit: 8500,
        supplier: 'ПП "ПротезСнаб"',
        lastDelivery: '2025-01-12',
        nextDelivery: '2025-01-28',
        usagePerMonth: 5,
        reservedStock: 3,
        location: 'Склад Г-2, полка 8',
        expiryDate: null,
        criticalLevel: false
      },
      {
        id: 'fastener_001',
        name: 'Болты М6х30 (нержавеющая сталь)',
        category: 'Крепежные элементы',
        unit: 'шт',
        currentStock: 245,
        minStock: 100,
        maxStock: 500,
        pricePerUnit: 35,
        supplier: 'ОсОО "КрепежМастер"',
        lastDelivery: '2025-01-05',
        nextDelivery: '2025-02-10',
        usagePerMonth: 80,
        reservedStock: 25,
        location: 'Склад Д-1, ящик 15',
        expiryDate: null,
        criticalLevel: false
      }
    ],
    consumables: [
      {
        id: 'glue_001',
        name: 'Клей полиуретановый двухкомпонентный',
        category: 'Клеящие вещества',
        unit: 'кг',
        currentStock: 2.5,
        minStock: 5,
        maxStock: 20,
        pricePerUnit: 1850,
        supplier: 'ТОО "ХимПром"',
        lastDelivery: '2024-12-28',
        nextDelivery: '2025-01-18',
        usagePerMonth: 4.2,
        reservedStock: 1.0,
        location: 'Склад Е-1, химкабинет',
        expiryDate: '2026-12-28',
        criticalLevel: true
      },
      {
        id: 'paint_001',
        name: 'Краска акриловая телесного цвета',
        category: 'Лакокрасочные материалы',
        unit: 'л',
        currentStock: 0.8,
        minStock: 2,
        maxStock: 10,
        pricePerUnit: 950,
        supplier: 'ИП "КолорМикс"',
        lastDelivery: '2024-12-22',
        nextDelivery: '2025-01-22',
        usagePerMonth: 1.5,
        reservedStock: 0.3,
        location: 'Склад Е-2, шкаф 3',
        expiryDate: '2027-12-22',
        criticalLevel: true
      }
    ],
    tools: [
      {
        id: 'drill_001',
        name: 'Дрель электрическая Makita DF333D',
        category: 'Электроинструмент',
        unit: 'шт',
        currentStock: 2,
        minStock: 2,
        maxStock: 4,
        pricePerUnit: 12500,
        supplier: 'ОсОО "ИнструментСервис"',
        lastDelivery: '2024-11-20',
        nextDelivery: null,
        usagePerMonth: 0,
        reservedStock: 0,
        location: 'Инструментальная, стеллаж 1',
        expiryDate: null,
        criticalLevel: false
      },
      {
        id: 'file_001',
        name: 'Напильники по металлу набор 5шт',
        category: 'Ручной инструмент',
        unit: 'набор',
        currentStock: 8,
        minStock: 3,
        maxStock: 15,
        pricePerUnit: 650,
        supplier: 'ОсОО "КыргызИнструмент"',
        lastDelivery: '2025-01-15',
        nextDelivery: '2025-03-01',
        usagePerMonth: 2,
        reservedStock: 1,
        location: 'Инструментальная, ящик 8',
        expiryDate: null,
        criticalLevel: false
      }
    ],
    equipment: [
      {
        id: 'oven_001',
        name: 'Печь термоформовочная ТП-400',
        category: 'Формовочное оборудование',
        unit: 'шт',
        currentStock: 1,
        minStock: 1,
        maxStock: 2,
        pricePerUnit: 450000,
        supplier: 'НПП "ТехноТерм"',
        lastDelivery: '2023-08-15',
        nextDelivery: null,
        usagePerMonth: 0,
        reservedStock: 0,
        location: 'Цех №1, участок формовки',
        expiryDate: null,
        criticalLevel: false,
        maintenanceDate: '2025-03-15',
        warrantyExpiry: '2026-08-15'
      }
    ]
  };

  const currentInventory = inventory[selectedCategory] || [];
  
  const filteredInventory = filterCritical 
    ? currentInventory.filter(item => item.criticalLevel)
    : currentInventory;

  const getStockStatus = (item: any) => {
    if (item.criticalLevel) {
      return { color: 'text-red-600', bg: 'bg-red-100', label: 'Критический остаток' };
    }
    if (item.currentStock <= item.minStock * 1.2) {
      return { color: 'text-orange-600', bg: 'bg-orange-100', label: 'Низкий остаток' };
    }
    return { color: 'text-green-600', bg: 'bg-green-100', label: 'Достаточно' };
  };

  const getStockPercentage = (item: any) => {
    return Math.min((item.currentStock / item.maxStock) * 100, 100);
  };

  const totalValue = filteredInventory.reduce((sum, item) => sum + (item.currentStock * item.pricePerUnit), 0);

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h3 className="text-lg font-semibold text-gray-900">Складские запасы и материалы</h3>
          <p className="text-sm text-gray-600 mt-1">
            Общая стоимость запасов: <span className="font-medium text-gray-900">{totalValue.toLocaleString()} сом</span>
          </p>
        </div>
        <div className="flex space-x-2">
          <button
            onClick={() => setFilterCritical(!filterCritical)}
            className={`px-4 py-2 rounded-lg transition-colors whitespace-nowrap ${
              filterCritical 
                ? 'bg-red-500 text-white' 
                : 'border border-gray-300 text-gray-700 hover:bg-gray-100'
            }`}
          >
            <i className="ri-alarm-warning-line mr-2"></i>
            {filterCritical ? 'Все материалы' : 'Критические остатки'}
          </button>
          <button className="px-4 py-2 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-100 transition-colors whitespace-nowrap">
            <i className="ri-download-line mr-2"></i>
            Экспорт
          </button>
          <button className="px-4 py-2 bg-[#2E86AB] text-white rounded-lg hover:bg-blue-600 transition-colors whitespace-nowrap">
            <i className="ri-add-line mr-2"></i>
            Добавить материал
          </button>
        </div>
      </div>

      {/* Категории материалов */}
      <div className="flex flex-wrap gap-2">
        {categories.map((category) => (
          <button
            key={category.id}
            onClick={() => setSelectedCategory(category.id as 'main_materials' | 'components' | 'consumables' | 'tools' | 'equipment')}
            className={`flex items-center px-4 py-2 rounded-lg transition-colors whitespace-nowrap ${
              selectedCategory === category.id
                ? 'bg-[#2E86AB] text-white'
                : 'bg-white border border-gray-300 text-gray-700 hover:bg-gray-100'
            }`}
          >
            <i className={`${category.icon} mr-2`}></i>
            {category.name}
            <span className={`ml-2 px-2 py-1 rounded-full text-xs font-medium ${
              selectedCategory === category.id
                ? 'bg-blue-600 text-white'
                : 'bg-gray-100 text-gray-600'
            }`}>
              {inventory[category.id as 'main_materials' | 'components' | 'consumables' | 'tools' | 'equipment']?.length || 0}
            </span>
          </button>
        ))}
      </div>

      {/* Таблица материалов */}
      <div className="bg-white rounded-lg border border-gray-200 overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead className="bg-gray-50">
              <tr>
                <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Материал
                </th>
                <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Остаток
                </th>
                <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Статус
                </th>
                <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Расход/месяц
                </th>
                <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Поставщик
                </th>
                <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Местоположение
                </th>
                <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Действия
                </th>
              </tr>
            </thead>
            <tbody className="bg-white divide-y divide-gray-200">
              {filteredInventory.map((item) => {
                const stockStatus = getStockStatus(item);
                const stockPercentage = getStockPercentage(item);
                
                return (
                  <tr 
                    key={item.id} 
                    className={`hover:bg-gray-50 ${item.criticalLevel ? 'bg-red-50' : ''}`}
                    onClick={() => setSelectedMaterial(selectedMaterial === item.id ? null : item.id)}
                  >
                    <td className="px-4 py-4">
                      <div>
                        <div className="font-medium text-gray-900">{item.name}</div>
                        <div className="text-sm text-gray-500">{item.category}</div>
                      </div>
                    </td>
                    
                    <td className="px-4 py-4">
                      <div className="space-y-2">
                        <div className="flex items-center space-x-2">
                          <span className="font-medium text-gray-900">
                            {item.currentStock} {item.unit}
                          </span>
                          {item.reservedStock > 0 && (
                            <span className="text-xs text-orange-600">
                              (зарезерв. {item.reservedStock})
                            </span>
                          )}
                        </div>
                        <div className="w-full bg-gray-200 rounded-full h-2">
                          <div 
                            className={`h-2 rounded-full ${
                              item.criticalLevel ? 'bg-red-500' : 
                              stockPercentage < 30 ? 'bg-orange-500' : 'bg-green-500'
                            }`}
                            style={{ width: `${stockPercentage}%` }}
                          ></div>
                        </div>
                        <div className="text-xs text-gray-500">
                          Мин: {item.minStock} / Макс: {item.maxStock}
                        </div>
                      </div>
                    </td>
                    
                    <td className="px-4 py-4">
                      <span className={`inline-flex items-center px-2 py-1 text-xs font-medium rounded-full ${stockStatus.bg} ${stockStatus.color}`}>
                        {stockStatus.label}
                      </span>
                      {item.expiryDate && (
                        <div className="text-xs text-gray-500 mt-1">
                          Срок: {item.expiryDate}
                        </div>
                      )}
                    </td>
                    
                    <td className="px-4 py-4">
                      <div className="text-sm text-gray-900">
                        {item.usagePerMonth} {item.unit}
                      </div>
                      <div className="text-xs text-gray-500">
                        {item.currentStock / item.usagePerMonth > 0 
                          ? `На ${Math.floor(item.currentStock / item.usagePerMonth)} мес.`
                          : 'Не хватает'
                        }
                      </div>
                    </td>
                    
                    <td className="px-4 py-4">
                      <div className="text-sm text-gray-900">{item.supplier}</div>
                      <div className="text-xs text-gray-500">
                        Пост.: {item.lastDelivery}
                      </div>
                      {item.nextDelivery && (
                        <div className="text-xs text-blue-600">
                          След.: {item.nextDelivery}
                        </div>
                      )}
                    </td>
                    
                    <td className="px-4 py-4">
                      <div className="text-sm text-gray-900">{item.location}</div>
                    </td>
                    
                    <td className="px-4 py-4">
                      <div className="flex items-center space-x-1">
                        <button 
                          className="w-8 h-8 flex items-center justify-center text-blue-600 hover:bg-blue-50 rounded-lg transition-colors cursor-pointer"
                          title="Подробности"
                        >
                          <i className="ri-eye-line"></i>
                        </button>
                        <button 
                          className="w-8 h-8 flex items-center justify-center text-green-600 hover:bg-green-50 rounded-lg transition-colors cursor-pointer"
                          title="Списание"
                        >
                          <i className="ri-subtract-line"></i>
                        </button>
                        <button 
                          className="w-8 h-8 flex items-center justify-center text-orange-600 hover:bg-orange-50 rounded-lg transition-colors cursor-pointer"
                          title="Заказать"
                        >
                          <i className="ri-shopping-cart-line"></i>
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

      {/* Критические остатки - отдельный блок */}
      {!filterCritical && (
        <div className="bg-red-50 border border-red-200 rounded-lg p-6">
          <div className="flex items-center space-x-3 mb-4">
            <div className="w-10 h-10 bg-red-500 rounded-lg flex items-center justify-center">
              <i className="ri-alarm-warning-line text-white"></i>
            </div>
            <div>
              <h4 className="font-semibold text-red-900">Критические остатки материалов</h4>
              <p className="text-sm text-red-700">Требуется срочное пополнение запасов</p>
            </div>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {Object.values(inventory).flat().filter(item => item.criticalLevel).map((item) => (
              <div key={item.id} className="bg-white p-4 rounded-lg border border-red-200">
                <div className="flex items-center justify-between mb-2">
                  <div className="font-medium text-gray-900">{item.name}</div>
                  <span className="text-xs bg-red-100 text-red-800 px-2 py-1 rounded-full">
                    Критический
                  </span>
                </div>
                <div className="text-sm text-gray-600 mb-2">
                  Остаток: <span className="font-medium text-red-600">{item.currentStock} {item.unit}</span>
                  <span className="text-gray-500"> (мин: {item.minStock})</span>
                </div>
                <button className="w-full px-3 py-2 bg-red-600 text-white rounded-lg hover:bg-red-700 transition-colors text-sm whitespace-nowrap">
                  <i className="ri-shopping-cart-line mr-2"></i>
                  Срочно заказать
                </button>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}