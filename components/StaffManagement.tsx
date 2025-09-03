'use client';

import { useState } from 'react';

export default function StaffManagement() {
  const [selectedWorkshop, setSelectedWorkshop] = useState('leather');
  const [viewMode, setViewMode] = useState('staff'); // staff, schedule, performance
  const [selectedEmployee, setSelectedEmployee] = useState(null);

  const workshops = {
    leather: { name: 'Шорный цех', icon: 'ri-hammer-line' },
    shoe: { name: 'Обувной цех', icon: 'ri-t-shirt-line' },
    otto: { name: 'Цех Оттобок', icon: 'ri-cpu-line' }
  };

  const staff = {
    leather: [
      {
        id: 'emp_001',
        name: 'Токтомушев Азамат Кубанычович',
        position: 'Мастер цеха',
        qualification: 'Техник-протезист 5 разряда',
        experience: '12 лет',
        phone: '+996 555 123 456',
        status: 'working',
        currentOrder: 'PR2025-0001',
        todayHours: 6.5,
        plannedHours: 8,
        efficiency: 95,
        salary: 'Сдельная + оклад',
        monthlyNorm: '18 изделий',
        completedThisMonth: 15,
        skills: ['Протезы нижних конечностей', 'Ортезы', 'Корсеты', 'Обучение персонала'],
        certifications: ['Сертификат Otto Bock Level 2', 'Повышение квалификации 2024']
      },
      {
        id: 'emp_002',
        name: 'Сулайманов Кубат Токтосунович',
        position: 'Техник-протезист',
        qualification: 'Техник-протезист 4 разряда',
        experience: '8 лет',
        phone: '+996 555 234 567',
        status: 'working',
        currentOrder: 'PR2025-0003',
        todayHours: 7.2,
        plannedHours: 8,
        efficiency: 88,
        salary: 'Сдельная',
        monthlyNorm: '15 изделий',
        completedThisMonth: 12,
        skills: ['Протезы верхних конечностей', 'Слепки и модели', 'Формовка гильз'],
        certifications: ['Базовая подготовка протезиста']
      },
      {
        id: 'emp_003',
        name: 'Мамытов Бактыбек Азизбекович',
        position: 'Слесарь-сборщик',
        qualification: 'Слесарь 4 разряда',
        experience: '15 лет',
        phone: '+996 555 345 678',
        status: 'break',
        currentOrder: 'PR2025-0005',
        todayHours: 4.0,
        plannedHours: 8,
        efficiency: 92,
        salary: 'Повременная',
        monthlyNorm: '25 сборок',
        completedThisMonth: 23,
        skills: ['Сборка механических узлов', 'Настройка протезов', 'Ремонт изделий'],
        certifications: ['Слесарь механосборочных работ']
      },
      {
        id: 'emp_004',
        name: 'Жумабаев Эркин Медерович',
        position: 'Техник-протезист',
        qualification: 'Техник-протезист 3 разряда',
        experience: '3 года',
        phone: '+996 555 456 789',
        status: 'sick_leave',
        currentOrder: null,
        todayHours: 0,
        plannedHours: 8,
        efficiency: 75,
        salary: 'Повременная',
        monthlyNorm: '10 изделий',
        completedThisMonth: 7,
        skills: ['Косметическая отделка', 'Покраска изделий', 'Полировка'],
        certifications: ['В процессе обучения']
      }
    ],
    shoe: [
      {
        id: 'emp_005',
        name: 'Исакова Мира Таалайбековна',
        position: 'Мастер цеха',
        qualification: 'Обувщик-ортопед 5 разряда',
        experience: '18 лет',
        phone: '+996 555 567 890',
        status: 'working',
        currentOrder: 'PR2025-0002',
        todayHours: 7.8,
        plannedHours: 8,
        efficiency: 98,
        salary: 'Сдельная + оклад',
        monthlyNorm: '25 пар обуви',
        completedThisMonth: 22,
        skills: ['Ортопедическая обувь', 'Изготовление колодок', 'Раскрой кожи', 'Контроль качества'],
        certifications: ['Мастер народных промыслов', 'Ортопедическая обувь 2023']
      },
      {
        id: 'emp_006',
        name: 'Турсунова Айгуль Бактыбековна',
        position: 'Обувщик',
        qualification: 'Обувщик 4 разряда',
        experience: '10 лет',
        phone: '+996 555 678 901',
        status: 'working',
        currentOrder: 'PR2025-0006',
        todayHours: 6.0,
        plannedHours: 8,
        efficiency: 85,
        salary: 'Сдельная',
        monthlyNorm: '20 пар обуви',
        completedThisMonth: 16,
        skills: ['Пошив обуви', 'Работа с натуральной кожей', 'Установка фурнитуры'],
        certifications: ['Обувщик широкого профиля']
      }
    ],
    otto: [
      {
        id: 'emp_007',
        name: 'Мамбетов Чынгыз Сулайманович',
        position: 'Мастер цеха',
        qualification: 'Инженер-протезист',
        experience: '20 лет',
        phone: '+996 555 789 012',
        status: 'working',
        currentOrder: 'PR2025-0004',
        todayHours: 8.0,
        plannedHours: 8,
        efficiency: 100,
        salary: 'Оклад + премия',
        monthlyNorm: '8 изделий',
        completedThisMonth: 8,
        skills: ['Микропроцессорные протезы', 'Программирование C-Leg', 'Миоэлектрика', 'Обучение пациентов'],
        certifications: ['Otto Bock Certified Technician', 'Microprocessor Training 2024']
      },
      {
        id: 'emp_008',
        name: 'Исаков Темир Маратович',
        position: 'Техник по настройке',
        qualification: 'Техник-электронщик 4 разряда',
        experience: '5 лет',
        phone: '+996 555 890 123',
        status: 'working',
        currentOrder: 'PR2025-0007',
        todayHours: 7.5,
        plannedHours: 8,
        efficiency: 90,
        salary: 'Повременная + премия',
        monthlyNorm: '12 настроек',
        completedThisMonth: 11,
        skills: ['Настройка электроники', 'Программирование', 'Диагностика неисправностей'],
        certifications: ['Электронные системы протезов']
      }
    ]
  };

  const workOrders = {
    leather: [
      {
        orderId: 'PR2025-0001',
        employeeId: 'emp_001',
        operation: 'Формовка приемной гильзы',
        startTime: '08:30',
        plannedTime: '6 часов',
        actualTime: '6.5 часов',
        status: 'in_progress',
        quality: 'excellent'
      },
      {
        orderId: 'PR2025-0003',
        employeeId: 'emp_002',
        operation: 'Снятие слепка',
        startTime: '09:00',
        plannedTime: '2 часа',
        actualTime: '1.8 часа',
        status: 'completed',
        quality: 'good'
      }
    ]
  };

  const getStatusInfo = (status: string) => {
    switch (status) {
      case 'working':
        return { color: 'text-green-600', bg: 'bg-green-100', label: 'Работает', icon: 'ri-user-line' };
      case 'break':
        return { color: 'text-yellow-600', bg: 'bg-yellow-100', label: 'Перерыв', icon: 'ri-pause-circle-line' };
      case 'sick_leave':
        return { color: 'text-red-600', bg: 'bg-red-100', label: 'Больничный', icon: 'ri-medicine-bottle-line' };
      case 'vacation':
        return { color: 'text-blue-600', bg: 'bg-blue-100', label: 'Отпуск', icon: 'ri-calendar-line' };
      default:
        return { color: 'text-gray-600', bg: 'bg-gray-100', label: 'Неизвестно', icon: 'ri-question-line' };
    }
  };

  const getEfficiencyColor = (efficiency: number) => {
    if (efficiency >= 95) return 'text-green-600';
    if (efficiency >= 85) return 'text-yellow-600';
    return 'text-red-600';
  };

  const currentStaff = staff[selectedWorkshop as keyof typeof staff] || [];
  const currentWorkshop = workshops[selectedWorkshop as keyof typeof workshops];

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h3 className="text-lg font-semibold text-gray-900">Управление персоналом цехов</h3>
          <p className="text-sm text-gray-600 mt-1">
            Учет трудозатрат и контроль производительности сотрудников
          </p>
        </div>
        <div className="flex space-x-2">
          <button className="px-4 py-2 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-100 transition-colors whitespace-nowrap">
            <i className="ri-file-excel-line mr-2"></i>
            Табель учета
          </button>
          <button className="px-4 py-2 bg-[#2E86AB] text-white rounded-lg hover:bg-blue-600 transition-colors whitespace-nowrap">
            <i className="ri-user-add-line mr-2"></i>
            Добавить сотрудника
          </button>
        </div>
      </div>

      {/* Выбор цеха */}
      <div className="flex space-x-4">
        {Object.entries(workshops).map(([id, workshop]) => (
          <button
            key={id}
            onClick={() => setSelectedWorkshop(id)}
            className={`flex items-center px-4 py-2 rounded-lg transition-colors whitespace-nowrap ${
              selectedWorkshop === id
                ? 'bg-[#2E86AB] text-white'
                : 'bg-white border border-gray-300 text-gray-700 hover:bg-gray-100'
            }`}
          >
            <i className={`${workshop.icon} mr-2`}></i>
            {workshop.name}
            <span className={`ml-2 px-2 py-1 rounded-full text-xs font-medium ${
              selectedWorkshop === id
                ? 'bg-blue-600 text-white'
                : 'bg-gray-100 text-gray-600'
            }`}>
              {currentStaff.length}
            </span>
          </button>
        ))}
      </div>

      {/* Режимы просмотра */}
      <div className="flex bg-gray-100 rounded-lg p-1 w-fit">
        <button
          onClick={() => setViewMode('staff')}
          className={`px-4 py-2 rounded-md text-sm font-medium transition-colors whitespace-nowrap ${
            viewMode === 'staff'
              ? 'bg-white text-gray-900 shadow-sm'
              : 'text-gray-600 hover:text-gray-900'
          }`}
        >
          Персонал
        </button>
        <button
          onClick={() => setViewMode('schedule')}
          className={`px-4 py-2 rounded-md text-sm font-medium transition-colors whitespace-nowrap ${
            viewMode === 'schedule'
              ? 'bg-white text-gray-900 shadow-sm'
              : 'text-gray-600 hover:text-gray-900'
          }`}
        >
          Наряды-задания
        </button>
        <button
          onClick={() => setViewMode('performance')}
          className={`px-4 py-2 rounded-md text-sm font-medium transition-colors whitespace-nowrap ${
            viewMode === 'performance'
              ? 'bg-white text-gray-900 shadow-sm'
              : 'text-gray-600 hover:text-gray-900'
          }`}
        >
          Производительность
        </button>
      </div>

      {/* Список персонала */}
      {viewMode === 'staff' && (
        <div className="bg-white rounded-lg border border-gray-200">
          <div className="p-6 border-b border-gray-200">
            <div className="flex items-center space-x-3">
              <div className="w-10 h-10 bg-[#2E86AB] rounded-lg flex items-center justify-center">
                <i className={`${currentWorkshop.icon} text-white`}></i>
              </div>
              <div>
                <h4 className="text-lg font-semibold text-gray-900">{currentWorkshop.name}</h4>
                <p className="text-sm text-gray-600">Штат: {currentStaff.length} человек</p>
              </div>
            </div>
          </div>

          <div className="p-6">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              {currentStaff.map((employee: any) => {
                const statusInfo = getStatusInfo(employee.status);
                const workProgress = (employee.todayHours / employee.plannedHours) * 100;
                
                return (
                  <div
                    key={employee.id}
                    className={`border rounded-lg p-6 transition-all cursor-pointer ${
                      selectedEmployee === employee.id
                        ? 'border-[#2E86AB] bg-blue-50'
                        : 'border-gray-200 bg-white hover:border-gray-300'
                    }`}
                    onClick={() => setSelectedEmployee(selectedEmployee === employee.id ? null : employee.id)}
                  >
                    <div className="flex items-start justify-between mb-4">
                      <div className="flex items-center space-x-3">
                        <div className="w-12 h-12 bg-gray-200 rounded-full flex items-center justify-center text-gray-600 font-medium">
                          {employee.name.split(' ').map((n: string) => n[0]).join('')}
                        </div>
                        <div>
                          <h5 className="font-medium text-gray-900">{employee.name}</h5>
                          <p className="text-sm text-gray-600">{employee.position}</p>
                          <p className="text-xs text-gray-500">{employee.qualification}</p>
                        </div>
                      </div>
                      <span className={`inline-flex items-center px-2 py-1 text-xs font-medium rounded-full ${statusInfo.bg} ${statusInfo.color}`}>
                        <i className={`${statusInfo.icon} mr-1`}></i>
                        {statusInfo.label}
                      </span>
                    </div>

                    <div className="grid grid-cols-2 gap-4 mb-4">
                      <div>
                        <div className="text-xs text-gray-500">Сегодня отработано</div>
                        <div className="font-medium text-gray-900">{employee.todayHours}ч / {employee.plannedHours}ч</div>
                        <div className="w-full bg-gray-200 rounded-full h-2 mt-1">
                          <div 
                            className="bg-blue-500 h-2 rounded-full"
                            style={{ width: `${Math.min(workProgress, 100)}%` }}
                          ></div>
                        </div>
                      </div>
                      <div>
                        <div className="text-xs text-gray-500">Эффективность</div>
                        <div className={`font-medium ${getEfficiencyColor(employee.efficiency)}`}>
                          {employee.efficiency}%
                        </div>
                        <div className="text-xs text-gray-500 mt-1">
                          {employee.completedThisMonth} / {employee.monthlyNorm}
                        </div>
                      </div>
                    </div>

                    {employee.currentOrder && (
                      <div className="bg-gray-50 p-3 rounded-lg mb-4">
                        <div className="text-xs text-gray-500">Текущий заказ</div>
                        <div className="font-medium text-gray-900">{employee.currentOrder}</div>
                      </div>
                    )}

                    <div className="flex flex-wrap gap-1 mb-4">
                      {employee.skills.slice(0, 3).map((skill: string, idx: number) => (
                        <span key={idx} className="inline-flex px-2 py-1 text-xs bg-blue-100 text-blue-700 rounded-full">
                          {skill}
                        </span>
                      ))}
                      {employee.skills.length > 3 && (
                        <span className="inline-flex px-2 py-1 text-xs bg-gray-100 text-gray-600 rounded-full">
                          +{employee.skills.length - 3} еще
                        </span>
                      )}
                    </div>

                    {selectedEmployee === employee.id && (
                      <div className="pt-4 border-t border-gray-200 space-y-3">
                        <div className="grid grid-cols-2 gap-4 text-sm">
                          <div>
                            <span className="text-gray-500">Опыт работы:</span>
                            <div className="font-medium">{employee.experience}</div>
                          </div>
                          <div>
                            <span className="text-gray-500">Телефон:</span>
                            <div className="font-medium">{employee.phone}</div>
                          </div>
                          <div>
                            <span className="text-gray-500">Оплата труда:</span>
                            <div className="font-medium">{employee.salary}</div>
                          </div>
                        </div>
                        
                        <div>
                          <span className="text-gray-500 text-sm">Сертификаты:</span>
                          <div className="mt-1 space-y-1">
                            {employee.certifications.map((cert: string, idx: number) => (
                              <div key={idx} className="text-sm text-blue-600">• {cert}</div>
                            ))}
                          </div>
                        </div>

                        <div className="flex space-x-2 pt-2">
                          <button className="flex-1 px-3 py-2 bg-[#2E86AB] text-white rounded-lg hover:bg-blue-600 transition-colors text-sm whitespace-nowrap">
                            Назначить заказ
                          </button>
                          <button className="px-3 py-2 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-100 transition-colors text-sm whitespace-nowrap">
                            Профиль
                          </button>
                        </div>
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      )}

      {/* Наряды-задания */}
      {viewMode === 'schedule' && (
        <div className="bg-white rounded-lg border border-gray-200">
          <div className="p-6 border-b border-gray-200">
            <h4 className="text-lg font-semibold text-gray-900">Наряды-задания на сегодня</h4>
            <p className="text-sm text-gray-600">Фиксация времени по операциям и заказам</p>
          </div>
          
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead className="bg-gray-50">
                <tr>
                  <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase">Сотрудник</th>
                  <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase">Заказ</th>
                  <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase">Операция</th>
                  <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase">Время</th>
                  <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase">Статус</th>
                  <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase">Действия</th>
                </tr>
              </thead>
              <tbody className="bg-white divide-y divide-gray-200">
                {(workOrders[selectedWorkshop as keyof typeof workOrders] || []).map((order: any, index: number) => {
                  const employee = currentStaff.find((emp: any) => emp.id === order.employeeId);
                  return (
                    <tr key={index} className="hover:bg-gray-50">
                      <td className="px-4 py-4">
                        <div className="font-medium text-gray-900">{employee?.name}</div>
                        <div className="text-sm text-gray-500">{employee?.position}</div>
                      </td>
                      <td className="px-4 py-4">
                        <span className="font-mono text-sm">{order.orderId}</span>
                      </td>
                      <td className="px-4 py-4">
                        <div className="text-sm text-gray-900">{order.operation}</div>
                        <div className="text-xs text-gray-500">Начало: {order.startTime}</div>
                      </td>
                      <td className="px-4 py-4">
                        <div className="text-sm">
                          <div>План: {order.plannedTime}</div>
                          <div className="text-blue-600">Факт: {order.actualTime}</div>
                        </div>
                      </td>
                      <td className="px-4 py-4">
                        <span className={`inline-flex px-2 py-1 text-xs font-medium rounded-full ${
                          order.status === 'completed' 
                            ? 'bg-green-100 text-green-800' 
                            : 'bg-blue-100 text-blue-800'
                        }`}>
                          {order.status === 'completed' ? 'Завершено' : 'Выполняется'}
                        </span>
                      </td>
                      <td className="px-4 py-4">
                        <div className="flex space-x-1">
                          <button className="w-8 h-8 flex items-center justify-center text-green-600 hover:bg-green-50 rounded-lg">
                            <i className="ri-check-line"></i>
                          </button>
                          <button className="w-8 h-8 flex items-center justify-center text-orange-600 hover:bg-orange-50 rounded-lg">
                            <i className="ri-pause-line"></i>
                          </button>
                        </div>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* Производительность */}
      {viewMode === 'performance' && (
        <div className="space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
            <div className="bg-blue-50 p-6 rounded-lg">
              <div className="flex items-center justify-between">
                <div>
                  <div className="text-sm font-medium text-blue-600">Средняя эффективность</div>
                  <div className="text-2xl font-bold text-blue-900">
                    {Math.round(currentStaff.reduce((sum: number, emp: any) => sum + emp.efficiency, 0) / currentStaff.length)}%
                  </div>
                </div>
                <div className="w-12 h-12 bg-blue-500 rounded-lg flex items-center justify-center">
                  <i className="ri-speed-line text-white text-xl"></i>
                </div>
              </div>
            </div>

            <div className="bg-green-50 p-6 rounded-lg">
              <div className="flex items-center justify-between">
                <div>
                  <div className="text-sm font-medium text-green-600">Работают сейчас</div>
                  <div className="text-2xl font-bold text-green-900">
                    {currentStaff.filter((emp: any) => emp.status === 'working').length}
                  </div>
                </div>
                <div className="w-12 h-12 bg-green-500 rounded-lg flex items-center justify-center">
                  <i className="ri-user-line text-white text-xl"></i>
                </div>
              </div>
            </div>

            <div className="bg-orange-50 p-6 rounded-lg">
              <div className="flex items-center justify-between">
                <div>
                  <div className="text-sm font-medium text-orange-600">Выполнено за месяц</div>
                  <div className="text-2xl font-bold text-orange-900">
                    {currentStaff.reduce((sum: number, emp: any) => sum + emp.completedThisMonth, 0)}
                  </div>
                </div>
                <div className="w-12 h-12 bg-orange-500 rounded-lg flex items-center justify-center">
                  <i className="ri-trophy-line text-white text-xl"></i>
                </div>
              </div>
            </div>

            <div className="bg-purple-50 p-6 rounded-lg">
              <div className="flex items-center justify-between">
                <div>
                  <div className="text-sm font-medium text-purple-600">Отработано сегодня</div>
                  <div className="text-2xl font-bold text-purple-900">
                    {currentStaff.reduce((sum: number, emp: any) => sum + emp.todayHours, 0).toFixed(1)}ч
                  </div>
                </div>
                <div className="w-12 h-12 bg-purple-500 rounded-lg flex items-center justify-center">
                  <i className="ri-time-line text-white text-xl"></i>
                </div>
              </div>
            </div>
          </div>

          <div className="bg-white rounded-lg border border-gray-200">
            <div className="p-6 border-b border-gray-200">
              <h4 className="text-lg font-semibold text-gray-900">Рейтинг производительности</h4>
            </div>
            <div className="p-6">
              <div className="space-y-4">
                {currentStaff
                  .sort((a: any, b: any) => b.efficiency - a.efficiency)
                  .map((employee: any, index: number) => (
                    <div key={employee.id} className="flex items-center space-x-4 p-4 bg-gray-50 rounded-lg">
                      <div className="w-8 h-8 bg-[#2E86AB] rounded-lg flex items-center justify-center text-white font-bold">
                        {index + 1}
                      </div>
                      <div className="flex-1">
                        <div className="font-medium text-gray-900">{employee.name}</div>
                        <div className="text-sm text-gray-600">{employee.position}</div>
                      </div>
                      <div className="text-right">
                        <div className={`text-lg font-bold ${getEfficiencyColor(employee.efficiency)}`}>
                          {employee.efficiency}%
                        </div>
                        <div className="text-sm text-gray-500">
                          {employee.completedThisMonth} изделий
                        </div>
                      </div>
                    </div>
                  ))}
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}