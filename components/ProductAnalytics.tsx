'use client';

import { useState } from 'react';

export default function ProductAnalytics() {
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [selectedPeriod, setSelectedPeriod] = useState('current_year');

  const productCategories = [
    {
      name: 'Протезы нижних конечностей',
      icon: 'ri-walk-line',
      totalQuantity: 123,
      avgProductionTime: 18,
      urgentOrders: 15,
      subCategories: [
        { name: 'Голень', count: 74, percentage: 60.2, avgTime: 16, geography: 'Бишкек 35%, Чуй 25%' },
        { name: 'Бедро', count: 34, percentage: 27.6, avgTime: 22, geography: 'Ош 40%, Джалал-Абад 30%' },
        { name: 'Тазобедренный сустав', count: 9, percentage: 7.3, avgTime: 28, geography: 'Бишкек 55%' },
        { name: 'Вычленение в тазобедренном суставе', count: 6, percentage: 4.9, avgTime: 35, geography: 'Национальный уровень' }
      ],
      seasonality: [
        { season: 'Зима', demand: 85 },
        { season: 'Весна', demand: 95 },
        { season: 'Лето', demand: 110 },
        { season: 'Осень', demand: 105 }
      ]
    },
    {
      name: 'Протезы верхних конечностей',
      icon: 'ri-hand-heart-line',
      totalQuantity: 67,
      avgProductionTime: 20,
      urgentOrders: 8,
      subCategories: [
        { name: 'Предплечье', count: 42, percentage: 62.7, avgTime: 18, geography: 'Бишкек 45%, Ош 25%' },
        { name: 'Плечо', count: 19, percentage: 28.4, avgTime: 24, geography: 'Чуй 30%, Иссык-Кульская 25%' },
        { name: 'Вычленение в плечевом суставе', count: 6, percentage: 9.0, avgTime: 32, geography: 'Специализированные центры' }
      ],
      seasonality: [
        { season: 'Зима', demand: 70 },
        { season: 'Весна', demand: 80 },
        { season: 'Лето', demand: 90 },
        { season: 'Осень', demand: 85 }
      ]
    },
    {
      name: 'Ортопедическая обувь',
      icon: 'ri-t-shirt-line',
      totalQuantity: 289,
      avgProductionTime: 12,
      urgentOrders: 23,
      subCategories: [
        { name: 'Ботинки ортопедические', count: 121, percentage: 41.9, avgTime: 14, geography: 'Все регионы КР' },
        { name: 'Полуботинки ортопедические', count: 87, percentage: 30.1, avgTime: 12, geography: 'Городские центры' },
        { name: 'Сандалии ортопедические', count: 45, percentage: 15.6, avgTime: 10, geography: 'Южные регионы' },
        { name: 'Стельки ортопедические', count: 23, percentage: 8.0, avgTime: 5, geography: 'Массовый спрос' },
        { name: 'Супинаторы', count: 13, percentage: 4.5, avgTime: 3, geography: 'Детская ортопедия' }
      ],
      diagnoses: [
        { name: 'Плоскостопие III степени', percentage: 41.9 },
        { name: 'Вальгусная деформация стопы', percentage: 28.6 },
        { name: 'Укорочение конечности', percentage: 18.0 },
        { name: 'Артроз голеностопного сустава', percentage: 7.6 },
        { name: 'Прочие деформации', percentage: 3.9 }
      ],
      seasonality: [
        { season: 'Зима', demand: 120 },
        { season: 'Весна', demand: 95 },
        { season: 'Лето', demand: 75 },
        { season: 'Осень', demand: 110 }
      ]
    },
    {
      name: 'Изделия Оттобок',
      icon: 'ri-cpu-line',
      totalQuantity: 34,
      avgProductionTime: 35,
      urgentOrders: 12,
      subCategories: [
        { name: 'Протезы с микропроцессором', count: 15, percentage: 44.1, avgTime: 42, geography: 'Крупные города' },
        { name: 'Функциональные ортезы', count: 11, percentage: 32.4, avgTime: 28, geography: 'Реабилитационные центры' },
        { name: 'Активные протезы рук', count: 5, percentage: 14.7, avgTime: 38, geography: 'Специализированная помощь' },
        { name: 'Коленные модули', count: 3, percentage: 8.8, avgTime: 35, geography: 'Высокотехнологичная помощь' }
      ],
      technologies: [
        { name: 'Микропроцессорные модули', percentage: 44.1 },
        { name: 'Корректирующие ортезы', percentage: 32.4 },
        { name: 'Функциональные системы', percentage: 23.5 }
      ],
      seasonality: [
        { season: 'Зима', demand: 25 },
        { season: 'Весна', demand: 30 },
        { season: 'Лето', demand: 35 },
        { season: 'Осень', demand: 40 }
      ]
    },
    {
      name: 'Ремонтные работы',
      icon: 'ri-tools-line',
      totalQuantity: 178,
      avgProductionTime: 5,
      urgentOrders: 39,
      subCategories: [
        { name: 'Замена стопы', count: 68, percentage: 38.2, avgTime: 3, geography: 'Все регионы' },
        { name: 'Ремонт крепежных элементов', count: 56, percentage: 31.5, avgTime: 2, geography: 'Сервисные центры' },
        { name: 'Замена голеностопного узла', count: 23, percentage: 12.9, avgTime: 8, geography: 'Специализированный ремонт' },
        { name: 'Косметический ремонт', count: 19, percentage: 10.7, avgTime: 4, geography: 'Городские мастерские' },
        { name: 'Прочие ремонты', count: 12, percentage: 6.7, avgTime: 6, geography: 'Индивидуальные случаи' }
      ],
      seasonality: [
        { season: 'Зима', demand: 210 },
        { season: 'Весна', demand: 180 },
        { season: 'Лето', demand: 140 },
        { season: 'Осень', demand: 190 }
      ]
    },
    {
      name: 'Готовые ПОИ',
      icon: 'ri-wheelchair-line',
      totalQuantity: 95,
      avgProductionTime: 1,
      urgentOrders: 8,
      subCategories: [
        { name: 'Кресла-коляски комнатные', count: 35, percentage: 36.8, avgTime: 1, geography: 'Все регионы КР' },
        { name: 'Кресла-коляски прогулочные', count: 28, percentage: 29.5, avgTime: 1, geography: 'Городские условия' },
        { name: 'Слуховые аппараты заушные', count: 18, percentage: 18.9, avgTime: 0, geography: 'Аудиологические центры' },
        { name: 'Слуховые аппараты внутриушные', count: 8, percentage: 8.4, avgTime: 0, geography: 'Индивидуальная настройка' },
        { name: 'ПГЖ (трости, костыли, ходунки)', count: 6, percentage: 6.3, avgTime: 0, geography: 'Массовое обеспечение' }
      ],
      deliveryTypes: [
        { name: 'Комнатные кресла-коляски', percentage: 54.5 },
        { name: 'Прогулочные кресла-коляски', percentage: 27.6 },
        { name: 'Слуховые аппараты', percentage: 12.6 },
        { name: 'Средства опоры и передвижения', percentage: 5.3 }
      ],
      seasonality: [
        { season: 'Зима', demand: 80 },
        { season: 'Весна', demand: 90 },
        { season: 'Лето', demand: 100 },
        { season: 'Осень', demand: 105 }
      ]
    }
  ];

  const filteredCategories = selectedCategory === 'all' 
    ? productCategories 
    : productCategories.filter(cat => cat.name.toLowerCase().includes(selectedCategory.toLowerCase()));

  const getUrgencyColor = (percentage: number) => {
    const urgentPercent = (percentage / 100) * 25; // Примерный расчет процента срочных
    if (urgentPercent >= 20) return 'text-red-600 bg-red-50';
    if (urgentPercent >= 10) return 'text-orange-600 bg-orange-50';
    return 'text-green-600 bg-green-50';
  };

  const getTimeColor = (days: number) => {
    if (days >= 30) return 'text-red-600 bg-red-50';
    if (days >= 15) return 'text-orange-600 bg-orange-50';
    return 'text-green-600 bg-green-50';
  };

  return (
    <div className="space-y-8">
      {/* Фильтры */}
      <div className="bg-white rounded-lg border border-gray-200 p-6">
        <div className="flex items-center justify-between">
          <h3 className="text-lg font-semibold text-gray-900">Аналитика по видам изделий</h3>
          <div className="flex items-center space-x-4">
            <select
              value={selectedCategory}
              onChange={(e) => setSelectedCategory(e.target.value)}
              className="px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            >
              <option value="all">Все категории изделий</option>
              <option value="протез">Протезы</option>
              <option value="ортопедическая">Ортопедическая обувь</option>
              <option value="оттобок">Изделия Оттобок</option>
              <option value="ремонт">Ремонтные работы</option>
              <option value="готовые">Готовые ПОИ</option>
            </select>
            <select
              value={selectedPeriod}
              onChange={(e) => setSelectedPeriod(e.target.value)}
              className="px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            >
              <option value="current_year">Текущий год</option>
              <option value="last_year">Прошлый год</option>
              <option value="quarter">Квартал</option>
              <option value="custom">Произвольный период</option>
            </select>
          </div>
        </div>
      </div>

      {/* Общая статистика по изделиям */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        <div className="bg-white p-6 rounded-lg border border-gray-200">
          <div className="text-center">
            <div className="w-12 h-12 bg-blue-100 rounded-full mx-auto mb-3 flex items-center justify-center">
              <i className="ri-box-3-line text-2xl text-blue-600"></i>
            </div>
            <p className="text-sm font-medium text-gray-600">Всего изделий</p>
            <p className="text-2xl font-bold text-gray-900">{productCategories.reduce((sum, cat) => sum + cat.totalQuantity, 0)}</p>
          </div>
        </div>

        <div className="bg-white p-6 rounded-lg border border-gray-200">
          <div className="text-center">
            <div className="w-12 h-12 bg-orange-100 rounded-full mx-auto mb-3 flex items-center justify-center">
              <i className="ri-alarm-warning-line text-2xl text-orange-600"></i>
            </div>
            <p className="text-sm font-medium text-gray-600">Срочные заказы</p>
            <p className="text-2xl font-bold text-gray-900">{productCategories.reduce((sum, cat) => sum + cat.urgentOrders, 0)}</p>
          </div>
        </div>

        <div className="bg-white p-6 rounded-lg border border-gray-200">
          <div className="text-center">
            <div className="w-12 h-12 bg-green-100 rounded-full mx-auto mb-3 flex items-center justify-center">
              <i className="ri-time-line text-2xl text-green-600"></i>
            </div>
            <p className="text-sm font-medium text-gray-600">Средний срок</p>
            <p className="text-2xl font-bold text-gray-900">
              {Math.round(productCategories.reduce((sum, cat) => sum + (cat.avgProductionTime * cat.totalQuantity), 0) / 
                productCategories.reduce((sum, cat) => sum + cat.totalQuantity, 0))} дней
            </p>
          </div>
        </div>

        <div className="bg-white p-6 rounded-lg border border-gray-200">
          <div className="text-center">
            <div className="w-12 h-12 bg-purple-100 rounded-full mx-auto mb-3 flex items-center justify-center">
              <i className="ri-pie-chart-line text-2xl text-purple-600"></i>
            </div>
            <p className="text-sm font-medium text-gray-600">Категорий изделий</p>
            <p className="text-2xl font-bold text-gray-900">{productCategories.length}</p>
          </div>
        </div>
      </div>

      {/* Детальный анализ по категориям */}
      <div className="space-y-8">
        {filteredCategories.map((category, index) => (
          <div key={index} className="bg-white rounded-lg border border-gray-200 p-6">
            <div className="flex items-center justify-between mb-6">
              <div className="flex items-center space-x-4">
                <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center">
                  <i className={`${category.icon} text-2xl text-blue-600`}></i>
                </div>
                <div>
                  <h3 className="text-xl font-semibold text-gray-900">{category.name}</h3>
                  <p className="text-gray-600">Структурный анализ производства</p>
                </div>
              </div>
              <div className="text-right">
                <p className="text-2xl font-bold text-gray-900">{category.totalQuantity}</p>
                <p className="text-sm text-gray-600">изделий за период</p>
              </div>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
              {/* Количественные показатели */}
              <div>
                <h4 className="text-lg font-medium text-gray-900 mb-4">Количественные показатели</h4>
                <div className="space-y-4">
                  {category.subCategories.map((sub, subIndex) => (
                    <div key={subIndex} className="p-4 bg-gray-50 rounded-lg">
                      <div className="flex items-center justify-between mb-2">
                        <h5 className="font-medium text-gray-900">{sub.name}</h5>
                        <span className="text-lg font-bold text-gray-900">{sub.count}</span>
                      </div>
                      <div className="w-full bg-gray-200 rounded-full h-2 mb-2">
                        <div 
                          className="bg-blue-500 h-2 rounded-full" 
                          style={{ width: `${sub.percentage}%` }}
                        ></div>
                      </div>
                      <div className="flex justify-between text-sm text-gray-600">
                        <span>{sub.percentage}% от категории</span>
                        <span className={`px-2 py-1 rounded text-xs font-medium ${getTimeColor(sub.avgTime)}`}>
                          {sub.avgTime} дней
                        </span>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* География потребления */}
              <div>
                <h4 className="text-lg font-medium text-gray-900 mb-4">География потребления</h4>
                <div className="space-y-4">
                  {category.subCategories.map((sub, subIndex) => (
                    <div key={subIndex} className="p-4 border border-gray-200 rounded-lg">
                      <h5 className="font-medium text-gray-900 mb-2">{sub.name}</h5>
                      <p className="text-sm text-gray-600">{sub.geography}</p>
                      <div className="mt-2 text-xs text-blue-600">
                        Средний срок: {sub.avgTime} дней
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Сезонность спроса */}
              <div>
                <h4 className="text-lg font-medium text-gray-900 mb-4">Сезонность спроса</h4>
                
                <div className="space-y-3 mb-6">
                  {category.seasonality.map((season, seasonIndex) => (
                    <div key={seasonIndex} className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                      <span className="font-medium text-gray-900">{season.season}</span>
                      <div className="flex items-center space-x-3">
                        <div className="w-20 bg-gray-200 rounded-full h-2">
                          <div 
                            className="bg-green-500 h-2 rounded-full" 
                            style={{ width: `${(season.demand / Math.max(...category.seasonality.map(s => s.demand))) * 100}%` }}
                          ></div>
                        </div>
                        <span className="text-sm font-medium text-gray-900 min-w-[3rem]">{season.demand}%</span>
                      </div>
                    </div>
                  ))}
                </div>

                {/* Дополнительная информация */}
                <div className="p-4 bg-blue-50 rounded-lg">
                  <h5 className="font-medium text-blue-900 mb-2">Общие показатели</h5>
                  <div className="space-y-1 text-sm text-blue-800">
                    <div className="flex justify-between">
                      <span>Средний срок изготовления:</span>
                      <span className="font-medium">{category.avgProductionTime} дней</span>
                    </div>
                    <div className="flex justify-between">
                      <span>Процент срочных заказов:</span>
                      <span className="font-medium">{((category.urgentOrders / category.totalQuantity) * 100).toFixed(1)}%</span>
                    </div>
                    <div className="flex justify-between">
                      <span>Пиковый сезон:</span>
                      <span className="font-medium">
                        {category.seasonality.reduce((max, season) => season.demand > max.demand ? season : max).season}
                      </span>
                    </div>
                  </div>
                </div>

                {/* Специальные характеристики */}
                {category.diagnoses && (
                  <div className="mt-4 p-4 bg-green-50 rounded-lg">
                    <h5 className="font-medium text-green-900 mb-2">Основные диагнозы</h5>
                    <div className="space-y-1 text-sm text-green-800">
                      {category.diagnoses.slice(0, 3).map((diagnosis, diagIndex) => (
                        <div key={diagIndex} className="flex justify-between">
                          <span>{diagnosis.name}:</span>
                          <span className="font-medium">{diagnosis.percentage}%</span>
                        </div>
                      ))}
                    </div>
                  </div>
                )}

                {category.technologies && (
                  <div className="mt-4 p-4 bg-purple-50 rounded-lg">
                    <h5 className="font-medium text-purple-900 mb-2">Технологии</h5>
                    <div className="space-y-1 text-sm text-purple-800">
                      {category.technologies.map((tech, techIndex) => (
                        <div key={techIndex} className="flex justify-between">
                          <span>{tech.name}:</span>
                          <span className="font-medium">{tech.percentage}%</span>
                        </div>
                      ))}
                    </div>
                  </div>
                )}

                {category.deliveryTypes && (
                  <div className="mt-4 p-4 bg-orange-50 rounded-lg">
                    <h5 className="font-medium text-orange-900 mb-2">Типы поставок</h5>
                    <div className="space-y-1 text-sm text-orange-800">
                      {category.deliveryTypes.map((delivery, deliveryIndex) => (
                        <div key={deliveryIndex} className="flex justify-between">
                          <span>{delivery.name}:</span>
                          <span className="font-medium">{delivery.percentage}%</span>
                        </div>
                      ))}
                    </div>
                  </div>
                )}
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Экспорт аналитики */}
      <div className="bg-gray-50 rounded-lg border border-gray-200 p-6">
        <div className="flex items-center justify-between">
          <div>
            <h3 className="text-lg font-semibold text-gray-900">Экспорт аналитики по изделиям</h3>
            <p className="text-sm text-gray-600 mt-1">Детальная статистика по всем видам изделий</p>
          </div>
          <div className="flex space-x-3">
            <button className="px-4 py-2 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-100 transition-colors whitespace-nowrap">
              <i className="ri-file-excel-line mr-2"></i>
              Экспорт данных
            </button>
            <button className="px-4 py-2 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-100 transition-colors whitespace-nowrap">
              <i className="ri-bar-chart-line mr-2"></i>
              Создать графики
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