'use client';

import { useState } from 'react';

interface FittingScheduleProps {
  orderId: string;
}

export default function FittingSchedule({ orderId }: FittingScheduleProps) {
  const [activeStage, setActiveStage] = useState(1);

  const fittingStages = [
    {
      id: 1,
      title: 'Примерка 1: Первичная подгонка',
      description: 'Первичная проверка посадки, выявление основных проблем',
      plannedDate: '2025-01-18',
      actualDate: null,
      status: 'scheduled',
      notes: 'Проверка длины культи, комфортность посадки гильзы',
      responsible: 'Сулайманов К.Т.'
    },
    {
      id: 2,
      title: 'Примерка 2: Промежуточная корректировка',
      description: 'Настройка механических узлов, коррекция выявленных недостатков',
      plannedDate: '2025-01-22',
      actualDate: null,
      status: 'pending',
      notes: 'Настройка голеностопного узла, проверка походки',
      responsible: 'Сулайманов К.Т.'
    },
    {
      id: 3,
      title: 'Примерка 3: Финальная приемка',
      description: 'Окончательная подгонка, передача изделия пациенту',
      plannedDate: '2025-01-25',
      actualDate: null,
      status: 'pending',
      notes: 'Финальный контроль качества, инструктаж пациента',
      responsible: 'Сулайманов К.Т.'
    }
  ];

  const getStatusBadge = (status: string) => {
    switch (status) {
      case 'completed':
        return { bg: 'bg-green-100', text: 'text-green-800', label: 'Завершено', icon: 'ri-check-line' };
      case 'scheduled':
        return { bg: 'bg-blue-100', text: 'text-blue-800', label: 'Назначено', icon: 'ri-calendar-line' };
      case 'pending':
        return { bg: 'bg-gray-100', text: 'text-gray-800', label: 'Ожидание', icon: 'ri-time-line' };
      case 'missed':
        return { bg: 'bg-red-100', text: 'text-red-800', label: 'Пропущено', icon: 'ri-close-line' };
      default:
        return { bg: 'bg-gray-100', text: 'text-gray-800', label: 'Неизвестно', icon: 'ri-question-line' };
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h3 className="text-lg font-semibold text-gray-900">Календарь примерок</h3>
        <button className="px-4 py-2 bg-[#2E86AB] text-white rounded-lg hover:bg-blue-600 transition-colors whitespace-nowrap">
          <i className="ri-calendar-event-line mr-2"></i>
          Назначить примерку
        </button>
      </div>

      <div className="relative">
        <div className="absolute left-8 top-0 bottom-0 w-0.5 bg-gray-200"></div>
        
        <div className="space-y-8">
          {fittingStages.map((stage, index) => {
            const statusBadge = getStatusBadge(stage.status);
            const isActive = activeStage === stage.id;
            
            return (
              <div
                key={stage.id}
                className={`relative cursor-pointer ${isActive ? 'transform scale-[1.02]' : ''}`}
                onClick={() => setActiveStage(stage.id)}
              >
                <div className="absolute left-6 w-4 h-4 bg-white border-2 border-gray-300 rounded-full flex items-center justify-center">
                  <div className={`w-2 h-2 rounded-full ${
                    stage.status === 'completed' ? 'bg-green-500' :
                    stage.status === 'scheduled' ? 'bg-blue-500' :
                    stage.status === 'missed' ? 'bg-red-500' : 'bg-gray-400'
                  }`}></div>
                </div>

                <div className={`ml-16 p-6 rounded-lg border transition-all ${
                  isActive 
                    ? 'border-[#2E86AB] bg-blue-50 shadow-md' 
                    : 'border-gray-200 bg-white hover:border-gray-300 hover:shadow-sm'
                }`}>
                  <div className="flex items-center justify-between mb-3">
                    <h4 className="text-lg font-medium text-gray-900">{stage.title}</h4>
                    <span className={`inline-flex items-center px-2 py-1 text-xs font-medium rounded-full ${statusBadge.bg} ${statusBadge.text}`}>
                      <i className={`${statusBadge.icon} mr-1`}></i>
                      {statusBadge.label}
                    </span>
                  </div>

                  <p className="text-gray-600 mb-4">{stage.description}</p>

                  <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-4">
                    <div>
                      <span className="text-sm font-medium text-gray-700">Планируемая дата:</span>
                      <div className="text-gray-900 mt-1">{stage.plannedDate}</div>
                    </div>
                    <div>
                      <span className="text-sm font-medium text-gray-700">Фактическая дата:</span>
                      <div className="text-gray-900 mt-1">
                        {stage.actualDate || 'Не назначена'}
                      </div>
                    </div>
                    <div>
                      <span className="text-sm font-medium text-gray-700">Ответственный:</span>
                      <div className="text-gray-900 mt-1">{stage.responsible}</div>
                    </div>
                  </div>

                  <div className="mb-4">
                    <span className="text-sm font-medium text-gray-700">Примечания:</span>
                    <div className="text-gray-900 mt-1">{stage.notes}</div>
                  </div>

                  {isActive && (
                    <div className="flex space-x-3 pt-4 border-t border-gray-200">
                      {stage.status === 'scheduled' && (
                        <>
                          <button className="px-4 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700 transition-colors whitespace-nowrap text-sm">
                            <i className="ri-check-line mr-2"></i>
                            Отметить выполненным
                          </button>
                          <button className="px-4 py-2 bg-orange-600 text-white rounded-lg hover:bg-orange-700 transition-colors whitespace-nowrap text-sm">
                            <i className="ri-calendar-event-line mr-2"></i>
                            Перенести дату
                          </button>
                        </>
                      )}
                      {stage.status === 'pending' && (
                        <button className="px-4 py-2 bg-[#2E86AB] text-white rounded-lg hover:bg-blue-600 transition-colors whitespace-nowrap text-sm">
                          <i className="ri-calendar-schedule-line mr-2"></i>
                          Назначить дату
                        </button>
                      )}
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

      <div className="bg-blue-50 p-4 rounded-lg border border-blue-200">
        <div className="flex items-start space-x-3">
          <div className="w-6 h-6 flex items-center justify-center text-blue-600">
            <i className="ri-information-line"></i>
          </div>
          <div>
            <h4 className="font-medium text-blue-900 mb-1">Важная информация</h4>
            <div className="text-sm text-blue-800 space-y-1">
              <p>• Все три примерки являются обязательными для качественной подгонки изделия</p>
              <p>• Между примерками должно пройти не менее 2-3 дней для корректировок</p>
              <p>• При пропуске примерки необходимо назначить новую дату в течение недели</p>
              <p>• Пациент получает SMS-уведомления за день до каждой примерки</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}