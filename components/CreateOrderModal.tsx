
'use client';

import { useState } from 'react';

interface CreateOrderModalProps {
  onClose: () => void;
}

export default function CreateOrderModal({ onClose }: CreateOrderModalProps) {
  const [step, setStep] = useState(1);
  const [formData, setFormData] = useState({
    patientId: '',
    orderType: '',
    priority: 'normal',
    workshop: '',
    plannedDate: '',
    notes: '',
    
    // Для протезов
    amputationLevel: '',
    side: '',
    activity: '',
    height: '',
    weight: '',
    measurements: '',
    socket: '',
    mechanicalUnits: '',
    prostheticFoot: '',
    coating: '',
    
    // Для ортопедической обуви
    diagnosis: '',
    footSize: '',
    corrections: '',
    fixation: '',
    model: '',
    materials: '',
    fastening: '',
    heel: '',
    insoles: '',
    
    // Для изделий Оттобок
    ottoComponents: '',
    microprocessor: '',
    myoelectric: '',
    carbonFiber: '',
    siliconLiners: '',
    
    // Для ремонта
    repairType: '',
    damageDescription: '',
    damagePhotos: '',
    repairComplexity: '',
    repairMaterials: '',
    
    // Для готовых ПОИ
    readyProductType: '',
    specifications: '',
    size: '',
    model_ready: ''
  });

  const orderTypes = [
    'Протез верхней конечности',
    'Протез нижней конечности',
    'Ортопедическая обувь',
    'Изделия Оттобок',
    'Ремонт изделий',
    'Готовые ПОИ'
  ];

  const amputationLevels = [
    'Пальцы стопы',
    'Плюсна',
    'Голень, нижняя треть',
    'Голень, средняя треть',
    'Голень, верхняя треть',
    'Бедро, нижняя треть',
    'Бедро, средняя треть',
    'Бедро, верхняя треть',
    'Вычленение в тазобедренном суставе'
  ];

  const activityLevels = [
    'Уровень 1 - Домашний режим',
    'Уровень 2 - Ограниченная активность',
    'Уровень 3 - Умеренная активность',
    'Уровень 4 - Высокая активность'
  ];

  const diagnoses = [
    'ДЦП (детский церебральный паралич)',
    'Косолапость врожденная',
    'Укорочение конечности',
    'Деформация стоп',
    'Плоскостопие тяжелой степени',
    'Артрит суставов стопы',
    'Последствия травмы стопы'
  ];

  const shoeModels = [
    'Ботинки высокие',
    'Полуботинки',
    'Туфли закрытые',
    'Сандалии ортопедические',
    'Сапоги зимние'
  ];

  const mockPatients = [
    { id: '2025-0001', name: 'Абдыкадыров Азамат Токтосунович' },
    { id: '2025-0002', name: 'Турсунова Айгуль Бактыбековна' },
    { id: '2025-0003', name: 'Жумабаев Эркин Медерович' },
    { id: '2025-0004', name: 'Сыдыкова Назгуль Таалайбековна' }
  ];

  const ottoComponents = [
    'Микропроцессорные коленные узлы C-Leg/X3',
    'Протезы с миоэлектрическим управлением',
    'Углепластиковые стопы Pro-Flex',
    'Силиконовые лайнеры Comfort',
    'Микропроцессорные стопы Proprio Foot',
    'Вакуумные системы Harmony'
  ];

  const repairTypes = [
    'Протез верхней конечности',
    'Протез нижней конечности',
    'Ортопедическая обувь',
    'Кресло-коляска',
    'Слуховой аппарат',
    'Ортопедический корсет'
  ];

  const repairComplexity = [
    'Простой ремонт (1-3 дня)',
    'Средний ремонт (4-7 дней)',
    'Сложный ремонт (8-14 дней)',
    'Капитальный ремонт (15+ дней)'
  ];

  const readyProducts = [
    'Кресло-коляска механическая',
    'Кресло-коляска электрическая',
    'Слуховой аппарат заушный',
    'Слуховой аппарат внутриушный',
    'Протез грудной железы',
    'Корсет ортопедический стандартный',
    'Трость опорная',
    'Костыли подлокотные'
  ];

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    console.log('Создание заказа:', formData);
    onClose();
  };

  const isProsthesis = formData.orderType.includes('Протез');
  const isShoe = formData.orderType === 'Ортопедическая обувь';
  const isOtto = formData.orderType === 'Изделия Оттобок';
  const isRepair = formData.orderType === 'Ремонт изделий';
  const isReady = formData.orderType === 'Готовые ПОИ';

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
      <div className="bg-white rounded-xl max-w-4xl w-full max-h-[95vh] overflow-y-auto">
        <div className="p-6 border-b border-gray-200">
          <div className="flex items-center justify-between">
            <div>
              <h2 className="text-2xl font-semibold text-gray-900">Создание производственного заказа</h2>
              <div className="flex items-center space-x-2 mt-2">
                <div className={`w-8 h-8 rounded-full flex items-center justify-center text-sm font-medium ${step >= 1 ? 'bg-[#2E86AB] text-white' : 'bg-gray-200 text-gray-600'}`}>1</div>
                <div className={`h-1 w-12 ${step >= 2 ? 'bg-[#2E86AB]' : 'bg-gray-200'}`}></div>
                <div className={`w-8 h-8 rounded-full flex items-center justify-center text-sm font-medium ${step >= 2 ? 'bg-[#2E86AB] text-white' : 'bg-gray-200 text-gray-600'}`}>2</div>
                <div className={`h-1 w-12 ${step >= 3 ? 'bg-[#2E86AB]' : 'bg-gray-200'}`}></div>
                <div className={`w-8 h-8 rounded-full flex items-center justify-center text-sm font-medium ${step >= 3 ? 'bg-[#2E86AB] text-white' : 'bg-gray-200 text-gray-600'}`}>3</div>
              </div>
              <div className="text-sm text-gray-600 mt-2">
                {step === 1 && 'Основные параметры заказа'}
                {step === 2 && 'Техническое задание'}  
                {step === 3 && 'Спецификация и материалы'}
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

        <form onSubmit={handleSubmit} className="p-6">
          {step === 1 && (
            <div className="space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Пациент *
                  </label>
                  <div className="relative">
                    <select
                      required
                      value={formData.patientId}
                      onChange={(e) => setFormData({...formData, patientId: e.target.value})}
                      className="w-full px-3 py-2 pr-8 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent appearance-none"
                    >
                      <option value="">Выберите пациента</option>
                      {mockPatients.map((patient) => (
                        <option key={patient.id} value={patient.id}>
                          №{patient.id} - {patient.name}
                        </option>
                      ))}
                    </select>
                    <div className="absolute inset-y-0 right-0 pr-3 flex items-center pointer-events-none">
                      <i className="ri-arrow-down-s-line text-gray-400"></i>
                    </div>
                  </div>
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Тип заказа *
                  </label>
                  <div className="relative">
                    <select
                      required
                      value={formData.orderType}
                      onChange={(e) => setFormData({...formData, orderType: e.target.value})}
                      className="w-full px-3 py-2 pr-8 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent appearance-none"
                    >
                      <option value="">Выберите тип заказа</option>
                      {orderTypes.map((type) => (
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
                    Приоритет
                  </label>
                  <div className="flex space-x-4">
                    <label className="flex items-center">
                      <input
                        type="radio"
                        name="priority"
                        value="normal"
                        checked={formData.priority === 'normal'}
                        onChange={(e) => setFormData({...formData, priority: e.target.value})}
                        className="w-4 h-4 text-blue-600 border-gray-300 focus:ring-blue-500"
                      />
                      <span className="ml-2 text-sm text-gray-700">Обычный</span>
                    </label>
                    <label className="flex items-center">
                      <input
                        type="radio"
                        name="priority"
                        value="high"
                        checked={formData.priority === 'high'}
                        onChange={(e) => setFormData({...formData, priority: e.target.value})}
                        className="w-4 h-4 text-blue-600 border-gray-300 focus:ring-blue-500"
                      />
                      <span className="ml-2 text-sm text-gray-700">Высокий</span>
                    </label>
                    <label className="flex items-center">
                      <input
                        type="radio"
                        name="priority"
                        value="urgent"
                        checked={formData.priority === 'urgent'}
                        onChange={(e) => setFormData({...formData, priority: e.target.value})}
                        className="w-4 h-4 text-blue-600 border-gray-300 focus:ring-blue-500"
                      />
                      <span className="ml-2 text-sm text-red-700">Срочный</span>
                    </label>
                  </div>
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Планируемая дата завершения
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
                  Дополнительные примечания
                </label>
                <textarea
                  rows={3}
                  value={formData.notes}
                  onChange={(e) => setFormData({...formData, notes: e.target.value})}
                  placeholder="Особые требования, пожелания пациента..."
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  maxLength={500}
                />
              </div>
            </div>
          )}

          {step === 2 && isProsthesis && (
            <div className="space-y-6">
              <h3 className="text-lg font-semibold text-gray-900">Техническое задание - Протезирование</h3>
              
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Уровень ампутации *
                  </label>
                  <div className="relative">
                    <select
                      required
                      value={formData.amputationLevel}
                      onChange={(e) => setFormData({...formData, amputationLevel: e.target.value})}
                      className="w-full px-3 py-2 pr-8 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent appearance-none"
                    >
                      <option value="">Выберите уровень ампутации</option>
                      {amputationLevels.map((level) => (
                        <option key={level} value={level}>{level}</option>
                      ))}
                    </select>
                    <div className="absolute inset-y-0 right-0 pr-3 flex items-center pointer-events-none">
                      <i className="ri-arrow-down-s-line text-gray-400"></i>
                    </div>
                  </div>
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Сторона протезирования *
                  </label>
                  <div className="flex space-x-4 mt-2">
                    <label className="flex items-center">
                      <input
                        type="radio"
                        name="side"
                        value="left"
                        checked={formData.side === 'left'}
                        onChange={(e) => setFormData({...formData, side: e.target.value})}
                        className="w-4 h-4 text-blue-600 border-gray-300 focus:ring-blue-500"
                      />
                      <span className="ml-2 text-sm text-gray-700">Левая</span>
                    </label>
                    <label className="flex items-center">
                      <input
                        type="radio"
                        name="side"
                        value="right"
                        checked={formData.side === 'right'}
                        onChange={(e) => setFormData({...formData, side: e.target.value})}
                        className="w-4 h-4 text-blue-600 border-gray-300 focus:ring-blue-500"
                      />
                      <span className="ml-2 text-sm text-gray-700">Правая</span>
                    </label>
                    <label className="flex items-center">
                      <input
                        type="radio"
                        name="side"
                        value="bilateral"
                        checked={formData.side === 'bilateral'}
                        onChange={(e) => setFormData({...formData, side: e.target.value})}
                        className="w-4 h-4 text-blue-600 border-gray-300 focus:ring-blue-500"
                      />
                      <span className="ml-2 text-sm text-gray-700">Двухсторонний</span>
                    </label>
                  </div>
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Степень активности пациента *
                  </label>
                  <div className="relative">
                    <select
                      required
                      value={formData.activity}
                      onChange={(e) => setFormData({...formData, activity: e.target.value})}
                      className="w-full px-3 py-2 pr-8 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent appearance-none"
                    >
                      <option value="">Выберите уровень активности</option>
                      {activityLevels.map((level) => (
                        <option key={level} value={level}>{level}</option>
                      ))}
                    </select>
                    <div className="absolute inset-y-0 right-0 pr-3 flex items-center pointer-events-none">
                      <i className="ri-arrow-down-s-line text-gray-400"></i>
                    </div>
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Рост (см)
                    </label>
                    <input
                      type="number"
                      value={formData.height}
                      onChange={(e) => setFormData({...formData, height: e.target.value})}
                      className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                      min="100"
                      max="220"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Вес (кг)
                    </label>
                    <input
                      type="number"
                      value={formData.weight}
                      onChange={(e) => setFormData({...formData, weight: e.target.value})}
                      className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                      min="20"
                      max="200"
                    />
                  </div>
                </div>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Антропометрические данные
                </label>
                <textarea
                  rows={3}
                  value={formData.measurements}
                  onChange={(e) => setFormData({...formData, measurements: e.target.value})}
                  placeholder="Обхваты культи, длина, окружности..."
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  maxLength={500}
                />
              </div>
            </div>
          )}

          {step === 2 && isShoe && (
            <div className="space-y-6">
              <h3 className="text-lg font-semibold text-gray-900">Техническое задание - Ортопедическая обувь</h3>
              
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Диагноз *
                  </label>
                  <div className="relative">
                    <select
                      required
                      value={formData.diagnosis}
                      onChange={(e) => setFormData({...formData, diagnosis: e.target.value})}
                      className="w-full px-3 py-2 pr-8 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent appearance-none"
                    >
                      <option value="">Выберите диагноз</option>
                      {diagnoses.map((diagnosis) => (
                        <option key={diagnosis} value={diagnosis}>{diagnosis}</option>
                      ))}
                    </select>
                    <div className="absolute inset-y-0 right-0 pr-3 flex items-center pointer-events-none">
                      <i className="ri-arrow-down-s-line text-gray-400"></i>
                    </div>
                  </div>
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Размер стопы
                  </label>
                  <input
                    type="text"
                    value={formData.footSize}
                    onChange={(e) => setFormData({...formData, footSize: e.target.value})}
                    placeholder="38-39, длина стопы в см"
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Необходимые коррекции
                  </label>
                  <textarea
                    rows={3}
                    value={formData.corrections}
                    onChange={(e) => setFormData({...formData, corrections: e.target.value})}
                    placeholder="Подъем внутренней части, коррекция пятки..."
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    maxLength={300}
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Степень фиксации
                  </label>
                  <div className="space-y-2">
                    <label className="flex items-center">
                      <input
                        type="radio"
                        name="fixation"
                        value="light"
                        checked={formData.fixation === 'light'}
                        onChange={(e) => setFormData({...formData, fixation: e.target.value})}
                        className="w-4 h-4 text-blue-600 border-gray-300 focus:ring-blue-500"
                      />
                      <span className="ml-2 text-sm text-gray-700">Легкая фиксация</span>
                    </label>
                    <label className="flex items-center">
                      <input
                        type="radio"
                        name="fixation"
                        value="medium"
                        checked={formData.fixation === 'medium'}
                        onChange={(e) => setFormData({...formData, fixation: e.target.value})}
                        className="w-4 h-4 text-blue-600 border-gray-300 focus:ring-blue-500"
                      />
                      <span className="ml-2 text-sm text-gray-700">Средняя фиксация</span>
                    </label>
                    <label className="flex items-center">
                      <input
                        type="radio"
                        name="fixation"
                        value="strong"
                        checked={formData.fixation === 'strong'}
                        onChange={(e) => setFormData({...formData, fixation: e.target.value})}
                        className="w-4 h-4 text-blue-600 border-gray-300 focus:ring-blue-500"
                      />
                      <span className="ml-2 text-sm text-gray-700">Сильная фиксация</span>
                    </label>
                  </div>
                </div>
              </div>
            </div>
          )}

          {step === 2 && isOtto && (
            <div className="space-y-6">
              <h3 className="text-lg font-semibold text-gray-900">Техническое задание - Изделия Оттобок</h3>
              
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Тип высокотехнологичного компонента *
                  </label>
                  <div className="relative">
                    <select
                      required
                      value={formData.ottoComponents}
                      onChange={(e) => setFormData({...formData, ottoComponents: e.target.value})}
                      className="w-full px-3 py-2 pr-8 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent appearance-none"
                    >
                      <option value="">Выберите компонент</option>
                      {ottoComponents.map((component) => (
                        <option key={component} value={component}>{component}</option>
                      ))}
                    </select>
                    <div className="absolute inset-y-0 right-0 pr-3 flex items-center pointer-events-none">
                      <i className="ri-arrow-down-s-line text-gray-400"></i>
                    </div>
                  </div>
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Сторона протезирования *
                  </label>
                  <div className="flex space-x-4 mt-2">
                    <label className="flex items-center">
                      <input
                        type="radio"
                        name="side_otto"
                        value="left"
                        checked={formData.side === 'left'}
                        onChange={(e) => setFormData({...formData, side: e.target.value})}
                        className="w-4 h-4 text-blue-600 border-gray-300 focus:ring-blue-500"
                      />
                      <span className="ml-2 text-sm text-gray-700">Левая</span>
                    </label>
                    <label className="flex items-center">
                      <input
                        type="radio"
                        name="side_otto"
                        value="right"
                        checked={formData.side === 'right'}
                        onChange={(e) => setFormData({...formData, side: e.target.value})}
                        className="w-4 h-4 text-blue-600 border-gray-300 focus:ring-blue-500"
                      />
                      <span className="ml-2 text-sm text-gray-700">Правая</span>
                    </label>
                    <label className="flex items-center">
                      <input
                        type="radio"
                        name="side_otto"
                        value="bilateral"
                        checked={formData.side === 'bilateral'}
                        onChange={(e) => setFormData({...formData, side: e.target.value})}
                        className="w-4 h-4 text-blue-600 border-gray-300 focus:ring-blue-500"
                      />
                      <span className="ml-2 text-sm text-gray-700">Двухсторонний</span>
                    </label>
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Рост (см)
                    </label>
                    <input
                      type="number"
                      value={formData.height}
                      onChange={(e) => setFormData({...formData, height: e.target.value})}
                      className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                      min="100"
                      max="220"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Вес (кг)
                    </label>
                    <input
                      type="number"
                      value={formData.weight}
                      onChange={(e) => setFormData({...formData, weight: e.target.value})}
                      className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                      min="20"
                      max="200"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Степень активности пациента *
                  </label>
                  <div className="relative">
                    <select
                      required
                      value={formData.activity}
                      onChange={(e) => setFormData({...formData, activity: e.target.value})}
                      className="w-full px-3 py-2 pr-8 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent appearance-none"
                    >
                      <option value="">Выберите уровень активности</option>
                      {activityLevels.map((level) => (
                        <option key={level} value={level}>{level}</option>
                      ))}
                    </select>
                    <div className="absolute inset-y-0 right-0 pr-3 flex items-center pointer-events-none">
                      <i className="ri-arrow-down-s-line text-gray-400"></i>
                    </div>
                  </div>
                </div>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Индивидуальные мерки и требования
                </label>
                <textarea
                  rows={3}
                  value={formData.measurements}
                  onChange={(e) => setFormData({...formData, measurements: e.target.value})}
                  placeholder="Обхваты культи, длина, особенности конституции, пожелания пациента..."
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  maxLength={500}
                />
              </div>
            </div>
          )}

          {step === 2 && isRepair && (
            <div className="space-y-6">
              <h3 className="text-lg font-semibold text-gray-900">Диагностика неисправностей</h3>
              
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Тип ремонтируемого изделия *
                  </label>
                  <div className="relative">
                    <select
                      required
                      value={formData.repairType}
                      onChange={(e) => setFormData({...formData, repairType: e.target.value})}
                      className="w-full px-3 py-2 pr-8 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent appearance-none"
                    >
                      <option value="">Выберите тип изделия</option>
                      {repairTypes.map((type) => (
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
                    Оценка сложности ремонта *
                  </label>
                  <div className="relative">
                    <select
                      required
                      value={formData.repairComplexity}
                      onChange={(e) => setFormData({...formData, repairComplexity: e.target.value})}
                      className="w-full px-3 py-2 pr-8 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent appearance-none"
                    >
                      <option value="">Выберите сложность</option>
                      {repairComplexity.map((complexity) => (
                        <option key={complexity} value={complexity}>{complexity}</option>
                      ))}
                    </select>
                    <div className="absolute inset-y-0 right-0 pr-3 flex items-center pointer-events-none">
                      <i className="ri-arrow-down-s-line text-gray-400"></i>
                    </div>
                  </div>
                </div>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Характер поломки или износа *
                </label>
                <textarea
                  required
                  rows={4}
                  value={formData.damageDescription}
                  onChange={(e) => setFormData({...formData, damageDescription: e.target.value})}
                  placeholder="Подробно опишите характер повреждения, локализацию, степень износа..."
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  maxLength={500}
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Фотофиксация повреждений
                </label>
                <div className="border-2 border-dashed border-gray-300 rounded-lg p-6 text-center">
                  <div className="text-gray-400 mb-2">
                    <i className="ri-camera-line text-3xl"></i>
                  </div>
                  <div className="text-sm text-gray-600">
                    Прикрепите фотографии повреждений (до 5 файлов)
                  </div>
                  <button
                    type="button"
                    className="mt-2 px-4 py-2 bg-gray-100 text-gray-700 rounded-lg hover:bg-gray-200 transition-colors"
                  >
                    Выбрать файлы
                  </button>
                </div>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Список необходимых материалов
                </label>
                <textarea
                  rows={3}
                  value={formData.repairMaterials}
                  onChange={(e) => setFormData({...formData, repairMaterials: e.target.value})}
                  placeholder="Запчасти, материалы, расходники для ремонта..."
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  maxLength={300}
                />
              </div>
            </div>
          )}

          {step === 2 && isReady && (
            <div className="space-y-6">
              <h3 className="text-lg font-semibold text-gray-900">Заказ готовых ПОИ</h3>
              
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Тип готового изделия *
                  </label>
                  <div className="relative">
                    <select
                      required
                      value={formData.readyProductType}
                      onChange={(e) => setFormData({...formData, readyProductType: e.target.value})}
                      className="w-full px-3 py-2 pr-8 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent appearance-none"
                    >
                      <option value="">Выберите изделие</option>
                      {readyProducts.map((product) => (
                        <option key={product} value={product}>{product}</option>
                      ))}
                    </select>
                    <div className="absolute inset-y-0 right-0 pr-3 flex items-center pointer-events-none">
                      <i className="ri-arrow-down-s-line text-gray-400"></i>
                    </div>
                  </div>
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Размер/Модель
                  </label>
                  <input
                    type="text"
                    value={formData.size}
                    onChange={(e) => setFormData({...formData, size: e.target.value})}
                    placeholder="Размер, модель, цвет"
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  />
                </div>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Технические характеристики и требования
                </label>
                <textarea
                  rows={4}
                  value={formData.specifications}
                  onChange={(e) => setFormData({...formData, specifications: e.target.value})}
                  placeholder="Технические параметры, особенности комплектации, дополнительные требования..."
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  maxLength={500}
                />
              </div>
            </div>
          )}

          {step === 3 && isProsthesis && (
            <div className="space-y-6">
              <h3 className="text-lg font-semibold text-gray-900">Спецификация компонентов</h3>
              
              <div className="space-y-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Приемная гильза
                  </label>
                  <textarea
                    rows={2}
                    value={formData.socket}
                    onChange={(e) => setFormData({...formData, socket: e.target.value})}
                    placeholder="Материал, тип крепления, особенности конструкции..."
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    maxLength={200}
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Механические узлы
                  </label>
                  <textarea
                    rows={2}
                    value={formData.mechanicalUnits}
                    onChange={(e) => setFormData({...formData, mechanicalUnits: e.target.value})}
                    placeholder="Коленные суставы, голеностопные механизмы..."
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    maxLength={200}
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Стопы протезные
                  </label>
                  <textarea
                    rows={2}
                    value={formData.prostheticFoot}
                    onChange={(e) => setFormData({...formData, prostheticFoot: e.target.value})}
                    placeholder="Тип стопы, размер, цвет кожи..."
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    maxLength={200}
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Косметические покрытия
                  </label>
                  <textarea
                    rows={2}
                    value={formData.coating}
                    onChange={(e) => setFormData({...formData, coating: e.target.value})}
                    placeholder="Цвет кожи, текстура, дополнительные элементы..."
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    maxLength={200}
                  />
                </div>
              </div>
            </div>
          )}

          {step === 3 && isShoe && (
            <div className="space-y-6">
              <h3 className="text-lg font-semibold text-gray-900">Конструктивные особенности</h3>
              
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Модель обуви *
                  </label>
                  <div className="relative">
                    <select
                      required
                      value={formData.model}
                      onChange={(e) => setFormData({...formData, model: e.target.value})}
                      className="w-full px-3 py-2 pr-8 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent appearance-none"
                    >
                      <option value="">Выберите модель</option>
                      {shoeModels.map((model) => (
                        <option key={model} value={model}>{model}</option>
                      ))}
                    </select>
                    <div className="absolute inset-y-0 right-0 pr-3 flex items-center pointer-events-none">
                      <i className="ri-arrow-down-s-line text-gray-400"></i>
                    </div>
                  </div>
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Тип крепления
                  </label>
                  <div className="space-y-2">
                    <label className="flex items-center">
                      <input
                        type="radio"
                        name="fastening"
                        value="laces"
                        checked={formData.fastening === 'laces'}
                        onChange={(e) => setFormData({...formData, fastening: e.target.value})}
                        className="w-4 h-4 text-blue-600 border-gray-300 focus:ring-blue-500"
                      />
                      <span className="ml-2 text-sm text-gray-700">Шнуровка</span>
                    </label>
                    <label className="flex items-center">
                      <input
                        type="radio"
                        name="fastening"
                        value="velcro"
                        checked={formData.fastening === 'velcro'}
                        onChange={(e) => setFormData({...formData, fastening: e.target.value})}
                        className="w-4 h-4 text-blue-600 border-gray-300 focus:ring-blue-500"
                      />
                      <span className="ml-2 text-sm text-gray-700">Липучки</span>
                    </label>
                    <label className="flex items-center">
                      <input
                        type="radio"
                        name="fastening"
                        value="zipper"
                        checked={formData.fastening === 'zipper'}
                        onChange={(e) => setFormData({...formData, fastening: e.target.value})}
                        className="w-4 h-4 text-blue-600 border-gray-300 focus:ring-blue-500"
                      />
                      <span className="ml-2 text-sm text-gray-700">Молния</span>
                    </label>
                  </div>
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Материалы изготовления
                  </label>
                  <textarea
                    rows={2}
                    value={formData.materials}
                    onChange={(e) => setFormData({...formData, materials: e.target.value})}
                    placeholder="Натуральная кожа, текстиль, синтетические материалы..."
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    maxLength={200}
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Каблук и стельки
                  </label>
                  <textarea
                    rows={2}
                    value={formData.heel}
                    onChange={(e) => setFormData({...formData, heel: e.target.value})}
                    placeholder="Высота каблука, материал, специальные вкладки..."
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    maxLength={200}
                  />
                </div>
              </div>
            </div>
          )}

          {step === 3 && isOtto && (
            <div className="space-y-6">
              <h3 className="text-lg font-semibold text-gray-900">Высокотехнологичные компоненты Оттобок</h3>
              
              <div className="space-y-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Микропроцессорные узлы
                  </label>
                  <textarea
                    rows={2}
                    value={formData.microprocessor}
                    onChange={(e) => setFormData({...formData, microprocessor: e.target.value})}
                    placeholder="C-Leg 4, X3, Genium, программные настройки..."
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    maxLength={200}
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Миоэлектрические системы
                  </label>
                  <textarea
                    rows={2}
                    value={formData.myoelectric}
                    onChange={(e) => setFormData({...formData, myoelectric: e.target.value})}
                    placeholder="Bebionic, Michelangelo, системы захвата..."
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    maxLength={200}
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Углепластиковые компоненты
                  </label>
                  <textarea
                    rows={2}
                    value={formData.carbonFiber}
                    onChange={(e) => setFormData({...formData, carbonFiber: e.target.value})}
                    placeholder="Pro-Flex стопы, углепластиковые голени, пружинящие элементы..."
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    maxLength={200}
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Силиконовые лайнеры и чехлы
                  </label>
                  <textarea
                    rows={2}
                    value={formData.siliconLiners}
                    onChange={(e) => setFormData({...formData, siliconLiners: e.target.value})}
                    placeholder="Размер, тип крепления, дополнительные прокладки..."
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    maxLength={200}
                  />
                </div>
              </div>
            </div>
          )}

          <div className="flex justify-end space-x-4 pt-4 border-t">
            {step > 1 && (
              <button
                type="button"
                onClick={() => setStep(step - 1)}
                className="px-6 py-2 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 transition-colors whitespace-nowrap"
              >
                Назад
              </button>
            )}
            
            {step < 3 ? (
              <button
                type="button"
                onClick={() => setStep(step + 1)}
                disabled={!formData.patientId || !formData.orderType}
                className="px-6 py-2 bg-[#2E86AB] text-white rounded-lg hover:bg-blue-600 transition-colors disabled:bg-gray-300 disabled:cursor-not-allowed whitespace-nowrap"
              >
                Далее
              </button>
            ) : (
              <button
                type="submit"
                className="px-6 py-2 bg-[#2E86AB] text-white rounded-lg hover:bg-blue-600 transition-colors whitespace-nowrap"
              >
                Создать заказ
              </button>
            )}
          </div>
        </form>
      </div>
    </div>
  );
}
