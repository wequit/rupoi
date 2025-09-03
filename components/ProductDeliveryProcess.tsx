'use client';
import { useState } from 'react';

interface DeliveryProcess {
  id: string;
  patientName: string;
  productName: string;
  orderNumber: string;
  appointmentTime: string;
  currentStep: number;
  completedSteps: number[];
  documents: {
    passport: boolean;
    msek: boolean;
    receipt: boolean;
    warranty: boolean;
    instruction: boolean;
  };
  verification: {
    identity: boolean;
    personalData: boolean;
    productCheck: boolean;
    fitting: boolean;
    instructions: boolean;
    signature: boolean;
  };
}

export default function ProductDeliveryProcess() {
  const [activeDelivery, setActiveDelivery] = useState<DeliveryProcess | null>(null);
  const [showDeliveryModal, setShowDeliveryModal] = useState(false);

  const deliverySteps = [
    { id: 1, title: 'Идентификация пациента', icon: 'ri-user-search-line' },
    { id: 2, title: 'Сверка данных', icon: 'ri-check-double-line' },
    { id: 3, title: 'Примерка изделия', icon: 'ri-heart-pulse-line' },
    { id: 4, title: 'Инструктаж', icon: 'ri-presentation-line' },
    { id: 5, title: 'Документооборот', icon: 'ri-file-text-line' },
    { id: 6, title: 'Завершение выдачи', icon: 'ri-check-line' }
  ];

  const pendingDeliveries = [
    {
      id: '1',
      patientName: 'Асанов Нурбек Талантбекович',
      productName: 'Протез голени модульный с коленным узлом',
      orderNumber: 'ЗП-2024-0089',
      appointmentTime: '2024-01-16T09:30:00',
      currentStep: 1,
      completedSteps: [],
      documents: {
        passport: false,
        msek: false,
        receipt: false,
        warranty: false,
        instruction: false
      },
      verification: {
        identity: false,
        personalData: false,
        productCheck: false,
        fitting: false,
        instructions: false,
        signature: false
      }
    },
    {
      id: '2',
      patientName: 'Султанова Айжамал Бакытовна',
      productName: 'Ортопедическая обувь индивидуальная',
      orderNumber: 'ЗО-2024-0156',
      appointmentTime: '2024-01-16T11:00:00',
      currentStep: 3,
      completedSteps: [1, 2],
      documents: {
        passport: true,
        msek: true,
        receipt: false,
        warranty: false,
        instruction: false
      },
      verification: {
        identity: true,
        personalData: true,
        productCheck: false,
        fitting: false,
        instructions: false,
        signature: false
      }
    }
  ];

  const handleStartDelivery = (delivery: DeliveryProcess) => {
    setActiveDelivery(delivery);
    setShowDeliveryModal(true);
  };

  const handleStepComplete = (stepId: number) => {
    if (activeDelivery) {
      const updatedDelivery = {
        ...activeDelivery,
        completedSteps: [...activeDelivery.completedSteps, stepId],
        currentStep: stepId + 1
      };
      setActiveDelivery(updatedDelivery);
    }
  };

  const handleVerificationChange = (field: keyof DeliveryProcess['verification']) => {
    if (activeDelivery) {
      setActiveDelivery({
        ...activeDelivery,
        verification: {
          ...activeDelivery.verification,
          [field]: !activeDelivery.verification[field]
        }
      });
    }
  };

  const getStepStatus = (stepId: number) => {
    if (!activeDelivery) return 'pending';
    if (activeDelivery.completedSteps.includes(stepId)) return 'completed';
    if (activeDelivery.currentStep === stepId) return 'active';
    return 'pending';
  };

  const getStepColor = (status: string) => {
    switch (status) {
      case 'completed': return 'bg-green-100 text-green-800 border-green-200';
      case 'active': return 'bg-blue-100 text-blue-800 border-blue-200';
      default: return 'bg-gray-100 text-gray-600 border-gray-200';
    }
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-xl font-semibold text-gray-900">Процедура выдачи изделий</h2>
          <p className="text-sm text-gray-600 mt-1">Пошаговый контроль выдачи готовых изделий пациентам</p>
        </div>
        <div className="text-sm text-gray-500">
          Ожидают выдачи: {pendingDeliveries.length} изделий
        </div>
      </div>

      {/* Pending Deliveries */}
      <div className="bg-white rounded-lg shadow overflow-hidden">
        <div className="p-6 border-b border-gray-200">
          <h3 className="text-lg font-medium text-gray-900">Готовые к выдаче сегодня</h3>
        </div>
        
        <div className="overflow-x-auto">
          <table className="min-w-full divide-y divide-gray-200">
            <thead className="bg-gray-50">
              <tr>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Время записи
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Пациент
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Изделие
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Прогресс
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Действия
                </th>
              </tr>
            </thead>
            <tbody className="bg-white divide-y divide-gray-200">
              {pendingDeliveries.map((delivery) => (
                <tr key={delivery.id} className="hover:bg-gray-50">
                  <td className="px-6 py-4 whitespace-nowrap">
                    <div className="text-sm font-medium text-gray-900">
                      {new Date(delivery.appointmentTime).toLocaleTimeString('ru-RU', { hour: '2-digit', minute: '2-digit' })}
                    </div>
                    <div className="text-xs text-gray-500">
                      {new Date(delivery.appointmentTime).toLocaleDateString('ru-RU')}
                    </div>
                  </td>
                  <td className="px-6 py-4">
                    <div className="text-sm font-medium text-gray-900">{delivery.patientName}</div>
                    <div className="text-xs text-gray-500">{delivery.orderNumber}</div>
                  </td>
                  <td className="px-6 py-4">
                    <div className="text-sm text-gray-900">{delivery.productName}</div>
                  </td>
                  <td className="px-6 py-4">
                    <div className="flex items-center space-x-2">
                      <div className="text-sm text-gray-900">
                        Этап {delivery.currentStep} из 6
                      </div>
                      <div className="w-20 bg-gray-200 rounded-full h-2">
                        <div 
                          className="bg-blue-600 h-2 rounded-full transition-all"
                          style={{ width: `${(delivery.completedSteps.length / 6) * 100}%` }}
                        />
                      </div>
                    </div>
                    <div className="text-xs text-gray-500 mt-1">
                      {delivery.completedSteps.length} из 6 этапов завершено
                    </div>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-right text-sm font-medium">
                    <button
                      onClick={() => handleStartDelivery(delivery)}
                      className="bg-blue-600 text-white px-3 py-1.5 rounded-md hover:bg-blue-700 cursor-pointer whitespace-nowrap text-xs"
                    >
                      {delivery.currentStep === 1 ? 'Начать выдачу' : 'Продолжить'}
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Delivery Process Modal */}
      {showDeliveryModal && activeDelivery && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
          <div className="bg-white rounded-lg p-6 w-full max-w-4xl mx-4 max-h-[90vh] overflow-y-auto">
            <div className="flex items-center justify-between mb-6">
              <div>
                <h3 className="text-lg font-semibold text-gray-900">
                  Выдача изделия: {activeDelivery.orderNumber}
                </h3>
                <p className="text-sm text-gray-600">{activeDelivery.patientName}</p>
              </div>
              <button
                onClick={() => setShowDeliveryModal(false)}
                className="text-gray-400 hover:text-gray-600 cursor-pointer"
              >
                <div className="w-6 h-6 flex items-center justify-center ri-close-line" />
              </button>
            </div>

            {/* Progress Steps */}
            <div className="mb-8">
              <div className="flex items-center justify-between">
                {deliverySteps.map((step, index) => (
                  <div key={step.id} className="flex flex-col items-center">
                    <div className={`w-10 h-10 rounded-full border-2 flex items-center justify-center ${getStepColor(getStepStatus(step.id))}`}>
                      <div className={`w-5 h-5 flex items-center justify-center ${step.icon}`} />
                    </div>
                    <div className="text-xs text-center mt-2 max-w-20">
                      {step.title}
                    </div>
                    {index < deliverySteps.length - 1 && (
                      <div className={`absolute h-0.5 mt-5 ${
                        getStepStatus(step.id) === 'completed' ? 'bg-green-300' : 'bg-gray-200'
                      }`} style={{ width: '80px', left: `${(index * 80) + 40}px` }} />
                    )}
                  </div>
                ))}
              </div>
            </div>

            <div className="grid grid-cols-2 gap-6">
              {/* Current Step Content */}
              <div className="space-y-6">
                <div className="bg-blue-50 p-4 rounded-lg">
                  <h4 className="font-medium text-gray-900 mb-3">
                    Текущий этап: {deliverySteps[activeDelivery.currentStep - 1]?.title}
                  </h4>
                  
                  {activeDelivery.currentStep === 1 && (
                    <div className="space-y-3">
                      <h5 className="text-sm font-medium text-gray-700">Идентификация и проверка</h5>
                      <div className="space-y-2">
                        <label className="flex items-center">
                          <input 
                            type="checkbox" 
                            checked={activeDelivery.verification.identity}
                            onChange={() => handleVerificationChange('identity')}
                            className="rounded border-gray-300 mr-2" 
                          />
                          <span className="text-sm">Проверен паспорт/ID карта</span>
                        </label>
                        <label className="flex items-center">
                          <input 
                            type="checkbox" 
                            checked={activeDelivery.verification.personalData}
                            onChange={() => handleVerificationChange('personalData')}
                            className="rounded border-gray-300 mr-2" 
                          />
                          <span className="text-sm">Сверка ИНН и личных данных</span>
                        </label>
                      </div>
                    </div>
                  )}
                  
                  {activeDelivery.currentStep === 3 && (
                    <div className="space-y-3">
                      <h5 className="text-sm font-medium text-gray-700">Примерка и проверка</h5>
                      <div className="space-y-2">
                        <label className="flex items-center">
                          <input 
                            type="checkbox" 
                            checked={activeDelivery.verification.productCheck}
                            onChange={() => handleVerificationChange('productCheck')}
                            className="rounded border-gray-300 mr-2" 
                          />
                          <span className="text-sm">Визуальная проверка изделия</span>
                        </label>
                        <label className="flex items-center">
                          <input 
                            type="checkbox" 
                            checked={activeDelivery.verification.fitting}
                            onChange={() => handleVerificationChange('fitting')}
                            className="rounded border-gray-300 mr-2" 
                          />
                          <span className="text-sm">Примерка совместно с пациентом</span>
                        </label>
                      </div>
                    </div>
                  )}
                  
                  {activeDelivery.currentStep === 4 && (
                    <div className="space-y-3">
                      <h5 className="text-sm font-medium text-gray-700">Инструктаж пациента</h5>
                      <div className="space-y-2">
                        <label className="flex items-center">
                          <input 
                            type="checkbox" 
                            checked={activeDelivery.verification.instructions}
                            onChange={() => handleVerificationChange('instructions')}
                            className="rounded border-gray-300 mr-2" 
                          />
                          <span className="text-sm">Правила использования изделия</span>
                        </label>
                        <label className="flex items-center">
                          <input type="checkbox" className="rounded border-gray-300 mr-2" />
                          <span className="text-sm">Инструкция по уходу и обслуживанию</span>
                        </label>
                        <label className="flex items-center">
                          <input type="checkbox" className="rounded border-gray-300 mr-2" />
                          <span className="text-sm">Гарантийные обязательства</span>
                        </label>
                      </div>
                    </div>
                  )}
                </div>
                
                <div className="flex justify-between">
                  <button
                    onClick={() => handleStepComplete(activeDelivery.currentStep)}
                    disabled={activeDelivery.currentStep > 6}
                    className="bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 disabled:bg-gray-400 cursor-pointer whitespace-nowrap"
                  >
                    Завершить этап
                  </button>
                  {activeDelivery.currentStep > 6 && (
                    <button
                      className="bg-green-600 text-white px-4 py-2 rounded-lg hover:bg-green-700 cursor-pointer whitespace-nowrap"
                    >
                      Завершить выдачу
                    </button>
                  )}
                </div>
              </div>

              {/* Documents Checklist */}
              <div className="space-y-6">
                <div className="bg-gray-50 p-4 rounded-lg">
                  <h4 className="font-medium text-gray-900 mb-3">Документооборот при выдаче</h4>
                  <div className="space-y-2">
                    <label className="flex items-center">
                      <input 
                        type="checkbox" 
                        checked={activeDelivery.documents.receipt}
                        className="rounded border-gray-300 mr-2" 
                      />
                      <span className="text-sm">Накладная на выдачу (2 экз.)</span>
                    </label>
                    <label className="flex items-center">
                      <input 
                        type="checkbox" 
                        className="rounded border-gray-300 mr-2" 
                      />
                      <span className="text-sm">Расписка пациента в получении</span>
                    </label>
                    <label className="flex items-center">
                      <input 
                        type="checkbox" 
                        checked={activeDelivery.documents.warranty}
                        className="rounded border-gray-300 mr-2" 
                      />
                      <span className="text-sm">Гарантийный талон</span>
                    </label>
                    <label className="flex items-center">
                      <input 
                        type="checkbox" 
                        checked={activeDelivery.documents.instruction}
                        className="rounded border-gray-300 mr-2" 
                      />
                      <span className="text-sm">Инструкция по эксплуатации</span>
                    </label>
                    <label className="flex items-center">
                      <input 
                        type="checkbox" 
                        checked={activeDelivery.verification.signature}
                        onChange={() => handleVerificationChange('signature')}
                        className="rounded border-gray-300 mr-2" 
                      />
                      <span className="text-sm">Запись в журнале выдачи</span>
                    </label>
                  </div>
                </div>

                <div className="bg-yellow-50 p-4 rounded-lg">
                  <h4 className="font-medium text-gray-900 mb-2">Важные напоминания</h4>
                  <ul className="text-sm text-gray-700 space-y-1">
                    <li>• Убедитесь в правильности подгонки изделия</li>
                    <li>• Проведите полный инструктаж по использованию</li>
                    <li>• Все документы должны быть подписаны</li>
                    <li>• Внесите запись в журнал выдачи</li>
                  </ul>
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Примечания</label>
                  <textarea
                    rows={3}
                    className="w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm text-sm"
                    placeholder="Дополнительные отметки о выдаче изделия..."
                  />
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}