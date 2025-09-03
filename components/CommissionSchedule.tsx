'use client';

import { useState } from 'react';

export default function CommissionSchedule() {
  const [selectedDate, setSelectedDate] = useState('2025-01-20');

  const commissionMembers = [
    { name: 'Сулайманов А.К.', role: 'Главный врач', status: 'confirmed' },
    { name: 'Джумабаева Н.С.', role: 'Врач-ортопед', status: 'confirmed' },
    { name: 'Токтомушев Б.М.', role: 'Протезист', status: 'confirmed' },
    { name: 'Айтматова Г.Т.', role: 'Социальный работник', status: 'pending' }
  ];

  const upcomingCommissions = [
    {
      date: '2025-01-20',
      time: '09:00',
      status: 'scheduled',
      patientsCount: 8,
      urgent: 3
    },
    {
      date: '2025-01-27', 
      time: '09:00',
      status: 'scheduled',
      patientsCount: 12,
      urgent: 2
    },
    {
      date: '2025-02-03',
      time: '09:00', 
      status: 'planning',
      patientsCount: 6,
      urgent: 1
    }
  ];

  const todayPatients = [
    {
      id: 'Q2025-0001',
      name: 'Абдыкадыров Азамат Токтосунович',
      time: '09:00',
      type: 'Протез нижней конечности',
      priority: 'urgent',
      documents: ['МСЭК', 'Медзаключение', 'Рентген', 'Фото'],
      status: 'waiting'
    },
    {
      id: 'Q2025-0005',
      name: 'Касымова Гульмира Абдыллаевна', 
      time: '09:30',
      type: 'Ортопедическая обувь',
      priority: 'normal',
      documents: ['МСЭК', 'Медзаключение'],
      status: 'in_progress'
    },
    {
      id: 'Q2025-0012',
      name: 'Мамбетов Нуралы Токтосунович',
      time: '10:00', 
      type: 'Изделия Оттобок',
      priority: 'urgent',
      documents: ['МСЭК', 'Медзаключение', 'Рентген'],
      status: 'waiting'
    }
  ];

  const getStatusBadge = (status: string) => {
    switch (status) {
      case 'waiting':
        return { bg: 'bg-yellow-100', text: 'text-yellow-800', label: 'Ожидает' };
      case 'in_progress':
        return { bg: 'bg-blue-100', text: 'text-blue-800', label: 'На комиссии' };
      case 'completed':
        return { bg: 'bg-green-100', text: 'text-green-800', label: 'Завершено' };
      default:
        return { bg: 'bg-gray-100', text: 'text-gray-800', label: 'Неизвестно' };
    }
  };

  return (
    <div className="space-y-6">
      <div className="grid lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2 bg-white rounded-lg border border-gray-200">
          <div className="p-6 border-b border-gray-200">
            <div className="flex items-center justify-between">
              <h3 className="text-lg font-semibold text-gray-900">
                Комиссия на {selectedDate}
              </h3>
              <div className="flex items-center space-x-2">
                <input
                  type="date"
                  value={selectedDate}
                  onChange={(e) => setSelectedDate(e.target.value)}
                  className="px-3 py-2 border border-gray-300 rounded-lg text-sm"
                />
                <button className="px-3 py-2 bg-[#2E86AB] text-white rounded-lg hover:bg-blue-600 transition-colors text-sm whitespace-nowrap">
                  Изменить дату
                </button>
              </div>
            </div>
          </div>

          <div className="p-6">
            <div className="space-y-4">
              {todayPatients.map((patient, index) => {
                const statusBadge = getStatusBadge(patient.status);
                return (
                  <div
                    key={patient.id}
                    className={`p-4 rounded-lg border ${
                      patient.priority === 'urgent' ? 'border-red-200 bg-red-50' : 'border-gray-200 bg-gray-50'
                    }`}
                  >
                    <div className="flex items-center justify-between mb-3">
                      <div className="flex items-center space-x-3">
                        <span className="px-3 py-1 bg-blue-100 text-blue-800 rounded-full text-sm font-medium">
                          {patient.time}
                        </span>
                        <span className={`px-2 py-1 rounded-full text-xs ${statusBadge.bg} ${statusBadge.text}`}>
                          {statusBadge.label}
                        </span>
                        {patient.priority === 'urgent' && (
                          <span className="px-2 py-1 bg-red-500 text-white text-xs rounded-full">
                            СРОЧНО
                          </span>
                        )}
                      </div>
                      <span className="text-sm text-gray-500">#{index + 1}</span>
                    </div>

                    <h4 className="font-medium text-gray-900 mb-1">{patient.name}</h4>
                    <p className="text-sm text-gray-600 mb-3">{patient.type}</p>

                    <div className="flex items-center justify-between">
                      <div className="flex items-center space-x-2">
                        <span className="text-sm text-gray-600">Документы:</span>
                        {patient.documents.map((doc) => (
                          <span key={doc} className="px-2 py-1 bg-gray-100 text-gray-700 text-xs rounded">
                            {doc}
                          </span>
                        ))}
                      </div>

                      <div className="flex items-center space-x-2">
                        <button className="px-3 py-1 bg-green-600 text-white rounded text-sm hover:bg-green-700 transition-colors whitespace-nowrap">
                          Одобрить
                        </button>
                        <button className="px-3 py-1 bg-red-600 text-white rounded text-sm hover:bg-red-700 transition-colors whitespace-nowrap">
                          Отклонить
                        </button>
                        <button className="px-3 py-1 bg-orange-600 text-white rounded text-sm hover:bg-orange-700 transition-colors whitespace-nowrap">
                          Дообследование
                        </button>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>

        <div className="space-y-6">
          <div className="bg-white rounded-lg border border-gray-200">
            <div className="p-6 border-b border-gray-200">
              <h3 className="text-lg font-semibold text-gray-900">Состав комиссии</h3>
            </div>
            <div className="p-6">
              <div className="space-y-3">
                {commissionMembers.map((member) => (
                  <div key={member.name} className="flex items-center justify-between">
                    <div>
                      <div className="font-medium text-gray-900">{member.name}</div>
                      <div className="text-sm text-gray-600">{member.role}</div>
                    </div>
                    <span className={`px-2 py-1 rounded-full text-xs ${
                      member.status === 'confirmed' 
                        ? 'bg-green-100 text-green-800' 
                        : 'bg-yellow-100 text-yellow-800'
                    }`}>
                      {member.status === 'confirmed' ? 'Подтвержден' : 'Ожидание'}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </div>

          <div className="bg-white rounded-lg border border-gray-200">
            <div className="p-6 border-b border-gray-200">
              <h3 className="text-lg font-semibold text-gray-900">Предстоящие комиссии</h3>
            </div>
            <div className="p-6">
              <div className="space-y-4">
                {upcomingCommissions.map((commission) => (
                  <div key={commission.date} className="p-3 bg-gray-50 rounded-lg">
                    <div className="flex items-center justify-between mb-2">
                      <div className="font-medium text-gray-900">
                        {commission.date}
                      </div>
                      <span className={`px-2 py-1 rounded text-xs ${
                        commission.status === 'scheduled' 
                          ? 'bg-blue-100 text-blue-800'
                          : 'bg-yellow-100 text-yellow-800'
                      }`}>
                        {commission.status === 'scheduled' ? 'Назначена' : 'Планируется'}
                      </span>
                    </div>
                    <div className="text-sm text-gray-600 space-y-1">
                      <div>Время: {commission.time}</div>
                      <div>Пациентов: {commission.patientsCount}</div>
                      {commission.urgent > 0 && (
                        <div className="text-red-600">Срочных: {commission.urgent}</div>
                      )}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}