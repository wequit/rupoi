
'use client';

import { useState } from 'react';
import FittingSchedule from './FittingSchedule';
import ProductionCycle from './ProductionCycle';

interface OrderDetailModalProps {
  orderId: string;
  onClose: () => void;
}

export default function OrderDetailModal({ orderId, onClose }: OrderDetailModalProps) {
  const [activeTab, setActiveTab] = useState('overview');

  const order = {
    id: 'PR2025-0001',
    patientId: '2025-0001',
    patientName: 'Абдыкадыров Азамат Токтосунович',
    patientPhoto: 'https://readdy.ai/api/search-image?query=Professional%20male%20patient%20portrait%2C%2028%20years%20old%20Kyrgyz%20ethnicity%2C%20friendly%20expression%2C%20medical%20setting%20background%2C%20high%20quality%20photography%2C%20clean%20lighting&width=400&height=400&seq=orderpatient1&orientation=squarish',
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

    technical: {
      amputation: 'Голень, средняя треть',
      side: 'Левая',
      activity: 'Уровень 2 - Ограниченная активность',
      height: '175',
      weight: '68',
      measurements: 'Длина культи: 15 см, обхват культи: 35 см, обхват бедра: 52 см',
      socket: 'Полиэтиленовая гильза с вакуумной фиксацией',
      mechanicalUnits: 'Голеностопный узел SACH, амортизатор пятки',
      prostheticFoot: 'Стопа SACH, размер 42, цвет кожи средний',
      coating: 'Косметическое покрытие из пенополиуретана, цвет кожи средний'
    },

    components: [
      { name: 'Приемная гильза', status: 'completed', cost: '15000', supplier: 'Местное производство' },
      { name: 'Голеностопный узел', status: 'ordered', cost: '8500', supplier: 'Импорт (Германия)' },
      { name: 'Стопа протезная', status: 'in_stock', cost: '12000', supplier: 'Склад РУПОИ' },
      { name: 'Косметическое покрытие', status: 'pending', cost: '5000', supplier: 'Местное производство' }
    ],

    timeline: [
      {
        date: '2025-01-10',
        event: 'Заказ создан',
        description: 'Заказ принят в работу после комиссии',
        user: 'Медотдел',
        type: 'created'
      },
      {
        date: '2025-01-12',
        event: 'Начато техническое задание',
        description: 'Переданов в Шорный цех для проектирования',
        user: 'Сулайманов К.Т.',
        type: 'started'
      },
      {
        date: '2025-01-14',
        event: 'Заказаны компоненты',
        description: 'Заказан голеностопный узел у поставщика',
        user: 'Снабжение',
        type: 'components'
      },
      {
        date: '2025-01-15',
        event: 'Изготовлена гильза',
        description: 'Приемная гильза готова к сборке',
        user: 'Сулайманов К.Т.',
        type: 'milestone'
      }
    ],

    notes: [
      {
        date: '2025-01-15',
        user: 'Сулайманов К.Т.',
        text: 'Пациент требует особого внимания к подгонке гильзы. Кожа чувствительная.'
      },
      {
        date: '2025-01-14',
        user: 'Снабжение',
        text: 'Голеностопный узел поступит 20.01.2025. Возможна небольшая задержка.'
      }
    ]
  };

  const tabs = [
    { id: 'overview', label: 'Обзор', icon: 'ri-dashboard-line' },
    { id: 'technical', label: 'Техническое задание', icon: 'ri-file-list-3-line' },
    { id: 'components', label: 'Компоненты', icon: 'ri-tools-line' },
    { id: 'production', label: 'Производственный цикл', icon: 'ri-settings-3-line' },
    { id: 'fittings', label: 'Календарь примерок', icon: 'ri-calendar-event-line' },
    { id: 'timeline', label: 'Хронология', icon: 'ri-time-line' },
    { id: 'notes', label: 'Примечания', icon: 'ri-sticky-note-line' }
  ];

  const getStatusBadge = (status: string) => {
    switch (status) {
      case 'completed':
        return { bg: 'bg-green-100', text: 'text-green-800', label: 'Готов' };
      case 'ordered':
        return { bg: 'bg-yellow-100', text: 'text-yellow-800', label: 'Заказан' };
      case 'in_stock':
        return { bg: 'bg-blue-100', text: 'text-blue-800', label: 'На складе' };
      case 'pending':
        return { bg: 'bg-gray-100', text: 'text-gray-800', label: 'Ожидание' };
      default:
        return { bg: 'bg-gray-100', text: 'text-gray-800', label: 'Неизвестно' };
    }
  };

  const getTimelineIcon = (type: string) => {
    switch (type) {
      case 'created':
        return 'ri-add-circle-line text-green-600';
      case 'started':
        return 'ri-play-circle-line text-blue-600';
      case 'components':
        return 'ri-shopping-cart-line text-orange-600';
      case 'milestone':
        return 'ri-checkbox-circle-line text-purple-600';
      default:
        return 'ri-information-line text-gray-600';
    }
  };

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
      <div className="bg-white rounded-xl max-w-6xl w-full max-h-[95vh] overflow-hidden flex flex-col">

        <div className="p-6 border-b border-gray-200">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-4">
              <img
                src={order.patientPhoto}
                alt={order.patientName}
                className="w-16 h-16 rounded-full object-cover object-top"
              />
              <div>
                <h2 className="text-2xl font-semibold text-gray-900">Заказ {order.id}</h2>
                <div className="flex items-center space-x-4 text-sm text-gray-600 mt-1">
                  <span>{order.patientName}</span>
                  <span>№{order.patientId}</span>
                  <span className={`px-2 py-1 rounded-full text-xs ${
                    order.priority === 'urgent'
                      ? 'bg-red-500 text-white'
                      : 'bg-gray-100 text-gray-800'
                  }`}>
                    {order.priority === 'urgent' ? 'СРОЧНО' : 'Обычный'}
                  </span>
                  <span className="px-2 py-1 bg-blue-100 text-blue-800 rounded-full text-xs">
                    {order.stageText}
                  </span>
                </div>
              </div>
            </div>

            <button
              onClick={onClose}
              className="w-10 h-10 flex items-center justify-center text-gray-400 hover:text-gray-600 rounded-lg hover:bg-gray-100 transition-colors cursor-pointer"
            >
              <i className="ri-close-line text-xl"></i>
            </button>
          </div>
        </div>

        <div className="flex-1 flex overflow-hidden">
          <div className="w-64 bg-gray-50 border-r border-gray-200 p-4">
            <nav className="space-y-2">
              {tabs.map((tab) => (
                <button
                  key={tab.id}
                  onClick={() => setActiveTab(tab.id)}
                  className={`w-full flex items-center space-x-3 px-3 py-2 rounded-lg text-left transition-colors ${
                    activeTab === tab.id
                      ? 'bg-[#2E86AB] text-white'
                      : 'text-gray-600 hover:bg-gray-100'
                  }`}
                >
                  <i className={`${tab.icon} text-lg`}></i>
                  <span className="text-sm font-medium">{tab.label}</span>
                </button>
              ))}
            </nav>
          </div>

          <div className="flex-1 overflow-y-auto p-6">
            {activeTab === 'overview' && (
              <div className="space-y-6">
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                  <div className="bg-blue-50 p-4 rounded-lg">
                    <div className="text-sm text-blue-600 font-medium">Прогресс выполнения</div>
                    <div className="flex items-center space-x-3 mt-2">
                      <div className="flex-1 bg-blue-200 rounded-full h-2">
                        <div className="bg-blue-600 h-2 rounded-full" style={{ width: `${order.progress}%` }}></div>
                      </div>
                      <span className="text-2xl font-bold text-blue-900">{order.progress}%</span>
                    </div>
                  </div>

                  <div className="bg-green-50 p-4 rounded-lg">
                    <div className="text-sm text-green-600 font-medium">Дней до завершения</div>
                    <div className="text-2xl font-bold text-green-900 mt-1">{order.daysRemaining}</div>
                    <div className="text-xs text-green-700 mt-1">План: {order.plannedEnd}</div>
                  </div>

                  <div className="bg-purple-50 p-4 rounded-lg">
                    <div className="text-sm text-purple-600 font-medium">Ответственный</div>
                    <div className="text-lg font-semibold text-purple-900 mt-1">{order.responsible}</div>
                    <div className="text-xs text-purple-700 mt-1">{order.workshop}</div>
                  </div>
                </div>

                <div>
                  <h3 className="text-lg font-semibold text-gray-900 mb-4">Основная информация</h3>
                  <div className="grid grid-cols-2 gap-6">
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-1">Тип заказа</label>
                      <div className="text-gray-900">{order.orderType}</div>
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-1">Подтип</label>
                      <div className="text-gray-900">{order.subType}</div>
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-1">Плановое начало</label>
                      <div className="text-gray-900">{order.plannedStart}</div>
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-1">Фактическое начало</label>
                      <div className="text-gray-900">{order.actualStart}</div>
                    </div>
                  </div>
                </div>
              </div>
            )}

            {activeTab === 'technical' && (
              <div className="space-y-6">
                <h3 className="text-lg font-semibold text-gray-900">Техническое задание</h3>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">Уровень ампутации</label>
                    <div className="text-gray-900">{order.technical.amputation}</div>
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">Сторона</label>
                    <div className="text-gray-900">{order.technical.side}</div>
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">Степень активности</label>
                    <div className="text-gray-900">{order.technical.activity}</div>
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">Рост / Вес</label>
                    <div className="text-gray-900">{order.technical.height} см / {order.technical.weight} кг</div>
                  </div>
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Антропометрические данные</label>
                  <div className="p-4 bg-gray-50 rounded-lg text-gray-900">{order.technical.measurements}</div>
                </div>

                <div className="space-y-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">Приемная гильза</label>
                    <div className="p-4 bg-gray-50 rounded-lg text-gray-900">{order.technical.socket}</div>
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">Механические узлы</label>
                    <div className="p-4 bg-gray-50 rounded-lg text-gray-900">{order.technical.mechanicalUnits}</div>
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">Стопы протезные</label>
                    <div className="p-4 bg-gray-50 rounded-lg text-gray-900">{order.technical.prostheticFoot}</div>
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">Косметические покрытия</label>
                    <div className="p-4 bg-gray-50 rounded-lg text-gray-900">{order.technical.coating}</div>
                  </div>
                </div>
              </div>
            )}

            {activeTab === 'components' && (
              <div className="space-y-6">
                <h3 className="text-lg font-semibold text-gray-900">Спецификация компонентов</h3>

                <div className="space-y-4">
                  {order.components.map((component, index) => {
                    const statusBadge = getStatusBadge(component.status);
                    return (
                      <div key={index} className="bg-gray-50 p-4 rounded-lg">
                        <div className="flex items-center justify-between mb-3">
                          <h4 className="font-medium text-gray-900">{component.name}</h4>
                          <span className={`px-2 py-1 text-xs font-medium rounded-full ${statusBadge.bg} ${statusBadge.text}`}>
                            {statusBadge.label}
                          </span>
                        </div>

                        <div className="grid grid-cols-2 gap-4 text-sm">
                          <div>
                            <span className="font-medium text-gray-700">Стоимость:</span>
                            <div className="text-gray-900 mt-1">{component.cost} сом</div>
                          </div>
                          <div>
                            <span className="font-medium text-gray-700">Поставщик:</span>
                            <div className="text-gray-900 mt-1">{component.supplier}</div>
                          </div>
                        </div>
                      </div>
                    );
                  })}
                </div>

                <div className="border-t pt-4">
                  <div className="flex justify-between items-center">
                    <span className="font-medium text-gray-700">Общая стоимость компонентов:</span>
                    <span className="text-xl font-bold text-gray-900">
                      {order.components.reduce((sum, comp) => sum + parseInt(comp.cost), 0)} сом
                    </span>
                  </div>
                </div>
              </div>
            )}

            {activeTab === 'production' && (
              <ProductionCycle orderId={orderId} />
            )}

            {activeTab === 'fittings' && (
              <FittingSchedule orderId={orderId} />
            )}

            {activeTab === 'timeline' && (
              <div className="space-y-6">
                <h3 className="text-lg font-semibold text-gray-900">Хронология выполнения</h3>

                <div className="space-y-4">
                  {order.timeline.map((event, index) => (
                    <div key={index} className="flex items-start space-x-4">
                      <div className="w-10 h-10 flex items-center justify-center rounded-full bg-gray-100">
                        <i className={`${getTimelineIcon(event.type)} text-lg`}></i>
                      </div>

                      <div className="flex-1">
                        <div className="flex items-center justify-between">
                          <h4 className="font-medium text-gray-900">{event.event}</h4>
                          <span className="text-sm text-gray-500">{event.date}</span>
                        </div>
                        <p className="text-gray-600 text-sm mt-1">{event.description}</p>
                        <p className="text-blue-600 text-xs mt-1">Выполнил: {event.user}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {activeTab === 'notes' && (
              <div className="space-y-6">
                <div className="flex items-center justify-between">
                  <h3 className="text-lg font-semibold text-gray-900">Примечания</h3>
                  <button className="px-4 py-2 bg-[#2E86AB] text-white rounded-lg hover:bg-blue-600 transition-colors whitespace-nowrap">
                    <i className="ri-add-line mr-2"></i>
                    Добавить примечание
                  </button>
                </div>

                <div className="space-y-4">
                  {order.notes.map((note, index) => (
                    <div key={index} className="bg-gray-50 p-4 rounded-lg">
                      <div className="flex items-center justify-between mb-2">
                        <span className="font-medium text-gray-900">{note.user}</span>
                        <span className="text-sm text-gray-500">{note.date}</span>
                      </div>
                      <p className="text-gray-700">{note.text}</p>
                    </div>
                  ))}
                </div>

                <div className="border-t pt-4">
                  <textarea
                    placeholder="Добавьте новое примечание..."
                    className="w-full h-24 px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent resize-none"
                    maxLength={500}
                  ></textarea>
                  <div className="flex justify-end mt-2">
                    <button className="px-4 py-2 bg-[#2E86AB] text-white rounded-lg hover:bg-blue-600 transition-colors whitespace-nowrap text-sm">
                      Сохранить примечание
                    </button>
                  </div>
                </div>
              </div>
            )}
          </div>
        </div>

        <div className="p-4 border-t border-gray-200 bg-gray-50">
          <div className="flex justify-between items-center">
            <div className="flex space-x-3">
              <button className="px-4 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700 transition-colors whitespace-nowrap">
                <i className="ri-check-line mr-2"></i>
                Изменить стадию
              </button>
              <button className="px-4 py-2 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-100 transition-colors whitespace-nowrap">
                <i className="ri-edit-line mr-2"></i>
                Редактировать
              </button>
            </div>

            <div className="flex space-x-3">
              <button className="px-4 py-2 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-100 transition-colors whitespace-nowrap">
                <i className="ri-printer-line mr-2"></i>
                Печать ТЗ
              </button>
              <button className="px-4 py-2 bg-[#2E86AB] text-white rounded-lg hover:bg-blue-600 transition-colors whitespace-nowrap">
                <i className="ri-message-2-line mr-2"></i>
                Уведомить пациента
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
