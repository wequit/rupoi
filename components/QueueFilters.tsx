'use client';

interface QueueFiltersProps {
  selectedQueue: string;
  setSelectedQueue: (queue: string) => void;
  priorityFilter: string;
  setPriorityFilter: (priority: string) => void;
}

export default function QueueFilters({ 
  selectedQueue, 
  setSelectedQueue,
  priorityFilter,
  setPriorityFilter
}: QueueFiltersProps) {
  const queueTypes = [
    { value: 'all', label: 'Все очереди' },
    { value: 'Протезы верхних', label: 'Протезы верхних конечностей' },
    { value: 'Протезы нижних', label: 'Протезы нижних конечностей' },
    { value: 'Ортопедическая обувь', label: 'Ортопедическая обувь' },
    { value: 'Изделия Оттобок', label: 'Изделия Оттобок' },
    { value: 'Ремонт', label: 'Ремонт изделий' },
    { value: 'Готовые ПОИ', label: 'Готовые ПОИ' }
  ];

  const priorities = [
    { value: 'all', label: 'Все приоритеты' },
    { value: 'urgent', label: 'Срочные' },
    { value: 'high', label: 'Высокий приоритет' },
    { value: 'medium', label: 'Средний приоритет' },
    { value: 'normal', label: 'Обычные' }
  ];

  return (
    <div className="bg-white rounded-lg border border-gray-200 p-4">
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            Тип очереди
          </label>
          <div className="relative">
            <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
              <i className="ri-list-check text-gray-400 text-sm"></i>
            </div>
            <select
              value={selectedQueue}
              onChange={(e) => setSelectedQueue(e.target.value)}
              className="w-full pl-10 pr-8 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent text-sm appearance-none cursor-pointer"
            >
              {queueTypes.map((type) => (
                <option key={type.value} value={type.value}>
                  {type.label}
                </option>
              ))}
            </select>
            <div className="absolute inset-y-0 right-0 pr-3 flex items-center pointer-events-none">
              <i className="ri-arrow-down-s-line text-gray-400 text-sm"></i>
            </div>
          </div>
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            Приоритет
          </label>
          <div className="relative">
            <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
              <i className="ri-flag-line text-gray-400 text-sm"></i>
            </div>
            <select
              value={priorityFilter}
              onChange={(e) => setPriorityFilter(e.target.value)}
              className="w-full pl-10 pr-8 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent text-sm appearance-none cursor-pointer"
            >
              {priorities.map((priority) => (
                <option key={priority.value} value={priority.value}>
                  {priority.label}
                </option>
              ))}
            </select>
            <div className="absolute inset-y-0 right-0 pr-3 flex items-center pointer-events-none">
              <i className="ri-arrow-down-s-line text-gray-400 text-sm"></i>
            </div>
          </div>
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            Быстрые фильтры
          </label>
          <div className="space-y-1">
            <button className="w-full px-3 py-1 text-xs bg-red-50 text-red-700 rounded hover:bg-red-100 transition-colors whitespace-nowrap text-left">
              Срочные заявки
            </button>
            <button className="w-full px-3 py-1 text-xs bg-blue-50 text-blue-700 rounded hover:bg-blue-100 transition-colors whitespace-nowrap text-left">
              На комиссии сегодня
            </button>
          </div>
        </div>

        <div className="flex flex-col justify-end space-y-2">
          <button className="px-4 py-2 bg-[#2E86AB] text-white rounded-lg hover:bg-blue-600 transition-colors flex items-center justify-center space-x-2 whitespace-nowrap">
            <i className="ri-refresh-line"></i>
            <span>Обновить</span>
          </button>
          <button className="px-4 py-2 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 transition-colors flex items-center justify-center space-x-2 whitespace-nowrap">
            <i className="ri-download-line"></i>
            <span>Экспорт</span>
          </button>
        </div>
      </div>
    </div>
  );
}