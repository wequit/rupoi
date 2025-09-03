'use client';

import { useState } from 'react';

interface WorkshopBoardProps {
  workshop: {
    id: string;
    name: string;
    color: string;
  };
}

export default function WorkshopBoard({ workshop }: WorkshopBoardProps) {
  const [filterPriority, setFilterPriority] = useState('all');
  const [filterSection, setFilterSection] = useState('all');

  // Рабочие места и оборудование по цехам
  const workstations = {
    leather: [
      { id: 1, name: 'Рабочее место №1', section: 'Участок слепков', operator: 'Сулайманов К.Т.', status: 'busy' },
      { id: 2, name: 'Рабочее место №2', section: 'Участок формовки', operator: 'Токтомушев А.К.', status: 'free' },
      { id: 3, name: 'Рабочее место №3', section: 'Участок сборки', operator: 'Мамытов Б.А.', status: 'busy' },
      { id: 4, name: 'Рабочее место №4', section: 'Участок отделки', operator: 'Жумабаев Э.М.', status: 'maintenance' }
    ],
    shoe: [
      { id: 1, name: 'Участок колодок', section: 'Изготовление колодок', operator: 'Исакова М.Т.', status: 'busy' },
      { id: 2, name: 'Раскройный стол №1', section: 'Раскройный участок', operator: 'Турсунова А.Б.', status: 'busy' },
      { id: 3, name: 'Швейная машина №1', section: 'Участок пошива', operator: 'Абдыкадырова Н.С.', status: 'free' },
      { id: 4, name: 'Затяжной станок', section: 'Участок сборки', operator: 'Мамбетов К.А.', status: 'busy' }
    ],
    otto: [
      { id: 1, name: 'Станция C-Leg', section: 'Микропроцессорные узлы', operator: 'Исаков Т.М.', status: 'busy' },
      { id: 2, name: 'Участок миоэлектрики', section: 'Миоэлектрические системы', operator: 'Сыдыкова Н.Т.', status: 'busy' },
      { id: 3, name: 'Углепластиковый участок', section: 'Углепластиковые изделия', operator: 'Бакиров А.М.', status: 'free' }
    ]
  };

  // Активные задания по цехам
  const activeOrders = {
    leather: [
      {
        id: 'PR2025-0001',
        patientName: 'Абдыкадыров А.Т.',
        orderType: 'Протез голени',
        priority: 'urgent',
        stage: 'Формовка гильзы',
        progress: 65,
        plannedEnd: '2025-01-20',
        responsible: 'Сулайманов К.Т.',
        workstation: 'Рабочее место №1',
        daysRemaining: 3,
        isOverdue: false
      },
      {
        id: 'PR2025-0005',
        patientName: 'Жумабаев Э.М.',
        orderType: 'Протез предплечья',
        priority: 'high',
        stage: 'Сборка узлов',
        progress: 40,
        plannedEnd: '2025-01-25',
        responsible: 'Мамытов Б.А.',
        workstation: 'Рабочее место №3',
        daysRemaining: 8,
        isOverdue: false
      },
      {
        id: 'PR2025-0008',
        patientName: 'Токтосунов М.К.',
        orderType: 'Ортез коленный',
        priority: 'normal',
        stage: 'Косметическая отделка',
        progress: 85,
        plannedEnd: '2025-01-18',
        responsible: 'Жумабаев Э.М.',
        workstation: 'Рабочее место №4',
        daysRemaining: 1,
        isOverdue: true
      }
    ],
    shoe: [
      {
        id: 'PR2025-0002',
        patientName: 'Турсунова А.Б.',
        orderType: 'Ортопедические ботинки',
        priority: 'normal',
        stage: 'Пошив верха',
        progress: 75,
        plannedEnd: '2025-01-22',
        responsible: 'Абдыкадырова Н.С.',
        workstation: 'Швейная машина №1',
        daysRemaining: 5,
        isOverdue: false
      },
      {
        id: 'PR2025-0006',
        patientName: 'Мамбетова К.С.',
        orderType: 'Туфли ортопедические',
        priority: 'high',
        stage: 'Изготовление колодок',
        progress: 30,
        plannedEnd: '2025-01-28',
        responsible: 'Исакова М.Т.',
        workstation: 'Участок колодок',
        daysRemaining: 11,
        isOverdue: false
      }
    ],
    otto: [
      {
        id: 'PR2025-0004',
        patientName: 'Сыдыкова Н.Т.',
        orderType: 'Протез с микропроцессором',
        priority: 'urgent',
        stage: 'Программирование C-Leg',
        progress: 25,
        plannedEnd: '2025-02-10',
        responsible: 'Исаков Т.М.',
        workstation: 'Станция C-Leg',
        daysRemaining: 25,
        isOverdue: false
      }
    ]
  };

  const currentWorkstations = workstations[workshop.id as keyof typeof workstations] || [];
  const currentOrders = activeOrders[workshop.id as keyof typeof activeOrders] || [];

  const getWorkstationStatus = (status: string) => {
    switch (status) {
      case 'busy':
        return { bg: 'bg-red-100', text: 'text-red-800', label: 'Занято', icon: 'ri-user-line' };
      case 'free':
        return { bg: 'bg-green-100', text: 'text-green-800', label: 'Свободно', icon: 'ri-checkbox-circle-line' };
      case 'maintenance':
        return { bg: 'bg-orange-100', text: 'text-orange-800', label: 'Обслуживание', icon: 'ri-tools-line' };
      default:
        return { bg: 'bg-gray-100', text: 'text-gray-800', label: 'Неизвестно', icon: 'ri-question-line' };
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

  const getProgressColor = (progress: number, isOverdue: boolean) => {
    if (isOverdue) return 'bg-red-500';
    if (progress >= 80) return 'bg-green-500';
    if (progress >= 50) return 'bg-yellow-500';
    return 'bg-blue-500';
  };

  const filteredOrders = currentOrders.filter((order: any) => {
    const priorityMatch = filterPriority === 'all' || order.priority === filterPriority;
    return priorityMatch;
  });

  return (
    <div className="p-6 space-y-6">
      {/* Фильтры */}
      <div className="flex items-center justify-between">
        <div className="flex items-center space-x-4">
          <div className="flex items-center space-x-2">
            <label className="text-sm font-medium text-gray-700">Приоритет:</label>
            <div className="relative">
              <select
                value={filterPriority}
                onChange={(e) => setFilterPriority(e.target.value)}
                className="pl-3 pr-8 py-1 border border-gray-300 rounded-md text-sm focus:ring-2 focus:ring-blue-500 focus:border-transparent appearance-none cursor-pointer"
              >
                <option value="all">Все</option>
                <option value="urgent">Срочные</option>
                <option value="high">Высокий</option>
                <option value="normal">Обычные</option>
              </select>
              <div className="absolute inset-y-0 right-0 pr-2 flex items-center pointer-events-none">
                <i className="ri-arrow-down-s-line text-gray-400 text-sm"></i>
              </div>
            </div>
          </div>
        </div>

        <div className="flex items-center space-x-2">
          <button className="px-3 py-2 bg-[#2E86AB] text-white rounded-lg hover:bg-blue-600 transition-colors text-sm whitespace-nowrap">
            <i className="ri-refresh-line mr-2"></i>
            Обновить
          </button>
          <button className="px-3 py-2 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 transition-colors text-sm whitespace-nowrap">
            <i className="ri-printer-line mr-2"></i>
            Сменный отчет
          </button>
        </div>
      </div>

      {/* Загрузка рабочих мест */}
      <div>
        <h4 className="text-lg font-semibold text-gray-900 mb-4">Загрузка рабочих мест</h4>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
          {currentWorkstations.map((workstation: any) => {
            const statusInfo = getWorkstationStatus(workstation.status);
            return (
              <div key={workstation.id} className="bg-gray-50 border border-gray-200 rounded-lg p-4">
                <div className="flex items-center justify-between mb-3">
                  <h5 className="font-medium text-gray-900 text-sm">{workstation.name}</h5>
                  <span className={`inline-flex items-center px-2 py-1 text-xs font-medium rounded-full ${statusInfo.bg} ${statusInfo.text}`}>
                    <i className={`${statusInfo.icon} mr-1`}></i>
                    {statusInfo.label}
                  </span>
                </div>
                
                <div className="text-xs text-gray-600 mb-2">{workstation.section}</div>
                
                {workstation.status === 'busy' && (
                  <div className="text-sm">
                    <div className="font-medium text-gray-900">{workstation.operator}</div>
                    <div className="text-xs text-blue-600 mt-1">
                      Заказ: {currentOrders.find((o: any) => o.workstation === workstation.name)?.id || 'Н/Д'}
                    </div>
                  </div>
                )}
                
                {workstation.status === 'free' && (
                  <div className="text-sm text-green-600 font-medium">
                    Готов к работе
                  </div>
                )}
                
                {workstation.status === 'maintenance' && (
                  <div className="text-sm text-orange-600 font-medium">
                    Плановое ТО
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>

      {/* Активные задания */}
      <div>
        <h4 className="text-lg font-semibold text-gray-900 mb-4">
          Активные задания ({filteredOrders.length})
        </h4>
        
        {filteredOrders.length > 0 ? (
          <div className="bg-white border border-gray-200 rounded-lg overflow-hidden">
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
                      Операция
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
                  {filteredOrders.map((order: any) => {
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
                        </td>
                        
                        <td className="px-4 py-4">
                          <div>
                            <div className="font-medium text-gray-900 text-sm">{order.patientName}</div>
                            <div className="text-xs text-gray-500">{order.orderType}</div>
                          </div>
                        </td>
                        
                        <td className="px-4 py-4">
                          <div className="text-sm text-gray-900 font-medium">{order.stage}</div>
                          <div className="text-xs text-gray-500">{order.workstation}</div>
                        </td>
                        
                        <td className="px-4 py-4">
                          <div className="text-sm text-gray-900">{order.responsible}</div>
                        </td>
                        
                        <td className="px-4 py-4">
                          <div className="flex items-center space-x-2">
                            <div className="flex-1 max-w-20">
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
                            <div className="text-gray-900">До: {order.plannedEnd}</div>
                            <div className={`${order.daysRemaining < 3 ? 'text-red-600' : 'text-gray-500'}`}>
                              {order.daysRemaining > 0 
                                ? `${order.daysRemaining} дн.`
                                : 'Просрочен'
                              }
                            </div>
                          </div>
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
                              title="Изменить стадию"
                            >
                              <i className="ri-arrow-right-line"></i>
                            </button>
                            <button 
                              className="w-8 h-8 flex items-center justify-center text-orange-600 hover:bg-orange-50 rounded-lg transition-colors cursor-pointer"
                              title="Приостановить"
                            >
                              <i className="ri-pause-line"></i>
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
        ) : (
          <div className="text-center py-12 bg-white rounded-lg border border-gray-200">
            <div className="w-16 h-16 mx-auto mb-4 text-gray-400">
              <i className="ri-inbox-line text-4xl"></i>
            </div>
            <h3 className="text-lg font-medium text-gray-900 mb-2">Нет активных заданий</h3>
            <p className="text-gray-600">В данном цехе пока нет заказов в работе</p>
          </div>
        )}
      </div>

      {/* Производственные показатели */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="bg-blue-50 p-4 rounded-lg">
          <div className="flex items-center justify-between">
            <div>
              <div className="text-sm font-medium text-blue-600">Выполнено сегодня</div>
              <div className="text-2xl font-bold text-blue-900">3</div>
              <div className="text-xs text-blue-700">операции</div>
            </div>
            <div className="w-12 h-12 bg-blue-500 rounded-lg flex items-center justify-center">
              <i className="ri-check-double-line text-white text-xl"></i>
            </div>
          </div>
        </div>

        <div className="bg-orange-50 p-4 rounded-lg">
          <div className="flex items-center justify-between">
            <div>
              <div className="text-sm font-medium text-orange-600">В работе</div>
              <div className="text-2xl font-bold text-orange-900">{filteredOrders.length}</div>
              <div className="text-xs text-orange-700">заказов</div>
            </div>
            <div className="w-12 h-12 bg-orange-500 rounded-lg flex items-center justify-center">
              <i className="ri-tools-line text-white text-xl"></i>
            </div>
          </div>
        </div>

        <div className="bg-green-50 p-4 rounded-lg">
          <div className="flex items-center justify-between">
            <div>
              <div className="text-sm font-medium text-green-600">Загрузка цеха</div>
              <div className="text-2xl font-bold text-green-900">85%</div>
              <div className="text-xs text-green-700">мощности</div>
            </div>
            <div className="w-12 h-12 bg-green-500 rounded-lg flex items-center justify-center">
              <i className="ri-speed-up-line text-white text-xl"></i>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}