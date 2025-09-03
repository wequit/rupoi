
'use client';

interface WarehouseFiltersProps {
  filters: {
    patientName: string;
    productType: string;
    dateFrom: string;
    dateTo: string;
    status: string;
    workshop: string;
  };
  setFilters: (filters: any) => void;
}

export default function WarehouseFilters({ filters, setFilters }: WarehouseFiltersProps) {
  const handleFilterChange = (key: string, value: string) => {
    setFilters({ ...filters, [key]: value });
  };

  const clearFilters = () => {
    setFilters({
      patientName: '',
      productType: '',
      dateFrom: '',
      dateTo: '',
      status: '',
      workshop: ''
    });
  };

  const productTypes = [
    'Протез голени',
    'Протез бедра',
    'Протез предплечья',
    'Протез плеча',
    'Ортопедическая обувь',
    'Корсет ортопедический',
    'Микропроцессорные изделия',
    'Миоэлектрические протезы'
  ];

  const workshops = [
    'Цех №1 - Шорный',
    'Цех №2 - Обувной',
    'Цех №3 - Оттобок'
  ];

  const statuses = [
    { value: 'not_delivered', label: 'Не выдано' },
    { value: 'delivered', label: 'Выдано' },
    { value: 'overdue', label: 'Просрочено хранение' }
  ];

  return (
    <div className="bg-white border-b border-gray-200">
      <div className="px-6 py-4">
        <div className="flex items-center justify-between mb-4">
          <h3 className="text-lg font-medium text-gray-900">Фильтры поиска</h3>
          <button
            onClick={clearFilters}
            className="text-sm text-blue-600 hover:text-blue-800 cursor-pointer whitespace-nowrap"
          >
            Очистить все
          </button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-6 gap-4">
          {/* Patient Name */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              ФИО пациента
            </label>
            <input
              type="text"
              value={filters.patientName}
              onChange={(e) => handleFilterChange('patientName', e.target.value)}
              placeholder="Поиск по ФИО..."
              className="w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm text-sm focus:outline-none focus:ring-1 focus:ring-blue-500 focus:border-blue-500"
            />
          </div>

          {/* Product Type */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Тип изделия
            </label>
            <select
              value={filters.productType}
              onChange={(e) => handleFilterChange('productType', e.target.value)}
              className="w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm text-sm focus:outline-none focus:ring-1 focus:ring-blue-500 focus:border-blue-500 pr-8"
            >
              <option value="">Все типы</option>
              {productTypes.map((type) => (
                <option key={type} value={type}>
                  {type}
                </option>
              ))}
            </select>
          </div>

          {/* Date From */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Поступление с
            </label>
            <input
              type="date"
              value={filters.dateFrom}
              onChange={(e) => handleFilterChange('dateFrom', e.target.value)}
              className="w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm text-sm focus:outline-none focus:ring-1 focus:ring-blue-500 focus:border-blue-500"
            />
          </div>

          {/* Date To */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Поступление по
            </label>
            <input
              type="date"
              value={filters.dateTo}
              onChange={(e) => handleFilterChange('dateTo', e.target.value)}
              className="w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm text-sm focus:outline-none focus:ring-1 focus:ring-blue-500 focus:border-blue-500"
            />
          </div>

          {/* Status */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Статус
            </label>
            <select
              value={filters.status}
              onChange={(e) => handleFilterChange('status', e.target.value)}
              className="w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm text-sm focus:outline-none focus:ring-1 focus:ring-blue-500 focus:border-blue-500 pr-8"
            >
              <option value="">Все статусы</option>
              {statuses.map((status) => (
                <option key={status.value} value={status.value}>
                  {status.label}
                </option>
              ))}
            </select>
          </div>

          {/* Workshop */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Цех-изготовитель
            </label>
            <select
              value={filters.workshop}
              onChange={(e) => handleFilterChange('workshop', e.target.value)}
              className="w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm text-sm focus:outline-none focus:ring-1 focus:ring-blue-500 focus:border-blue-500 pr-8"
            >
              <option value="">Все цеха</option>
              {workshops.map((workshop) => (
                <option key={workshop} value={workshop}>
                  {workshop}
                </option>
              ))}
            </select>
          </div>
        </div>

        {/* Active Filters Display */}
        {(filters.patientName || filters.productType || filters.dateFrom || filters.dateTo || filters.status || filters.workshop) && (
          <div className="mt-4 pt-4 border-t border-gray-200">
            <div className="flex flex-wrap gap-2">
              {filters.patientName && (
                <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-blue-100 text-blue-800">
                  Пациент: {filters.patientName}
                  <button
                    onClick={() => handleFilterChange('patientName', '')}
                    className="ml-1.5 w-4 h-4 flex items-center justify-center ri-close-line cursor-pointer"
                  />
                </span>
              )}
              {filters.productType && (
                <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-green-100 text-green-800">
                  Тип: {filters.productType}
                  <button
                    onClick={() => handleFilterChange('productType', '')}
                    className="ml-1.5 w-4 h-4 flex items-center justify-center ri-close-line cursor-pointer"
                  />
                </span>
              )}
              {filters.dateFrom && (
                <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-purple-100 text-purple-800">
                  С: {new Date(filters.dateFrom).toLocaleDateString('ru-RU')}
                  <button
                    onClick={() => handleFilterChange('dateFrom', '')}
                    className="ml-1.5 w-4 h-4 flex items-center justify-center ri-close-line cursor-pointer"
                  />
                </span>
              )}
              {filters.dateTo && (
                <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-purple-100 text-purple-800">
                  По: {new Date(filters.dateTo).toLocaleDateString('ru-RU')}
                  <button
                    onClick={() => handleFilterChange('dateTo', '')}
                    className="ml-1.5 w-4 h-4 flex items-center justify-center ri-close-line cursor-pointer"
                  />
                </span>
              )}
              {filters.status && (
                <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-yellow-100 text-yellow-800">
                  Статус: {statuses.find(s => s.value === filters.status)?.label}
                  <button
                    onClick={() => handleFilterChange('status', '')}
                    className="ml-1.5 w-4 h-4 flex items-center justify-center ri-close-line cursor-pointer"
                  />
                </span>
              )}
              {filters.workshop && (
                <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-orange-100 text-orange-800">
                  Цех: {filters.workshop}
                  <button
                    onClick={() => handleFilterChange('workshop', '')}
                    className="ml-1.5 w-4 h-4 flex items-center justify-center ri-close-line cursor-pointer"
                  />
                </span>
              )}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
