'use client';
import { useState } from 'react';

interface Appointment {
  id: string;
  patientName: string;
  productName: string;
  orderNumber: string;
  date: string;
  time: string;
  status: 'scheduled' | 'confirmed' | 'completed' | 'cancelled';
  documents: string[];
  notes: string;
}

export default function AppointmentScheduling() {
  const [selectedDate, setSelectedDate] = useState('2024-01-16');
  const [showScheduleModal, setShowScheduleModal] = useState(false);
  const [selectedSlot, setSelectedSlot] = useState<string | null>(null);

  const timeSlots = [
    '09:00', '09:30', '10:00', '10:30', '11:00', '11:30',
    '14:00', '14:30', '15:00', '15:30', '16:00', '16:30'
  ];

  const appointments = [
    {
      id: '1',
      patientName: 'Асанов Нурбек Талантбекович',
      productName: 'Протез голени модульный с коленным узлом',
      orderNumber: 'ЗП-2024-0089',
      date: '2024-01-16',
      time: '09:30',
      status: 'confirmed' as const,
      documents: ['Паспорт', 'Медсправка', 'МСЭК'],
      notes: 'Первичное получение, необходим инструктаж'
    },
    {
      id: '2',
      patientName: 'Султанова Айжамал Бакытовна',
      productName: 'Ортопедическая обувь индивидуальная',
      orderNumber: 'ЗО-2024-0156',
      date: '2024-01-16',
      time: '11:00',
      status: 'scheduled' as const,
      documents: ['Паспорт', 'МСЭК'],
      notes: 'Повторное получение'
    },
    {
      id: '3',
      patientName: 'Маматов Эрлан Суйунбекович',
      productName: 'Микропроцессорный коленный узел C-Leg 4',
      orderNumber: 'ЗОТ-2024-0034',
      date: '2024-01-16',
      time: '15:00',
      status: 'confirmed' as const,
      documents: ['Паспорт', 'МСЭК', 'Техдокументация'],
      notes: 'Высокотехнологичное изделие, расширенный инструктаж'
    }
  ];

  const getSlotStatus = (time: string) => {
    const appointment = appointments.find(apt => apt.date === selectedDate && apt.time === time);
    if (appointment) {
      switch (appointment.status) {
        case 'confirmed': return { status: 'occupied', class: 'bg-green-100 text-green-800 border-green-200' };
        case 'scheduled': return { status: 'scheduled', class: 'bg-blue-100 text-blue-800 border-blue-200' };
      }
    }
    return { status: 'free', class: 'bg-white border-gray-200 hover:bg-blue-50 cursor-pointer' };
  };

  const getStatusText = (status: string) => {
    switch (status) {
      case 'confirmed': return 'Подтверждено';
      case 'scheduled': return 'Запланировано';
      case 'completed': return 'Выполнено';
      case 'cancelled': return 'Отменено';
      default: return 'Свободно';
    }
  };

  const handleSlotClick = (time: string) => {
    const slotStatus = getSlotStatus(time);
    if (slotStatus.status === 'free') {
      setSelectedSlot(time);
      setShowScheduleModal(true);
    }
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-xl font-semibold text-gray-900">Предварительная запись на получение</h2>
          <p className="text-sm text-gray-600 mt-1">Управление временными слотами и записью пациентов</p>
        </div>
        <div className="flex items-center space-x-3">
          <input
            type="date"
            value={selectedDate}
            onChange={(e) => setSelectedDate(e.target.value)}
            className="px-3 py-2 border border-gray-300 rounded-md shadow-sm text-sm"
          />
          <button
            onClick={() => setShowScheduleModal(true)}
            className="bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 flex items-center space-x-2 cursor-pointer whitespace-nowrap"
          >
            <div className="w-4 h-4 flex items-center justify-center ri-calendar-check-line" />
            <span>Записать пациента</span>
          </button>
        </div>
      </div>

      {/* Calendar Grid */}
      <div className="bg-white rounded-lg shadow overflow-hidden">
        <div className="p-6 border-b border-gray-200">
          <div className="flex items-center justify-between">
            <h3 className="text-lg font-medium text-gray-900">
              Расписание на {new Date(selectedDate).toLocaleDateString('ru-RU', { 
                weekday: 'long', 
                year: 'numeric', 
                month: 'long', 
                day: 'numeric' 
              })}
            </h3>
            <div className="flex items-center space-x-4 text-sm">
              <div className="flex items-center space-x-2">
                <div className="w-3 h-3 bg-white border border-gray-200 rounded"></div>
                <span>Свободно</span>
              </div>
              <div className="flex items-center space-x-2">
                <div className="w-3 h-3 bg-blue-100 border border-blue-200 rounded"></div>
                <span>Запланировано</span>
              </div>
              <div className="flex items-center space-x-2">
                <div className="w-3 h-3 bg-green-100 border border-green-200 rounded"></div>
                <span>Подтверждено</span>
              </div>
            </div>
          </div>
        </div>

        <div className="p-6">
          <div className="grid grid-cols-6 gap-4">
            {timeSlots.map((time) => {
              const slotInfo = getSlotStatus(time);
              const appointment = appointments.find(apt => apt.date === selectedDate && apt.time === time);
              
              return (
                <div
                  key={time}
                  onClick={() => handleSlotClick(time)}
                  className={`p-4 border-2 rounded-lg transition-all ${slotInfo.class}`}
                >
                  <div className="text-center">
                    <div className="text-lg font-semibold text-gray-900">{time}</div>
                    <div className="text-xs text-gray-600 mt-1">{getStatusText(slotInfo.status)}</div>
                    
                    {appointment && (
                      <div className="mt-3 text-left">
                        <div className="text-sm font-medium text-gray-900 truncate">
                          {appointment.patientName.split(' ')[0]} {appointment.patientName.split(' ')[1].charAt(0)}.
                        </div>
                        <div className="text-xs text-gray-600 truncate mt-1">
                          {appointment.orderNumber}
                        </div>
                        <div className="text-xs text-gray-500 truncate mt-1">
                          {appointment.productName.slice(0, 30)}...
                        </div>
                      </div>
                    )}
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>

      {/* Appointments List */}
      <div className="bg-white rounded-lg shadow overflow-hidden">
        <div className="p-6 border-b border-gray-200">
          <h3 className="text-lg font-medium text-gray-900">Записи на выбранную дату</h3>
        </div>
        
        <div className="overflow-x-auto">
          <table className="min-w-full divide-y divide-gray-200">
            <thead className="bg-gray-50">
              <tr>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Время
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Пациент
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Изделие
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Документы
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Статус
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Действия
                </th>
              </tr>
            </thead>
            <tbody className="bg-white divide-y divide-gray-200">
              {appointments.filter(apt => apt.date === selectedDate).map((appointment) => (
                <tr key={appointment.id} className="hover:bg-gray-50">
                  <td className="px-6 py-4 whitespace-nowrap">
                    <div className="text-sm font-medium text-gray-900">{appointment.time}</div>
                  </td>
                  <td className="px-6 py-4">
                    <div className="text-sm font-medium text-gray-900">{appointment.patientName}</div>
                    <div className="text-xs text-gray-500">{appointment.orderNumber}</div>
                  </td>
                  <td className="px-6 py-4">
                    <div className="text-sm text-gray-900">{appointment.productName}</div>
                    {appointment.notes && (
                      <div className="text-xs text-gray-500 mt-1">{appointment.notes}</div>
                    )}
                  </td>
                  <td className="px-6 py-4">
                    <div className="flex flex-wrap gap-1">
                      {appointment.documents.map((doc, index) => (
                        <span key={index} className="inline-flex px-2 py-1 text-xs bg-gray-100 text-gray-800 rounded">
                          {doc}
                        </span>
                      ))}
                    </div>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <span className={`inline-flex px-2 py-1 text-xs font-semibold rounded-full ${
                      appointment.status === 'confirmed' ? 'bg-green-100 text-green-800' :
                      appointment.status === 'scheduled' ? 'bg-blue-100 text-blue-800' :
                      'bg-red-100 text-red-800'
                    }`}>
                      {getStatusText(appointment.status)}
                    </span>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-right text-sm font-medium">
                    <div className="flex items-center space-x-2">
                      <button
                        className="text-green-600 hover:text-green-900 cursor-pointer"
                        title="Подтвердить запись"
                      >
                        <div className="w-4 h-4 flex items-center justify-center ri-check-line" />
                      </button>
                      <button
                        className="text-blue-600 hover:text-blue-900 cursor-pointer"
                        title="Редактировать"
                      >
                        <div className="w-4 h-4 flex items-center justify-center ri-edit-line" />
                      </button>
                      <button
                        className="text-purple-600 hover:text-purple-900 cursor-pointer"
                        title="Уведомить пациента"
                      >
                        <div className="w-4 h-4 flex items-center justify-center ri-notification-3-line" />
                      </button>
                      <button
                        className="text-red-600 hover:text-red-900 cursor-pointer"
                        title="Отменить запись"
                      >
                        <div className="w-4 h-4 flex items-center justify-center ri-close-line" />
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Schedule Modal */}
      {showScheduleModal && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
          <div className="bg-white rounded-lg p-6 w-full max-w-2xl mx-4">
            <div className="flex items-center justify-between mb-6">
              <h3 className="text-lg font-semibold text-gray-900">
                Записать пациента на {selectedSlot || 'выбранное время'}
              </h3>
              <button
                onClick={() => setShowScheduleModal(false)}
                className="text-gray-400 hover:text-gray-600 cursor-pointer"
              >
                <div className="w-6 h-6 flex items-center justify-center ri-close-line" />
              </button>
            </div>

            <div className="space-y-6">
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Пациент</label>
                  <select className="w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm pr-8">
                    <option value="">Выберите пациента...</option>
                    <option value="1">Асанов Нурбек - ЗП-2024-0089</option>
                    <option value="2">Султанова Айжамал - ЗО-2024-0156</option>
                    <option value="3">Маматов Эрлан - ЗОТ-2024-0034</option>
                  </select>
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Время</label>
                  <select className="w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm pr-8">
                    {timeSlots.map(time => (
                      <option key={time} value={time} selected={time === selectedSlot}>
                        {time}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Необходимые документы</label>
                <div className="space-y-2">
                  <label className="flex items-center">
                    <input type="checkbox" className="rounded border-gray-300 mr-2" defaultChecked />
                    <span className="text-sm">Паспорт/ID карта</span>
                  </label>
                  <label className="flex items-center">
                    <input type="checkbox" className="rounded border-gray-300 mr-2" defaultChecked />
                    <span className="text-sm">Справка МСЭК</span>
                  </label>
                  <label className="flex items-center">
                    <input type="checkbox" className="rounded border-gray-300 mr-2" />
                    <span className="text-sm">Медицинская справка</span>
                  </label>
                  <label className="flex items-center">
                    <input type="checkbox" className="rounded border-gray-300 mr-2" />
                    <span className="text-sm">Техническая документация</span>
                  </label>
                </div>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Особые отметки</label>
                <textarea
                  rows={3}
                  className="w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm"
                  placeholder="Дополнительная информация о записи..."
                />
              </div>

              <div>
                <label className="flex items-center">
                  <input type="checkbox" className="rounded border-gray-300 mr-2" defaultChecked />
                  <span className="text-sm">Отправить SMS-уведомление пациенту</span>
                </label>
              </div>
            </div>

            <div className="flex justify-end space-x-3 mt-6">
              <button
                onClick={() => setShowScheduleModal(false)}
                className="px-4 py-2 text-sm font-medium text-gray-700 bg-white border border-gray-300 rounded-md hover:bg-gray-50 cursor-pointer whitespace-nowrap"
              >
                Отменить
              </button>
              <button className="px-4 py-2 text-sm font-medium text-white bg-blue-600 border border-transparent rounded-md hover:bg-blue-700 cursor-pointer whitespace-nowrap">
                Записать пациента
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}