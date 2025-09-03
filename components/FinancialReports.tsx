'use client';

import { useState } from 'react';

export default function FinancialReports() {
  const [selectedPeriod, setSelectedPeriod] = useState('current_month');
  const [selectedCategory, setSelectedCategory] = useState('all');

  const financialData = {
    totalRevenue: 8750000,
    totalExpenses: 6420000,
    profit: 2330000,
    profitMargin: 26.6,
    avgProductCost: 7580,
    revenueGrowth: 12.8
  };

  const serviceTypes = [
    {
      category: 'Протезы нижних конечностей',
      paidServices: { count: 45, revenue: 2250000, avgPrice: 50000 },
      freeServices: { count: 78, cost: 3900000, avgCost: 50000 },
      profitability: 28.5
    },
    {
      category: 'Протезы верхних конечностей',
      paidServices: { count: 28, revenue: 1680000, avgPrice: 60000 },
      freeServices: { count: 42, cost: 2520000, avgCost: 60000 },
      profitability: 25.2
    },
    {
      category: 'Ортопедическая обувь',
      paidServices: { count: 156, revenue: 2340000, avgPrice: 15000 },
      freeServices: { count: 89, cost: 1335000, avgCost: 15000 },
      profitability: 32.1
    },
    {
      category: 'Изделия Оттобок',
      paidServices: { count: 12, revenue: 1800000, avgPrice: 150000 },
      freeServices: { count: 8, cost: 1200000, avgCost: 150000 },
      profitability: 18.7
    },
    {
      category: 'Ремонтные работы',
      paidServices: { count: 89, revenue: 680000, avgPrice: 7640 },
      freeServices: { count: 134, cost: 1024000, avgCost: 7640 },
      profitability: 45.3
    }
  ];

  const monthlyFinancials = [
    { month: 'Янв 2025', revenue: 875000, expenses: 642000, profit: 233000, margin: 26.6 },
    { month: 'Дек 2024', revenue: 934000, expenses: 678000, profit: 256000, margin: 27.4 },
    { month: 'Ноя 2024', revenue: 823000, experiences: 612000, profit: 211000, margin: 25.6 },
    { month: 'Окт 2024', revenue: 897000, expenses: 665000, profit: 232000, margin: 25.9 },
    { month: 'Сен 2024', revenue: 756000, expenses: 589000, profit: 167000, margin: 22.1 },
    { month: 'Авг 2024', revenue: 812000, expenses: 598000, profit: 214000, margin: 26.4 }
  ];

  const costStructure = [
    { category: 'Материалы и комплектующие', amount: 2850000, percentage: 44.4 },
    { category: 'Заработная плата', amount: 2240000, percentage: 34.9 },
    { category: 'Оборудование и амортизация', amount: 680000, percentage: 10.6 },
    { category: 'Коммунальные услуги', amount: 417000, percentage: 6.5 },
    { category: 'Прочие расходы', amount: 233000, percentage: 3.6 }
  ];

  const budgetExecution = [
    { item: 'Бюджетное финансирование', planned: 12500000, actual: 11850000, percentage: 94.8 },
    { item: 'Доходы от платных услуг', planned: 8200000, actual: 8750000, percentage: 106.7 },
    { item: 'Материальные затраты', planned: 3100000, actual: 2850000, percentage: 91.9 },
    { item: 'Фонд оплаты труда', planned: 2400000, actual: 2240000, percentage: 93.3 },
    { item: 'Амортизация', planned: 720000, actual: 680000, percentage: 94.4 }
  ];

  const getProfitabilityColor = (profitability: number) => {
    if (profitability >= 30) return 'text-green-600 bg-green-50';
    if (profitability >= 20) return 'text-yellow-600 bg-yellow-50';
    return 'text-red-600 bg-red-50';
  };

  const getBudgetColor = (percentage: number) => {
    if (percentage >= 95 && percentage <= 105) return 'text-green-600 bg-green-50';
    if (percentage >= 90 && percentage <= 110) return 'text-yellow-600 bg-yellow-50';
    return 'text-red-600 bg-red-50';
  };

  return (
    <div className="space-y-8">
      {/* Фильтры */}
      <div className="bg-white rounded-lg border border-gray-200 p-6">
        <div className="flex items-center justify-between">
          <h3 className="text-lg font-semibold text-gray-900">Финансовые отчеты Кыргызской Республики</h3>
          <div className="flex items-center space-x-4">
            <select
              value={selectedCategory}
              onChange={(e) => setSelectedCategory(e.target.value)}
              className="px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            >
              <option value="all">Все категории услуг</option>
              <option value="prosthesis">Протезирование</option>
              <option value="shoes">Ортопедическая обувь</option>
              <option value="ottobock">Изделия Оттобок</option>
              <option value="repair">Ремонтные работы</option>
            </select>
            <select
              value={selectedPeriod}
              onChange={(e) => setSelectedPeriod(e.target.value)}
              className="px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            >
              <option value="current_month">Текущий месяц</option>
              <option value="quarter">Квартал</option>
              <option value="year">Год</option>
              <option value="custom">Произвольный период</option>
            </select>
          </div>
        </div>
      </div>

      {/* Основные финансовые показатели */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <div className="bg-white p-6 rounded-lg border border-gray-200">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-gray-600">Общая выручка</p>
              <p className="text-2xl font-bold text-gray-900">{financialData.totalRevenue.toLocaleString()} сом</p>
              <p className="text-sm text-green-600 mt-1">
                <i className="ri-arrow-up-line mr-1"></i>
                +{financialData.revenueGrowth}% к прошлому году
              </p>
            </div>
            <div className="w-12 h-12 bg-green-100 rounded-lg flex items-center justify-center">
              <i className="ri-money-dollar-circle-line text-2xl text-green-600"></i>
            </div>
          </div>
        </div>

        <div className="bg-white p-6 rounded-lg border border-gray-200">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-gray-600">Общие затраты</p>
              <p className="text-2xl font-bold text-gray-900">{financialData.totalExpenses.toLocaleString()} сом</p>
              <p className="text-sm text-gray-600 mt-1">
                {((financialData.totalExpenses / financialData.totalRevenue) * 100).toFixed(1)}% от выручки
              </p>
            </div>
            <div className="w-12 h-12 bg-red-100 rounded-lg flex items-center justify-center">
              <i className="ri-wallet-3-line text-2xl text-red-600"></i>
            </div>
          </div>
        </div>

        <div className="bg-white p-6 rounded-lg border border-gray-200">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-gray-600">Прибыль</p>
              <p className="text-2xl font-bold text-gray-900">{financialData.profit.toLocaleString()} сом</p>
              <p className="text-sm text-blue-600 mt-1">
                Рентабельность {financialData.profitMargin}%
              </p>
            </div>
            <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center">
              <i className="ri-line-chart-line text-2xl text-blue-600"></i>
            </div>
          </div>
        </div>

        <div className="bg-white p-6 rounded-lg border border-gray-200">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-gray-600">Себестоимость единицы</p>
              <p className="text-2xl font-bold text-gray-900">{financialData.avgProductCost.toLocaleString()} сом</p>
              <p className="text-sm text-gray-600 mt-1">
                Средняя по всем изделиям
              </p>
            </div>
            <div className="w-12 h-12 bg-purple-100 rounded-lg flex items-center justify-center">
              <i className="ri-calculator-line text-2xl text-purple-600"></i>
            </div>
          </div>
        </div>
      </div>

      {/* Соотношение платных и бесплатных услуг */}
      <div className="bg-white rounded-lg border border-gray-200 p-6">
        <h3 className="text-lg font-semibold text-gray-900 mb-6">Соотношение платных и бесплатных услуг</h3>
        
        <div className="space-y-6">
          {serviceTypes.map((service, index) => (
            <div key={index} className="border border-gray-200 rounded-lg p-4">
              <div className="flex items-center justify-between mb-4">
                <h4 className="font-medium text-gray-900">{service.category}</h4>
                <span className={`px-3 py-1 rounded-full text-sm font-medium ${getProfitabilityColor(service.profitability)}`}>
                  Рентабельность {service.profitability}%
                </span>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                <div className="bg-green-50 p-4 rounded-lg">
                  <h5 className="font-medium text-green-900 mb-2">Платные услуги</h5>
                  <div className="space-y-1 text-sm">
                    <div className="flex justify-between">
                      <span className="text-green-700">Количество:</span>
                      <span className="font-medium text-green-900">{service.paidServices.count} шт</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-green-700">Выручка:</span>
                      <span className="font-medium text-green-900">{service.paidServices.revenue.toLocaleString()} сом</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-green-700">Средняя цена:</span>
                      <span className="font-medium text-green-900">{service.paidServices.avgPrice.toLocaleString()} сом</span>
                    </div>
                  </div>
                </div>

                <div className="bg-blue-50 p-4 rounded-lg">
                  <h5 className="font-medium text-blue-900 mb-2">Бесплатные услуги</h5>
                  <div className="space-y-1 text-sm">
                    <div className="flex justify-between">
                      <span className="text-blue-700">Количество:</span>
                      <span className="font-medium text-blue-900">{service.freeServices.count} шт</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-blue-700">Затраты:</span>
                      <span className="font-medium text-blue-900">{service.freeServices.cost.toLocaleString()} сом</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-blue-700">Средняя себестоимость:</span>
                      <span className="font-medium text-blue-900">{service.freeServices.avgCost.toLocaleString()} сом</span>
                    </div>
                  </div>
                </div>

                <div className="bg-gray-50 p-4 rounded-lg">
                  <h5 className="font-medium text-gray-900 mb-2">Итого</h5>
                  <div className="space-y-1 text-sm">
                    <div className="flex justify-between">
                      <span className="text-gray-700">Всего изделий:</span>
                      <span className="font-medium text-gray-900">{service.paidServices.count + service.freeServices.count} шт</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-gray-700">Доля платных:</span>
                      <span className="font-medium text-gray-900">
                        {((service.paidServices.count / (service.paidServices.count + service.freeServices.count)) * 100).toFixed(1)}%
                      </span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-gray-700">Общий объем:</span>
                      <span className="font-medium text-gray-900">
                        {(service.paidServices.revenue + service.freeServices.cost).toLocaleString()} сом
                      </span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Структура затрат */}
      <div className="bg-white rounded-lg border border-gray-200 p-6">
        <h3 className="text-lg font-semibold text-gray-900 mb-6">Структура затрат на материалы по видам заказов</h3>
        
        <div className="space-y-4">
          {costStructure.map((cost, index) => (
            <div key={index} className="flex items-center justify-between p-4 bg-gray-50 rounded-lg">
              <div className="flex-1">
                <h4 className="font-medium text-gray-900">{cost.category}</h4>
                <div className="w-full bg-gray-200 rounded-full h-3 mt-2">
                  <div 
                    className="bg-blue-500 h-3 rounded-full" 
                    style={{ width: `${cost.percentage}%` }}
                  ></div>
                </div>
              </div>
              <div className="text-right ml-6">
                <p className="text-lg font-bold text-gray-900">{cost.amount.toLocaleString()} сом</p>
                <p className="text-sm text-gray-600">{cost.percentage}%</p>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Исполнение бюджета */}
      <div className="bg-white rounded-lg border border-gray-200 p-6">
        <h3 className="text-lg font-semibold text-gray-900 mb-6">Соотношение бюджетного финансирования и коммерческих услуг</h3>
        
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="bg-gray-50">
                <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Статья бюджета
                </th>
                <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  План (сом)
                </th>
                <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Факт (сом)
                </th>
                <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Исполнение
                </th>
                <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Отклонение
                </th>
              </tr>
            </thead>
            <tbody className="bg-white divide-y divide-gray-200">
              {budgetExecution.map((budget, index) => (
                <tr key={index} className="hover:bg-gray-50">
                  <td className="px-4 py-4 font-medium text-gray-900">
                    {budget.item}
                  </td>
                  <td className="px-4 py-4 text-gray-900">
                    {budget.planned.toLocaleString()}
                  </td>
                  <td className="px-4 py-4 text-gray-900">
                    {budget.actual.toLocaleString()}
                  </td>
                  <td className="px-4 py-4">
                    <span className={`px-2 py-1 rounded-full text-xs font-medium ${getBudgetColor(budget.percentage)}`}>
                      {budget.percentage}%
                    </span>
                  </td>
                  <td className="px-4 py-4">
                    <span className={budget.actual > budget.planned ? 'text-red-600' : 'text-green-600'}>
                      {budget.actual > budget.planned ? '+' : ''}{(budget.actual - budget.planned).toLocaleString()} сом
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Помесячная динамика */}
      <div className="bg-white rounded-lg border border-gray-200 p-6">
        <h3 className="text-lg font-semibold text-gray-900 mb-6">Динамика доходов от платных услуг по периодам</h3>
        
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="bg-gray-50">
                <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Период
                </th>
                <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Выручка
                </th>
                <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Расходы
                </th>
                <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Прибыль
                </th>
                <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Рентабельность
                </th>
                <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Динамика
                </th>
              </tr>
            </thead>
            <tbody className="bg-white divide-y divide-gray-200">
              {monthlyFinancials.map((month, index) => (
                <tr key={index} className="hover:bg-gray-50">
                  <td className="px-4 py-4 font-medium text-gray-900">
                    {month.month}
                  </td>
                  <td className="px-4 py-4 text-gray-900">
                    {month.revenue.toLocaleString()} сом
                  </td>
                  <td className="px-4 py-4 text-gray-900">
                    {month.expenses?.toLocaleString() || '0'} сом
                  </td>
                  <td className="px-4 py-4 text-gray-900">
                    {month.profit.toLocaleString()} сом
                  </td>
                  <td className="px-4 py-4">
                    <span className={`px-2 py-1 rounded-full text-xs font-medium ${getProfitabilityColor(month.margin)}`}>
                      {month.margin}%
                    </span>
                  </td>
                  <td className="px-4 py-4">
                    {index > 0 && (
                      <div className="flex items-center">
                        {month.margin > monthlyFinancials[index - 1].margin ? (
                          <i className="ri-arrow-up-line text-green-600 mr-1"></i>
                        ) : (
                          <i className="ri-arrow-down-line text-red-600 mr-1"></i>
                        )}
                        <span className={month.margin > monthlyFinancials[index - 1].margin ? 'text-green-600' : 'text-red-600'}>
                          {Math.abs(month.margin - monthlyFinancials[index - 1].margin).toFixed(1)}%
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

      {/* Экспорт финансовых отчетов */}
      <div className="bg-gray-50 rounded-lg border border-gray-200 p-6">
        <div className="flex items-center justify-between">
          <div>
            <h3 className="text-lg font-semibold text-gray-900">Экспорт финансовых отчетов</h3>
            <p className="text-sm text-gray-600 mt-1">Детальная финансовая отчетность для внешних органов</p>
          </div>
          <div className="flex space-x-3">
            <button className="px-4 py-2 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-100 transition-colors whitespace-nowrap">
              <i className="ri-file-excel-line mr-2"></i>
              Финансовый отчет Excel
            </button>
            <button className="px-4 py-2 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-100 transition-colors whitespace-nowrap">
              <i className="ri-pie-chart-line mr-2"></i>
              Создать диаграммы
            </button>
            <button className="px-4 py-2 bg-[#2E86AB] text-white rounded-lg hover:bg-blue-600 transition-colors whitespace-nowrap">
              <i className="ri-send-plane-line mr-2"></i>
              Отправить в Минфин КР
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}