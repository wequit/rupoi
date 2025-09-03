'use client';

import { useState } from 'react';
import AddToQueueModal from './AddToQueueModal';
import QueueFilters from './QueueFilters';

export default function QueueManagement() {
  const [isAddModalOpen, setIsAddModalOpen] = useState(false);
  const [selectedQueue, setSelectedQueue] = useState('all');
  const [priorityFilter, setPriorityFilter] = useState('all');

  const queueItems = [
    {
      id: 'Q2025-0001',
      patientId: '2025-0001',
      name: 'Абдыкадыров Азамат Токтосунович',
      inn: '12345678901234',
      category: 'ЛОВЗ до 18 лет',
      disabilityGroup: '1 группа',
      queueType: 'Протезы нижних конечностей',
      dateAdded: '2025-01-10',
      priority: 'urgent',
      priorityReason: 'Категория ЛОВЗ до 18 лет (автоматический приоритет)',
      status: 'waiting',
      plannedDate: '2025-02-15',
      waitingDays: 5,
      commission: 'Назначена на 15.01.2025',
      documents: ['МСЭК', 'Медзаключение', 'Рентген']
    },
    {
      id: 'Q2025-0002',
      patientId: '2025-0002', 
      name: 'Турсунова Айгуль Бактыбековна',
      inn: '98765432109876',
      category: 'Инвалиды труда',
      disabilityGroup: '2 группа',
      queueType: 'Ортопедическая обувь',
      dateAdded: '2025-01-08',
      priority: 'normal',
      priorityReason: '',
      status: 'commission',
      plannedDate: '2025-01-25',
      waitingDays: 7,
      commission: 'На комиссии 13.01.2025',
      documents: ['МСЭК', 'Медзаключение']
    },
    {
      id: 'Q2025-0003',
      patientId: '2025-0003',
      name: 'Жумабаев Эркин Медерович',
      inn: '11223344556677',
      category: 'Инвалиды ВОВ',
      disabilityGroup: '1 группа',
      queueType: 'Ремонт протеза',
      dateAdded: '2025-01-12',
      priority: 'high',
      priorityReason: 'Ветеран ВОВ (автоматический высокий приоритет)',
      status: 'approved',
      plannedDate: '2025-01-20',
      waitingDays: 3,
      commission: 'Одобрено 12.01.2025',
      documents: ['МСЭК', 'Медзаключение', 'Фото', 'Рентген']
    },
    {
      id: 'Q2025-0004',
      patientId: '2025-0004',
      name: 'Сыдыкова Назгуль Таалайбековна',
      inn: '55667788990011',
      category: 'ЛОВЗ с детства',
      disabilityGroup: '3 группа',
      queueType: 'Изделия Оттобок',
      dateAdded: '2025-01-06',
      priority: 'medium',
      priorityReason: 'ЛОВЗ с детства (средний приоритет)',
      status: 'additional_exam',
      plannedDate: '2025-02-10',
      waitingDays: 9,
      commission: 'Требуется дообследование',
      documents: ['МСЭК']
    }
  ];

  const getStatusBadge = (status: string) => {
    switch (status) {
      case 'waiting':
        return { bg: 'bg-yellow-100', text: 'text-yellow-800', label: 'Ожидание' };
      case 'commission':
        return { bg: 'bg-blue-100', text: 'text-blue-800', label: 'На комиссии' };
      case 'approved':
        return { bg: 'bg-green-100', text: 'text-green-800', label: 'Одобрено' };
      case 'rejected':
        return { bg: 'bg-red-100', text: 'text-red-800', label: 'Отклонено' };
      case 'additional_exam':
        return { bg: 'bg-orange-100', text: 'text-orange-800', label: 'Дообследование' };
      default:
        return { bg: 'bg-gray-100', text: 'text-gray-800', label: 'Неизвестно' };
    }
  };

  const getPriorityBadge = (priority: string) => {
    switch (priority) {
      case 'urgent':
        return { bg: 'bg-red-500', text: 'text-white', label: 'СРОЧНО' };
      case 'high':
        return { bg: 'bg-red-100', text: 'text-red-800', label: 'Высокий' };
      case 'medium':
        return { bg: 'bg-orange-100', text: 'text-orange-800', label: 'Средний' };
      case 'normal':
        return { bg: 'bg-gray-100', text: 'text-gray-800', label: 'Обычный' };
      default:
        return { bg: 'bg-gray-100', text: 'text-gray-800', label: 'Обычный' };
    }
  };

  const filteredQueue = queueItems.filter(item => {
    const queueMatch = selectedQueue === 'all' || item.queueType.includes(selectedQueue);
    const priorityMatch = priorityFilter === 'all' || item.priority === priorityFilter;
    return queueMatch && priorityMatch;
  });

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-xl font-semibold text-gray-900">Управление очередями</h2>
          <p className="text-sm text-gray-600 mt-1">
            Всего в очереди: {filteredQueue.length} заявок
          </p>
        </div>
        <button
          onClick={() => setIsAddModalOpen(true)}
          className="px-4 py-2 bg-[#2E86AB] text-white rounded-lg hover:bg-blue-600 transition-colors flex items-center space-x-2 whitespace-nowrap"
        >
          <i className="ri-add-line"></i>
          <span>Поставить в очередь</span>
        </button>
      </div>

      <QueueFilters 
        selectedQueue={selectedQueue}
        setSelectedQueue={setSelectedQueue}
        priorityFilter={priorityFilter}
        setPriorityFilter={setPriorityFilter}
      />

      <div className="bg-white rounded-lg border border-gray-200 overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead className="bg-gray-50">
              <tr>
                <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  № Очереди
                </th>
                <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Пациент
                </th>
                <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Льготы
                </th>
                <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Тип изделия
                </th>
                <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Приоритет
                </th>
                <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Статус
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
              {filteredQueue.map((item, index) => {
                const statusBadge = getStatusBadge(item.status);
                const priorityBadge = getPriorityBadge(item.priority);
                
                return (
                  <tr key={item.id} className={`hover:bg-gray-50 ${item.priority === 'urgent' ? 'bg-red-50' : ''}`}>
                    <td className="px-4 py-4">
                      <div className="flex items-center space-x-2">
                        <span className="font-mono text-sm font-medium text-gray-900">
                          {item.id}
                        </span>
                        <span className="text-xs text-gray-500">
                          #{index + 1} в очереди
                        </span>
                      </div>
                    </td>
                    
                    <td className="px-4 py-4">
                      <div>
                        <div className="font-medium text-gray-900 text-sm">{item.name}</div>
                        <div className="text-xs text-gray-500 font-mono">{item.inn}</div>
                      </div>
                    </td>
                    
                    <td className="px-4 py-4">
                      <div className="text-sm">
                        <div className="text-gray-900">{item.category}</div>
                        <div className="text-gray-500">{item.disabilityGroup}</div>
                      </div>
                    </td>
                    
                    <td className="px-4 py-4">
                      <div className="text-sm text-gray-900">{item.queueType}</div>
                      <div className="text-xs text-gray-500">с {item.dateAdded}</div>
                    </td>
                    
                    <td className="px-4 py-4">
                      <div className="space-y-1">
                        <span className={`inline-flex px-2 py-1 text-xs font-medium rounded-full ${priorityBadge.bg} ${priorityBadge.text}`}>
                          {priorityBadge.label}
                        </span>
                        {item.priorityReason && (
                          <div className="text-xs text-gray-500 max-w-32">
                            {item.priorityReason}
                          </div>
                        )}
                      </div>
                    </td>
                    
                    <td className="px-4 py-4">
                      <div className="space-y-1">
                        <span className={`inline-flex px-2 py-1 text-xs font-medium rounded-full ${statusBadge.bg} ${statusBadge.text}`}>
                          {statusBadge.label}
                        </span>
                        <div className="text-xs text-gray-500">
                          {item.commission}
                        </div>
                      </div>
                    </td>
                    
                    <td className="px-4 py-4">
                      <div className="text-sm">
                        <div className="text-gray-900">План: {item.plannedDate}</div>
                        <div className="text-gray-500">Ожидание: {item.waitingDays} дней</div>
                      </div>
                    </td>
                    
                    <td className="px-4 py-4">
                      <div className="flex items-center space-x-1">
                        <button 
                          className="w-8 h-8 flex items-center justify-center text-blue-600 hover:bg-blue-50 rounded-lg transition-colors cursor-pointer"
                          title="Просмотр документов"
                        >
                          <i className="ri-file-list-3-line"></i>
                        </button>
                        <button 
                          className="w-8 h-8 flex items-center justify-center text-orange-600 hover:bg-orange-50 rounded-lg transition-colors cursor-pointer"
                          title="Изменить приоритет"
                        >
                          <i className="ri-flag-line"></i>
                        </button>
                        <button 
                          className="w-8 h-8 flex items-center justify-center text-green-600 hover:bg-green-50 rounded-lg transition-colors cursor-pointer"
                          title="Уведомить пациента"
                        >
                          <i className="ri-message-2-line"></i>
                        </button>
                        <button 
                          className="w-8 h-8 flex items-center justify-center text-gray-600 hover:bg-gray-50 rounded-lg transition-colors cursor-pointer"
                          title="Дополнительно"
                        >
                          <i className="ri-more-line"></i>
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

      {isAddModalOpen && (
        <AddToQueueModal onClose={() => setIsAddModalOpen(false)} />
      )}
    </div>
  );
}