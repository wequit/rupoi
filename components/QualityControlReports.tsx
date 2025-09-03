
'use client';

import { useState } from 'react';

export default function QualityControlReports() {
  const [selectedPeriod, setSelectedPeriod] = useState('current_month');
  const [selectedWorkshop, setSelectedWorkshop] = useState('all');

  const kpiMetrics = {
    deadlineCompliance: {
      onTime: 142,
      delayed: 18,
      percentage: 88.7,
      avgDelayDays: 3.2
    },
    fittingSessions: {
      averagePerProduct: 2.4,
      firstTimeAcceptance: 67.8,
      maxSessions: 5,
      minSessions: 1
    },
    storageTime: {
      averageDays: 12.5,
      over30Days: 8,
      over60Days: 3,
      promptCollection: 91.2
    },
    returnRate: {
      totalReturns: 7,
      percentage: 4.4,
      mainReasons: [
        { reason: 'Дискомфорт при ношении', count: 3, percentage: 42.9 },
        { reason: 'Неточность размеров', count: 2, percentage: 28.6 },
        { reason: 'Косметические дефекты', count: 1, percentage: 14.3 },
        { reason: 'Техническая неисправность', count: 1, percentage: 14.3 }
      ]
    }
  };

  const workshopQuality = [
    {
      name: 'Шорный цех',
      icon: 'ri-walk-line',
      metrics: {
        deadlineCompliance: 89.2,
        avgFittings: 2.8,
        firstTimeAcceptance: 64.3,
        returnRate: 5.2,
        avgDelay: 2.8,
        qualityScore: 87.5
      },
      recentIssues: [
        { type: 'Дискомфорт', count: 2, trend: 'down' },
        { type: 'Размеры', count: 1, trend: 'stable' },
        { type: 'Косметика', count: 1, trend: 'down' }
      ]
    },
    {
      name: 'Обувной цех',
      icon: 'ri-t-shirt-line',
      metrics: {
        deadlineCompliance: 92.1,
        avgFittings: 2.1,
        firstTimeAcceptance: 73.4,
        returnRate: 3.1,
        avgDelay: 2.5,
        qualityScore: 91.2
      },
      recentIssues: [
        { type: 'Дискомфорт', count: 1, trend: 'stable' },
        { type: 'Размеры', count: 1, trend: 'down' },
        { type: 'Материал', count: 0, trend: 'stable' }
      ]
    },
    {
      name: 'Цех Оттобок',
      icon: 'ri-cpu-line',
      metrics: {
        deadlineCompliance: 84.2,
        avgFittings: 3.2,
        firstTimeAcceptance: 58.9,
        returnRate: 7.8,
        avgDelay: 4.1,
        qualityScore: 82.3
      },
      recentIssues: [
        { type: 'Настройка', count: 2, trend: 'up' },
        { type: 'Дискомфорт', count: 1, trend: 'stable' },
        { type: 'Техническая', count: 1, trend: 'down' }
      ]
    }
  ];

  const detailedOverdues = [
    {
      orderNumber: 'ЗП-2024-0089',
      patientName: 'Асанов Нурбек Т.',
      productType: 'Протез голени',
      plannedDate: '2025-01-10',
      currentDate: '2025-01-15',
      delayDays: 5,
      workshop: 'Шорный цех',
      reason: 'Ожидание материалов',
      status: 'in_progress'
    },
    {
      orderNumber: 'ЗО-2024-0156',
      patientName: 'Султанова Айжамал Б.',
      productType: 'Ортопедическая обувь',
      plannedDate: '2025-01-12',
      currentDate: '2025-01-15',
      delayDays: 3,
      workshop: 'Обувной цех',
      reason: 'Доработка после примерки',
      status: 'fitting'
    },
    {
      orderNumber: 'ЗОТ-2024-0034',
      patientName: 'Маматов Эрлан С.',
      productType: 'Коленный модуль C-Leg',
      plannedDate: '2025-01-08',
      currentDate: '2025-01-15',
      delayDays: 7,
      workshop: 'Цех Оттобок',
      reason: 'Настройка электроники',
      status: 'technical'
    }
  ];

  const qualityTrends = [
    { month: 'Янв 2025', compliance: 88.7, returns: 4.4, avgFittings: 2.4 },
    { month: 'Дек 2024', compliance: 91.2, returns: 3.8, avgFittings: 2.2 },
    { month: 'Ноя 2024', compliance: 89.5, returns: 4.1, avgFittings: 2.3 },
    { month: 'Окт 2024', compliance: 92.8, returns: 3.2, avgFittings: 2.1 },
    { month: 'Сен 2024', compliance: 90.3, returns: 3.9, avgFittings: 2.2 },
    { month: 'Авг 2024', compliance: 93.1, returns: 2.8, avgFittings: 2.0 }
  ];

  const getQualityColor = (score: number) => {
    if (score >= 90) return 'text-green-600 bg-green-50';
    if (score >= 80) return 'text-yellow-600 bg-yellow-50';
    return 'text-red-600 bg-red-50';
  };

  const getDelayColor = (days: number) => {
    if (days <= 2) return 'text-green-600 bg-green-50';
    if (days <= 5) return 'text-yellow-600 bg-yellow-50';
    return 'text-red-600 bg-red-50';
  };

  const getTrendIcon = (trend: string) => {
    switch (trend) {
      case 'up': return 'ri-arrow-up-line text-red-600';
      case 'down': return 'ri-arrow-down-line text-green-600';
      default: return 'ri-subtract-line text-gray-600';
    }
  };

  return (
    <div className="space-y-8">
      {/* Фильтры */}
      <div className="bg-white rounded-lg border border-gray-200 p-6">
        <div className="flex items-center justify-between">
          <h3 className="text-lg font-semibold text-gray-900">Контроль сроков и показателей качества</h3>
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

      {/* KPI показатели */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <div className="bg-white p-6 rounded-lg border border-gray-200">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-gray-600">Соблюдение сроков</p>
              <p className="text-2xl font-bold text-gray-900">{kpiMetrics.deadlineCompliance.percentage}%</p>
              <p className="text-sm text-gray-600 mt-1">
                {kpiMetrics.deadlineCompliance.onTime} из {kpiMetrics.deadlineCompliance.onTime + kpiMetrics.deadlineCompliance.delayed}
              </p>
            </div>
            <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center">
              <i className="ri-time-line text-2xl text-blue-600"></i>
            </div>
          </div>
        </div>

        <div className="bg-white p-6 rounded-lg border border-gray-200">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-gray-600">Среднее примерок</p>
              <p className="text-2xl font-bold text-gray-900">{kpiMetrics.fittingSessions.averagePerProduct}</p>
              <p className="text-sm text-gray-600 mt-1">
                На одно изделие
              </p>
            </div>
            <div className="w-12 h-12 bg-green-100 rounded-lg flex items-center justify-center">
              <i className="ri-user-settings-line text-2xl text-green-600"></i>
            </div>
          </div>
        </div>

        <div className="bg-white p-6 rounded-lg border border-gray-200">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-gray-600">Принято с 1-й примерки</p>
              <p className="text-2xl font-bold text-gray-900">{kpiMetrics.fittingSessions.firstTimeAcceptance}%</p>
              <p className="text-sm text-green-600 mt-1">
                <i className="ri-thumb-up-line mr-1"></i>
                Высокое качество
              </p>
            </div>
            <div className="w-12 h-12 bg-purple-100 rounded-lg flex items-center justify-center">
              <i className="ri-check-double-line text-2xl text-purple-600"></i>
            </div>
          </div>
        </div>

        <div className="bg-white p-6 rounded-lg border border-gray-200">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-gray-600">Процент возвратов</p>
              <p className="text-2xl font-bold text-gray-900">{kpiMetrics.returnRate.percentage}%</p>
              <p className="text-sm text-gray-600 mt-1">
                {kpiMetrics.returnRate.totalReturns} изделий
              </p>
            </div>
            <div className="w-12 h-12 bg-orange-100 rounded-lg flex items-center justify-center">
              <i className="ri-arrow-go-back-line text-2xl text-orange-600"></i>
            </div>
          </div>
        </div>
      </div>

      {/* Показатели качества по цехам */}
      <div className="bg-white rounded-lg border border-gray-200 p-6">
        <h3 className="text-lg font-semibold text-gray-900 mb-6">Показатели качества по производственным цехам</h3>
        
        <div className="space-y-6">
          {workshopQuality.map((workshop, index) => (
            <div key={index} className="border border-gray-200 rounded-lg p-6">
              <div className="flex items-center justify-between mb-6">
                <div className="flex items-center space-x-3">
                  <div className="w-12 h-12 bg-gray-100 rounded-lg flex items-center justify-center">
                    <i className={`${workshop.icon} text-2xl text-gray-600`}></i>
                  </div>
                  <div>
                    <h4 className="font-semibold text-gray-900">{workshop.name}</h4>
                    <p className="text-sm text-gray-600">Общий балл качества</p>
                  </div>
                </div>
                <div className="text-right">
                  <span className={`px-3 py-1 rounded-full text-lg font-bold ${getQualityColor(workshop.metrics.qualityScore)}`}>
                    {workshop.metrics.qualityScore}
                  </span>
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                {/* Основные метрики */}
                <div className="space-y-4">
                  <h5 className="font-medium text-gray-900">Основные показатели</h5>
                  
                  <div className="space-y-3">
                    <div className="flex justify-between">
                      <span className="text-sm text-gray-600">Соблюдение сроков:</span>
                      <span className={`text-sm font-medium px-2 py-1 rounded ${getQualityColor(workshop.metrics.deadlineCompliance)}`}>
                        {workshop.metrics.deadlineCompliance}%
                      </span>
                    </div>
                    
                    <div className="flex justify-between">
                      <span className="text-sm text-gray-600">Среднее примерок:</span>
                      <span className="text-sm font-medium text-gray-900">
                        {workshop.metrics.avgFittings}
                      </span>
                    </div>
                    
                    <div className="flex justify-between">
                      <span className="text-sm text-gray-600">С первой примерки:</span>
                      <span className={`text-sm font-medium px-2 py-1 rounded ${getQualityColor(workshop.metrics.firstTimeAcceptance)}`}>
                        {workshop.metrics.firstTimeAcceptance}%
                      </span>
                    </div>
                    
                    <div className="flex justify-between">
                      <span className="text-sm text-gray-600">Процент возвратов:</span>
                      <span className={`text-sm font-medium px-2 py-1 rounded ${workshop.metrics.returnRate <= 5 ? 'text-green-600 bg-green-50' : 'text-red-600 bg-red-50'}`}>
                        {workshop.metrics.returnRate}%
                      </span>
                    </div>
                    
                    <div className="flex justify-between">
                      <span className="text-sm text-gray-600">Средняя просрочка:</span>
                      <span className={`text-sm font-medium px-2 py-1 rounded ${getDelayColor(workshop.metrics.avgDelay)}`}>
                        {workshop.metrics.avgDelay} дн.
                      </span>
                    </div>
                  </div>
                </div>

                {/* Недавние проблемы */}
                <div className="space-y-4">
                  <h5 className="font-medium text-gray-900">Типы проблем</h5>
                  
                  <div className="space-y-3">
                    {workshop.recentIssues.map((issue, idx) => (
                      <div key={idx} className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                        <div className="flex items-center space-x-2">
                          <span className="text-sm font-medium text-gray-900">{issue.type}</span>
                        </div>
                        <div className="flex items-center space-x-2">
                          <span className="text-sm font-bold text-gray-900">{issue.count}</span>
                          <i className={`text-sm ${getTrendIcon(issue.trend)}`}></i>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

                {/* График качества */}
                <div className="space-y-4">
                  <h5 className="font-medium text-gray-900">Динамика качества</h5>
                  
                  <div className="space-y-2">
                    <div className="text-xs text-gray-600">Балл качества по месяцам</div>
                    <div className="flex items-end space-x-1 h-20">
                      {[85, 87, 89, 88, 91, workshop.metrics.qualityScore].map((score, idx) => (
                        <div
                          key={idx}
                          className="flex-1 bg-blue-200 rounded-t"
                          style={{ height: `${(score / 100) * 80}px` }}
                          title={`${score}%`}
                        ></div>
                      ))}
                    </div>
                    <div className="flex justify-between text-xs text-gray-500">
                      <span>Авг</span>
                      <span>Сен</span>
                      <span>Окт</span>
                      <span>Ноя</span>
                      <span>Дек</span>
                      <span>Янв</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Детализация просрочек */}
      <div className="bg-white rounded-lg border border-gray-200 p-6">
        <h3 className="text-lg font-semibold text-gray-900 mb-6">Анализ просрочек по дням</h3>
        
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="bg-gray-50">
                <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Заказ
                </th>
                <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Пациент
                </th>
                <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Изделие
                </th>
                <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Цех
                </th>
                <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Просрочка
                </th>
                <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Причина
                </th>
                <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Статус
                </th>
              </tr>
            </thead>
            <tbody className="bg-white divide-y divide-gray-200">
              {detailedOverdues.map((item, index) => (
                <tr key={index} className="hover:bg-gray-50">
                  <td className="px-4 py-4">
                    <div className="font-mono text-sm font-medium text-gray-900">
                      {item.orderNumber}
                    </div>
                    <div className="text-xs text-gray-500">
                      План: {item.plannedDate}
                    </div>
                  </td>
                  
                  <td className="px-4 py-4">
                    <div className="text-sm font-medium text-gray-900">
                      {item.patientName}
                    </div>
                  </td>
                  
                  <td className="px-4 py-4">
                    <div className="text-sm text-gray-900">
                      {item.productType}
                    </div>
                  </td>
                  
                  <td className="px-4 py-4">
                    <div className="text-sm text-gray-900">
                      {item.workshop}
                    </div>
                  </td>
                  
                  <td className="px-4 py-4">
                    <span className={`inline-flex px-2 py-1 text-xs font-medium rounded-full ${getDelayColor(item.delayDays)}`}>
                      {item.delayDays} дней
                    </span>
                  </td>
                  
                  <td className="px-4 py-4">
                    <div className="text-sm text-gray-900">
                      {item.reason}
                    </div>
                  </td>
                  
                  <td className="px-4 py-4">
                    <span className={`inline-flex px-2 py-1 text-xs font-medium rounded-full ${
                      item.status === 'in_progress' ? 'bg-blue-100 text-blue-800' :
                      item.status === 'fitting' ? 'bg-orange-100 text-orange-800' :
                      'bg-purple-100 text-purple-800'
                    }`}>
                      {item.status === 'in_progress' ? 'В работе' :
                       item.status === 'fitting' ? 'Примерка' : 'Настройка'}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Динамика показателей качества */}
      <div className="bg-white rounded-lg border border-gray-200 p-6">
        <h3 className="text-lg font-semibold text-gray-900 mb-6">Динамика показателей качества</h3>
        
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="bg-gray-50">
                <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Период
                </th>
                <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Соблюдение сроков
                </th>
                <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Процент возвратов
                </th>
                <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Среднее примерок
                </th>
                <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Тенденция
                </th>
              </tr>
            </thead>
            <tbody className="bg-white divide-y divide-gray-200">
              {qualityTrends.map((trend, index) => (
                <tr key={index} className="hover:bg-gray-50">
                  <td className="px-4 py-4 text-sm font-medium text-gray-900">
                    {trend.month}
                  </td>
                  <td className="px-4 py-4 text-sm">
                    <span className={`px-2 py-1 rounded-full text-xs font-medium ${getQualityColor(trend.compliance)}`}>
                      {trend.compliance}%
                    </span>
                  </td>
                  <td className="px-4 py-4 text-sm">
                    <span className={`px-2 py-1 rounded-full text-xs font-medium ${trend.returns <= 3 ? 'text-green-600 bg-green-50' : 'text-orange-600 bg-orange-50'}`}>
                      {trend.returns}%
                    </span>
                  </td>
                  <td className="px-4 py-4 text-sm text-gray-900">
                    {trend.avgFittings}
                  </td>
                  <td className="px-4 py-4 text-sm">
                    {index > 0 && (
                      <div className="flex items-center">
                        {trend.compliance > qualityTrends[index - 1].compliance ? (
                          <i className="ri-arrow-up-line text-green-600 mr-1"></i>
                        ) : trend.compliance < qualityTrends[index - 1].compliance ? (
                          <i className="ri-arrow-down-line text-red-600 mr-1"></i>
                        ) : (
                          <i className="ri-subtract-line text-gray-600 mr-1"></i>
                        )}
                      </div>
                    )}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Анализ причин возвратов */}
      <div className="bg-white rounded-lg border border-gray-200 p-6">
        <h3 className="text-lg font-semibold text-gray-900 mb-6">Анализ причин возвратов изделий</h3>
        
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          <div className="space-y-4">
            {kpiMetrics.returnRate.mainReasons.map((reason, index) => (
              <div key={index} className="flex items-center justify-between p-4 bg-gray-50 rounded-lg">
                <div className="flex-1">
                  <h4 className="font-medium text-gray-900">{reason.reason}</h4>
                  <p className="text-sm text-gray-600">{reason.percentage}% от всех возвратов</p>
                </div>
                <div className="text-right">
                  <p className="text-lg font-bold text-gray-900">{reason.count}</p>
                  <p className="text-xs text-gray-500">случаев</p>
                </div>
              </div>
            ))}
          </div>

          <div>
            <div className="bg-blue-50 p-4 rounded-lg mb-4">
              <h4 className="font-medium text-blue-900 mb-2">Рекомендации по улучшению</h4>
              <div className="space-y-2 text-sm text-blue-800">
                <p>• Увеличить время на первичную примерку для сложных изделий</p>
                <p>• Внедрить дополнительную проверку размеров перед сдачей</p>
                <p>• Проводить обучение пациентов правильному использованию</p>
                <p>• Усилить контроль качества косметической отделки</p>
              </div>
            </div>

            <div className="bg-green-50 p-4 rounded-lg">
              <h4 className="font-medium text-green-900 mb-2">Достижения</h4>
              <div className="space-y-2 text-sm text-green-800">
                <p>• Снижение возвратов на 15% по сравнению с прошлым годом</p>
                <p>• Улучшение качества примерок в обувном цехе</p>
                <p>• Внедрение системы предварительной настройки Оттобок</p>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Экспорт отчетов */}
      <div className="bg-gray-50 rounded-lg border border-gray-200 p-6">
        <div className="flex items-center justify-between">
          <div>
            <h3 className="text-lg font-semibold text-gray-900">Экспорт отчетов качества</h3>
            <p className="text-sm text-gray-600 mt-1">Детальный анализ KPI и показателей качества</p>
          </div>
          <div className="flex space-x-3">
            <button className="px-4 py-2 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-100 transition-colors whitespace-nowrap">
              <i className="ri-file-excel-line mr-2"></i>
              Детализация Excel
            </button>
            <button className="px-4 py-2 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-100 transition-colors whitespace-nowrap">
              <i className="ri-bar-chart-box-line mr-2"></i>
              График качества
            </button>
            <button className="px-4 py-2 bg-[#2E86AB] text-white rounded-lg hover:bg-blue-600 transition-colors whitespace-nowrap">
              <i className="ri-share-forward-line mr-2"></i>
              Отправить руководству
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
