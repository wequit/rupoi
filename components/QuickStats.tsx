
'use client';

export default function QuickStats() {
  const stats = [
    {
      title: 'В очереди',
      value: '47',
      change: '+3',
      icon: 'ri-group-line',
      color: 'bg-blue-500',
      trend: 'up'
    },
    {
      title: 'Срочные заказы',
      value: '12',
      change: '+2',
      icon: 'ri-alarm-warning-line',
      color: 'bg-red-500',
      trend: 'up'
    },
    {
      title: 'В производстве',
      value: '89',
      change: '-5',
      icon: 'ri-tools-line',
      color: 'bg-orange-500',
      trend: 'down'
    },
    {
      title: 'Готово к выдаче',
      value: '23',
      change: '+7',
      icon: 'ri-checkbox-circle-line',
      color: 'bg-green-500',
      trend: 'up'
    }
  ];

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
      {stats.map((stat, index) => (
        <div key={index} className="bg-white rounded-xl p-6 shadow-sm border border-gray-100">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-gray-600 text-sm font-medium">{stat.title}</p>
              <p className="text-3xl font-bold text-gray-900 mt-2">{stat.value}</p>
              <div className={`flex items-center mt-2 text-sm ${
                stat.trend === 'up' ? 'text-green-600' : 'text-red-600'
              }`}>
                <i className={`${stat.trend === 'up' ? 'ri-arrow-up-line' : 'ri-arrow-down-line'} mr-1`}></i>
                {stat.change} за день
              </div>
            </div>
            <div className={`w-12 h-12 ${stat.color} rounded-lg flex items-center justify-center`}>
              <i className={`${stat.icon} text-white text-xl`}></i>
            </div>
          </div>
        </div>
      ))}
    </div>
  );
}
