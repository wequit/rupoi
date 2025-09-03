
'use client';

import { useState } from 'react';
import PatientDetail from './PatientDetail';

interface PatientListProps {
  searchQuery: string;
  filterCategory: string;
}

export default function PatientList({ searchQuery, filterCategory }: PatientListProps) {
  const [selectedPatient, setSelectedPatient] = useState<string | null>(null);

  const patients = [
    {
      id: '2025-0001',
      name: 'Абдыкадыров Азамат Токтосунович',
      inn: '12345678901234',
      birthDate: '15.03.1995',
      category: 'ЛОВЗ до 18 лет',
      group: '1 группа',
      address: 'г. Бишкек, ул. Чуй, 123, кв. 45',
      phone: '+996 555 123 456',
      photo: 'https://readdy.ai/api/search-image?query=Professional%20male%20patient%20portrait%2C%2028%20years%20old%2C%20friendly%20expression%2C%20medical%20setting%20background%2C%20high%20quality%20photography%2C%20clean%20lighting&width=400&height=400&seq=patient1&orientation=squarish',
      lastVisit: '2025-01-10',
      ordersCount: 3,
      referralsCount: 2,
      status: 'active'
    },
    {
      id: '2025-0002',
      name: 'Турсунова Айгуль Бактыбековна', 
      inn: '98765432109876',
      birthDate: '22.07.1978',
      category: 'Инвалиды труда',
      group: '2 группа',
      address: 'Чуйская обл., г. Токмок, ул. Ленина, 67',
      phone: '+996 312 987 654',
      photo: 'https://readdy.ai/api/search-image?query=Professional%20female%20patient%20portrait%2C%2045%20years%20old%2C%20kind%20expression%2C%20medical%20center%20background%2C%20natural%20lighting%2C%20documentary%20style%20photography&width=400&height=400&seq=patient2&orientation=squarish',
      lastVisit: '2025-01-08',
      ordersCount: 1,
      referralsCount: 1,
      status: 'active'
    },
    {
      id: '2025-0003',
      name: 'Жумабаев Эркин Медерович',
      inn: '11223344556677', 
      birthDate: '05.11.1942',
      category: 'Инвалиды ВОВ',
      group: '1 группа',
      address: 'г. Ош, ул. Курманжан Датка, 234, кв. 12',
      phone: '+996 701 555 789',
      photo: 'https://readdy.ai/api/search-image?query=Elderly%20male%20veteran%20portrait%2C%2082%20years%20old%2C%20dignified%20expression%2C%20respectful%20medical%20setting%2C%20soft%20lighting%2C%20professional%20healthcare%20photography&width=400&height=400&seq=patient3&orientation=squarish',
      lastVisit: '2025-01-12',
      ordersCount: 7,
      referralsCount: 4,
      status: 'priority'
    },
    {
      id: '2025-0004',
      name: 'Сыдыкова Назгуль Таалайбековна',
      inn: '55667788990011',
      birthDate: '12.09.1987',
      category: 'ЛОВЗ с детства',
      group: '3 группа',
      address: 'Ошская обл., г. Джалал-Абад, ул. Советская, 89',
      phone: '+996 777 321 654',
      photo: 'https://readdy.ai/api/search-image?query=Professional%20female%20patient%20portrait%2C%2037%20years%20old%2C%20warm%20smile%2C%20medical%20facility%20background%2C%20natural%20lighting%2C%20compassionate%20healthcare%20setting&width=400&height=400&seq=patient4&orientation=squarish',
      lastVisit: '2025-01-06',
      ordersCount: 2,
      referralsCount: 1,
      status: 'active'
    }
  ];

  const filteredPatients = patients.filter(patient => {
    const matchesSearch = searchQuery === '' || 
      patient.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      patient.inn.includes(searchQuery);
    
    const matchesFilter = filterCategory === 'all' ||
      (filterCategory === 'lovz_child' && patient.category === 'ЛОВЗ до 18 лет') ||
      (filterCategory === 'lovz_birth' && patient.category === 'ЛОВЗ с детства') ||
      (filterCategory === 'war_veteran' && patient.category === 'Инвалиды ВОВ') ||
      (filterCategory === 'work_injury' && patient.category === 'Инвалиды труда');

    return matchesSearch && matchesFilter;
  });

  const getStatusBadge = (status: string) => {
    switch (status) {
      case 'priority':
        return 'bg-red-100 text-red-800';
      case 'active':
        return 'bg-green-100 text-green-800';
      default:
        return 'bg-gray-100 text-gray-800';
    }
  };

  const getStatusText = (status: string) => {
    switch (status) {
      case 'priority':
        return 'Приоритет';
      case 'active':
        return 'Активен';
      default:
        return 'Неактивен';
    }
  };

  return (
    <>
      <div className="bg-white rounded-xl shadow-sm border border-gray-100">
        <div className="p-6 border-b border-gray-200">
          <div className="flex items-center justify-between">
            <h2 className="text-xl font-semibold text-gray-900">Список пациентов</h2>
            <div className="text-sm text-gray-500">
              Показано {filteredPatients.length} из {patients.length} пациентов
            </div>
          </div>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full">
            <thead className="bg-gray-50">
              <tr>
                <th className="px-6 py-4 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Пациент
                </th>
                <th className="px-6 py-4 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  ИНН
                </th>
                <th className="px-6 py-4 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Категория / Группа
                </th>
                <th className="px-6 py-4 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Контакты
                </th>
                <th className="px-6 py-4 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  История
                </th>
                <th className="px-6 py-4 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Статус
                </th>
                <th className="px-6 py-4 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Действия
                </th>
              </tr>
            </thead>
            <tbody className="bg-white divide-y divide-gray-200">
              {filteredPatients.map((patient) => (
                <tr key={patient.id} className="hover:bg-gray-50">
                  <td className="px-6 py-4">
                    <div className="flex items-center">
                      <img 
                        src={patient.photo} 
                        alt={patient.name}
                        className="w-12 h-12 rounded-full object-cover object-top mr-4"
                      />
                      <div>
                        <div className="font-medium text-gray-900">{patient.name}</div>
                        <div className="text-sm text-gray-500">№{patient.id} • {patient.birthDate}</div>
                      </div>
                    </div>
                  </td>
                  <td className="px-6 py-4 text-sm text-gray-900 font-mono">
                    {patient.inn}
                  </td>
                  <td className="px-6 py-4">
                    <div className="text-sm text-gray-900">{patient.category}</div>
                    <div className="text-sm text-gray-500">{patient.group}</div>
                  </td>
                  <td className="px-6 py-4">
                    <div className="text-sm text-gray-900">{patient.phone}</div>
                    <div className="text-sm text-gray-500 truncate max-w-48">{patient.address}</div>
                  </td>
                  <td className="px-6 py-4">
                    <div className="text-sm text-gray-900">{patient.ordersCount} заказов</div>
                    <div className="text-sm text-gray-900">{patient.referralsCount} направлений</div>
                    <div className="text-sm text-gray-500">Посл.: {patient.lastVisit}</div>
                  </td>
                  <td className="px-6 py-4">
                    <span className={`inline-flex px-2 py-1 text-xs font-medium rounded-full ${getStatusBadge(patient.status)}`}>
                      {getStatusText(patient.status)}
                    </span>
                  </td>
                  <td className="px-6 py-4">
                    <div className="flex items-center space-x-2">
                      <button 
                        onClick={() => setSelectedPatient(patient.id)}
                        className="w-8 h-8 flex items-center justify-center text-blue-600 hover:bg-blue-50 rounded-lg transition-colors cursor-pointer"
                        title="Просмотр личного дела"
                      >
                        <i className="ri-eye-line"></i>
                      </button>
                      <button className="w-8 h-8 flex items-center justify-center text-green-600 hover:bg-green-50 rounded-lg transition-colors cursor-pointer"
                        title="Редактировать">
                        <i className="ri-edit-line"></i>
                      </button>
                      <button className="w-8 h-8 flex items-center justify-center text-orange-600 hover:bg-orange-50 rounded-lg transition-colors cursor-pointer"
                        title="Печать личного дела">
                        <i className="ri-printer-line"></i>
                      </button>
                      <button className="w-8 h-8 flex items-center justify-center text-purple-600 hover:bg-purple-50 rounded-lg transition-colors cursor-pointer"
                        title="История действий">
                        <i className="ri-history-line"></i>
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {filteredPatients.length === 0 && (
          <div className="p-12 text-center">
            <div className="w-16 h-16 mx-auto mb-4 text-gray-400">
              <i className="ri-user-search-line text-4xl"></i>
            </div>
            <h3 className="text-lg font-medium text-gray-900 mb-2">Пациенты не найдены</h3>
            <p className="text-gray-600">Попробуйте изменить параметры поиска или сбросьте фильтры</p>
          </div>
        )}

        {filteredPatients.length > 0 && (
          <div className="px-6 py-4 border-t border-gray-200">
            <div className="flex items-center justify-between">
              <div className="text-sm text-gray-500">
                Показано 1-{filteredPatients.length} из {filteredPatients.length} записей
              </div>
              <div className="flex items-center space-x-2">
                <button className="px-3 py-1 border border-gray-300 rounded text-sm hover:bg-gray-50 transition-colors">
                  Назад
                </button>
                <button className="px-3 py-1 bg-[#2E86AB] text-white rounded text-sm hover:bg-blue-600 transition-colors">
                  1
                </button>
                <button className="px-3 py-1 border border-gray-300 rounded text-sm hover:bg-gray-50 transition-colors">
                  Далее
                </button>
              </div>
            </div>
          </div>
        )}
      </div>

      {selectedPatient && (
        <PatientDetail 
          patientId={selectedPatient} 
          onClose={() => setSelectedPatient(null)} 
        />
      )}
    </>
  );
}
