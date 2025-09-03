
'use client';

export default function PatientQueue() {
  const queueItems = [
    {
      id: '2025-0001',
      name: 'Абдыкадыров Азамат Токтосунович',
      inn: '12345678901234',
      category: 'ЛОВЗ до 18 лет',
      group: '1 группа',
      status: 'urgent',
      reason: 'Повторная примерка',
      workshop: 'Шорный цех',
      waitDays: 5
    },
    {
      id: '2025-0002', 
      name: 'Турсунова Айгуль Бактыбековна',
      inn: '98765432109876',
      category: 'Инвалиды труда',
      group: '2 группа',
      status: 'normal',
      reason: '',
      workshop: 'Обувной цех',
      waitDays: 12
    },
    {
      id: '2025-0003',
      name: 'Жумабаев Эркин Медерович',
      inn: '11223344556677',
      category: 'Инвалиды ВОВ',
      group: '1 группа',
      status: 'urgent',
      reason: 'Срочная замена',
      workshop: 'Оттобок',
      waitDays: 8
    },
    {
      id: '2025-0004',
      name: 'Сыдыкова Назгуль Таалайбековна',
      inn: '55667788990011',
      category: 'ЛОВЗ с детства',
      group: '3 группа', 
      status: 'normal',
      reason: '',
      workshop: 'Шорный цех',
      waitDays: 18
    }
  ];

  return (
    <div className="bg-white rounded-xl shadow-sm border border-gray-100">
      <div className="p-6 border-b border-gray-200">
        <div className="flex items-center justify-between">
          <h2 className="text-xl font-semibold text-gray-900">Электронная очередь</h2>
          <div className="flex items-center space-x-3">
            <button className="px-4 py-2 bg-[#2E86AB] text-white rounded-lg hover:bg-blue-600 transition-colors whitespace-nowrap">
              <i className="ri-add-line mr-2"></i>
              Добавить в очередь
            </button>
          </div>
        </div>
      </div>

      <div className="p-6">
        <div className="space-y-4">
          {queueItems.map((item, index) => (
            <div
              key={item.id}
              className={`p-4 rounded-lg border-l-4 ${
                item.status === 'urgent' 
                  ? 'bg-red-50 border-l-red-500' 
                  : 'bg-gray-50 border-l-gray-300'
              }`}
            >
              <div className="flex items-center justify-between">
                <div className="flex-1">
                  <div className="flex items-center space-x-4">
                    <span className={`px-3 py-1 rounded-full text-sm font-medium ${
                      item.status === 'urgent'
                        ? 'bg-red-100 text-red-800'
                        : 'bg-gray-100 text-gray-800'
                    }`}>
                      #{item.id}
                    </span>
                    {item.status === 'urgent' && (
                      <span className="px-2 py-1 bg-red-500 text-white text-xs rounded-full">
                        СРОЧНО
                      </span>
                    )}
                  </div>
                  
                  <h3 className="font-semibold text-gray-900 mt-2">{item.name}</h3>
                  <div className="grid md:grid-cols-2 gap-4 mt-3 text-sm text-gray-600">
                    <div>
                      <span className="font-medium">ИНН:</span> {item.inn}
                    </div>
                    <div>
                      <span className="font-medium">Категория:</span> {item.category}
                    </div>
                    <div>
                      <span className="font-medium">Группа:</span> {item.group}
                    </div>
                    <div>
                      <span className="font-medium">Цех:</span> {item.workshop}
                    </div>
                  </div>
                  
                  {item.reason && (
                    <div className="mt-2 text-sm">
                      <span className="font-medium text-red-600">Причина срочности:</span> {item.reason}
                    </div>
                  )}
                </div>

                <div className="text-right">
                  <div className="text-2xl font-bold text-gray-900">{item.waitDays}</div>
                  <div className="text-sm text-gray-500">дней в очереди</div>
                </div>
              </div>
            </div>
          ))}
        </div>

        <div className="mt-6 text-center">
          <button className="text-[#2E86AB] hover:text-blue-600 font-medium">
            Показать всю очередь →
          </button>
        </div>
      </div>
    </div>
  );
}
