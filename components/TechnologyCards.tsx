'use client';

import { useState } from 'react';

export default function TechnologyCards() {
  const [selectedProduct, setSelectedProduct] = useState('prosthesis_lower');
  const [selectedOperation, setSelectedOperation] = useState(null);

  const productTypes = [
    { id: 'prosthesis_lower', name: 'Протез нижней конечности', icon: 'ri-walk-line' },
    { id: 'prosthesis_upper', name: 'Протез верхней конечности', icon: 'ri-hand-heart-line' },
    { id: 'orthopedic_shoes', name: 'Ортопедическая обувь', icon: 'ri-t-shirt-line' },
    { id: 'otto_bock', name: 'Изделия Оттобок', icon: 'ri-cpu-line' },
    { id: 'repair', name: 'Ремонт изделий', icon: 'ri-tools-line' }
  ];

  const technologyCards = {
    prosthesis_lower: {
      name: 'Протез нижней конечности',
      totalTime: '18-20 рабочих дней',
      operations: [
        {
          id: 1,
          name: 'Снятие мерок и изготовление слепка',
          timeNorm: '2 часа',
          qualification: 'Техник-протезист 4-5 разряда',
          materials: ['Гипс медицинский', 'Бинты гипсовые', 'Вазелин'],
          tools: ['Мерная лента', 'Кронциркуль', 'Емкости для гипса'],
          controlPoints: ['Точность измерений', 'Качество слепка'],
          description: 'Антропометрические измерения культи и изготовление негативного гипсового слепка'
        },
        {
          id: 2,
          name: 'Изготовление позитивной модели',
          timeNorm: '4 часа',
          qualification: 'Техник-протезист 3-4 разряда',
          materials: ['Гипс формовочный', 'Армирующие волокна'],
          tools: ['Инструменты для моделирования', 'Рашпили', 'Наждачная бумага'],
          controlPoints: ['Геометрия модели', 'Прочность гипса'],
          description: 'Создание позитивной модели культи с необходимыми биомеханическими коррекциями'
        },
        {
          id: 3,
          name: 'Формовка приемной гильзы',
          timeNorm: '6 часов',
          qualification: 'Техник-протезист 4-5 разряда',
          materials: ['Термопластик', 'Полипропилен', 'Кожа натуральная'],
          tools: ['Печь термоформовочная', 'Вакуумная установка', 'Фрезерный станок'],
          controlPoints: ['Толщина стенок', 'Геометрия гильзы', 'Качество поверхности'],
          description: 'Термоформовка приемной гильзы из полимерных материалов'
        },
        {
          id: 4,
          name: 'Сборка механических узлов',
          timeNorm: '4 часа',
          qualification: 'Слесарь-сборщик 4-5 разряда',
          materials: ['Коленный модуль', 'Голеностопный модуль', 'Трубки титановые', 'Крепежные элементы'],
          tools: ['Торцовочный ключ', 'Динамометрический ключ', 'Тиски'],
          controlPoints: ['Момент затяжки', 'Соосность деталей', 'Плавность работы узлов'],
          description: 'Сборка и настройка механических узлов протеза'
        },
        {
          id: 5,
          name: 'Установка протезной стопы',
          timeNorm: '2 часа',
          qualification: 'Техник-протезист 3-4 разряда',
          materials: ['Стопа протезная', 'Адаптеры', 'Болты крепежные'],
          tools: ['Отвертки', 'Ключи торцовые', 'Угломер'],
          controlPoints: ['Угол установки стопы', 'Надежность крепления'],
          description: 'Установка и настройка протезной стопы с учетом биомеханики'
        },
        {
          id: 6,
          name: 'Косметическая отделка',
          timeNorm: '8 часов',
          qualification: 'Техник-протезист 4-5 разряда',
          materials: ['Пенополиуретан', 'Чулок косметический', 'Краски', 'Лак защитный'],
          tools: ['Аэрограф', 'Кисти', 'Формы для литья', 'Сушильная камера'],
          controlPoints: ['Цветовое соответствие', 'Качество поверхности', 'Прочность покрытия'],
          description: 'Изготовление косметического покрытия, имитирующего здоровую конечность'
        },
        {
          id: 7,
          name: 'Контроль качества ОТК',
          timeNorm: '1 час',
          qualification: 'Контролер ОТК',
          materials: [],
          tools: ['Мерительный инструмент', 'Весы', 'Протоколы испытаний'],
          controlPoints: ['Соответствие техзаданию', 'Прочность конструкции', 'Безопасность'],
          description: 'Окончательная проверка качества и соответствия стандартам'
        }
      ]
    },
    orthopedic_shoes: {
      name: 'Ортопедическая обувь',
      totalTime: '10-12 рабочих дней',
      operations: [
        {
          id: 1,
          name: 'Снятие мерок стопы',
          timeNorm: '1 час',
          qualification: 'Обувщик-ортопед 4-5 разряда',
          materials: ['Измерительная лента', 'Бумага для слепков'],
          tools: ['Подометр', 'Линейки', 'Транспортир'],
          controlPoints: ['Точность измерений', 'Выявление деформаций'],
          description: 'Детальные измерения стопы с учетом патологических изменений'
        },
        {
          id: 2,
          name: 'Изготовление индивидуальной колодки',
          timeNorm: '6 часов',
          qualification: 'Обувщик-ортопед 4-5 разряда',
          materials: ['Древесина твердых пород', 'Шлифовальные материалы'],
          tools: ['Колодочный станок', 'Рашпили', 'Стамески', 'Рубанки'],
          controlPoints: ['Геометрия колодки', 'Качество обработки поверхности'],
          description: 'Создание индивидуальной деревянной колодки по меркам пациента'
        },
        {
          id: 3,
          name: 'Раскрой материалов',
          timeNorm: '3 часа',
          qualification: 'Обувщик-ортопед 3-4 разряда',
          materials: ['Кожа натуральная', 'Подкладочные материалы', 'Стельки ортопедические'],
          tools: ['Раскройные ножи', 'Шаблоны', 'Разметочные инструменты'],
          controlPoints: ['Экономичность раскроя', 'Качество кроя', 'Соответствие размерам'],
          description: 'Раскрой верха обуви и подкладочных материалов'
        },
        {
          id: 4,
          name: 'Пошив верха обуви',
          timeNorm: '8 часов',
          qualification: 'Обувщик-ортопед 4-5 разряда',
          materials: ['Нитки армированные', 'Фурнитура', 'Укрепительные материалы'],
          tools: ['Швейная машина для кожи', 'Иглы специальные', 'Шило'],
          controlPoints: ['Качество швов', 'Прочность соединений', 'Внешний вид'],
          description: 'Сшивание деталей верха с установкой фурнитуры'
        },
        {
          id: 5,
          name: 'Затяжка и формование',
          timeNorm: '4 часа',
          qualification: 'Обувщик-ортопед 4-5 разряда',
          materials: ['Клей полиуретановый', 'Гвозди обувные'],
          tools: ['Затяжная машина', 'Молотки обувные', 'Клещи затяжные'],
          controlPoints: ['Равномерность затяжки', 'Отсутствие морщин', 'Прочность крепления'],
          description: 'Натяжение верха на колодку и формование обуви'
        },
        {
          id: 6,
          name: 'Прикрепление подошвы',
          timeNorm: '3 часа',
          qualification: 'Обувщик-ортопед 3-4 разряда',
          materials: ['Подошва ортопедическая', 'Каблук специальный', 'Клей'],
          tools: ['Пресс гидравлический', 'Шлифмашина', 'Фрезы'],
          controlPoints: ['Прочность приклеивания', 'Геометрия подошвы'],
          description: 'Присоединение подошвы и каблука к заготовке'
        },
        {
          id: 7,
          name: 'Финишная отделка',
          timeNorm: '2 часа',
          qualification: 'Обувщик-ортопед 3-4 разряда',
          materials: ['Кремы обувные', 'Воск', 'Полировочные пасты'],
          tools: ['Полировальная машина', 'Щетки', 'Ветошь'],
          controlPoints: ['Внешний вид', 'Качество отделки'],
          description: 'Окончательная отделка и полировка обуви'
        }
      ]
    }
  };

  const currentCard = technologyCards[selectedProduct as keyof typeof technologyCards];

  const getQualificationColor = (qualification: string) => {
    if (qualification.includes('5 разряда')) return 'bg-green-100 text-green-800';
    if (qualification.includes('4 разряда')) return 'bg-blue-100 text-blue-800';
    if (qualification.includes('3 разряда')) return 'bg-yellow-100 text-yellow-800';
    return 'bg-gray-100 text-gray-800';
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h3 className="text-lg font-semibold text-gray-900">Технологические карты</h3>
          <p className="text-sm text-gray-600 mt-1">
            Пошаговые инструкции изготовления протезно-ортопедических изделий
          </p>
        </div>
        <div className="flex space-x-2">
          <button className="px-4 py-2 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-100 transition-colors whitespace-nowrap">
            <i className="ri-printer-line mr-2"></i>
            Печать карты
          </button>
          <button className="px-4 py-2 bg-[#2E86AB] text-white rounded-lg hover:bg-blue-600 transition-colors whitespace-nowrap">
            <i className="ri-edit-line mr-2"></i>
            Редактировать
          </button>
        </div>
      </div>

      {/* Выбор типа изделия */}
      <div className="grid grid-cols-2 md:grid-cols-5 gap-4">
        {productTypes.map((type) => (
          <button
            key={type.id}
            onClick={() => setSelectedProduct(type.id)}
            className={`p-4 rounded-lg border-2 transition-all text-center ${
              selectedProduct === type.id
                ? 'border-[#2E86AB] bg-blue-50 text-[#2E86AB]'
                : 'border-gray-200 bg-white text-gray-600 hover:border-gray-300'
            }`}
          >
            <div className={`w-8 h-8 mx-auto mb-2 flex items-center justify-center`}>
              <i className={`${type.icon} text-2xl`}></i>
            </div>
            <div className="text-sm font-medium">{type.name}</div>
          </button>
        ))}
      </div>

      {/* Технологическая карта */}
      {currentCard && (
        <div className="bg-white rounded-lg border border-gray-200">
          <div className="p-6 border-b border-gray-200">
            <div className="flex items-center justify-between">
              <div>
                <h4 className="text-xl font-semibold text-gray-900">{currentCard.name}</h4>
                <p className="text-sm text-gray-600 mt-1">
                  Общее время изготовления: <span className="font-medium text-gray-900">{currentCard.totalTime}</span>
                </p>
              </div>
              <div className="text-right">
                <div className="text-sm text-gray-500">Всего операций</div>
                <div className="text-2xl font-bold text-[#2E86AB]">{currentCard.operations.length}</div>
              </div>
            </div>
          </div>

          <div className="p-6">
            <div className="space-y-4">
              {currentCard.operations.map((operation: any, index: number) => (
                <div
                  key={operation.id}
                  className={`border rounded-lg transition-all cursor-pointer ${
                    selectedOperation === operation.id
                      ? 'border-[#2E86AB] bg-blue-50'
                      : 'border-gray-200 bg-white hover:border-gray-300'
                  }`}
                  onClick={() => setSelectedOperation(selectedOperation === operation.id ? null : operation.id)}
                >
                  <div className="p-4">
                    <div className="flex items-center justify-between">
                      <div className="flex items-center space-x-4">
                        <div className="w-10 h-10 bg-[#2E86AB] rounded-lg flex items-center justify-center text-white font-bold">
                          {index + 1}
                        </div>
                        <div>
                          <h5 className="font-medium text-gray-900">{operation.name}</h5>
                          <div className="flex items-center space-x-4 mt-1 text-sm text-gray-600">
                            <span className="flex items-center">
                              <i className="ri-time-line mr-1"></i>
                              {operation.timeNorm}
                            </span>
                            <span className={`px-2 py-1 rounded-full text-xs font-medium ${getQualificationColor(operation.qualification)}`}>
                              {operation.qualification}
                            </span>
                          </div>
                        </div>
                      </div>
                      <div className="text-gray-400">
                        <i className={`ri-arrow-${selectedOperation === operation.id ? 'up' : 'down'}-s-line text-xl`}></i>
                      </div>
                    </div>

                    {selectedOperation === operation.id && (
                      <div className="mt-6 pt-4 border-t border-gray-200">
                        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                          <div>
                            <p className="text-gray-700 mb-4">{operation.description}</p>
                            
                            <div className="mb-4">
                              <h6 className="font-medium text-gray-900 mb-2">Необходимые материалы:</h6>
                              <div className="flex flex-wrap gap-2">
                                {operation.materials.map((material: string, idx: number) => (
                                  <span key={idx} className="inline-flex items-center px-2 py-1 text-xs bg-green-100 text-green-700 rounded-full">
                                    <i className="ri-checkbox-circle-line mr-1"></i>
                                    {material}
                                  </span>
                                ))}
                              </div>
                            </div>

                            <div className="mb-4">
                              <h6 className="font-medium text-gray-900 mb-2">Инструменты и оборудование:</h6>
                              <div className="flex flex-wrap gap-2">
                                {operation.tools.map((tool: string, idx: number) => (
                                  <span key={idx} className="inline-flex items-center px-2 py-1 text-xs bg-blue-100 text-blue-700 rounded-full">
                                    <i className="ri-tools-line mr-1"></i>
                                    {tool}
                                  </span>
                                ))}
                              </div>
                            </div>
                          </div>

                          <div>
                            <div className="mb-4">
                              <h6 className="font-medium text-gray-900 mb-2">Контрольные точки:</h6>
                              <div className="space-y-2">
                                {operation.controlPoints.map((point: string, idx: number) => (
                                  <div key={idx} className="flex items-center space-x-2">
                                    <div className="w-2 h-2 bg-orange-500 rounded-full"></div>
                                    <span className="text-sm text-gray-700">{point}</span>
                                  </div>
                                ))}
                              </div>
                            </div>

                            <div className="bg-gray-50 p-4 rounded-lg">
                              <div className="flex items-center space-x-3 mb-3">
                                <div className="w-8 h-8 bg-gray-600 rounded-lg flex items-center justify-center">
                                  <i className="ri-user-gear-line text-white"></i>
                                </div>
                                <div>
                                  <div className="font-medium text-gray-900">Требования к исполнителю</div>
                                  <div className="text-sm text-gray-600">{operation.qualification}</div>
                                </div>
                              </div>
                              <div className="flex space-x-2">
                                <button className="flex-1 px-3 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700 transition-colors text-sm whitespace-nowrap">
                                  <i className="ri-play-line mr-1"></i>
                                  Начать операцию
                                </button>
                                <button className="px-3 py-2 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-100 transition-colors text-sm whitespace-nowrap">
                                  <i className="ri-bookmark-line mr-1"></i>
                                  В избранное
                                </button>
                              </div>
                            </div>
                          </div>
                        </div>
                      </div>
                    )}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* Дополнительная информация */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="bg-blue-50 p-6 rounded-lg">
          <div className="flex items-center space-x-3 mb-4">
            <div className="w-10 h-10 bg-blue-500 rounded-lg flex items-center justify-center">
              <i className="ri-time-line text-white"></i>
            </div>
            <div>
              <div className="font-medium text-blue-900">Нормы времени</div>
              <div className="text-sm text-blue-700">ГОСТ 24.701-86</div>
            </div>
          </div>
          <p className="text-sm text-blue-800">
            Временные нормы установлены на основе хронометражных исследований и утверждены техническим советом предприятия.
          </p>
        </div>

        <div className="bg-green-50 p-6 rounded-lg">
          <div className="flex items-center space-x-3 mb-4">
            <div className="w-10 h-10 bg-green-500 rounded-lg flex items-center justify-center">
              <i className="ri-shield-check-line text-white"></i>
            </div>
            <div>
              <div className="font-medium text-green-900">Контроль качества</div>
              <div className="text-sm text-green-700">ТУ 9398-001-12345678</div>
            </div>
          </div>
          <p className="text-sm text-green-800">
            Каждая операция содержит обязательные контрольные точки для обеспечения качества готового изделия.
          </p>
        </div>

        <div className="bg-orange-50 p-6 rounded-lg">
          <div className="flex items-center space-x-3 mb-4">
            <div className="w-10 h-10 bg-orange-500 rounded-lg flex items-center justify-center">
              <i className="ri-graduation-cap-line text-white"></i>
            </div>
            <div>
              <div className="font-medium text-orange-900">Квалификация</div>
              <div className="text-sm text-orange-700">Разряды по ЕТС</div>
            </div>
          </div>
          <p className="text-sm text-orange-800">
            Требуемая квалификация указана согласно Единому тарифно-квалификационному справочнику работ и профессий.
          </p>
        </div>
      </div>
    </div>
  );
}