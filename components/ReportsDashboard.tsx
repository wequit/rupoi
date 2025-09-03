'use client';

import { useState } from 'react';

export default function ReportsDashboard() {
  const [selectedPeriod, setSelectedPeriod] = useState('current_month');

  const keyMetrics = {
    totalPatients: 4728,
    activeFiles: 892,
    ordersInProgress: 47,
    ordersCompleted: 134,
    averageProductionTime: {
      prosthesis: 18,
      shoes: 12,
      ottobock: 35,
      repair: 5
    },
    workshopUtilization: {
      leather: 85,
      shoe: 78,
      ottobock: 92
    },
    planCompletion: 87.3
  };

  const monthlyStats = [
    { month: 'Январь 2025', orders: 145, completed: 142, percentage: 97.9 },
    { month: 'Декабрь 2024', orders: 158, completed: 151, percentage: 95.6 },
    { month: 'Ноябрь 2024', orders: 134, completed: 128, percentage: 95.5 },
    { month: 'Октябрь 2024', orders: 167, completed: 159, percentage: 95.2 },
    { month: 'Сентябрь 2024', orders: 142, completed: 137, percentage: 96.5 },
    { month: 'Август 2024', orders: 151, completed: 145, percentage: 96.0 }
  ];

  const workshopData = [
    {
      name: 'Шорный цех',
      currentLoad: 85,
      capacity: 100,
      activeOrders: 23,
      staff: 8,
      productivity: 94.2
    },
    {
      name: 'Обувной цех', 
      currentLoad: 78,
      capacity: 100,
      activeOrders: 18,
      staff: 6,
      productivity: 89.7
    },
    {
      name: 'Цех Оттобок',
      currentLoad: 92,
      capacity: 100,
      activeOrders: 6,
      staff: 4,
      productivity: 96.1
    }
  ];

  const getUtilizationColor = (percentage: number) => {
    if (percentage >= 90) return 'bg-red-500';
    if (percentage >= 75) return 'bg-green-500';
    if (percentage >= 60) return 'bg-yellow-500';
    return 'bg-gray-500';
  };

  const getPlanColor = (percentage: number) => {
    if (percentage >= 95) return 'text-green-600 bg-green-50';
    if (percentage >= 85) return 'text-yellow-600 bg-yellow-50';
    return 'text-red-600 bg-red-50';
  };

  return (
    <div className="space-y-8">
      {/* Фильтры периода */}
      <div className="bg-white rounded-lg border border-gray-200 p-6">
        <div className="flex items-center justify-between">
          <h3 className="text-lg font-semibold text-gray-900">Панель ключевых показателей</h3>
          <div className="flex items-center space-x-4">
            <select
              value={selectedPeriod}
              onChange={(e) => setSelectedPeriod(e.target.value)}
              className="px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            >
              <option value="current_month">Текущий месяц</option>
              <option value="last_month">Прошлый месяц</option>
              <option value="quarter">Квартал</option>
              <option value="year">Год</option>
            </select>
            <button className="px-4 py-2 bg-[#2E86AB] text-white rounded-lg hover:bg-blue-600 transition-colors whitespace-nowrap">
              <i className="ri-refresh-line mr-2"></i>
              Обновить данные
            </button>
          </div>
        </div>
      </div>

      {/* Ключевые метрики */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <div className="bg-white p-6 rounded-lg border border-gray-200">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-gray-600">Всего пациентов</p>
              <p className="text-2xl font-bold text-gray-900">{keyMetrics.totalPatients.toLocaleString()}</p>
              <p className="text-sm text-green-600 mt-1">
                <i className="ri-arrow-up-line mr-1"></i>
                +127 за месяц
              </p>
            </div>
            <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center">
              <i className="ri-user-heart-line text-2xl text-blue-600"></i>
            </div>
          </div>
        </div>

        <div className="bg-white p-6 rounded-lg border border-gray-200">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-gray-600">Активные дела</p>
              <p className="text-2xl font-bold text-gray-900">{keyMetrics.activeFiles}</p>
              <p className="text-sm text-blue-600 mt-1">
                <i className="ri-arrow-right-line mr-1"></i>
                {keyMetrics.ordersInProgress} в работе
              </p>
            </div>
            <div className="w-12 h-12 bg-green-100 rounded-lg flex items-center justify-center">
              <i className="ri-file-user-line text-2xl text-green-600"></i>
            </div>
          </div>
        </div>

        <div className="bg-white p-6 rounded-lg border border-gray-200">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-gray-600">Выполнено заказов</p>
              <p className="text-2xl font-bold text-gray-900">{keyMetrics.ordersCompleted}</p>
              <p className="text-sm text-green-600 mt-1">
                <i className="ri-check-line mr-1"></i>
                За текущий месяц
              </p>
            </div>
            <div className="w-12 h-12 bg-purple-100 rounded-lg flex items-center justify-center">
              <i className="ri-task-line text-2xl text-purple-600"></i>
            </div>
          </div>
        </div>

        <div className="bg-white p-6 rounded-lg border border-gray-200">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-gray-600">Выполнение плана</p>
              <p className="text-2xl font-bold text-gray-900">{keyMetrics.planCompletion}%</p>
              <p className={`text-sm mt-1 px-2 py-1 rounded-full text-xs font-medium ${getPlanColor(keyMetrics.planCompletion)}`}>
                {keyMetrics.planCompletion >= 95 ? 'Отлично' : keyMetrics.planCompletion >= 85 ? 'Хорошо' : 'Требует внимания'}
              </p>
            </div>
            <div className="w-12 h-12 bg-orange-100 rounded-lg flex items-center justify-center">
              <i className="ri-trophy-line text-2xl text-orange-600"></i>
            </div>
          </div>
        </div>
      </div>

      {/* Средние сроки изготовления */}
      <div className="bg-white rounded-lg border border-gray-200 p-6">
        <h3 className="text-lg font-semibold text-gray-900 mb-6">Средние сроки изготовления по типам изделий</h3>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          <div className="text-center">
            <div className="w-16 h-16 bg-blue-100 rounded-full mx-auto mb-3 flex items-center justify-center">
              <i className="ri-walk-line text-2xl text-blue-600"></i>
            </div>
            <h4 className="font-medium text-gray-900">Протезы</h4>
            <p className="text-2xl font-bold text-gray-900 mt-1">{keyMetrics.averageProductionTime.prosthesis} дней</p>
            <p className="text-sm text-gray-600 mt-1">Среднее время</p>
          </div>

          <div className="text-center">
            <div className="w-16 h-16 bg-green-100 rounded-full mx-auto mb-3 flex items-center justify-center">
              <i className="ri-t-shirt-line text-2xl text-green-600"></i>
            </div>
            <h4 className="font-medium text-gray-900">Ортообувь</h4>
            <p className="text-2xl font-bold text-gray-900 mt-1">{keyMetrics.averageProductionTime.shoes} дней</p>
            <p className="text-sm text-gray-600 mt-1">Среднее время</p>
          </div>

          <div className="text-center">
            <div className="w-16 h-16 bg-purple-100 rounded-full mx-auto mb-3 flex items-center justify-center">
              <i className="ri-cpu-line text-2xl text-purple-600"></i>
            </div>
            <h4 className="font-medium text-gray-900">Оттобок</h4>
            <p className="text-2xl font-bold text-gray-900 mt-1">{keyMetrics.averageProductionTime.ottobock} дней</p>
            <p className="text-sm text-gray-600 mt-1">Среднее время</p>
          </div>

          <div className="text-center">
            <div className="w-16 h-16 bg-orange-100 rounded-full mx-auto mb-3 flex items-center justify-center">
              <i className="ri-tools-line text-2xl text-orange-600"></i>
            </div>
            <h4 className="font-medium text-gray-900">Ремонт</h4>
            <p className="text-2xl font-bold text-gray-900 mt-1">{keyMetrics.averageProductionTime.repair} дней</p>
            <p className="text-sm text-gray-600 mt-1">Среднее время</p>
          </div>
        </div>
      </div>

      {/* Загрузка цехов */}
      <div className="bg-white rounded-lg border border-gray-200 p-6">
        <h3 className="text-lg font-semibold text-gray-900 mb-6">Загрузка производственных цехов</h3>
        
        <div className="space-y-6">
          {workshopData.map((workshop, index) => (
            <div key={index} className="border border-gray-200 rounded-lg p-4">
              <div className="flex items-center justify-between mb-4">
                <div className="flex items-center space-x-3">
                  <div className="w-8 h-8 bg-gray-600 rounded-lg flex items-center justify-center">
                    <i className="ri-settings-3-line text-white"></i>
                  </div>
                  <div>
                    <h4 className="font-medium text-gray-900">{workshop.name}</h4>
                    <p className="text-sm text-gray-600">{workshop.staff} сотрудников</p>
                  </div>
                </div>
                <div className="text-right">
                  <p className="text-sm font-medium text-gray-900">{workshop.currentLoad}% загрузки</p>
                  <p className="text-xs text-gray-600">{workshop.activeOrders} активных заказов</p>
                </div>
              </div>

              <div className="space-y-3">
                <div>
                  <div className="flex justify-between text-sm text-gray-600 mb-1">
                    <span>Загрузка производства</span>
                    <span>{workshop.currentLoad}%</span>
                  </div>
                  <div className="w-full bg-gray-200 rounded-full h-2">
                    <div 
                      className={`h-2 rounded-full ${getUtilizationColor(workshop.currentLoad)}`}
                      style={{ width: `${workshop.currentLoad}%` }}
                    ></div>
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-4 text-sm">
                  <div>
                    <span className="text-gray-600">Производительность:</span>
                    <span className="font-medium text-gray-900 ml-2">{workshop.productivity}%</span>
                  </div>
                  <div>
                    <span className="text-gray-600">Мощность:</span>
                    <span className="font-medium text-gray-900 ml-2">{workshop.capacity} ед/мес</span>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Помесячная динамика */}
      <div className="bg-white rounded-lg border border-gray-200 p-6">
        <h3 className="text-lg font-semibold text-gray-900 mb-6">Динамика выполнения заказов</h3>
        
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="bg-gray-50">
                <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Период
                </th>
                <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Заказы
                </th>
                <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Выполнено
                </th>
                <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Процент выполнения
                </th>
                <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Динамика
                </th>
              </tr>
            </thead>
            <tbody className="bg-white divide-y divide-gray-200">
              {monthlyStats.map((stat, index) => (
                <tr key={index} className="hover:bg-gray-50">
                  <td className="px-4 py-4 text-sm font-medium text-gray-900">
                    {stat.month}
                  </td>
                  <td className="px-4 py-4 text-sm text-gray-900">
                    {stat.orders}
                  </td>
                  <td className="px-4 py-4 text-sm text-gray-900">
                    {stat.completed}
                  </td>
                  <td className="px-4 py-4 text-sm">
                    <span className={`px-2 py-1 rounded-full text-xs font-medium ${getPlanColor(stat.percentage)}`}>
                      {stat.percentage}%
                    </span>
                  </td>
                  <td className="px-4 py-4 text-sm">
                    {index > 0 && (
                      <div className="flex items-center">
                        {stat.percentage > monthlyStats[index - 1].percentage ? (
                          <i className="ri-arrow-up-line text-green-600 mr-1"></i>
                        ) : (
                          <i className="ri-arrow-down-line text-red-600 mr-1"></i>
                        )}
                        <span className={stat.percentage > monthlyStats[index - 1].percentage ? 'text-green-600' : 'text-red-600'}>
                          {Math.abs(stat.percentage - monthlyStats[index - 1].percentage).toFixed(1)}%
                        </span>
                      </div>
                    )}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Экспорт отчетов */}
      <div className="bg-gray-50 rounded-lg border border-gray-200 p-6">
        <div className="flex items-center justify-between">
          <div>
            <h3 className="text-lg font-semibold text-gray-900">Экспорт отчетности</h3>
            <p className="text-sm text-gray-600 mt-1">Выгрузка данных для внешних систем и анализа</p>
          </div>
          <div className="flex space-x-3">
            <button className="px-4 py-2 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-100 transition-colors whitespace-nowrap">
              <i className="ri-file-excel-line mr-2"></i>
              Excel отчет
            </button>
            <button className="px-4 py-2 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-100 transition-colors whitespace-nowrap">
              <i className="ri-file-pdf-line mr-2"></i>
              PDF отчет
            </button>
            <button className="px-4 py-2 bg-[#2E86AB] text-white rounded-lg hover:bg-blue-600 transition-colors whitespace-nowrap">
              <i className="ri-mail-send-line mr-2"></i>
              Отправить в Минздрав
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}