
'use client';

import { useState } from 'react';

interface PatientDetailProps {
  patientId: string;
  onClose: () => void;
}

export default function PatientDetail({ patientId, onClose }: PatientDetailProps) {
  const [activeTab, setActiveTab] = useState('personal');
  const [isEditing, setIsEditing] = useState(false);

  const patient = {
    id: '2025-0001',
    name: 'Абдыкадыров Азамат Токтосунович',
    inn: '12345678901234',
    birthDate: '15.03.1995',
    gender: 'Мужской',
    category: 'ЛОВZ до 18 лет',
    disabilityGroup: '1 группа',
    disabilityCause: 'Врожденная патология',
    phone: '+996 555 123 456',
    email: 'azamat.abdykadyrov@mail.ru',
    workplace: 'ОсОО "Строительная компания"',
    position: 'Инженер',
    photo: 'https://readdy.ai/api/search-image?query=Professional%20male%20patient%20portrait%2C%2028%20years%20old%20Kyrgyz%20ethnicity%2C%20friendly%20expression%2C%20medical%20setting%20background%2C%20high%20quality%20photography%2C%20clean%20lighting%2C%20documentary%20style&width=400&height=400&seq=patientdetail1&orientation=squarish',
    
    addresses: {
      registered: {
        region: 'г. Бишкек',
        district: 'Октябрьский район',
        city: 'Бишкек',
        street: 'ул. Чуй',
        house: '123',
        apartment: '45'
      },
      actual: {
        region: 'г. Бишкек', 
        district: 'Октябрьский район',
        city: 'Бишкек',
        street: 'ул. Чуй',
        house: '123',
        apartment: '45'
      }
    },

    documents: {
      type: 'ID карта',
      series: 'ID',
      number: '1234567',
      issueDate: '15.03.2015',
      issuer: 'ГРС г. Бишкек'
    },

    prostheticInfo: {
      stumpLength: '15 см',
      stumpShape: 'Коническая',
      mobility: 'Ограниченная',
      scar: 'Подвижный',
      skinCover: 'Удовлетворительное',
      boneEnd: 'Хорошо сформирован',
      support: 'Частичная',
      notes: 'Требуется дополнительная фиксация в области колена'
    },

    referrals: [
      {
        id: 'R001',
        date: '2025-01-10',
        diagnosis: 'Z97.1 Состояние после ампутации нижней конечности',
        institution: 'НЦОиТ МЗ КР',
        doctor: 'Сулайманова А.М.',
        service: 'Протезирование голени',
        status: 'Активное'
      },
      {
        id: 'R002',
        date: '2024-11-15',
        diagnosis: 'Z44.1 Подгонка и регулировка протеза конечности',
        institution: 'НЦОиТ МЗ КР',
        doctor: 'Токтомушев Б.К.',
        service: 'Ремонт протеза',
        status: 'Выполнено'
      }
    ],

    orders: [
      {
        id: '2025-0001',
        date: '2025-01-10',
        type: 'Протез голени',
        workshop: 'Шорный цех',
        status: 'В производстве',
        priority: 'Срочный',
        expectedDate: '2025-01-25'
      },
      {
        id: '2024-0089',
        date: '2024-11-15',
        type: 'Ремонт протеза',
        workshop: 'Шорный цех',
        status: 'Выполнен',
        priority: 'Обычный',
        completedDate: '2024-11-22'
      }
    ]
  };

  const tabs = [
    { id: 'personal', label: 'Персональные данные', icon: 'ri-user-line' },
    { id: 'prosthetic', label: 'Сведения о протезировании', icon: 'ri-heart-pulse-line' },
    { id: 'referrals', label: 'История направлений', icon: 'ri-file-list-3-line' },
    { id: 'orders', label: 'История заказов', icon: 'ri-shopping-bag-line' },
    { id: 'notes', label: 'Примечания', icon: 'ri-sticky-note-line' }
  ];

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
      <div className="bg-white rounded-xl max-w-6xl w-full max-h-[95vh] overflow-hidden flex flex-col">
        
        <div className="p-6 border-b border-gray-200 flex items-center justify-between">
          <div className="flex items-center space-x-4">
            <img 
              src={patient.photo} 
              alt={patient.name}
              className="w-16 h-16 rounded-full object-cover object-top"
            />
            <div>
              <h2 className="text-2xl font-semibold text-gray-900">{patient.name}</h2>
              <div className="flex items-center space-x-4 text-sm text-gray-600 mt-1">
                <span>№{patient.id}</span>
                <span>ИНН: {patient.inn}</span>
                <span>{patient.category}</span>
                <span className="px-2 py-1 bg-red-100 text-red-800 rounded-full text-xs">
                  {patient.disabilityGroup}
                </span>
              </div>
            </div>
          </div>
          
          <div className="flex items-center space-x-3">
            <button
              onClick={() => setIsEditing(!isEditing)}
              className={`px-4 py-2 rounded-lg transition-colors whitespace-nowrap ${
                isEditing 
                  ? 'bg-gray-100 text-gray-700 hover:bg-gray-200' 
                  : 'bg-green-600 text-white hover:bg-green-700'
              }`}
            >
              <i className={`${isEditing ? 'ri-close-line' : 'ri-edit-line'} mr-2`}></i>
              {isEditing ? 'Отменить' : 'Редактировать'}
            </button>
            
            <button
              onClick={onClose}
              className="w-10 h-10 flex items-center justify-center text-gray-400 hover:text-gray-600 rounded-lg hover:bg-gray-100 transition-colors cursor-pointer"
            >
              <i className="ri-close-line text-xl"></i>
            </button>
          </div>
        </div>

        <div className="flex-1 flex overflow-hidden">
          <div className="w-64 bg-gray-50 border-r border-gray-200 p-4">
            <nav className="space-y-2">
              {tabs.map((tab) => (
                <button
                  key={tab.id}
                  onClick={() => setActiveTab(tab.id)}
                  className={`w-full flex items-center space-x-3 px-3 py-2 rounded-lg text-left transition-colors ${
                    activeTab === tab.id
                      ? 'bg-[#2E86AB] text-white'
                      : 'text-gray-600 hover:bg-gray-100'
                  }`}
                >
                  <i className={`${tab.icon} text-lg`}></i>
                  <span className="text-sm font-medium">{tab.label}</span>
                </button>
              ))}
            </nav>
          </div>

          <div className="flex-1 overflow-y-auto p-6">
            {activeTab === 'personal' && (
              <div className="space-y-6">
                <div>
                  <h3 className="text-lg font-semibold text-gray-900 mb-4">Основные данные</h3>
                  <div className="grid grid-cols-2 gap-6">
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-1">Фамилия Имя Отчество</label>
                      <div className="text-gray-900">{patient.name}</div>
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-1">ИНН</label>
                      <div className="text-gray-900">{patient.inn}</div>
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-1">Дата рождения</label>
                      <div className="text-gray-900">{patient.birthDate}</div>
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-1">Пол</label>
                      <div className="text-gray-900">{patient.gender}</div>
                    </div>
                  </div>
                </div>

                <div>
                  <h3 className="text-lg font-semibold text-gray-900 mb-4">Документы</h3>
                  <div className="grid grid-cols-2 gap-6">
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-1">Тип документа</label>
                      <div className="text-gray-900">{patient.documents.type}</div>
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-1">Серия и номер</label>
                      <div className="text-gray-900">{patient.documents.series} {patient.documents.number}</div>
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-1">Дата выдачи</label>
                      <div className="text-gray-900">{patient.documents.issueDate}</div>
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-1">Кем выдан</label>
                      <div className="text-gray-900">{patient.documents.issuer}</div>
                    </div>
                  </div>
                </div>

                <div>
                  <h3 className="text-lg font-semibold text-gray-900 mb-4">Инвалидность</h3>
                  <div className="grid grid-cols-2 gap-6">
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-1">Категория</label>
                      <div className="text-gray-900">{patient.category}</div>
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-1">Группа инвалидности</label>
                      <div className="text-gray-900">{patient.disabilityGroup}</div>
                    </div>
                    <div className="col-span-2">
                      <label className="block text-sm font-medium text-gray-700 mb-1">Причина инвалидности</label>
                      <div className="text-gray-900">{patient.disabilityCause}</div>
                    </div>
                  </div>
                </div>

                <div>
                  <h3 className="text-lg font-semibold text-gray-900 mb-4">Адреса</h3>
                  <div className="space-y-4">
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">По прописке</label>
                      <div className="text-gray-900">
                        {patient.addresses.registered.region}, {patient.addresses.registered.district}, {patient.addresses.registered.street}, {patient.addresses.registered.house}
                        {patient.addresses.registered.apartment && `, кв. ${patient.addresses.registered.apartment}`}
                      </div>
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">Фактический</label>
                      <div className="text-gray-900">
                        {patient.addresses.actual.region}, {patient.addresses.actual.district}, {patient.addresses.actual.street}, {patient.addresses.actual.house}
                        {patient.addresses.actual.apartment && `, кв. ${patient.addresses.actual.apartment}`}
                      </div>
                    </div>
                  </div>
                </div>

                <div>
                  <h3 className="text-lg font-semibold text-gray-900 mb-4">Контакты и работа</h3>
                  <div className="grid grid-cols-2 gap-6">
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-1">Телефон</label>
                      <div className="text-gray-900">{patient.phone}</div>
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-1">Email</label>
                      <div className="text-gray-900">{patient.email}</div>
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-1">Место работы</label>
                      <div className="text-gray-900">{patient.workplace}</div>
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-1">Должность</label>
                      <div className="text-gray-900">{patient.position}</div>
                    </div>
                  </div>
                </div>
              </div>
            )}

            {activeTab === 'prosthetic' && (
              <div className="space-y-6">
                <h3 className="text-lg font-semibold text-gray-900">Сведения о протезировании</h3>
                <div className="grid grid-cols-2 gap-6">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">Длина культи</label>
                    <div className="text-gray-900">{patient.prostheticInfo.stumpLength}</div>
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">Форма культи</label>
                    <div className="text-gray-900">{patient.prostheticInfo.stumpShape}</div>
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">Подвижность</label>
                    <div className="text-gray-900">{patient.prostheticInfo.mobility}</div>
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">Рубец</label>
                    <div className="text-gray-900">{patient.prostheticInfo.scar}</div>
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">Кожный покров</label>
                    <div className="text-gray-900">{patient.prostheticInfo.skinCover}</div>
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">Костный опил</label>
                    <div className="text-gray-900">{patient.prostheticInfo.boneEnd}</div>
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">Опорность</label>
                    <div className="text-gray-900">{patient.prostheticInfo.support}</div>
                  </div>
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Примечания</label>
                  <div className="text-gray-900 p-4 bg-gray-50 rounded-lg">{patient.prostheticInfo.notes}</div>
                </div>
              </div>
            )}

            {activeTab === 'referrals' && (
              <div className="space-y-6">
                <div className="flex items-center justify-between">
                  <h3 className="text-lg font-semibold text-gray-900">История направлений</h3>
                  <button className="px-4 py-2 bg-[#2E86AB] text-white rounded-lg hover:bg-blue-600 transition-colors whitespace-nowrap">
                    <i className="ri-add-line mr-2"></i>
                    Добавить направление
                  </button>
                </div>
                
                <div className="space-y-4">
                  {patient.referrals.map((referral) => (
                    <div key={referral.id} className="bg-gray-50 p-4 rounded-lg">
                      <div className="flex items-center justify-between mb-3">
                        <div className="flex items-center space-x-3">
                          <span className="px-3 py-1 bg-blue-100 text-blue-800 rounded-full text-sm font-medium">
                            {referral.id}
                          </span>
                          <span className={`px-2 py-1 rounded-full text-xs ${
                            referral.status === 'Активное' 
                              ? 'bg-green-100 text-green-800'
                              : 'bg-gray-100 text-gray-800'
                          }`}>
                            {referral.status}
                          </span>
                        </div>
                        <span className="text-sm text-gray-600">{referral.date}</span>
                      </div>
                      
                      <div className="grid grid-cols-2 gap-4 text-sm">
                        <div>
                          <span className="font-medium text-gray-700">Диагноз:</span>
                          <div className="text-gray-900 mt-1">{referral.diagnosis}</div>
                        </div>
                        <div>
                          <span className="font-medium text-gray-700">Учреждение:</span>
                          <div className="text-gray-900 mt-1">{referral.institution}</div>
                        </div>
                        <div>
                          <span className="font-medium text-gray-700">Врач:</span>
                          <div className="text-gray-900 mt-1">{referral.doctor}</div>
                        </div>
                        <div>
                          <span className="font-medium text-gray-700">Вид услуги:</span>
                          <div className="text-gray-900 mt-1">{referral.service}</div>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {activeTab === 'orders' && (
              <div className="space-y-6">
                <div className="flex items-center justify-between">
                  <h3 className="text-lg font-semibold text-gray-900">История заказов</h3>
                  <button className="px-4 py-2 bg-[#2E86AB] text-white rounded-lg hover:bg-blue-600 transition-colors whitespace-nowrap">
                    <i className="ri-add-line mr-2"></i>
                    Создать заказ
                  </button>
                </div>
                
                <div className="space-y-4">
                  {patient.orders.map((order) => (
                    <div key={order.id} className="bg-gray-50 p-4 rounded-lg">
                      <div className="flex items-center justify-between mb-3">
                        <div className="flex items-center space-x-3">
                          <span className="px-3 py-1 bg-blue-100 text-blue-800 rounded-full text-sm font-medium">
                            №{order.id}
                          </span>
                          <span className={`px-2 py-1 rounded-full text-xs ${
                            order.status === 'В производстве' 
                              ? 'bg-orange-100 text-orange-800'
                              : order.status === 'Выполнен'
                              ? 'bg-green-100 text-green-800'
                              : 'bg-gray-100 text-gray-800'
                          }`}>
                            {order.status}
                          </span>
                          {order.priority === 'Срочный' && (
                            <span className="px-2 py-1 bg-red-500 text-white text-xs rounded-full">
                              СРОЧНО
                            </span>
                          )}
                        </div>
                        <span className="text-sm text-gray-600">{order.date}</span>
                      </div>
                      
                      <div className="grid grid-cols-2 gap-4 text-sm">
                        <div>
                          <span className="font-medium text-gray-700">Тип изделия:</span>
                          <div className="text-gray-900 mt-1">{order.type}</div>
                        </div>
                        <div>
                          <span className="font-medium text-gray-700">Цех:</span>
                          <div className="text-gray-900 mt-1">{order.workshop}</div>
                        </div>
                        <div>
                          <span className="font-medium text-gray-700">Приоритет:</span>
                          <div className="text-gray-900 mt-1">{order.priority}</div>
                        </div>
                        <div>
                          <span className="font-medium text-gray-700">
                            {order.status === 'Выполнен' ? 'Дата выполнения:' : 'Планируемая дата:'}
                          </span>
                          <div className="text-gray-900 mt-1">
                            {order.status === 'Выполнен' ? order.completedDate : order.expectedDate}
                          </div>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {activeTab === 'notes' && (
              <div className="space-y-6">
                <div className="flex items-center justify-between">
                  <h3 className="text-lg font-semibold text-gray-900">Примечания</h3>
                  <button className="px-4 py-2 bg-[#2E86AB] text-white rounded-lg hover:bg-blue-600 transition-colors whitespace-nowrap">
                    <i className="ri-add-line mr-2"></i>
                    Добавить примечание
                  </button>
                </div>
                
                <div className="bg-gray-50 p-4 rounded-lg min-h-[200px]">
                  <textarea
                    placeholder="Добавьте примечания о пациенте, особенности протезирования, рекомендации..."
                    className="w-full h-full min-h-[150px] bg-transparent border-none outline-none resize-none text-gray-900"
                    defaultValue="Пациент требует особого внимания при подгонке протеза. Рекомендована дополнительная фиксация в области колена. Последняя примерка показала необходимость корректировки длины."
                  ></textarea>
                </div>
              </div>
            )}
          </div>
        </div>

        {isEditing && (
          <div className="p-4 border-t border-gray-200 bg-gray-50">
            <div className="flex justify-end space-x-3">
              <button
                onClick={() => setIsEditing(false)}
                className="px-6 py-2 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-100 transition-colors whitespace-nowrap"
              >
                Отмена
              </button>
              <button className="px-6 py-2 bg-[#2E86AB] text-white rounded-lg hover:bg-blue-600 transition-colors whitespace-nowrap">
                Сохранить изменения
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
