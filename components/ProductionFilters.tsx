
'use client';

interface ProductionFiltersProps {
  filterStage: string;
  setFilterStage: (stage: string) => void;
  filterType: string;
  setFilterType: (type: string) => void;
  filterPriority: string;
  setFilterPriority: (priority: string) => void;
}

export default function ProductionFilters({
  filterStage,
  setFilterStage,
  filterType,
  setFilterType,
  filterPriority,
  setFilterPriority
}: ProductionFiltersProps) {
  const stages = [
    { value: 'all', label: 'Все стадии' },
    { value: 'design', label: 'Техническое задание' },
    { value: 'components', label: 'Закупка компонентов' },
    { value: 'production', label: 'Изготовление' },
    { value: 'testing', label: 'Примерка/Тестирование' },
    { value: 'completed', label: 'Завершено' }
  ];

  const types = [
    { value: 'all', label: 'Все типы' },
    { value: 'Протез', label: 'Протезы' },
    { value: 'Ортопедическая обувь', label: 'Ортопедическая обувь' },
    { value: 'Изделия Оттобок', label: 'Изделия Оттобок' },
    { value: 'Ремонт', label: 'Ремонт изделий' }
  ];

  const priorities = [
    { value: 'all', label: 'Все приоритеты' },
    { value: 'urgent', label: 'Срочные' },
    { value: 'high', label: 'Высокий приоритет' },
    { value: 'normal', label: 'Обычные' }
  ];

  return (
    <div className="bg-white rounded-lg border border-gray-200 p-4">
      <div className="grid grid-cols-1 md:grid-cols-5 gap-4">
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            Стадия производства
          </label>
          <div className="relative">
            <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
              <i className="ri-settings-4-line text-gray-400 text-sm"></i>
            </div>
            <select
              value={filterStage}
              onChange={(e) => setFilterStage(e.target.value)}
              className="w-full pl-10 pr-8 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent text-sm appearance-none cursor-pointer"
            >
              {stages.map((stage) => (
                <option key={stage.value} value={stage.value}>
                  {stage.label}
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
            Тип изделия
          </label>
          <div className="relative">
            <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
              <i className="ri-tools-line text-gray-400 text-sm"></i>
            </div>
            <select
              value={filterType}
              onChange={(e) => setFilterType(e.target.value)}
              className="w-full pl-10 pr-8 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent text-sm appearance-none cursor-pointer"
            >
              {types.map((type) => (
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
              value={filterPriority}
              onChange={(e) => setFilterPriority(e.target.value)}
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
              Просроченные
            </button>
            <button className="w-full px-3 py-1 text-xs bg-orange-50 text-orange-700 rounded hover:bg-orange-100 transition-colors whitespace-nowrap text-left">
              На примерке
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
