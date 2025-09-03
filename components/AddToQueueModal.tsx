'use client';

import { useState } from 'react';

interface Patient {
  id: string;
  name: string;
  inn: string;
  category: string;
  autoPriority: string;
}

interface AddToQueueModalProps {
  onClose: () => void;
}

export default function AddToQueueModal({ onClose }: AddToQueueModalProps) {
  const [step, setStep] = useState(1);
  const [formData, setFormData] = useState({
    patientSearch: '',
    selectedPatient: null as Patient | null,
    queueType: '',
    priority: '',
    priorityReason: '',
    plannedDate: '',
    documents: [] as string[],
    notes: ''
  });

  const queueTypes = [
    'Протезы верхних конечностей',
    'Протезы нижних конечностей', 
    'Ортопедическая обувь',
    'Изделия Оттобок',
    'Ремонт протеза верхней конечности',
    'Ремонт протеза нижней конечности',
    'Ремонт ортопедической обуви',
    'Кресло-коляска',
    'Слуховой аппарат',
    'Предметы гигиены жизни'
  ];

  const requiredDocuments = [
    'Справка МСЭК о группе инвалидности',
    'Медицинское заключение',
    'Копия документа личности',
    'Рентгеновские снимки',
    'Фотографии дефекта',
    'Справка о льготной категории'
  ];

  const mockPatients = [
    {
      id: '2025-0001',
      name: 'Абдыкадыров Азамат Токтосунович',
      inn: '12345678901234',
      category: 'ЛОВЗ до 18 лет',
      autoPriority: 'urgent'
    },
    {
      id: '2025-0002',
      name: 'Турсунова Айгуль Бактыбековна',
      inn: '98765432109876', 
      category: 'Инвалиды труда',
      autoPriority: 'medium'
    }
  ];

  const handlePatientSearch = () => {
    // Имитация поиска пациента
    const found = mockPatients.find(p => 
      p.inn.includes(formData.patientSearch) || 
      p.name.toLowerCase().includes(formData.patientSearch.toLowerCase())
    );
    
    if (found) {
      setFormData({
        ...formData,
        selectedPatient: found,
        priority: found.autoPriority,
        priorityReason: `Автоматический приоритет: ${found.category}`
      });
      setStep(2);
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    console.log('Добавление в очередь:', formData);
    onClose();
  };

  const getPriorityColor = (priority: string) => {
    switch (priority) {
      case 'urgent':
        return 'text-red-600';
      case 'high':
        return 'text-red-500';
      case 'medium':
        return 'text-orange-500';
      default:
        return 'text-gray-600';
    }
  };

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
      <div className="bg-white rounded-xl max-w-3xl w-full max-h-[95vh] overflow-y-auto">
        <div className="p-6 border-b border-gray-200">
          <div className="flex items-center justify-between">
            <div>
              <h2 className="text-2xl font-semibold text-gray-900">Постановка в очередь</h2>
              <div className="flex items-center space-x-2 mt-2">
                <div className={`w-8 h-8 rounded-full flex items-center justify-center text-sm font-medium ${
                  step >= 1 ? 'bg-[#2E86AB] text-white' : 'bg-gray-200 text-gray-600'
                }`}>1</div>
                <div className={`h-1 w-12 ${step >= 2 ? 'bg-[#2E86AB]' : 'bg-gray-200'}`}></div>
                <div className={`w-8 h-8 rounded-full flex items-center justify-center text-sm font-medium ${
                  step >= 2 ? 'bg-[#2E86AB] text-white' : 'bg-gray-200 text-gray-600'
                }`}>2</div>
                <div className={`h-1 w-12 ${step >= 3 ? 'bg-[#2E86AB]' : 'bg-gray-200'}`}></div>
                <div className={`w-8 h-8 rounded-full flex items-center justify-center text-sm font-medium ${
                  step >= 3 ? 'bg-[#2E86AB] text-white' : 'bg-gray-200 text-gray-600'
                }`}>3</div>
              </div>
            </div>
            <button
              onClick={onClose}
              className="w-8 h-8 flex items-center justify-center text-gray-400 hover:text-gray-600 rounded-lg hover:bg-gray-100 transition-colors cursor-pointer"
            >
              <i className="ri-close-line text-xl"></i>
            </button>
          </div>
        </div>

        <div className="p-6">
          {step === 1 && (
            <div className="space-y-6">
              <div>
                <h3 className="text-lg font-medium text-gray-900 mb-4">Поиск пациента</h3>
                <div className="flex space-x-4">
                  <div className="flex-1">
                    <input
                      type="text"
                      value={formData.patientSearch}
                      onChange={(e) => setFormData({...formData, patientSearch: e.target.value})}
                      placeholder="Введите ИНН или ФИО пациента"
                      className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    />
                  </div>
                  <button
                    onClick={handlePatientSearch}
                    className="px-6 py-3 bg-[#2E86AB] text-white rounded-lg hover:bg-blue-600 transition-colors whitespace-nowrap"
                  >
                    Найти
                  </button>
                </div>
              </div>

              <div className="p-4 bg-blue-50 rounded-lg">
                <div className="flex items-start space-x-2">
                  <i className="ri-information-line text-blue-600 text-lg mt-0.5"></i>
                  <div>
                    <h4 className="font-medium text-blue-900">Информация</h4>
                    <p className="text-blue-800 text-sm mt-1">
                      Пациент должен быть зарегистрирован в картотеке. Если пациент не найден, 
                      сначала создайте его личное дело в разделе \"Картотека пациентов\".
                    </p>
                  </div>
                </div>
              </div>
            </div>
          )}

          {step === 2 && formData.selectedPatient && (
            <form onSubmit={(e) => { e.preventDefault(); setStep(3); }} className="space-y-6">
              <div>
                <h3 className="text-lg font-medium text-gray-900 mb-4">Параметры очереди</h3>
                
                <div className="p-4 bg-gray-50 rounded-lg mb-6">
                  <h4 className="font-medium text-gray-900">Выбранный пациент:</h4>
                  <div className="mt-2 text-sm text-gray-600">
                    <div>{formData.selectedPatient.name}</div>
                    <div>ИНН: {formData.selectedPatient.inn}</div>
                    <div>Категория: {formData.selectedPatient.category}</div>
                    <div className={`mt-1 ${getPriorityColor(formData.priority)}`}>
                      Автоматический приоритет определен: {formData.priorityReason}
                    </div>
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Тип очереди *
                    </label>
                    <div className="relative">
                      <select
                        required
                        value={formData.queueType}
                        onChange={(e) => setFormData({...formData, queueType: e.target.value})}
                        className="w-full px-3 py-2 pr-8 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent appearance-none"
                      >
                        <option value="">Выберите тип очереди</option>
                        {queueTypes.map((type) => (
                          <option key={type} value={type}>{type}</option>
                        ))}
                      </select>
                      <div className="absolute inset-y-0 right-0 pr-3 flex items-center pointer-events-none">
                        <i className="ri-arrow-down-s-line text-gray-400"></i>
                      </div>
                    </div>
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Планируемая дата изготовления
                    </label>
                    <input
                      type="date"
                      value={formData.plannedDate}
                      onChange={(e) => setFormData({...formData, plannedDate: e.target.value})}
                      className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Дополнительное обоснование приоритета
                  </label>
                  <textarea
                    rows={3}
                    value={formData.priorityReason}
                    onChange={(e) => setFormData({...formData, priorityReason: e.target.value})}
                    placeholder="Дополните автоматическое обоснование при необходимости"
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Примечания
                  </label>
                  <textarea
                    rows={3}
                    value={formData.notes}
                    onChange={(e) => setFormData({...formData, notes: e.target.value})}
                    placeholder="Дополнительная информация, особые требования..."
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    maxLength={500}
                  />
                </div>
              </div>

              <div className="flex justify-end space-x-4">
                <button
                  type="button"
                  onClick={() => setStep(1)}
                  className="px-6 py-2 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 transition-colors whitespace-nowrap"
                >
                  Назад
                </button>
                <button
                  type="submit"
                  className="px-6 py-2 bg-[#2E86AB] text-white rounded-lg hover:bg-blue-600 transition-colors whitespace-nowrap"
                >
                  Далее
                </button>
              </div>
            </form>
          )}

          {step === 3 && (
            <div className="space-y-6">
              <div>
                <h3 className="text-lg font-medium text-gray-900 mb-4">Проверка документов</h3>
                
                <div className="space-y-3">
                  {requiredDocuments.map((doc) => (
                    <label key={doc} className="flex items-center space-x-3">
                      <input
                        type="checkbox"
                        className="w-4 h-4 text-blue-600 border-gray-300 rounded focus:ring-blue-500"
                      />
                      <span className="text-sm text-gray-700">{doc}</span>
                    </label>
                  ))}
                </div>

                <div className="mt-6 p-4 bg-yellow-50 rounded-lg">
                  <div className="flex items-start space-x-2">
                    <i className="ri-alert-line text-yellow-600 text-lg mt-0.5"></i>
                    <div>
                      <h4 className="font-medium text-yellow-900">Важно</h4>
                      <p className="text-yellow-800 text-sm mt-1">
                        Убедитесь, что все необходимые документы предоставлены пациентом и соответствуют требованиям.
                        Отсутствие обязательных документов может привести к задержке рассмотрения заявки.
                      </p>
                    </div>
                  </div>
                </div>
              </div>

              <div className="flex justify-end space-x-4">
                <button
                  type="button"
                  onClick={() => setStep(2)}
                  className="px-6 py-2 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 transition-colors whitespace-nowrap"
                >
                  Назад
                </button>
                <button
                  onClick={handleSubmit}
                  className="px-6 py-2 bg-[#2E86AB] text-white rounded-lg hover:bg-blue-600 transition-colors whitespace-nowrap"
                >
                  Поставить в очередь
                </button>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}