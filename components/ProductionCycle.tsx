'use client';

import { useState } from 'react';

interface ProductionCycleProps {
  orderId: string;
}

export default function ProductionCycle({ orderId }: ProductionCycleProps) {
  const [activeStage, setActiveStage] = useState(2);

  const productionStages = [
    {
      id: 1,
      title: 'Получение заказа',
      description: 'Заказ получен от медотдела после одобрения комиссии',
      status: 'completed',
      startDate: '2025-01-10',
      endDate: '2025-01-10',
      responsible: 'Медотдел',
      documents: ['Решение комиссии', 'Направление пациента', 'Медицинские справки'],
      nextAction: 'Передача в производственный цех'
    },
    {
      id: 2,
      title: 'Снятие мерок и слепков',
      description: 'Индивидуальные мерки пациента и изготовление слепков',
      status: 'in_progress',
      startDate: '2025-01-12',
      endDate: null,
      responsible: 'Сулайманов К.Т.',
      documents: ['Антропометрические данные', 'Гипсовый слепок', 'Фото культи'],
      nextAction: 'Создание технического задания'
    },
    {
      id: 3,
      title: 'Техническое задание',
      description: 'Детальное техническое задание для производственного цеха',
      status: 'pending',
      startDate: null,
      endDate: null,
      responsible: 'Сулайманов К.Т.',
      documents: ['Техническое задание', 'Чертежи', 'Спецификация материалов'],
      nextAction: 'Начало изготовления'
    },
    {
      id: 4,
      title: 'Изготовление изделия',
      description: 'Изготовление протеза по технологической карте',
      status: 'pending',
      startDate: null,
      endDate: null,
      responsible: 'Производственный цех',
      documents: ['Технологическая карта', 'Журнал работ', 'Промежуточные фото'],
      nextAction: 'Первичная примерка'
    },
    {
      id: 5,
      title: 'Первичная примерка',
      description: 'Примерка с пациентом и выявление необходимых корректировок',
      status: 'pending',
      startDate: null,
      endDate: null,
      responsible: 'Сулайманов К.Т.',
      documents: ['Протокол примерки', 'Список корректировок', 'Фото подгонки'],
      nextAction: 'Корректировка и доводка'
    },
    {
      id: 6,
      title: 'Доводка и корректировка',
      description: 'Устранение выявленных недостатков и окончательная подгонка',
      status: 'pending',
      startDate: null,
      endDate: null,
      responsible: 'Производственный цех',
      documents: ['Журнал корректировок', 'Контрольные измерения'],
      nextAction: 'Контроль качества'
    },
    {
      id: 7,
      title: 'Контроль качества (ОТК)',
      description: 'Проверка качества изделия отделом технического контроля',
      status: 'pending',
      startDate: null,
      endDate: null,
      responsible: 'Отдел ОТК',
      documents: ['Протокол ОТК', 'Сертификат качества', 'Паспорт изделия'],
      nextAction: 'Передача на склад'
    },
    {
      id: 8,
      title: 'Передача готового изделия',
      description: 'Передача готового изделия на склад для выдачи пациенту',
      status: 'pending',
      startDate: null,
      endDate: null,
      responsible: 'Склад',
      documents: ['Акт приемки', 'Инструкция по эксплуатации', 'Гарантийный талон'],
      nextAction: 'Выдача пациенту'
    }
  ];

  const getStatusInfo = (status: string) => {
    switch (status) {
      case 'completed':
        return { 
          bg: 'bg-green-100', 
          text: 'text-green-800', 
          label: 'Завершено', 
          icon: 'ri-check-line',
          iconColor: 'text-green-600'
        };
      case 'in_progress':
        return { 
          bg: 'bg-blue-100', 
          text: 'text-blue-800', 
          label: 'Выполняется', 
          icon: 'ri-play-circle-line',
          iconColor: 'text-blue-600'
        };
      case 'pending':
        return { 
          bg: 'bg-gray-100', 
          text: 'text-gray-800', 
          label: 'Ожидание', 
          icon: 'ri-time-line',
          iconColor: 'text-gray-400'
        };
      case 'delayed':
        return { 
          bg: 'bg-red-100', 
          text: 'text-red-800', 
          label: 'Просрочено', 
          icon: 'ri-error-warning-line',
          iconColor: 'text-red-600'
        };
      default:
        return { 
          bg: 'bg-gray-100', 
          text: 'text-gray-800', 
          label: 'Неизвестно', 
          icon: 'ri-question-line',
          iconColor: 'text-gray-400'
        };
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h3 className="text-lg font-semibold text-gray-900">Производственный цикл</h3>
        <div className="flex space-x-3">
          <button className="px-4 py-2 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-100 transition-colors whitespace-nowrap">
            <i className="ri-download-line mr-2"></i>
            Технологическая карта
          </button>
          <button className="px-4 py-2 bg-[#2E86AB] text-white rounded-lg hover:bg-blue-600 transition-colors whitespace-nowrap">
            <i className="ri-arrow-right-line mr-2"></i>
            Перейти к следующему этапу
          </button>
        </div>
      </div>

      <div className="relative">
        <div className="absolute left-8 top-0 bottom-0 w-0.5 bg-gray-200"></div>
        
        <div className="space-y-6">
          {productionStages.map((stage, index) => {
            const statusInfo = getStatusInfo(stage.status);
            const isActive = activeStage === stage.id;
            
            return (
              <div
                key={stage.id}
                className={`relative cursor-pointer ${isActive ? 'transform scale-[1.01]' : ''}`}
                onClick={() => setActiveStage(stage.id)}
              >
                <div className="absolute left-6 w-4 h-4 bg-white border-2 border-gray-300 rounded-full flex items-center justify-center z-10">
                  <i className={`${statusInfo.icon} text-xs ${statusInfo.iconColor}`}></i>
                </div>

                <div className={`ml-16 p-6 rounded-lg border transition-all ${
                  isActive 
                    ? 'border-[#2E86AB] bg-blue-50 shadow-md' 
                    : 'border-gray-200 bg-white hover:border-gray-300 hover:shadow-sm'
                }`}>
                  <div className="flex items-center justify-between mb-3">
                    <div className="flex items-center space-x-3">
                      <span className="text-sm font-medium text-gray-500">Этап {stage.id}</span>
                      <h4 className="text-lg font-medium text-gray-900">{stage.title}</h4>
                    </div>
                    <span className={`inline-flex items-center px-2 py-1 text-xs font-medium rounded-full ${statusInfo.bg} ${statusInfo.text}`}>
                      {statusInfo.label}
                    </span>
                  </div>

                  <p className="text-gray-600 mb-4">{stage.description}</p>

                  <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-4">
                    <div>
                      <span className="text-sm font-medium text-gray-700">Начало:</span>
                      <div className="text-gray-900 mt-1">
                        {stage.startDate || 'Не начато'}
                      </div>
                    </div>
                    <div>
                      <span className="text-sm font-medium text-gray-700">Завершение:</span>
                      <div className="text-gray-900 mt-1">
                        {stage.endDate || 'В процессе'}
                      </div>
                    </div>
                    <div>
                      <span className="text-sm font-medium text-gray-700">Ответственный:</span>
                      <div className="text-gray-900 mt-1">{stage.responsible}</div>
                    </div>
                  </div>

                  <div className="mb-4">
                    <span className="text-sm font-medium text-gray-700 mb-2 block">Документы:</span>
                    <div className="flex flex-wrap gap-2">
                      {stage.documents.map((doc, docIndex) => (
                        <span 
                          key={docIndex}
                          className="inline-flex items-center px-2 py-1 text-xs bg-gray-100 text-gray-700 rounded-full"
                        >
                          <i className="ri-file-text-line mr-1"></i>
                          {doc}
                        </span>
                      ))}
                    </div>
                  </div>

                  <div className="mb-4">
                    <span className="text-sm font-medium text-gray-700">Следующее действие:</span>
                    <div className="text-blue-600 mt-1">{stage.nextAction}</div>
                  </div>

                  {isActive && (
                    <div className="flex space-x-3 pt-4 border-t border-gray-200">
                      {stage.status === 'in_progress' && (
                        <>
                          <button className="px-4 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700 transition-colors whitespace-nowrap text-sm">
                            <i className="ri-check-line mr-2"></i>
                            Завершить этап
                          </button>
                          <button className="px-4 py-2 bg-orange-600 text-white rounded-lg hover:bg-orange-700 transition-colors whitespace-nowrap text-sm">
                            <i className="ri-pause-line mr-2"></i>
                            Приостановить
                          </button>
                        </>
                      )}
                      {stage.status === 'pending' && (
                        <button className="px-4 py-2 bg-[#2E86AB] text-white rounded-lg hover:bg-blue-600 transition-colors whitespace-nowrap text-sm">
                          <i className="ri-play-line mr-2"></i>
                          Начать этап
                        </button>
                      )}
                      <button className="px-4 py-2 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-100 transition-colors whitespace-nowrap text-sm">
                        <i className="ri-file-add-line mr-2"></i>
                        Добавить документ
                      </button>
                      <button className="px-4 py-2 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-100 transition-colors whitespace-nowrap text-sm">
                        <i className="ri-edit-line mr-2"></i>
                        Редактировать
                      </button>
                    </div>
                  )}
                </div>
              </div>
            );
          })}
        </div>
      </div>

      <div className="bg-yellow-50 p-4 rounded-lg border border-yellow-200">
        <div className="flex items-start space-x-3">
          <div className="w-6 h-6 flex items-center justify-center text-yellow-600">
            <i className="ri-lightbulb-line"></i>
          </div>
          <div>
            <h4 className="font-medium text-yellow-900 mb-1">Производственные стандарты</h4>
            <div className="text-sm text-yellow-800 space-y-1">
              <p>• Каждый этап должен быть задокументирован с указанием даты и ответственного</p>
              <p>• Все промежуточные результаты фотографируются для контроля качества</p>
              <p>• Отклонения от технологической карты требуют согласования с ОТК</p>
              <p>• Пациент уведомляается о переходе к этапам примерки и готовности изделия</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}