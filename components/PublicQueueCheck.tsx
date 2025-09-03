'use client';

import { useState } from 'react';

interface SearchResult {
  found: boolean;
  patientName?: string;
  queueNumber?: string;
  position?: number;
  queueType?: string;
  status?: string;
  plannedDate?: string;
  lastUpdate?: string;
  nextStep?: string;
  message?: string;
}

export default function PublicQueueCheck() {
  const [searchQuery, setSearchQuery] = useState('');
  const [searchResult, setSearchResult] = useState<SearchResult | null>(null);

  const contacts = [
    {
      department: 'Регистратура',
      phone: '+996 (312) 54-21-10',
      schedule: 'Пн-Пт: 8:00-17:00'
    },
    {
      department: 'Медицинский отдел',
      phone: '+996 (312) 54-21-11',
      schedule: 'Пн-Пт: 8:00-16:00'
    },
    {
      department: 'Справочная',
      phone: '+996 (312) 54-21-00',
      schedule: 'Пн-Вс: 8:00-20:00'
    }
  ];

  const documentsRequired = [
    {
      category: 'Основные документы',
      items: [
        'Справка МСЭК о группе инвалидности',
        'Медицинское заключение лечебного учреждения',
        'Копия документа, удостоверяющего личность'
      ]
    },
    {
      category: 'Дополнительные документы',
      items: [
        'Рентгеновские снимки (при необходимости)',
        'Фотографии дефекта (для протезирования)',
        'Справка о льготной категории'
      ]
    }
  ];

  const handleSearch = () => {
    if (searchQuery.length >= 10) {
      // Имитация поиска
      setSearchResult({
        found: true,
        patientName: 'Абдыкадыров Азамат Токтосунович',
        queueNumber: 'Q2025-0001',
        position: 3,
        queueType: 'Протезы нижних конечностей',
        status: 'На комиссии',
        plannedDate: '2025-02-15',
        lastUpdate: '2025-01-15 14:30',
        nextStep: 'Ожидайте результатов медицинской комиссии. SMS-уведомление будет отправлено.'
      });
    } else {
      setSearchResult({
        found: false,
        message: 'Заявка не найдена. Проверьте правильность введенных данных.'
      });
    }
  };

  return (
    <div className="space-y-6">
      <div className="bg-white rounded-lg border border-gray-200 p-6">
        <div className="max-w-2xl mx-auto">
          <div className="text-center mb-6">
            <h2 className="text-2xl font-semibold text-gray-900 mb-2">
              Проверка статуса в очереди
            </h2>
            <p className="text-gray-600">
              Введите ИНН или номер личного дела для проверки статуса вашей заявки
            </p>
          </div>

          <div className="flex space-x-4 mb-6">
            <div className="flex-1">
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Введите ИНН (14 цифр) или номер дела (2025-0001)"
                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent text-center text-lg"
              />
            </div>
            <button
              onClick={handleSearch}
              className="px-8 py-3 bg-[#2E86AB] text-white rounded-lg hover:bg-blue-600 transition-colors font-medium whitespace-nowrap"
            >
              Проверить статус
            </button>
          </div>

          {searchResult && (
            <div className={`p-6 rounded-lg border ${
              searchResult.found 
                ? 'border-green-200 bg-green-50' 
                : 'border-red-200 bg-red-50'
            }`}>
              {searchResult.found ? (
                <div>
                  <div className="flex items-center space-x-2 mb-4">
                    <i className="ri-check-circle-line text-green-600 text-xl"></i>
                    <h3 className="text-lg font-semibold text-green-900">Заявка найдена</h3>
                  </div>

                  <div className="grid md:grid-cols-2 gap-4 mb-4">
                    <div>
                      <span className="text-sm font-medium text-gray-700">ФИО:</span>
                      <div className="text-gray-900">{searchResult.patientName}</div>
                    </div>
                    <div>
                      <span className="text-sm font-medium text-gray-700">№ очереди:</span>
                      <div className="text-gray-900 font-mono">{searchResult.queueNumber}</div>
                    </div>
                    <div>
                      <span className="text-sm font-medium text-gray-700">Позиция:</span>
                      <div className="text-gray-900">#{searchResult.position} в очереди</div>
                    </div>
                    <div>
                      <span className="text-sm font-medium text-gray-700">Тип изделия:</span>
                      <div className="text-gray-900">{searchResult.queueType}</div>
                    </div>
                    <div>
                      <span className="text-sm font-medium text-gray-700">Текущий статус:</span>
                      <span className="ml-2 px-2 py-1 bg-blue-100 text-blue-800 rounded text-sm">
                        {searchResult.status}
                      </span>
                    </div>
                    <div>
                      <span className="text-sm font-medium text-gray-700">Планируемая дата:</span>
                      <div className="text-gray-900">{searchResult.plannedDate}</div>
                    </div>
                  </div>

                  <div className="p-4 bg-blue-50 rounded-lg">
                    <div className="flex items-start space-x-2">
                      <i className="ri-information-line text-blue-600 text-lg mt-0.5"></i>
                      <div>
                        <h4 className="font-medium text-blue-900">Следующий шаг:</h4>
                        <p className="text-blue-800 text-sm mt-1">{searchResult.nextStep}</p>
                        <p className="text-blue-600 text-xs mt-2">
                          Обновлено: {searchResult.lastUpdate}
                        </p>
                      </div>
                    </div>
                  </div>
                </div>
              ) : (
                <div>
                  <div className="flex items-center space-x-2 mb-2">
                    <i className="ri-close-circle-line text-red-600 text-xl"></i>
                    <h3 className="text-lg font-semibold text-red-900">Заявка не найдена</h3>
                  </div>
                  <p className="text-red-800">{searchResult.message}</p>
                </div>
              )}
            </div>
          )}
        </div>
      </div>

      <div className="grid lg:grid-cols-2 gap-6">
        <div className="bg-white rounded-lg border border-gray-200">
          <div className="p-6 border-b border-gray-200">
            <h3 className="text-lg font-semibold text-gray-900 flex items-center">
              <i className="ri-phone-line mr-2"></i>
              Контакты РУПОИ
            </h3>
          </div>
          <div className="p-6">
            <div className="space-y-4">
              {contacts.map((contact) => (
                <div key={contact.department} className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                  <div>
                    <div className="font-medium text-gray-900">{contact.department}</div>
                    <div className="text-sm text-gray-600">{contact.schedule}</div>
                  </div>
                  <a 
                    href={`tel:${contact.phone}`}
                    className="text-[#2E86AB] font-medium hover:text-blue-700 transition-colors"
                  >
                    {contact.phone}
                  </a>
                </div>
              ))}
            </div>

            <div className="mt-6 p-4 bg-blue-50 rounded-lg">
              <h4 className="font-medium text-blue-900 mb-2">Адрес учреждения:</h4>
              <p className="text-blue-800 text-sm">
                г. Бишкек, ул. Боконбаева, 148<br />
                Режим работы: Пн-Пт 8:00-17:00
              </p>
            </div>
          </div>
        </div>

        <div className="bg-white rounded-lg border border-gray-200">
          <div className="p-6 border-b border-gray-200">
            <h3 className="text-lg font-semibold text-gray-900 flex items-center">
              <i className="ri-file-list-3-line mr-2"></i>
              Необходимые документы
            </h3>
          </div>
          <div className="p-6">
            <div className="space-y-4">
              {documentsRequired.map((category) => (
                <div key={category.category}>
                  <h4 className="font-medium text-gray-900 mb-2">{category.category}:</h4>
                  <ul className="space-y-1 text-sm text-gray-600">
                    {category.items.map((item, index) => (
                      <li key={index} className="flex items-start">
                        <i className="ri-checkbox-circle-line text-green-500 mr-2 mt-0.5 text-xs"></i>
                        {item}
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>

            <div className="mt-6 p-4 bg-yellow-50 rounded-lg">
              <h4 className="font-medium text-yellow-900 mb-2">Важно:</h4>
              <p className="text-yellow-800 text-sm">
                Все документы должны быть действующими на момент подачи заявления. 
                Копии документов должны быть заверены в установленном порядке.
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}