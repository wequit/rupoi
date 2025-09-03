
'use client';

interface PatientSearchProps {
  searchQuery: string;
  setSearchQuery: (query: string) => void;
  filterCategory: string;
  setFilterCategory: (category: string) => void;
}

export default function PatientSearch({ 
  searchQuery, 
  setSearchQuery, 
  filterCategory, 
  setFilterCategory 
}: PatientSearchProps) {
  const categories = [
    { value: 'all', label: 'Все категории' },
    { value: 'lovz_child', label: 'ЛОВЗ до 18 лет' },
    { value: 'lovz_birth', label: 'ЛОВЗ с детства' },
    { value: 'war_veteran', label: 'Инвалиды ВОВ' },
    { value: 'work_injury', label: 'Инвалиды труда' }
  ];

  const handleReset = () => {
    setSearchQuery('');
    setFilterCategory('all');
  };

  return (
    <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6 mb-6">
      <div className="grid lg:grid-cols-5 gap-4">
        <div className="lg:col-span-2">
          <label className="block text-sm font-medium text-gray-700 mb-2">
            Поиск по ФИО или ИНН
          </label>
          <div className="relative">
            <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
              <i className="ri-search-line text-gray-400 text-sm"></i>
            </div>
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Введите ФИО или ИНН пациента"
              className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent text-sm"
            />
          </div>
          <div className="text-xs text-gray-500 mt-1">
            Поиск выполняется по отдельным полям ФИО и ИНН
          </div>
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            Категория льгот
          </label>
          <div className="relative">
            <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
              <i className="ri-filter-line text-gray-400 text-sm"></i>
            </div>
            <select
              value={filterCategory}
              onChange={(e) => setFilterCategory(e.target.value)}
              className="w-full pl-10 pr-8 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent text-sm appearance-none cursor-pointer"
            >
              {categories.map((category) => (
                <option key={category.value} value={category.value}>
                  {category.label}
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
            Быстрый поиск
          </label>
          <div className="space-y-2">
            <button className="w-full px-3 py-1 text-xs bg-blue-50 text-blue-700 rounded hover:bg-blue-100 transition-colors whitespace-nowrap">
              Срочные пациенты
            </button>
            <button className="w-full px-3 py-1 text-xs bg-green-50 text-green-700 rounded hover:bg-green-100 transition-colors whitespace-nowrap">
              Активные заказы
            </button>
          </div>
        </div>

        <div className="flex flex-col justify-end space-y-2">
          <button className="px-4 py-2 bg-[#2E86AB] text-white rounded-lg hover:bg-blue-600 transition-colors flex items-center justify-center space-x-2 whitespace-nowrap">
            <i className="ri-search-line"></i>
            <span>Найти</span>
          </button>
          <button 
            onClick={handleReset}
            className="px-4 py-2 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 transition-colors flex items-center justify-center space-x-2 whitespace-nowrap"
          >
            <i className="ri-refresh-line"></i>
            <span>Сброс</span>
          </button>
        </div>
      </div>

      <div className="mt-4 pt-4 border-t border-gray-200">
        <div className="flex items-center justify-between text-sm">
          <div className="text-gray-600">
            <i className="ri-information-line mr-1"></i>
            Для создания нового личного дела используйте кнопку \"Добавить пациента\" выше
          </div>
          <div className="flex items-center space-x-4 text-gray-500">
            <span>Всего в картотеке: <strong>1247</strong> пациентов</span>
            <span>Активных: <strong>892</strong></span>
          </div>
        </div>
      </div>
    </div>
  );
}
