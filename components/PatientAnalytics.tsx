'use client';

import { useState } from 'react';

export default function PatientAnalytics() {
  const [selectedPeriod, setSelectedPeriod] = useState('2025');
  const [selectedRegion, setSelectedRegion] = useState('all');

  const patientStats = {
    totalPatients: 4728,
    newPatients: 127,
    activeFiles: 892,
    categories: {
      lovz_child: { count: 1245, percentage: 26.3, name: 'ЛОВЗ до 18 лет' },
      lovz_birth: { count: 1689, percentage: 35.7, name: 'ЛОВЗ с детства' },
      war_veterans: { count: 234, percentage: 4.9, name: 'Инвалиды ВОВ' },
      afghanistan: { count: 156, percentage: 3.3, name: 'Афганистан' },
      work_injury: { count: 1404, percentage: 29.7, name: 'Инвалиды труда' }
    },
    ageGroups: {
      '0-18': { count: 1245, percentage: 26.3 },
      '19-35': { count: 1134, percentage: 24.0 },
      '36-55': { count: 1512, percentage: 32.0 },
      '56-65': { count: 592, percentage: 12.5 },
      '65+': { count: 245, percentage: 5.2 }
    },
    regions: {
      bishkek: { count: 1678, percentage: 35.5, name: 'г. Бишкек' },
      chuy: { count: 845, percentage: 17.9, name: 'Чуйская область' },
      osh_city: { count: 634, percentage: 13.4, name: 'г. Ош' },
      osh_region: { count: 567, percentage: 12.0, name: 'Ошская область' },
      jalal_abad: { count: 423, percentage: 8.9, name: 'Джалал-Абадская область' },
      issyk_kul: { count: 289, percentage: 6.1, name: 'Иссык-Кульская область' },
      naryn: { count: 167, percentage: 3.5, name: 'Нарынская область' },
      talas: { count: 125, percentage: 2.6, name: 'Таласская область' }
    },
    disabilityGroups: {
      group1: { count: 1134, percentage: 24.0, name: '1 группа' },
      group2: { count: 2126, percentage: 45.0, name: '2 группа' },
      group3: { count: 1468, percentage: 31.0, name: '3 группа' }
    },
    causes: {
      congenital: { count: 1512, percentage: 32.0, name: 'Врожденные аномалии' },
      trauma: { count: 1890, percentage: 40.0, name: 'Травматические' },
      disease: { count: 945, percentage: 20.0, name: 'Заболевания' },
      military: { count: 189, percentage: 4.0, name: 'Военные действия' },
      other: { count: 192, percentage: 4.0, name: 'Прочие причины' }
    }
  };

  const monthlyDynamics = [
    { month: 'Янв 2025', new: 127, repeat: 89, total: 216 },
    { month: 'Дек 2024', new: 134, repeat: 95, total: 229 },
    { month: 'Ноя 2024', new: 118, repeat: 78, total: 196 },
    { month: 'Окт 2024', new: 145, repeat: 102, total: 247 },
    { month: 'Сен 2024', new: 128, repeat: 85, total: 213 },
    { month: 'Авг 2024', new: 139, repeat: 91, total: 230 },
    { month: 'Июл 2024', new: 156, repeat: 108, total: 264 },
    { month: 'Июн 2024', new: 142, repeat: 97, total: 239 },
    { month: 'Май 2024', new: 133, repeat: 88, total: 221 },
    { month: 'Апр 2024', new: 126, repeat: 82, total: 208 },
    { month: 'Мар 2024', new: 148, repeat: 99, total: 247 },
    { month: 'Фев 2024', new: 115, repeat: 76, total: 191 }
  ];

  const getCategoryColor = (category: string) => {
    const colors: Record<string, string> = {
      lovz_child: 'bg-blue-500',
      lovz_birth: 'bg-green-500',
      war_veterans: 'bg-red-500',
      afghanistan: 'bg-purple-500',
      work_injury: 'bg-orange-500'
    };
    return colors[category] || 'bg-gray-500';
  };

  return (
    <div className="space-y-8">
      {/* Фильтры */}
      <div className="bg-white rounded-lg border border-gray-200 p-6">
        <div className="flex items-center justify-between">
          <h3 className="text-lg font-semibold text-gray-900">Отчеты по пациентам Кыргызской Республики</h3>
          <div className="flex items-center space-x-4">
            <select
              value={selectedPeriod}
              onChange={(e) => setSelectedPeriod(e.target.value)}
              className="px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            >
              <option value="2025">2025 год</option>
              <option value="2024">2024 год</option>
              <option value="2023">2023 год</option>
              <option value="all">Весь период</option>
            </select>
            <select
              value={selectedRegion}
              onChange={(e) => setSelectedRegion(e.target.value)}
              className="px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            >
              <option value="all">Все регионы КР</option>
              <option value="bishkek">г. Бишкек</option>
              <option value="chuy">Чуйская область</option>
              <option value="osh">г. Ош и Ошская область</option>
              <option value="jalal_abad">Джалал-Абадская область</option>
              <option value="issyk_kul">Иссык-Кульская область</option>
              <option value="naryn">Нарынская область</option>
              <option value="talas">Таласская область</option>
            </select>
          </div>
        </div>
      </div>

      {/* Общая статистика контингента */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        <div className="bg-white p-6 rounded-lg border border-gray-200">
          <div className="text-center">
            <div className="w-12 h-12 bg-blue-100 rounded-full mx-auto mb-3 flex items-center justify-center">
              <i className="ri-team-line text-2xl text-blue-600"></i>
            </div>
            <p className="text-sm font-medium text-gray-600">Всего пациентов</p>
            <p className="text-2xl font-bold text-gray-900">{patientStats.totalPatients.toLocaleString()}</p>
          </div>
        </div>

        <div className="bg-white p-6 rounded-lg border border-gray-200">
          <div className="text-center">
            <div className="w-12 h-12 bg-green-100 rounded-full mx-auto mb-3 flex items-center justify-center">
              <i className="ri-user-add-line text-2xl text-green-600"></i>
            </div>
            <p className="text-sm font-medium text-gray-600">Новые пациенты</p>
            <p className="text-2xl font-bold text-gray-900">{patientStats.newPatients}</p>
            <p className="text-xs text-green-600 mt-1">За текущий месяц</p>
          </div>
        </div>

        <div className="bg-white p-6 rounded-lg border border-gray-200">
          <div className="text-center">
            <div className="w-12 h-12 bg-purple-100 rounded-full mx-auto mb-3 flex items-center justify-center">
              <i className="ri-file-user-line text-2xl text-purple-600"></i>
            </div>
            <p className="text-sm font-medium text-gray-600">Активные дела</p>
            <p className="text-2xl font-bold text-gray-900">{patientStats.activeFiles}</p>
          </div>
        </div>

        <div className="bg-white p-6 rounded-lg border border-gray-200">
          <div className="text-center">
            <div className="w-12 h-12 bg-orange-100 rounded-full mx-auto mb-3 flex items-center justify-center">
              <i className="ri-heart-pulse-line text-2xl text-orange-600"></i>
            </div>
            <p className="text-sm font-medium text-gray-600">Средний возраст</p>
            <p className="text-2xl font-bold text-gray-900">42.3 года</p>
          </div>
        </div>
      </div>

      {/* Распределение по категориям инвалидности */}
      <div className="bg-white rounded-lg border border-gray-200 p-6">
        <h3 className="text-lg font-semibold text-gray-900 mb-6">Распределение по категориям инвалидности</h3>
        
        <div className="space-y-4">
          {Object.entries(patientStats.categories).map(([key, category]) => (
            <div key={key} className="flex items-center justify-between p-4 bg-gray-50 rounded-lg">
              <div className="flex items-center space-x-4">
                <div className={`w-4 h-4 ${getCategoryColor(key)} rounded`}></div>
                <div>
                  <h4 className="font-medium text-gray-900">{category.name}</h4>
                  <p className="text-sm text-gray-600">{category.percentage}% от общего числа</p>
                </div>
              </div>
              <div className="text-right">
                <p className="text-lg font-bold text-gray-900">{category.count.toLocaleString()}</p>
                <p className="text-sm text-gray-600">человек</p>
              </div>
            </div>
          ))}
        </div>

        <div className="mt-6 flex space-x-1 h-4 rounded-lg overflow-hidden">
          {Object.entries(patientStats.categories).map(([key, category]) => (
            <div
              key={key}
              className={`${getCategoryColor(key)}`}
              style={{ width: `${category.percentage}%` }}
              title={`${category.name}: ${category.count} чел. (${category.percentage}%)`}
            ></div>
          ))}
        </div>
      </div>

      {/* Возрастная структура */}
      <div className="bg-white rounded-lg border border-gray-200 p-6">
        <h3 className="text-lg font-semibold text-gray-900 mb-6">Возрастная структура пациентов</h3>
        
        <div className="grid grid-cols-1 md:grid-cols-5 gap-4">
          {Object.entries(patientStats.ageGroups).map(([age, data]) => (
            <div key={age} className="text-center p-4 bg-gray-50 rounded-lg">
              <div className="w-16 h-16 bg-blue-100 rounded-full mx-auto mb-3 flex items-center justify-center">
                <span className="text-blue-600 font-bold text-sm">{age}</span>
              </div>
              <p className="text-lg font-bold text-gray-900">{data.count}</p>
              <p className="text-sm text-gray-600">{data.percentage}%</p>
            </div>
          ))}
        </div>
      </div>

      {/* Географическое распределение по областям КР */}
      <div className="bg-white rounded-lg border border-gray-200 p-6">
        <h3 className="text-lg font-semibold text-gray-900 mb-6">Географическое распределение по областям КР</h3>
        
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="space-y-3">
            {Object.entries(patientStats.regions).slice(0, 4).map(([key, region]) => (
              <div key={key} className="flex items-center justify-between">
                <div className="flex items-center space-x-3">
                  <div className="w-2 h-2 bg-blue-500 rounded-full"></div>
                  <span className="text-gray-900">{region.name}</span>
                </div>
                <div className="text-right">
                  <span className="font-bold text-gray-900">{region.count}</span>
                  <span className="text-sm text-gray-600 ml-2">({region.percentage}%)</span>
                </div>
              </div>
            ))}
          </div>
          
          <div className="space-y-3">
            {Object.entries(patientStats.regions).slice(4).map(([key, region]) => (
              <div key={key} className="flex items-center justify-between">
                <div className="flex items-center space-x-3">
                  <div className="w-2 h-2 bg-green-500 rounded-full"></div>
                  <span className="text-gray-900">{region.name}</span>
                </div>
                <div className="text-right">
                  <span className="font-bold text-gray-900">{region.count}</span>
                  <span className="text-sm text-gray-600 ml-2">({region.percentage}%)</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Группы инвалидности */}
      <div className="bg-white rounded-lg border border-gray-200 p-6">
        <h3 className="text-lg font-semibold text-gray-900 mb-6">Структура по группам инвалидности</h3>
        
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {Object.entries(patientStats.disabilityGroups).map(([key, group]) => (
            <div key={key} className="text-center p-6 bg-gray-50 rounded-lg">
              <div className="w-20 h-20 bg-blue-100 rounded-full mx-auto mb-4 flex items-center justify-center">
                <span className="text-2xl font-bold text-blue-600">{key === 'group1' ? '1' : key === 'group2' ? '2' : '3'}</span>
              </div>
              <h4 className="font-medium text-gray-900 mb-2">{group.name}</h4>
              <p className="text-2xl font-bold text-gray-900">{group.count.toLocaleString()}</p>
              <p className="text-sm text-gray-600">{group.percentage}% пациентов</p>
            </div>
          ))}
        </div>
      </div>

      {/* Причины инвалидности */}
      <div className="bg-white rounded-lg border border-gray-200 p-6">
        <h3 className="text-lg font-semibold text-gray-900 mb-6">Анализ причин инвалидности</h3>
        
        <div className="space-y-4">
          {Object.entries(patientStats.causes).map(([key, cause]) => (
            <div key={key} className="p-4 border border-gray-200 rounded-lg">
              <div className="flex items-center justify-between mb-2">
                <h4 className="font-medium text-gray-900">{cause.name}</h4>
                <span className="text-lg font-bold text-gray-900">{cause.count}</span>
              </div>
              <div className="w-full bg-gray-200 rounded-full h-2 mb-2">
                <div 
                  className="bg-blue-500 h-2 rounded-full" 
                  style={{ width: `${cause.percentage}%` }}
                ></div>
              </div>
              <div className="flex justify-between text-sm text-gray-600">
                <span>{cause.percentage}% от общего числа</span>
                <span>Среднегодовой прирост: +{Math.round(Math.random() * 10 + 5)}%</span>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Динамика обращений по месяцам */}
      <div className="bg-white rounded-lg border border-gray-200 p-6">
        <h3 className="text-lg font-semibold text-gray-900 mb-6">Динамика обращений по месяцам</h3>
        
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="bg-gray-50">
                <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Период
                </th>
                <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Новые пациенты
                </th>
                <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Повторные обращения
                </th>
                <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Всего обращений
                </th>
                <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Тенденция
                </th>
              </tr>
            </thead>
            <tbody className="bg-white divide-y divide-gray-200">
              {monthlyDynamics.map((month, index) => (
                <tr key={index} className="hover:bg-gray-50">
                  <td className="px-4 py-4 text-sm font-medium text-gray-900">
                    {month.month}
                  </td>
                  <td className="px-4 py-4 text-sm text-gray-900">
                    {month.new}
                  </td>
                  <td className="px-4 py-4 text-sm text-gray-900">
                    {month.repeat}
                  </td>
                  <td className="px-4 py-4 text-sm font-bold text-gray-900">
                    {month.total}
                  </td>
                  <td className="px-4 py-4 text-sm">
                    {index > 0 && (
                      <div className="flex items-center">
                        {month.total > monthlyDynamics[index - 1].total ? (
                          <i className="ri-arrow-up-line text-green-600 mr-1"></i>
                        ) : (
                          <i className="ri-arrow-down-line text-red-600 mr-1"></i>
                        )}
                        <span className={month.total > monthlyDynamics[index - 1].total ? 'text-green-600' : 'text-red-600'}>
                          {Math.abs(month.total - monthlyDynamics[index - 1].total)}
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

      {/* Экспорт и действия */}
      <div className="bg-gray-50 rounded-lg border border-gray-200 p-6">
        <div className="flex items-center justify-between">
          <div>
            <h3 className="text-lg font-semibold text-gray-900">Экспорт статистики пациентов</h3>
            <p className="text-sm text-gray-600 mt-1">Детальные отчеты для анализа контингента</p>
          </div>
          <div className="flex space-x-3">
            <button className="px-4 py-2 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-100 transition-colors whitespace-nowrap">
              <i className="ri-file-excel-line mr-2"></i>
              Экспорт Excel
            </button>
            <button className="px-4 py-2 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-100 transition-colors whitespace-nowrap">
              <i className="ri-pie-chart-line mr-2"></i>
              Создать диаграмму
            </button>
            <button className="px-4 py-2 bg-[#2E86AB] text-white rounded-lg hover:bg-blue-600 transition-colors whitespace-nowrap">
              <i className="ri-share-line mr-2"></i>
              Поделиться отчетом
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}