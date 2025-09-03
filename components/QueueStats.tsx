'use client';

export default function QueueStats() {
  const stats = [
    {
      title: 'Общая очередь',
      value: '247',
      change: '+12',
      changeType: 'increase',
      icon: 'ri-group-line',
      color: 'blue'
    },
    {
      title: 'На комиссии',
      value: '28',
      change: '+5',
      changeType: 'increase', 
      icon: 'ri-user-heart-line',
      color: 'purple'
    },
    {
      title: 'Срочные заявки',
      value: '15',
      change: '+3',
      changeType: 'increase',
      icon: 'ri-alarm-warning-line',
      color: 'red'
    },
    {
      title: 'Средний срок',
      value: '18 дней',
      change: '-2 дня',
      changeType: 'decrease',
      icon: 'ri-time-line',
      color: 'green'
    }
  ];

  const queuesByType = [
    {
      type: 'Протезы нижних конечностей',
      count: 89,
      avgWait: '25 дней',
      urgent: 8
    },
    {
      type: 'Протезы верхних конечностей', 
      count: 34,
      avgWait: '20 дней',
      urgent: 2
    },
    {
      type: 'Ортопедическая обувь',
      count: 67,
      avgWait: '15 дней',
      urgent: 3
    },
    {
      type: 'Изделия Оттобок',
      count: 23,
      avgWait: '30 дней',
      urgent: 1
    },
    {
      type: 'Ремонт изделий',
      count: 19,
      avgWait: '8 дней',
      urgent: 1
    },
    {
      type: 'Готовые ПОИ',
      count: 15,
      avgWait: '5 дней',
      urgent: 0
    }
  ];

  const getColorClasses = (color: string) => {
    switch (color) {
      case 'blue':
        return { bg: 'bg-blue-500', text: 'text-blue-600', bgLight: 'bg-blue-50' };
      case 'purple':
        return { bg: 'bg-purple-500', text: 'text-purple-600', bgLight: 'bg-purple-50' };
      case 'red':
        return { bg: 'bg-red-500', text: 'text-red-600', bgLight: 'bg-red-50' };
      case 'green':
        return { bg: 'bg-green-500', text: 'text-green-600', bgLight: 'bg-green-50' };
      default:
        return { bg: 'bg-gray-500', text: 'text-gray-600', bgLight: 'bg-gray-50' };
    }
  };

  return (
    <div className="space-y-6">
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {stats.map((stat) => {
          const colors = getColorClasses(stat.color);
          return (
            <div key={stat.title} className="bg-white rounded-xl shadow-sm border border-gray-100 p-6">
              <div className="flex items-center">
                <div className={`w-12 h-12 ${colors.bgLight} rounded-lg flex items-center justify-center`}>
                  <i className={`${stat.icon} text-xl ${colors.text}`}></i>
                </div>
                <div className="ml-4">
                  <p className="text-sm font-medium text-gray-600">{stat.title}</p>
                  <div className="flex items-baseline space-x-2">
                    <p className="text-2xl font-semibold text-gray-900">{stat.value}</p>
                    <p className={`text-sm font-medium ${
                      stat.changeType === 'increase' ? 'text-green-600' : 'text-red-600'
                    }`}>
                      {stat.change}
                    </p>
                  </div>
                </div>
              </div>
            </div>
          );
        })}
      </div>

      <div className="bg-white rounded-xl shadow-sm border border-gray-100">
        <div className="p-6 border-b border-gray-200">
          <h3 className="text-lg font-semibold text-gray-900">Очереди по типам изделий</h3>
        </div>
        <div className="p-6">
          <div className="space-y-4">
            {queuesByType.map((queue) => (
              <div key={queue.type} className="flex items-center justify-between p-4 bg-gray-50 rounded-lg">
                <div className="flex-1">
                  <h4 className="font-medium text-gray-900">{queue.type}</h4>
                  <div className="flex items-center space-x-4 mt-1 text-sm text-gray-600">
                    <span>Всего: {queue.count}</span>
                    <span>Средний срок: {queue.avgWait}</span>
                    {queue.urgent > 0 && (
                      <span className="px-2 py-1 bg-red-100 text-red-800 rounded text-xs">
                        Срочных: {queue.urgent}
                      </span>
                    )}
                  </div>
                </div>
                <div className="text-right">
                  <div className="text-2xl font-bold text-gray-900">{queue.count}</div>
                  <div className="text-xs text-gray-500">в очереди</div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}