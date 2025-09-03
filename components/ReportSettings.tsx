'use client';

import { useState } from 'react';

export default function ReportSettings() {
  const [activeTab, setActiveTab] = useState('parameters');
  const [selectedReports, setSelectedReports] = useState<string[]>(['dashboard', 'patients']);
  const [scheduledReports, setScheduledReports] = useState([
    {
      id: '1',
      name: 'Ежемесячный отчет директору',
      frequency: 'monthly',
      recipients: ['director@rupoi.kg', 'deputy@rupoi.kg'],
      reports: ['dashboard', 'production', 'financial'],
      lastSent: '2025-01-01',
      nextSend: '2025-02-01',
      status: 'active'
    },
    {
      id: '2',
      name: 'Еженедельный отчет по качеству',
      frequency: 'weekly',
      recipients: ['quality@rupoi.kg', 'workshops@rupoi.kg'],
      reports: ['quality', 'production'],
      lastSent: '2025-01-14',
      nextSend: '2025-01-21',
      status: 'active'
    },
    {
      id: '3',
      name: 'Квартальный отчет в Минздрав',
      frequency: 'quarterly',
      recipients: ['minzdrav@gov.kg', 'statistics@gov.kg'],
      reports: ['patients', 'financial', 'dashboard'],
      lastSent: '2024-12-31',
      nextSend: '2025-03-31',
      status: 'active'
    }
  ]);

  const reportTypes = [
    { id: 'dashboard', name: 'Панель управления', description: 'Ключевые показатели деятельности' },
    { id: 'patients', name: 'Отчеты по пациентам', description: 'Статистика контингента КР' },
    { id: 'production', name: 'Производственные отчеты', description: 'Анализ работы цехов' },
    { id: 'products', name: 'Аналитика по изделиям', description: 'Структурный анализ производства' },
    { id: 'financial', name: 'Финансовый анализ', description: 'Экономические показатели' },
    { id: 'quality', name: 'Контроль качества', description: 'KPI и показатели качества' }
  ];

  const periods = [
    { id: 'daily', name: 'Ежедневно', description: 'Каждый день в 08:00' },
    { id: 'weekly', name: 'Еженедельно', description: 'Каждый понедельник в 09:00' },
    { id: 'monthly', name: 'Ежемесячно', description: '1 числа каждого месяца в 10:00' },
    { id: 'quarterly', name: 'Ежеквартально', description: '1 числа каждого квартала в 10:00' },
    { id: 'yearly', name: 'Ежегодно', description: '1 января каждого года в 12:00' }
  ];

  const userRoles = [
    { id: 'director', name: 'Директор', email: 'director@rupoi.kg' },
    { id: 'deputy', name: 'Заместитель директора', email: 'deputy@rupoi.kg' },
    { id: 'accountant', name: 'Главный бухгалтер', email: 'accountant@rupoi.kg' },
    { id: 'quality', name: 'Отдел качества', email: 'quality@rupoi.kg' },
    { id: 'workshops', name: 'Начальники цехов', email: 'workshops@rupoi.kg' },
    { id: 'statistics', name: 'Статистический отдел', email: 'statistics@rupoi.kg' }
  ];

  const exportFormats = [
    { id: 'excel', name: 'Microsoft Excel (.xlsx)', icon: 'ri-file-excel-line', description: 'Детальные таблицы с возможностью редактирования' },
    { id: 'pdf', name: 'PDF документ (.pdf)', icon: 'ri-file-pdf-line', description: 'Готовый к печати отчет с графиками' },
    { id: 'csv', name: 'CSV файл (.csv)', icon: 'ri-file-text-line', description: 'Данные для импорта в другие системы' },
    { id: 'word', name: 'Microsoft Word (.docx)', icon: 'ri-file-word-line', description: 'Текстовый отчет для редактирования' }
  ];

  const [newSchedule, setNewSchedule] = useState({
    name: '',
    frequency: 'monthly',
    recipients: [],
    reports: [],
    time: '10:00'
  });

  const handleReportToggle = (reportId: string) => {
    setSelectedReports(prev => 
      prev.includes(reportId) 
        ? prev.filter(id => id !== reportId)
        : [...prev, reportId]
    );
  };

  const getFrequencyBadge = (frequency: string) => {
    const colors = {
      daily: 'bg-red-100 text-red-800',
      weekly: 'bg-yellow-100 text-yellow-800',
      monthly: 'bg-green-100 text-green-800',
      quarterly: 'bg-blue-100 text-blue-800',
      yearly: 'bg-purple-100 text-purple-800'
    };
    const labels = {
      daily: 'Ежедневно',
      weekly: 'Еженедельно', 
      monthly: 'Ежемесячно',
      quarterly: 'Ежеквартально',
      yearly: 'Ежегодно'
    };
    return { color: colors[frequency as keyof typeof colors] || 'bg-gray-100 text-gray-800', label: labels[frequency as keyof typeof labels] || frequency };
  };

  const tabs = [
    { id: 'parameters', name: 'Параметры формирования', icon: 'ri-settings-3-line' },
    { id: 'schedule', name: 'Автоматическая рассылка', icon: 'ri-calendar-schedule-line' },
    { id: 'templates', name: 'Шаблоны отчетов', icon: 'ri-file-copy-line' },
    { id: 'export', name: 'Экспорт и форматы', icon: 'ri-download-line' }
  ];

  return (
    <div className="space-y-8">
      {/* Заголовок */}
      <div className="bg-white rounded-lg border border-gray-200 p-6">
        <h3 className="text-lg font-semibold text-gray-900">Настройки отчетов</h3>
        <p className="text-gray-600 mt-1">Гибкие параметры формирования и автоматическая рассылка отчетов</p>
      </div>

      {/* Табы */}
      <div className="bg-white rounded-lg border border-gray-200">
        <div className="border-b border-gray-200">
          <div className="flex space-x-1 p-1">
            {tabs.map((tab) => (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={`flex items-center px-4 py-3 rounded-lg transition-colors whitespace-nowrap ${
                  activeTab === tab.id
                    ? 'bg-[#2E86AB] text-white shadow-md'
                    : 'text-gray-600 hover:bg-gray-100 hover:text-gray-900'
                }`}
              >
                <i className={`${tab.icon} mr-2`}></i>
                <span className="font-medium">{tab.name}</span>
              </button>
            ))}
          </div>
        </div>

        <div className="p-6">
          {activeTab === 'parameters' && (
            <div className="space-y-8">
              {/* Выбор типов отчетов */}
              <div>
                <h4 className="text-lg font-medium text-gray-900 mb-4">Типы отчетов для формирования</h4>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {reportTypes.map((report) => (
                    <div key={report.id} className="flex items-start space-x-3 p-4 border border-gray-200 rounded-lg">
                      <input
                        type="checkbox"
                        id={report.id}
                        checked={selectedReports.includes(report.id)}
                        onChange={() => handleReportToggle(report.id)}
                        className="mt-1 h-4 w-4 text-blue-600 rounded border-gray-300"
                      />
                      <div className="flex-1">
                        <label htmlFor={report.id} className="font-medium text-gray-900 cursor-pointer">
                          {report.name}
                        </label>
                        <p className="text-sm text-gray-600 mt-1">{report.description}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Параметры периода */}
              <div>
                <h4 className="text-lg font-medium text-gray-900 mb-4">Период формирования отчетов</h4>
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                  <div className="p-4 border border-gray-200 rounded-lg">
                    <label className="block text-sm font-medium text-gray-700 mb-2">Дата начала</label>
                    <input 
                      type="date" 
                      className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    />
                  </div>
                  <div className="p-4 border border-gray-200 rounded-lg">
                    <label className="block text-sm font-medium text-gray-700 mb-2">Дата окончания</label>
                    <input 
                      type="date" 
                      className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    />
                  </div>
                  <div className="p-4 border border-gray-200 rounded-lg">
                    <label className="block text-sm font-medium text-gray-700 mb-2">Детализация</label>
                    <select className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent">
                      <option>По дням</option>
                      <option>По неделям</option>
                      <option>По месяцам</option>
                      <option>По кварталам</option>
                    </select>
                  </div>
                </div>
              </div>

              {/* Дополнительные параметры */}
              <div>
                <h4 className="text-lg font-medium text-gray-900 mb-4">Дополнительные параметры</h4>
                <div className="space-y-4">
                  <div className="flex items-center space-x-3">
                    <input type="checkbox" id="compare_previous" className="h-4 w-4 text-blue-600 rounded border-gray-300" />
                    <label htmlFor="compare_previous" className="text-gray-900">Сравнение с предыдущими периодами</label>
                  </div>
                  <div className="flex items-center space-x-3">
                    <input type="checkbox" id="include_charts" className="h-4 w-4 text-blue-600 rounded border-gray-300" />
                    <label htmlFor="include_charts" className="text-gray-900">Включить графики и диаграммы</label>
                  </div>
                  <div className="flex items-center space-x-3">
                    <input type="checkbox" id="detailed_breakdown" className="h-4 w-4 text-blue-600 rounded border-gray-300" />
                    <label htmlFor="detailed_breakdown" className="text-gray-900">Детализация по цехам и сотрудникам</label>
                  </div>
                  <div className="flex items-center space-x-3">
                    <input type="checkbox" id="financial_details" className="h-4 w-4 text-blue-600 rounded border-gray-300" />
                    <label htmlFor="financial_details" className="text-gray-900">Включить финансовые показатели</label>
                  </div>
                </div>
              </div>
            </div>
          )}

          {activeTab === 'schedule' && (
            <div className="space-y-8">
              {/* Текущие расписания */}
              <div>
                <div className="flex items-center justify-between mb-6">
                  <h4 className="text-lg font-medium text-gray-900">Автоматическая рассылка по расписанию</h4>
                  <button className="px-4 py-2 bg-[#2E86AB] text-white rounded-lg hover:bg-blue-600 transition-colors whitespace-nowrap">
                    <i className="ri-add-line mr-2"></i>
                    Добавить расписание
                  </button>
                </div>

                <div className="space-y-4">
                  {scheduledReports.map((schedule) => {
                    const frequencyBadge = getFrequencyBadge(schedule.frequency);
                    return (
                      <div key={schedule.id} className="border border-gray-200 rounded-lg p-6">
                        <div className="flex items-center justify-between mb-4">
                          <div className="flex items-center space-x-4">
                            <div>
                              <h5 className="font-semibold text-gray-900">{schedule.name}</h5>
                              <p className="text-sm text-gray-600">
                                Последняя отправка: {schedule.lastSent} | Следующая: {schedule.nextSend}
                              </p>
                            </div>
                            <span className={`px-2 py-1 rounded-full text-xs font-medium ${frequencyBadge.color}`}>
                              {frequencyBadge.label}
                            </span>
                          </div>
                          <div className="flex items-center space-x-2">
                            <button className="px-3 py-1 text-blue-600 hover:bg-blue-50 rounded-lg transition-colors text-sm whitespace-nowrap">
                              <i className="ri-edit-line mr-1"></i>
                              Редактировать
                            </button>
                            <button className="px-3 py-1 text-green-600 hover:bg-green-50 rounded-lg transition-colors text-sm whitespace-nowrap">
                              <i className="ri-send-plane-line mr-1"></i>
                              Тест
                            </button>
                            <button className="px-3 py-1 text-red-600 hover:bg-red-50 rounded-lg transition-colors text-sm whitespace-nowrap">
                              <i className="ri-delete-bin-line mr-1"></i>
                              Удалить
                            </button>
                          </div>
                        </div>

                        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-sm">
                          <div>
                            <span className="font-medium text-gray-700">Получатели:</span>
                            <div className="mt-1 space-y-1">
                              {schedule.recipients.map((recipient, index) => (
                                <div key={index} className="text-gray-600">{recipient}</div>
                              ))}
                            </div>
                          </div>
                          <div>
                            <span className="font-medium text-gray-700">Типы отчетов:</span>
                            <div className="mt-1 space-y-1">
                              {schedule.reports.map((report, index) => (
                                <div key={index} className="text-gray-600">
                                  {reportTypes.find(r => r.id === report)?.name}
                                </div>
                              ))}
                            </div>
                          </div>
                          <div>
                            <span className="font-medium text-gray-700">Статус:</span>
                            <div className="mt-1">
                              <span className={`px-2 py-1 rounded-full text-xs font-medium ${
                                schedule.status === 'active' ? 'bg-green-100 text-green-800' : 'bg-gray-100 text-gray-800'
                              }`}>
                                {schedule.status === 'active' ? 'Активно' : 'Неактивно'}
                              </span>
                            </div>
                          </div>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>

              {/* Настройка получателей */}
              <div>
                <h4 className="text-lg font-medium text-gray-900 mb-4">Персонализированная рассылка по ролям</h4>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {userRoles.map((role) => (
                    <div key={role.id} className="p-4 border border-gray-200 rounded-lg">
                      <div className="flex items-center justify-between mb-2">
                        <h5 className="font-medium text-gray-900">{role.name}</h5>
                        <input type="checkbox" className="h-4 w-4 text-blue-600 rounded border-gray-300" />
                      </div>
                      <p className="text-sm text-gray-600">{role.email}</p>
                      <div className="mt-2 text-xs text-gray-500">
                        Рекомендуемые отчеты: 
                        {role.id === 'director' && ' Все отчеты'}
                        {role.id === 'accountant' && ' Финансовый анализ'}
                        {role.id === 'quality' && ' Контроль качества'}
                        {role.id === 'workshops' && ' Производственные отчеты'}
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          )}

          {activeTab === 'templates' && (
            <div className="space-y-8">
              <div>
                <h4 className="text-lg font-medium text-gray-900 mb-4">Шаблоны отчетов</h4>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="border border-gray-200 rounded-lg p-6">
                    <h5 className="font-semibold text-gray-900 mb-4">Стандартные шаблоны</h5>
                    <div className="space-y-3">
                      <div className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                        <div>
                          <span className="font-medium text-gray-900">Отчет для Минздрава КР</span>
                          <p className="text-sm text-gray-600">Государственная отчетность</p>
                        </div>
                        <button className="text-blue-600 hover:text-blue-800">
                          <i className="ri-download-line"></i>
                        </button>
                      </div>
                      <div className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                        <div>
                          <span className="font-medium text-gray-900">Внутренний отчет руководству</span>
                          <p className="text-sm text-gray-600">Управленческая отчетность</p>
                        </div>
                        <button className="text-blue-600 hover:text-blue-800">
                          <i className="ri-download-line"></i>
                        </button>
                      </div>
                      <div className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                        <div>
                          <span className="font-medium text-gray-900">Производственный отчет</span>
                          <p className="text-sm text-gray-600">Для начальников цехов</p>
                        </div>
                        <button className="text-blue-600 hover:text-blue-800">
                          <i className="ri-download-line"></i>
                        </button>
                      </div>
                    </div>
                  </div>

                  <div className="border border-gray-200 rounded-lg p-6">
                    <h5 className="font-semibold text-gray-900 mb-4">Пользовательские шаблоны</h5>
                    <div className="space-y-3 mb-4">
                      <div className="flex items-center justify-between p-3 bg-blue-50 rounded-lg">
                        <div>
                          <span className="font-medium text-gray-900">Отчет по качеству (пользовательский)</span>
                          <p className="text-sm text-gray-600">Создан: 15.01.2025</p>
                        </div>
                        <div className="flex space-x-2">
                          <button className="text-blue-600 hover:text-blue-800">
                            <i className="ri-edit-line"></i>
                          </button>
                          <button className="text-red-600 hover:text-red-800">
                            <i className="ri-delete-bin-line"></i>
                          </button>
                        </div>
                      </div>
                    </div>
                    <button className="w-full px-4 py-2 border-2 border-dashed border-gray-300 rounded-lg text-gray-600 hover:border-blue-400 hover:text-blue-600 transition-colors whitespace-nowrap">
                      <i className="ri-add-line mr-2"></i>
                      Создать новый шаблон
                    </button>
                  </div>
                </div>
              </div>
            </div>
          )}

          {activeTab === 'export' && (
            <div className="space-y-8">
              {/* Форматы экспорта */}
              <div>
                <h4 className="text-lg font-medium text-gray-900 mb-4">Форматы экспорта</h4>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {exportFormats.map((format) => (
                    <div key={format.id} className="flex items-start space-x-4 p-4 border border-gray-200 rounded-lg">
                      <input
                        type="checkbox"
                        id={format.id}
                        className="mt-1 h-4 w-4 text-blue-600 rounded border-gray-300"
                        defaultChecked={format.id === 'excel' || format.id === 'pdf'}
                      />
                      <div className="flex items-start space-x-3 flex-1">
                        <div className="w-10 h-10 bg-gray-100 rounded-lg flex items-center justify-center">
                          <i className={`${format.icon} text-xl text-gray-600`}></i>
                        </div>
                        <div>
                          <label htmlFor={format.id} className="font-medium text-gray-900 cursor-pointer">
                            {format.name}
                          </label>
                          <p className="text-sm text-gray-600 mt-1">{format.description}</p>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Настройки качества экспорта */}
              <div>
                <h4 className="text-lg font-medium text-gray-900 mb-4">Настройки качества экспорта</h4>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="space-y-4">
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">Качество изображений</label>
                      <select className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent">
                        <option>Высокое (300 DPI)</option>
                        <option>Среднее (150 DPI)</option>
                        <option>Низкое (72 DPI)</option>
                      </select>
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">Размер страницы PDF</label>
                      <select className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent">
                        <option>A4</option>
                        <option>A3</option>
                        <option>Letter</option>
                        <option>Legal</option>
                      </select>
                    </div>
                  </div>
                  <div className="space-y-4">
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">Ориентация страницы</label>
                      <select className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent">
                        <option>Книжная</option>
                        <option>Альбомная</option>
                        <option>Автоматически</option>
                      </select>
                    </div>
                    <div className="space-y-2">
                      <div className="flex items-center space-x-3">
                        <input type="checkbox" id="include_logo" className="h-4 w-4 text-blue-600 rounded border-gray-300" defaultChecked />
                        <label htmlFor="include_logo" className="text-gray-900">Включить логотип организации</label>
                      </div>
                      <div className="flex items-center space-x-3">
                        <input type="checkbox" id="include_signature" className="h-4 w-4 text-blue-600 rounded border-gray-300" />
                        <label htmlFor="include_signature" className="text-gray-900">Поля для подписей</label>
                      </div>
                      <div className="flex items-center space-x-3">
                        <input type="checkbox" id="watermark" className="h-4 w-4 text-blue-600 rounded border-gray-300" />
                        <label htmlFor="watermark" className="text-gray-900">Водяной знак</label>
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              {/* Тестирование экспорта */}
              <div className="bg-blue-50 rounded-lg p-6">
                <h4 className="text-lg font-medium text-blue-900 mb-4">Тестирование экспорта</h4>
                <p className="text-blue-800 mb-4">Проверьте настройки экспорта перед настройкой автоматической рассылки</p>
                <div className="flex space-x-3">
                  <button className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors whitespace-nowrap">
                    <i className="ri-download-line mr-2"></i>
                    Тестовый экспорт Excel
                  </button>
                  <button className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors whitespace-nowrap">
                    <i className="ri-file-pdf-line mr-2"></i>
                    Тестовый экспорт PDF
                  </button>
                  <button className="px-4 py-2 border border-blue-300 text-blue-600 rounded-lg hover:bg-blue-100 transition-colors whitespace-nowrap">
                    <i className="ri-mail-send-line mr-2"></i>
                    Тестовая рассылка
                  </button>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>

      {/* Действия */}
      <div className="bg-gray-50 rounded-lg border border-gray-200 p-6">
        <div className="flex items-center justify-between">
          <div>
            <h3 className="text-lg font-semibold text-gray-900">Применение настроек</h3>
            <p className="text-sm text-gray-600 mt-1">Сохраните изменения для применения новых параметров отчетности</p>
          </div>
          <div className="flex space-x-3">
            <button className="px-4 py-2 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-100 transition-colors whitespace-nowrap">
              <i className="ri-refresh-line mr-2"></i>
              Сбросить
            </button>
            <button className="px-4 py-2 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-100 transition-colors whitespace-nowrap">
              <i className="ri-eye-line mr-2"></i>
              Предварительный просмотр
            </button>
            <button className="px-4 py-2 bg-[#2E86AB] text-white rounded-lg hover:bg-blue-600 transition-colors whitespace-nowrap">
              <i className="ri-save-line mr-2"></i>
              Сохранить настройки
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}