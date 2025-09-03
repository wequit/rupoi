'use client';

import { useState } from 'react';

export default function ProductionReports() {
  const [selectedWorkshop, setSelectedWorkshop] = useState('all');
  const [selectedPeriod, setSelectedPeriod] = useState('current_month');

  const workshopData = {
    leather: {
      name: 'Шорный цех',
      icon: 'ri-walk-line',
      products: [
        { name: 'Протезы нижних конечностей', planned: 45, actual: 42, percentage: 93.3 },
        { name: 'Протезы верхних конечностей', planned: 28, actual: 26, percentage: 92.9 },
        { name: 'Корсеты', planned: 35, actual: 38, percentage: 108.6 },
        { name: 'Бандажи', planned: 52, actual: 49, percentage: 94.2 },
        { name: 'Ортезы', planned: 22, actual: 24, percentage: 109.1 }
      ],
      staff: [
        { name: 'Сулайманов К.Т.', position: 'Мастер цеха', productivity: 96.8, orders: 18 },
        { name: 'Токтосунов А.Б.', position: 'Техник-протезист', productivity: 94.2, orders: 16 },
        { name: 'Мамытов Б.А.', position: 'Техник-протезист', productivity: 91.5, orders: 14 },
        { name: 'Касымов Т.М.', position: 'Слесарь-сборщик', productivity: 88.7, orders: 12 }
      ],
      defects: 3.2,
      rework: 5.8,
      utilization: 85.4,
      materials: {
        leather: { planned: 450, used: 438, efficiency: 97.3 },
        plastic: { planned: 280, used: 295, efficiency: 94.9 },
        metal: { planned: 120, used: 118, efficiency: 98.3 }
      }
    },
    shoe: {
      name: 'Обувной цех',
      icon: 'ri-t-shirt-line',
      products: [
        { name: 'Ботинки ортопедические', planned: 58, actual: 54, percentage: 93.1 },
        { name: 'Полуботинки ортопедические', planned: 42, actual: 45, percentage: 107.1 },
        { name: 'Сандалии ортопедические', planned: 35, actual: 32, percentage: 91.4 },
        { name: 'Стельки ортопедические', planned: 85, actual: 89, percentage: 104.7 },
        { name: 'Супинаторы', planned: 67, actual: 63, percentage: 94.0 }
      ],
      staff: [
        { name: 'Токтомушев А.С.', position: 'Мастер цеха', productivity: 95.4, orders: 22 },
        { name: 'Абдрахманов К.К.', position: 'Обувщик-ортопед', productivity: 92.1, orders: 19 },
        { name: 'Исакова Н.Т.', position: 'Обувщик-ортопед', productivity: 89.6, orders: 17 },
        { name: 'Жумабеков С.А.', position: 'Закройщик', productivity: 93.8, orders: 15 }
      ],
      defects: 4.1,
      rework: 6.2,
      utilization: 78.2,
      materials: {
        leather: { planned: 380, used: 372, efficiency: 97.9 },
        sole: { planned: 290, used: 287, efficiency: 98.9 },
        accessories: { planned: 150, used: 158, efficiency: 94.9 }
      }
    },
    ottobock: {
      name: 'Цех Оттобок',
      icon: 'ri-cpu-line',
      products: [
        { name: 'Протезы с микропроцессором', planned: 8, actual: 7, percentage: 87.5 },
        { name: 'Модульные протезы', planned: 15, actual: 14, percentage: 93.3 },
        { name: 'Активные протезы рук', planned: 6, actual: 6, percentage: 100.0 },
        { name: 'Коленные модули', planned: 12, actual: 11, percentage: 91.7 },
        { name: 'Голеностопные модули', planned: 18, actual: 17, percentage: 94.4 }
      ],
      staff: [
        { name: 'Исаков Т.М.', position: 'Мастер цеха', productivity: 98.2, orders: 9 },
        { name: 'Курманбеков А.Ж.', position: 'Техник высшей категории', productivity: 96.5, orders: 8 },
        { name: 'Садыков М.К.', position: 'Настройщик систем', productivity: 94.8, orders: 7 },
        { name: 'Омуралиева Г.С.', position: 'Контролер ОТК', productivity: 99.1, orders: 6 }
      ],
      defects: 1.8,
      rework: 3.2,
      utilization: 92.1,
      materials: {
        components: { planned: 180, used: 176, efficiency: 97.8 },
        electronics: { planned: 95, used: 92, efficiency: 96.8 },
        carbon: { planned: 45, used: 47, efficiency: 95.7 }
      }
    }
  };

  const overallMetrics = {
    totalProduction: 847,
    plannedProduction: 892,
    completionRate: 94.9,
    averageLeadTime: 16.8,
    overallDefects: 3.1,
    staffEfficiency: 94.2
  };

  const monthlyProduction = [
    { month: 'Янв 2025', total: 847, planned: 892, efficiency: 94.9 },
    { month: 'Дек 2024', total: 923, planned: 945, efficiency: 97.7 },
    { month: 'Ноя 2024', total: 856, planned: 889, efficiency: 96.3 },
    { month: 'Окт 2024', total: 934, planned: 967, efficiency: 96.6 },
    { month: 'Сен 2024', total: 891, planned: 923, efficiency: 96.5 },
    { month: 'Авг 2024', total: 912, planned: 934, efficiency: 97.6 }
  ];

  const getPerformanceColor = (percentage: number) => {
    if (percentage >= 95) return 'text-green-600 bg-green-50';
    if (percentage >= 85) return 'text-yellow-600 bg-yellow-50';
    return 'text-red-600 bg-red-50';
  };

  const getUtilizationColor = (percentage: number) => {
    if (percentage >= 90) return 'bg-red-500';
    if (percentage >= 75) return 'bg-green-500';
    if (percentage >= 60) return 'bg-yellow-500';
    return 'bg-gray-500';
  };

  const currentWorkshop = selectedWorkshop === 'all' ? null : workshopData[selectedWorkshop as keyof typeof workshopData];

  return (
    <div className="space-y-8">
      {/* Фильтры */}
      <div className="bg-white rounded-lg border border-gray-200 p-6">
        <div className="flex items-center justify-between">
          <h3 className="text-lg font-semibold text-gray-900">Производственные отчеты по цехам</h3>
          <div className="flex items-center space-x-4">
            <select
              value={selectedWorkshop}
              onChange={(e) => setSelectedWorkshop(e.target.value)}
              className="px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            >
              <option value="all">Все цеха</option>
              <option value="leather">Шорный цех</option>
              <option value="shoe">Обувной цех</option>
              <option value="ottobock">Цех Оттобок</option>
            </select>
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
          </div>
        </div>
      </div>

      {selectedWorkshop === 'all' ? (
        <>
          {/* Общие показатели производства */}
          <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-6 gap-6">
            <div className="bg-white p-4 rounded-lg border border-gray-200">
              <div className="text-center">
                <div className="w-10 h-10 bg-blue-100 rounded-full mx-auto mb-2 flex items-center justify-center">
                  <i className="ri-settings-3-line text-lg text-blue-600"></i>
                </div>
                <p className="text-xs font-medium text-gray-600">Изготовлено</p>
                <p className="text-xl font-bold text-gray-900">{overallMetrics.totalProduction}</p>
                <p className="text-xs text-gray-500">изделий</p>
              </div>
            </div>

            <div className="bg-white p-4 rounded-lg border border-gray-200">
              <div className="text-center">
                <div className="w-10 h-10 bg-green-100 rounded-full mx-auto mb-2 flex items-center justify-center">
                  <i className="ri-target-line text-lg text-green-600"></i>
                </div>
                <p className="text-xs font-medium text-gray-600">План</p>
                <p className="text-xl font-bold text-gray-900">{overallMetrics.plannedProduction}</p>
                <p className="text-xs text-gray-500">изделий</p>
              </div>
            </div>

            <div className="bg-white p-4 rounded-lg border border-gray-200">
              <div className="text-center">
                <div className="w-10 h-10 bg-purple-100 rounded-full mx-auto mb-2 flex items-center justify-center">
                  <i className="ri-percent-line text-lg text-purple-600"></i>
                </div>
                <p className="text-xs font-medium text-gray-600">% выполнения</p>
                <p className="text-xl font-bold text-gray-900">{overallMetrics.completionRate}%</p>
              </div>
            </div>

            <div className="bg-white p-4 rounded-lg border border-gray-200">
              <div className="text-center">
                <div className="w-10 h-10 bg-orange-100 rounded-full mx-auto mb-2 flex items-center justify-center">
                  <i className="ri-time-line text-lg text-orange-600"></i>
                </div>
                <p className="text-xs font-medium text-gray-600">Средний срок</p>
                <p className="text-xl font-bold text-gray-900">{overallMetrics.averageLeadTime}</p>
                <p className="text-xs text-gray-500">дней</p>
              </div>
            </div>

            <div className="bg-white p-4 rounded-lg border border-gray-200">
              <div className="text-center">
                <div className="w-10 h-10 bg-red-100 rounded-full mx-auto mb-2 flex items-center justify-center">
                  <i className="ri-error-warning-line text-lg text-red-600"></i>
                </div>
                <p className="text-xs font-medium text-gray-600">Брак</p>
                <p className="text-xl font-bold text-gray-900">{overallMetrics.overallDefects}%</p>
              </div>
            </div>

            <div className="bg-white p-4 rounded-lg border border-gray-200">
              <div className="text-center">
                <div className="w-10 h-10 bg-indigo-100 rounded-full mx-auto mb-2 flex items-center justify-center">
                  <i className="ri-team-line text-lg text-indigo-600"></i>
                </div>
                <p className="text-xs font-medium text-gray-600">Эффективность</p>
                <p className="text-xl font-bold text-gray-900">{overallMetrics.staffEfficiency}%</p>
              </div>
            </div>
          </div>

          {/* Сравнительный анализ цехов */}
          <div className="bg-white rounded-lg border border-gray-200 p-6">
            <h3 className="text-lg font-semibold text-gray-900 mb-6">Сравнительный анализ производственных цехов</h3>
            
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
              {Object.entries(workshopData).map(([key, workshop]) => (
                <div key={key} className="border border-gray-200 rounded-lg p-4">
                  <div className="flex items-center space-x-3 mb-4">
                    <div className="w-10 h-10 bg-gray-100 rounded-lg flex items-center justify-center">
                      <i className={`${workshop.icon} text-xl text-gray-600`}></i>
                    </div>
                    <div>
                      <h4 className="font-semibold text-gray-900">{workshop.name}</h4>
                      <p className="text-sm text-gray-600">{workshop.staff.length} сотрудников</p>
                    </div>
                  </div>

                  <div className="space-y-3">
                    <div className="flex justify-between items-center">
                      <span className="text-sm text-gray-600">Загрузка:</span>
                      <div className="flex items-center space-x-2">
                        <div className="w-16 bg-gray-200 rounded-full h-2">
                          <div 
                            className={`h-2 rounded-full ${getUtilizationColor(workshop.utilization)}`}
                            style={{ width: `${workshop.utilization}%` }}
                          ></div>
                        </div>
                        <span className="text-sm font-medium">{workshop.utilization}%</span>
                      </div>
                    </div>

                    <div className="flex justify-between">
                      <span className="text-sm text-gray-600">Изделий:</span>
                      <span className="font-medium">{workshop.products.reduce((sum, p) => sum + p.actual, 0)}</span>
                    </div>

                    <div className="flex justify-between">
                      <span className="text-sm text-gray-600">Брак:</span>
                      <span className="font-medium text-red-600">{workshop.defects}%</span>
                    </div>

                    <div className="flex justify-between">
                      <span className="text-sm text-gray-600">Доработки:</span>
                      <span className="font-medium text-orange-600">{workshop.rework}%</span>
                    </div>
                  </div>

                  <button
                    onClick={() => setSelectedWorkshop(key)}
                    className="w-full mt-4 px-4 py-2 bg-[#2E86AB] text-white rounded-lg hover:bg-blue-600 transition-colors text-sm whitespace-nowrap"
                  >
                    Подробный отчет
                  </button>
                </div>
              ))}
            </div>
          </div>

          {/* Помесячная динамика */}
          <div className="bg-white rounded-lg border border-gray-200 p-6">
            <h3 className="text-lg font-semibold text-gray-900 mb-6">Динамика производства по месяцам</h3>
            
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead>
                  <tr className="bg-gray-50">
                    <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                      Период
                    </th>
                    <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                      Изготовлено
                    </th>
                    <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                      План
                    </th>
                    <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                      Эффективность
                    </th>
                    <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                      Тенденция
                    </th>
                  </tr>
                </thead>
                <tbody className="bg-white divide-y divide-gray-200">
                  {monthlyProduction.map((month, index) => (
                    <tr key={index} className="hover:bg-gray-50">
                      <td className="px-4 py-4 text-sm font-medium text-gray-900">
                        {month.month}
                      </td>
                      <td className="px-4 py-4 text-sm text-gray-900">
                        {month.total}
                      </td>
                      <td className="px-4 py-4 text-sm text-gray-900">
                        {month.planned}
                      </td>
                      <td className="px-4 py-4 text-sm">
                        <span className={`px-2 py-1 rounded-full text-xs font-medium ${getPerformanceColor(month.efficiency)}`}>
                          {month.efficiency}%
                        </span>
                      </td>
                      <td className="px-4 py-4 text-sm">
                        {index > 0 && (
                          <div className="flex items-center">
                            {month.efficiency > monthlyProduction[index - 1].efficiency ? (
                              <i className="ri-arrow-up-line text-green-600 mr-1"></i>
                            ) : (
                              <i className="ri-arrow-down-line text-red-600 mr-1"></i>
                            )}
                            <span className={month.efficiency > monthlyProduction[index - 1].efficiency ? 'text-green-600' : 'text-red-600'}>
                              {Math.abs(month.efficiency - monthlyProduction[index - 1].efficiency).toFixed(1)}%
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
        </>
      ) : (
        currentWorkshop && (
          <>
            {/* Детальный отчет по выбранному цеху */}
            <div className="bg-white rounded-lg border border-gray-200 p-6">
              <div className="flex items-center justify-between mb-6">
                <div className="flex items-center space-x-4">
                  <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center">
                    <i className={`${currentWorkshop.icon} text-2xl text-blue-600`}></i>
                  </div>
                  <div>
                    <h3 className="text-xl font-semibold text-gray-900">{currentWorkshop.name}</h3>
                    <p className="text-gray-600">Детальный анализ производства</p>
                  </div>
                </div>
                <button
                  onClick={() => setSelectedWorkshop('all')}
                  className="px-4 py-2 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-100 transition-colors whitespace-nowrap"
                >
                  <i className="ri-arrow-left-line mr-2"></i>
                  Назад к обзору
                </button>
              </div>

              {/* Анализ производства по изделиям */}
              <div className="mb-8">
                <h4 className="text-lg font-medium text-gray-900 mb-4">Анализ производства по типам изделий</h4>
                <div className="space-y-3">
                  {currentWorkshop.products.map((product: any, index: number) => (
                    <div key={index} className="flex items-center justify-between p-4 bg-gray-50 rounded-lg">
                      <div className="flex-1">
                        <h5 className="font-medium text-gray-900">{product.name}</h5>
                        <div className="flex items-center space-x-4 mt-1 text-sm text-gray-600">
                          <span>План: {product.planned}</span>
                          <span>Факт: {product.actual}</span>
                        </div>
                      </div>
                      <div className="text-right">
                        <span className={`px-3 py-1 rounded-full text-sm font-medium ${getPerformanceColor(product.percentage)}`}>
                          {product.percentage}%
                        </span>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Производительность сотрудников */}
              <div className="mb-8">
                <h4 className="text-lg font-medium text-gray-900 mb-4">Производительность сотрудников</h4>
                <div className="space-y-3">
                  {currentWorkshop.staff.map((employee: any, index: number) => (
                    <div key={index} className="flex items-center justify-between p-4 border border-gray-200 rounded-lg">
                      <div className="flex-1">
                        <h5 className="font-medium text-gray-900">{employee.name}</h5>
                        <p className="text-sm text-gray-600">{employee.position}</p>
                      </div>
                      <div className="flex items-center space-x-6">
                        <div className="text-center">
                          <p className="text-sm text-gray-600">Заказов</p>
                          <p className="font-bold text-gray-900">{employee.orders}</p>
                        </div>
                        <div className="text-center">
                          <p className="text-sm text-gray-600">Производительность</p>
                          <span className={`px-2 py-1 rounded-full text-xs font-medium ${getPerformanceColor(employee.productivity)}`}>
                            {employee.productivity}%
                          </span>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Расход материалов */}
              <div className="mb-8">
                <h4 className="text-lg font-medium text-gray-900 mb-4">Расход материалов в расчете на единицу продукции</h4>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                  {Object.entries(currentWorkshop.materials).map(([material, data]: [string, any]) => (
                    <div key={material} className="bg-gray-50 p-4 rounded-lg">
                      <div className="text-center">
                        <h5 className="font-medium text-gray-900 capitalize mb-2">{material === 'leather' ? 'Кожа' : material === 'plastic' ? 'Пластик' : material === 'metal' ? 'Металл' : material === 'sole' ? 'Подошва' : material === 'accessories' ? 'Фурнитура' : material === 'components' ? 'Компоненты' : material === 'electronics' ? 'Электроника' : 'Карбон'}</h5>
                        <div className="space-y-2 text-sm">
                          <div className="flex justify-between">
                            <span className="text-gray-600">План:</span>
                            <span className="font-medium">{data.planned} кг</span>
                          </div>
                          <div className="flex justify-between">
                            <span className="text-gray-600">Факт:</span>
                            <span className="font-medium">{data.used} кг</span>
                          </div>
                          <div className="flex justify-between">
                            <span className="text-gray-600">Эффективность:</span>
                            <span className={`font-medium ${data.efficiency >= 97 ? 'text-green-600' : data.efficiency >= 95 ? 'text-yellow-600' : 'text-red-600'}`}>
                              {data.efficiency}%
                            </span>
                          </div>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Показатели качества */}
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                <div className="bg-red-50 p-6 rounded-lg text-center">
                  <div className="w-12 h-12 bg-red-100 rounded-full mx-auto mb-3 flex items-center justify-center">
                    <i className="ri-error-warning-line text-2xl text-red-600"></i>
                  </div>
                  <h5 className="font-medium text-red-900 mb-2">Процент брака</h5>
                  <p className="text-2xl font-bold text-red-900">{currentWorkshop.defects}%</p>
                  <p className="text-sm text-red-700 mt-1">От общего объема</p>
                </div>

                <div className="bg-orange-50 p-6 rounded-lg text-center">
                  <div className="w-12 h-12 bg-orange-100 rounded-full mx-auto mb-3 flex items-center justify-center">
                    <i className="ri-refresh-line text-2xl text-orange-600"></i>
                  </div>
                  <h5 className="font-medium text-orange-900 mb-2">Доработки</h5>
                  <p className="text-2xl font-bold text-orange-900">{currentWorkshop.rework}%</p>
                  <p className="text-sm text-orange-700 mt-1">Требуют доработки</p>
                </div>

                <div className="bg-blue-50 p-6 rounded-lg text-center">
                  <div className="w-12 h-12 bg-blue-100 rounded-full mx-auto mb-3 flex items-center justify-center">
                    <i className="ri-gauge-line text-2xl text-blue-600"></i>
                  </div>
                  <h5 className="font-medium text-blue-900 mb-2">Загрузка оборудования</h5>
                  <p className="text-2xl font-bold text-blue-900">{currentWorkshop.utilization}%</p>
                  <p className="text-sm text-blue-700 mt-1">Коэффициент загрузки</p>
                </div>
              </div>
            </div>
          </>
        )
      )}

      {/* Экспорт отчетов */}
      <div className="bg-gray-50 rounded-lg border border-gray-200 p-6">
        <div className="flex items-center justify-between">
          <div>
            <h3 className="text-lg font-semibold text-gray-900">Экспорт производственных отчетов</h3>
            <p className="text-sm text-gray-600 mt-1">Детальная статистика по всем производственным показателям</p>
          </div>
          <div className="flex space-x-3">
            <button className="px-4 py-2 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-100 transition-colors whitespace-nowrap">
              <i className="ri-file-excel-line mr-2"></i>
              Экспорт в Excel
            </button>
            <button className="px-4 py-2 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-100 transition-colors whitespace-nowrap">
              <i className="ri-bar-chart-line mr-2"></i>
              Создать диаграммы
            </button>
            <button className="px-4 py-2 bg-[#2E86AB] text-white rounded-lg hover:bg-blue-600 transition-colors whitespace-nowrap">
              <i className="ri-send-plane-line mr-2"></i>
              Отправить руководству
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}