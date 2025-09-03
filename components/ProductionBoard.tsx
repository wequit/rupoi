
'use client';

import { useState } from 'react';
import CreateOrderModal from './CreateOrderModal';
import OrderDetailModal from './OrderDetailModal';
import ProductionFilters from './ProductionFilters';

export default function ProductionBoard() {
  const [isCreateModalOpen, setIsCreateModalOpen] = useState(false);
  const [selectedOrder, setSelectedOrder] = useState<string | null>(null);
  const [filterStage, setFilterStage] = useState('all');
  const [filterType, setFilterType] = useState('all');
  const [filterPriority, setFilterPriority] = useState('all');

  const orders = [
    {
      id: 'PR2025-0001',
      patientId: '2025-0001',
      patientName: 'Абдыкадыров Азамат Токтосунович',
      orderType: 'Протез нижней конечности',
      subType: 'Протез голени',
      priority: 'urgent',
      stage: 'design',
      stageText: 'Техническое задание',
      responsible: 'Сулайманов К.Т.',
      workshop: 'Шорный цех',
      plannedStart: '2025-01-10',
      plannedEnd: '2025-01-25',
      actualStart: '2025-01-12',
      actualEnd: null,
      progress: 35,
      daysRemaining: 8,
      isOverdue: false,
      amputation: 'Голень, средняя треть',
      side: 'Левая',
      activity: 'Уровень 2',
      components: ['Приемная гильза', 'Голеностопный узел', 'Стопа протезная'],
      diagnosis: null
    },
    {
      id: 'PR2025-0002',
      patientId: '2025-0002',
      patientName: 'Турсунова Айгуль Бактыбековна',
      orderType: 'Ортопедическая обувь',
      subType: 'Ботинки ортопедические',
      priority: 'normal',
      stage: 'production',
      stageText: 'Изготовление',
      responsible: 'Токтомушев А.С.',
      workshop: 'Обувной цех',
      plannedStart: '2025-01-08',
      plannedEnd: '2025-01-22',
      actualStart: '2025-01-08',
      actualEnd: null,
      progress: 75,
      daysRemaining: 5,
      isOverdue: false,
      amputation: null,
      side: 'Двухсторонняя',
      activity: null,
      components: ['Натуральная кожа', 'Ортопедические стельки', 'Специальный каблук'],
      diagnosis: 'Укорочение левой конечности на 3 см'
    },
    {
      id: 'PR2025-0003',
      patientId: '2025-0003',
      patientName: 'Жумабаев Эркин Медерович',
      orderType: 'Ремонт изделий',
      subType: 'Замена голеностопного узла',
      priority: 'high',
      stage: 'testing',
      stageText: 'Примерка',
      responsible: 'Мамытов Б.А.',
      workshop: 'Шорный цех',
      plannedStart: '2025-01-12',
      plannedEnd: '2025-01-18',
      actualStart: '2025-01-12',
      actualEnd: null,
      progress: 90,
      daysRemaining: 1,
      isOverdue: false,
      amputation: 'Бедро, нижняя треть',
      side: 'Правая',
      activity: 'Уровень 1',
      components: ['Голеностопный узел', 'Стопа протезная'],
      diagnosis: null
    },
    {
      id: 'PR2025-0004',
      patientId: '2025-0004',
      patientName: 'Сыдыкова Назгуль Таалайбековна',
      orderType: 'Изделия Оттобок',
      subType: 'Протез предплечья с микропроцессором',
      priority: 'urgent',
      stage: 'components',
      stageText: 'Закупка компонентов',
      responsible: 'Исаков Т.М.',
      workshop: 'Цех Оттобок',
      plannedStart: '2025-01-06',
      plannedEnd: '2025-02-10',
      actualStart: '2025-01-08',
      actualEnd: null,
      progress: 25,
      daysRemaining: 25,
      isOverdue: true,
      amputation: 'Предплечье, средняя треть',
      side: 'Правая',
      activity: 'Уровень 4',
      components: ['Микропроцессор', 'Приемная гильза', 'Механическая рука'],
      diagnosis: null
    },
    {
      id: 'PR2025-0005',
      patientId: '2025-0005',
      patientName: 'Мамбетов Кубанычбек Алмазович',
      orderType: 'Готовые ПОИ',
      subType: 'Кресло-коляска электрическая',
      priority: 'normal',
      stage: 'delivery',
      stageText: 'Доставка',
      responsible: 'Склад',
      workshop: 'Склад готовых изделий',
      plannedStart: '2025-01-05',
      plannedEnd: '2025-01-15',
      actualStart: '2025-01-05',
      actualEnd: null,
      progress: 80,
      daysRemaining: 3,
      isOverdue: false,
      amputation: null,
      side: null,
      activity: null,
      components: ['Электропривод', 'Аккумулятор', 'Джойстик управления'],
      diagnosis: 'Травма спинного мозга Th12'
    }
  ];

  const getStageColor = (stage: string) => {
    switch (stage) {
      case 'design':
        return 'bg-blue-100 text-blue-800';
      case 'components':
        return 'bg-yellow-100 text-yellow-800';
      case 'production':
        return 'bg-orange-100 text-orange-800';
      case 'testing':
        return 'bg-purple-100 text-purple-800';
      case 'delivery':
        return 'bg-indigo-100 text-indigo-800';
      case 'completed':
        return 'bg-green-100 text-green-800';
      default:
        return 'bg-gray-100 text-gray-800';
    }
  };

  const getPriorityBadge = (priority: string) => {
    switch (priority) {
      case 'urgent':
        return { bg: 'bg-red-500', text: 'text-white', label: 'СРОЧНО' };
      case 'high':
        return { bg: 'bg-red-100', text: 'text-red-800', label: 'Высокий' };
      case 'normal':
        return { bg: 'bg-gray-100', text: 'text-gray-800', label: 'Обычный' };
      default:
        return { bg: 'bg-gray-100', text: 'text-gray-800', label: 'Обычный' };
    }
  };

  const filteredOrders = orders.filter(order => {
    const stageMatch = filterStage === 'all' || order.stage === filterStage;
    const typeMatch = filterType === 'all' || order.orderType.includes(filterType);
    const priorityMatch = filterPriority === 'all' || order.priority === filterPriority;
    return stageMatch && typeMatch && priorityMatch;
  });

  const getProgressColor = (progress: number, isOverdue: boolean) => {
    if (isOverdue) return 'bg-red-500';
    if (progress >= 80) return 'bg-green-500';
    if (progress >= 50) return 'bg-yellow-500';
    return 'bg-blue-500';
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-xl font-semibold text-gray-900">Производственная доска заданий</h2>
          <p className="text-sm text-gray-600 mt-1">
            Всего заказов в работе: {filteredOrders.length}
          </p>
        </div>
        <button
          onClick={() => setIsCreateModalOpen(true)}
          className="px-4 py-2 bg-[#2E86AB] text-white rounded-lg hover:bg-blue-600 transition-colors flex items-center space-x-2 whitespace-nowrap"
        >
          <i className="ri-add-line"></i>
          <span>Создать заказ</span>
        </button>
      </div>

      <ProductionFilters
        filterStage={filterStage}
        setFilterStage={setFilterStage}
        filterType={filterType}
        setFilterType={setFilterType}
        filterPriority={filterPriority}
        setFilterPriority={setFilterPriority}
      />

      <div className="bg-white rounded-lg border border-gray-200 overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead className="bg-gray-50">
              <tr>
                <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Заказ
                </th>
                <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Пациент
                </th>
                <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Изделие
                </th>
                <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Стадия
                </th>
                <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Исполнитель
                </th>
                <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Прогресс
                </th>
                <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Сроки
                </th>
                <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Действия
                </th>
              </tr>
            </thead>
            <tbody className="bg-white divide-y divide-gray-200">
              {filteredOrders.map((order) => {
                const priorityBadge = getPriorityBadge(order.priority);
                
                return (
                  <tr key={order.id} className={`hover:bg-gray-50 ${order.priority === 'urgent' ? 'bg-red-50' : ''}`}>
                    <td className="px-4 py-4">
                      <div className="flex items-center space-x-2">
                        <span className="font-mono text-sm font-medium text-gray-900">
                          {order.id}
                        </span>
                        <span className={`inline-flex px-2 py-1 text-xs font-medium rounded-full ${priorityBadge.bg} ${priorityBadge.text}`}>
                          {priorityBadge.label}
                        </span>
                      </div>
                      <div className="text-xs text-gray-500 mt-1">
                        Дело №{order.patientId}
                      </div>
                    </td>
                    
                    <td className="px-4 py-4">
                      <div className="font-medium text-gray-900 text-sm">{order.patientName}</div>
                      {order.diagnosis && (
                        <div className="text-xs text-gray-500">{order.diagnosis}</div>
                      )}
                      {order.amputation && (
                        <div className="text-xs text-gray-500">{order.amputation}, {order.side}</div>
                      )}
                    </td>
                    
                    <td className="px-4 py-4">
                      <div className="text-sm text-gray-900 font-medium">{order.orderType}</div>
                      <div className="text-xs text-gray-500">{order.subType}</div>
                      {order.activity && (
                        <div className="text-xs text-blue-600 mt-1">Активность: {order.activity}</div>
                      )}
                    </td>
                    
                    <td className="px-4 py-4">
                      <span className={`inline-flex px-2 py-1 text-xs font-medium rounded-full ${getStageColor(order.stage)}`}>
                        {order.stageText}
                      </span>
                      <div className="text-xs text-gray-500 mt-1">{order.workshop}</div>
                    </td>
                    
                    <td className="px-4 py-4">
                      <div className="text-sm text-gray-900">{order.responsible}</div>
                      <div className="text-xs text-gray-500">{order.workshop}</div>
                    </td>
                    
                    <td className="px-4 py-4">
                      <div className="flex items-center space-x-2">
                        <div className="flex-1">
                          <div className="w-full bg-gray-200 rounded-full h-2">
                            <div 
                              className={`h-2 rounded-full ${getProgressColor(order.progress, order.isOverdue)}`}
                              style={{ width: `${order.progress}%` }}
                            ></div>
                          </div>
                        </div>
                        <span className="text-sm font-medium text-gray-900 min-w-[3rem]">
                          {order.progress}%
                        </span>
                      </div>
                      {order.isOverdue && (
                        <div className="text-xs text-red-600 mt-1">Просрочен</div>
                      )}
                    </td>
                    
                    <td className="px-4 py-4">
                      <div className="text-sm">
                        <div className="text-gray-900">План: {order.plannedEnd}</div>
                        <div className="text-gray-500">
                          {order.daysRemaining > 0 
                            ? `Осталось: ${order.daysRemaining} дн.`
                            : order.actualEnd 
                            ? `Завершен: ${order.actualEnd}`
                            : 'Просрочен'
                          }
                        </div>
                      </div>
                    </td>
                    
                    <td className="px-4 py-4">
                      <div className="flex items-center space-x-1">
                        <button 
                          onClick={() => setSelectedOrder(order.id)}
                          className="w-8 h-8 flex items-center justify-center text-blue-600 hover:bg-blue-50 rounded-lg transition-colors cursor-pointer"
                          title="Подробности заказа"
                        >
                          <i className="ri-eye-line"></i>
                        </button>
                        <button 
                          className="w-8 h-8 flex items-center justify-center text-green-600 hover:bg-green-50 rounded-lg transition-colors cursor-pointer"
                          title="Редактировать"
                        >
                          <i className="ri-edit-line"></i>
                        </button>
                        <button 
                          className="w-8 h-8 flex items-center justify-center text-orange-600 hover:bg-orange-50 rounded-lg transition-colors cursor-pointer"
                          title="Техническое задание"
                        >
                          <i className="ri-file-text-line"></i>
                        </button>
                        <button 
                          className="w-8 h-8 flex items-center justify-center text-purple-600 hover:bg-purple-50 rounded-lg transition-colors cursor-pointer"
                          title="История изменений"
                        >
                          <i className="ri-history-line"></i>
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

      {filteredOrders.length === 0 && (
        <div className="text-center py-12 bg-white rounded-lg border border-gray-200">
          <div className="w-16 h-16 mx-auto mb-4 text-gray-400">
            <i className="ri-inbox-line text-4xl"></i>
          </div>
          <h3 className="text-lg font-medium text-gray-900 mb-2">Заказы не найдены</h3>
          <p className="text-gray-600">Попробуйте изменить параметры фильтрации</p>
        </div>
      )}

      {isCreateModalOpen && (
        <CreateOrderModal onClose={() => setIsCreateModalOpen(false)} />
      )}

      {selectedOrder && (
        <OrderDetailModal 
          orderId={selectedOrder}
          onClose={() => setSelectedOrder(null)} 
        />
      )}
    </div>
  );
}
