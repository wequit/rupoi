
'use client';
import { useState } from 'react';

interface Notification {
  id: string;
  patientName: string;
  phone: string;
  email: string;
  productName: string;
  orderNumber: string;
  type: 'sms' | 'email' | 'both';
  status: 'sent' | 'delivered' | 'failed' | 'pending';
  sentDate: string;
  message: string;
}

export default function NotificationSystem() {
  const [notifications, setNotifications] = useState<Notification[]>([
    {
      id: '1',
      patientName: 'Асанов Нурбек Талантбекович',
      phone: '+996 555 123 456',
      email: 'asanov.n@email.kg',
      productName: 'Протез голени модульный с коленным узлом',
      orderNumber: 'ЗП-2024-0089',
      type: 'both',
      status: 'delivered',
      sentDate: '2024-01-15T10:30:00',
      message: 'Ваше изделие готово к получению. Просим Вас обратиться в РУПОИ для получения протеза голени модульного с коленным узлом по заказу ЗП-2024-0089.'
    },
    {
      id: '2',
      patientName: 'Султанова Айжамал Бакытовна',
      phone: '+996 700 987 654',
      email: 'sultanova.a@email.kg',
      productName: 'Ортопедическая обувь индивидуальная (ботинки)',
      orderNumber: 'ЗО-2024-0156',
      type: 'sms',
      status: 'sent',
      sentDate: '2024-01-14T14:15:00',
      message: 'Ваша ортопедическая обувь готова к получению. Заказ ЗО-2024-0156. Обратитесь в РУПОИ.'
    },
    {
      id: '3',
      patientName: 'Маматов Эрлан Суйунбекович',
      phone: '+996 312 456 789',
      email: 'mamatov.e@email.kg',
      productName: 'Микропроцессорный коленный узел C-Leg 4',
      orderNumber: 'ЗОТ-2024-0034',
      type: 'email',
      status: 'failed',
      sentDate: '2024-01-13T16:20:00',
      message: 'Уважаемый пациент! Ваше высокотехнологичное изделие - микропроцессорный коленный узел C-Leg 4 готово к получению. Заказ ЗОТ-2024-0034.'
    }
  ]);

  const [showSendModal, setShowSendModal] = useState(false);
  const [selectedNotificationType, setSelectedNotificationType] = useState<'sms' | 'email' | 'both'>('both');
  const [customMessage, setCustomMessage] = useState('');

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'sent': return 'bg-blue-100 text-blue-800';
      case 'delivered': return 'bg-green-100 text-green-800';
      case 'failed': return 'bg-red-100 text-red-800';
      case 'pending': return 'bg-yellow-100 text-yellow-800';
      default: return 'bg-gray-100 text-gray-800';
    }
  };

  const getStatusText = (status: string) => {
    switch (status) {
      case 'sent': return 'Отправлено';
      case 'delivered': return 'Доставлено';
      case 'failed': return 'Ошибка';
      case 'pending': return 'В очереди';
      default: return status;
    }
  };

  const getTypeIcon = (type: string) => {
    switch (type) {
      case 'sms': return 'ri-message-line';
      case 'email': return 'ri-mail-line';
      case 'both': return 'ri-notification-3-line';
      default: return 'ri-notification-3-line';
    }
  };

  const getTypeText = (type: string) => {
    switch (type) {
      case 'sms': return 'SMS';
      case 'email': return 'Email';
      case 'both': return 'SMS + Email';
      default: return type;
    }
  };

  const stats = {
    total: notifications.length,
    delivered: notifications.filter(n => n.status === 'delivered').length,
    failed: notifications.filter(n => n.status === 'failed').length,
    pending: notifications.filter(n => n.status === 'pending').length
  };

  const handleSendNotification = () => {
    // Logic to send notification
    setShowSendModal(false);
  };

  return (
    <div className="space-y-6">
      {/* Statistics Cards */}
      <div className="grid grid-cols-4 gap-4">
        <div className="bg-white p-4 rounded-lg shadow">
          <div className="flex items-center">
            <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center">
              <div className="w-6 h-6 flex items-center justify-center ri-notification-3-line text-blue-600" />
            </div>
            <div className="ml-4">
              <p className="text-sm font-medium text-gray-600">Всего уведомлений</p>
              <p className="text-2xl font-semibold text-gray-900">{stats.total}</p>
            </div>
          </div>
        </div>
        
        <div className="bg-white p-4 rounded-lg shadow">
          <div className="flex items-center">
            <div className="w-12 h-12 bg-green-100 rounded-lg flex items-center justify-center">
              <div className="w-6 h-6 flex items-center justify-center ri-check-double-line text-green-600" />
            </div>
            <div className="ml-4">
              <p className="text-sm font-medium text-gray-600">Доставлено</p>
              <p className="text-2xl font-semibold text-gray-900">{stats.delivered}</p>
            </div>
          </div>
        </div>
        
        <div className="bg-white p-4 rounded-lg shadow">
          <div className="flex items-center">
            <div className="w-12 h-12 bg-red-100 rounded-lg flex items-center justify-center">
              <div className="w-6 h-6 flex items-center justify-center ri-error-warning-line text-red-600" />
            </div>
            <div className="ml-4">
              <p className="text-sm font-medium text-gray-600">Ошибки</p>
              <p className="text-2xl font-semibold text-gray-900">{stats.failed}</p>
            </div>
          </div>
        </div>
        
        <div className="bg-white p-4 rounded-lg shadow">
          <div className="flex items-center">
            <div className="w-12 h-12 bg-yellow-100 rounded-lg flex items-center justify-center">
              <div className="w-6 h-6 flex items-center justify-center ri-time-line text-yellow-600" />
            </div>
            <div className="ml-4">
              <p className="text-sm font-medium text-gray-600">В очереди</p>
              <p className="text-2xl font-semibold text-gray-900">{stats.pending}</p>
            </div>
          </div>
        </div>
      </div>

      {/* Header with Actions */}
      <div className="flex items-center justify-between">
        <h2 className="text-xl font-semibold text-gray-900">История уведомлений пациентов</h2>
        <div className="flex space-x-3">
          <button
            onClick={() => setShowSendModal(true)}
            className="bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 flex items-center space-x-2 cursor-pointer whitespace-nowrap"
          >
            <div className="w-4 h-4 flex items-center justify-center ri-send-plane-line" />
            <span>Отправить уведомление</span>
          </button>
          <button className="bg-green-600 text-white px-4 py-2 rounded-lg hover:bg-green-700 flex items-center space-x-2 cursor-pointer whitespace-nowrap">
            <div className="w-4 h-4 flex items-center justify-center ri-refresh-line" />
            <span>Массовая рассылка</span>
          </button>
        </div>
      </div>

      {/* Notifications Table */}
      <div className="bg-white rounded-lg shadow overflow-hidden">
        <div className="overflow-x-auto">
          <table className="min-w-full divide-y divide-gray-200">
            <thead className="bg-gray-50">
              <tr>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Пациент
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Контакты
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Изделие
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Тип уведомления
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Дата отправки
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
              {notifications.map((notification) => (
                <tr key={notification.id} className="hover:bg-gray-50">
                  <td className="px-6 py-4">
                    <div className="text-sm font-medium text-gray-900">{notification.patientName}</div>
                    <div className="text-xs text-gray-500">{notification.orderNumber}</div>
                  </td>
                  <td className="px-6 py-4">
                    <div className="text-sm text-gray-900">{notification.phone}</div>
                    <div className="text-xs text-gray-500">{notification.email}</div>
                  </td>
                  <td className="px-6 py-4">
                    <div className="text-sm text-gray-900">{notification.productName}</div>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <div className="flex items-center">
                      <div className={`w-4 h-4 flex items-center justify-center ${getTypeIcon(notification.type)} text-gray-600 mr-2`} />
                      <span className="text-sm text-gray-900">{getTypeText(notification.type)}</span>
                    </div>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <div className="text-sm text-gray-900">
                      {new Date(notification.sentDate).toLocaleDateString('ru-RU')}
                    </div>
                    <div className="text-xs text-gray-500">
                      {new Date(notification.sentDate).toLocaleTimeString('ru-RU', { hour: '2-digit', minute: '2-digit' })}
                    </div>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <span className={`inline-flex px-2 py-1 text-xs font-semibold rounded-full ${getStatusColor(notification.status)}`}>
                      {getStatusText(notification.status)}
                    </span>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-right text-sm font-medium">
                    <div className="flex items-center space-x-2">
                      <button
                        className="text-blue-600 hover:text-blue-900 cursor-pointer"
                        title="Просмотр сообщения"
                      >
                        <div className="w-4 h-4 flex items-center justify-center ri-eye-line" />
                      </button>
                      {notification.status === 'failed' && (
                        <button
                          className="text-green-600 hover:text-green-900 cursor-pointer"
                          title="Повторить отправку"
                        >
                          <div className="w-4 h-4 flex items-center justify-center ri-refresh-line" />
                        </button>
                      )}
                      <button
                        className="text-purple-600 hover:text-purple-900 cursor-pointer"
                        title="Дублировать уведомление"
                      >
                        <div className="w-4 h-4 flex items-center justify-center ri-file-copy-line" />
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Send Notification Modal */}
      {showSendModal && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
          <div className="bg-white rounded-lg p-6 w-full max-w-2xl mx-4">
            <div className="flex items-center justify-between mb-6">
              <h3 className="text-lg font-semibold text-gray-900">Отправить уведомление</h3>
              <button
                onClick={() => setShowSendModal(false)}
                className="text-gray-400 hover:text-gray-600 cursor-pointer"
              >
                <div className="w-6 h-6 flex items-center justify-center ri-close-line" />
              </button>
            </div>

            <div className="space-y-6">
              {/* Patient Selection */}
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Выберите пациента</label>
                <select className="w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm pr-8">
                  <option value="">Выберите пациента...</option>
                  <option value="1">Асанов Нурбек Талантбекович - ЗП-2024-0089</option>
                  <option value="2">Султанова Айжамал Бакытовна - ЗО-2024-0156</option>
                  <option value="3">Маматов Эрлан Суйунбекович - ЗОТ-2024-0034</option>
                </select>
              </div>

              {/* Notification Type */}
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Тип уведомления</label>
                <div className="flex space-x-4">
                  <label className="flex items-center">
                    <input
                      type="radio"
                      value="sms"
                      checked={selectedNotificationType === 'sms'}
                      onChange={(e) => setSelectedNotificationType(e.target.value as 'sms')}
                      className="mr-2"
                    />
                    <span className="text-sm">Только SMS</span>
                  </label>
                  <label className="flex items-center">
                    <input
                      type="radio"
                      value="email"
                      checked={selectedNotificationType === 'email'}
                      onChange={(e) => setSelectedNotificationType(e.target.value as 'email')}
                      className="mr-2"
                    />
                    <span className="text-sm">Только Email</span>
                  </label>
                  <label className="flex items-center">
                    <input
                      type="radio"
                      value="both"
                      checked={selectedNotificationType === 'both'}
                      onChange={(e) => setSelectedNotificationType(e.target.value as 'both')}
                      className="mr-2"
                    />
                    <span className="text-sm">SMS + Email</span>
                  </label>
                </div>
              </div>

              {/* Message Templates */}
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Шаблон сообщения</label>
                <select className="w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm mb-3 pr-8">
                  <option value="">Выберите шаблон...</option>
                  <option value="ready">Изделие готово к получению</option>
                  <option value="reminder">Напоминание о получении</option>
                  <option value="urgent">Срочное напоминание</option>
                  <option value="custom">Пользовательское сообщение</option>
                </select>
              </div>

              {/* Custom Message */}
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Текст сообщения</label>
                <textarea
                  value={customMessage}
                  onChange={(e) => setCustomMessage(e.target.value)}
                  rows={4}
                  className="w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm"
                  placeholder="Введите текст уведомления..."
                />
                <div className="text-sm text-gray-500 mt-1">
                  Символов: {customMessage.length}/500
                </div>
              </div>
            </div>

            <div className="flex justify-end space-x-3 mt-6">
              <button
                onClick={() => setShowSendModal(false)}
                className="px-4 py-2 text-sm font-medium text-gray-700 bg-white border border-gray-300 rounded-md hover:bg-gray-50 cursor-pointer whitespace-nowrap"
              >
                Отменить
              </button>
              <button
                onClick={handleSendNotification}
                className="px-4 py-2 text-sm font-medium text-white bg-blue-600 border border-transparent rounded-md hover:bg-blue-700 cursor-pointer whitespace-nowrap"
              >
                Отправить уведомление
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
