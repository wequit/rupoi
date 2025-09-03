
'use client';

export default function RecentActivity() {
  const activities = [
    {
      type: 'patient_added',
      title: 'Новый пациент',
      description: 'Мамбетова А.К. добавлена в картотеку',
      time: '10 минут назад',
      icon: 'ri-user-add-line',
      color: 'text-blue-600 bg-blue-100'
    },
    {
      type: 'order_completed',
      title: 'Заказ выполнен',
      description: 'Протез №2025-0015 готов к выдаче',
      time: '25 минут назад',
      icon: 'ri-checkbox-circle-line',
      color: 'text-green-600 bg-green-100'
    },
    {
      type: 'urgent_order',
      title: 'Срочный заказ',
      description: 'Создан срочный заказ №2025-0028',
      time: '1 час назад',
      icon: 'ri-alarm-warning-line',
      color: 'text-red-600 bg-red-100'
    },
    {
      type: 'material_low',
      title: 'Низкий остаток',
      description: 'Кожа искусственная - осталось 5 м²',
      time: '2 часа назад',
      icon: 'ri-error-warning-line',
      color: 'text-orange-600 bg-orange-100'
    },
    {
      type: 'workshop_update',
      title: 'Обновление производства',
      description: 'Обувной цех: завершено 3 заказа',
      time: '3 часа назад',
      icon: 'ri-tools-line',
      color: 'text-purple-600 bg-purple-100'
    },
    {
      type: 'patient_pickup',
      title: 'Выдача готового изделия',
      description: 'Сулайманов Б.М. получил ортопедическую обувь',
      time: '4 часа назад',
      icon: 'ri-hand-heart-line',
      color: 'text-indigo-600 bg-indigo-100'
    }
  ];

  return (
    <div className="bg-white rounded-xl shadow-sm border border-gray-100">
      <div className="p-6 border-b border-gray-200">
        <h2 className="text-xl font-semibold text-gray-900">Последние события</h2>
      </div>

      <div className="p-6">
        <div className="space-y-4">
          {activities.map((activity, index) => (
            <div key={index} className="flex items-start space-x-3">
              <div className={`w-10 h-10 rounded-lg flex items-center justify-center ${activity.color}`}>
                <i className={`${activity.icon} text-lg`}></i>
              </div>
              <div className="flex-1">
                <h4 className="font-medium text-gray-900">{activity.title}</h4>
                <p className="text-sm text-gray-600 mt-1">{activity.description}</p>
                <p className="text-xs text-gray-500 mt-2">{activity.time}</p>
              </div>
            </div>
          ))}
        </div>

        <div className="mt-6 text-center">
          <button className="text-[#2E86AB] hover:text-blue-600 font-medium">
            Показать все события →
          </button>
        </div>
      </div>
    </div>
  );
}
