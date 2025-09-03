
'use client';

import { useState } from 'react';
import WorkshopBoard from './WorkshopBoard';
import TechnologyCards from './TechnologyCards';
import MaterialsInventory from './MaterialsInventory';
import StaffManagement from './StaffManagement';

export default function WorkshopManagement() {
  const [selectedWorkshop, setSelectedWorkshop] = useState('leather');
  const [viewMode, setViewMode] = useState('board'); // board, technology, materials, staff

  const workshops = [
    {
      id: 'leather',
      name: 'Цех №1 - Шорный',
      description: 'Протезы и ортезы',
      manager: 'Токтомушев А.К.',
      activeOrders: 15,
      totalStaff: 8,
      workingStaff: 7,
      efficiency: 92,
      avgCompletionTime: '18 дней',
      color: 'blue',
      sections: [
        'Участок изготовления слепков',
        'Участок формовки гильз',
        'Участок сборки узлов',
        'Участок косметической отделки'
      ],
      equipment: [
        'Печь для термоформовки',
        'Фрезерный станок',
        'Сверлильные станки',
        'Полировальные машины'
      ]
    },
    {
      id: 'shoe',
      name: 'Цех №2 - Обувной',
      description: 'Ортопедическая обувь',
      manager: 'Исакова М.Т.',
      activeOrders: 23,
      totalStaff: 12,
      workingStaff: 11,
      efficiency: 87,
      avgCompletionTime: '12 дней',
      color: 'green',
      sections: [
        'Участок изготовления колодок',
        'Раскройный участок',
        'Участок пошива верха',
        'Участок сборки и отделки'
      ],
      equipment: [
        'Колодочные станки',
        'Раскройные машины',
        'Швейные машины',
        'Затяжные машины'
      ]
    },
    {
      id: 'otto',
      name: 'Цех №3 - Оттобок',
      description: 'Высокотехнологичные изделия',
      manager: 'Мамбетов Ч.С.',
      activeOrders: 8,
      totalStaff: 5,
      workingStaff: 5,
      efficiency: 95,
      avgCompletionTime: '25 дней',
      color: 'purple',
      sections: [
        'Участок микропроцессорных узлов',
        'Участок миоэлектрики',
        'Участок углепластиковых изделий',
        'Участок настройки и калибровки'
      ],
      equipment: [
        'Станция программирования C-Leg',
        'Оборудование для углепластика',
        'Тестовые стенды',
        'Калибровочное оборудование'
      ]
    }
  ];

  const getWorkshopColorClasses = (color: string) => {
    switch (color) {
      case 'blue':
        return { bg: 'bg-blue-50', border: 'border-blue-200', text: 'text-blue-800', accent: 'bg-blue-500' };
      case 'green':
        return { bg: 'bg-green-50', border: 'border-green-200', text: 'text-green-800', accent: 'bg-green-500' };
      case 'purple':
        return { bg: 'bg-purple-50', border: 'border-purple-200', text: 'text-purple-800', accent: 'bg-purple-500' };
      default:
        return { bg: 'bg-gray-50', border: 'border-gray-200', text: 'text-gray-800', accent: 'bg-gray-500' };
    }
  };

  const currentWorkshop = workshops.find(w => w.id === selectedWorkshop);

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-xl font-semibold text-gray-900">Управление производственными цехами</h2>
          <p className="text-sm text-gray-600 mt-1">
            Диспетчерский контроль производственного процесса РУПОИ
          </p>
        </div>
        <div className="flex items-center space-x-3">
          <div className="flex bg-gray-100 rounded-lg p-1">
            <button
              onClick={() => setViewMode('board')}
              className={`px-4 py-2 rounded-md text-sm font-medium transition-colors whitespace-nowrap ${
                viewMode === 'board'
                  ? 'bg-white text-gray-900 shadow-sm'
                  : 'text-gray-600 hover:text-gray-900'
              }`}
            >
              Диспетчерская доска
            </button>
            <button
              onClick={() => setViewMode('technology')}
              className={`px-4 py-2 rounded-md text-sm font-medium transition-colors whitespace-nowrap ${
                viewMode === 'technology'
                  ? 'bg-white text-gray-900 shadow-sm'
                  : 'text-gray-600 hover:text-gray-900'
              }`}
            >
              Технологические карты
            </button>
            <button
              onClick={() => setViewMode('materials')}
              className={`px-4 py-2 rounded-md text-sm font-medium transition-colors whitespace-nowrap ${
                viewMode === 'materials'
                  ? 'bg-white text-gray-900 shadow-sm'
                  : 'text-gray-600 hover:text-gray-900'
              }`}
            >
              Склад и материалы
            </button>
            <button
              onClick={() => setViewMode('staff')}
              className={`px-4 py-2 rounded-md text-sm font-medium transition-colors whitespace-nowrap ${
                viewMode === 'staff'
                  ? 'bg-white text-gray-900 shadow-sm'
                  : 'text-gray-600 hover:text-gray-900'
              }`}
            >
              Персонал цехов
            </button>
          </div>
        </div>
      </div>

      {/* Общая статистика по цехам - показываем только для доски */}
      {viewMode === 'board' && (
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {workshops.map((workshop) => {
            const colors = getWorkshopColorClasses(workshop.color);
            const isSelected = selectedWorkshop === workshop.id;

            return (
              <div
                key={workshop.id}
                onClick={() => setSelectedWorkshop(workshop.id)}
                className={`cursor-pointer rounded-xl border-2 transition-all ${
                  isSelected
                    ? `${colors.border} ${colors.bg} shadow-lg scale-[1.02]`
                    : 'border-gray-200 bg-white hover:border-gray-300 hover:shadow-sm'
                }`}
              >
                <div className="p-6">
                  <div className="flex items-center justify-between mb-4">
                    <div className={`w-12 h-12 ${colors.accent} rounded-lg flex items-center justify-center`}>
                      <i
                        className={`${workshop.id === 'leather' ? 'ri-hammer-line' : workshop.id === 'shoe' ? 'ri-t-shirt-line' : 'ri-cpu-line'} text-xl text-white`}
                      ></i>
                    </div>
                    <span
                      className={`px-3 py-1 rounded-full text-xs font-medium ${
                        isSelected ? `${colors.text} bg-white` : 'bg-gray-100 text-gray-600'
                      }`}
                    >
                      {workshop.efficiency}% эффективность
                    </span>
                  </div>

                  <h3 className={`text-lg font-semibold mb-1 ${isSelected ? colors.text : 'text-gray-900'}`}>
                    {workshop.name}
                  </h3>
                  <p className={`text-sm mb-4 ${isSelected ? colors.text : 'text-gray-600'}`}>
                    {workshop.description}
                  </p>

                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <div
                        className={`text-2xl font-bold ${isSelected ? colors.text : 'text-gray-900'}`}
                      >
                        {workshop.activeOrders}
                      </div>
                      <div className={`text-xs ${isSelected ? colors.text : 'text-gray-500'}`}>
                        Активных заказов
                      </div>
                    </div>
                    <div>
                      <div
                        className={`text-2xl font-bold ${isSelected ? colors.text : 'text-gray-900'}`}
                      >
                        {workshop.workingStaff}/{workshop.totalStaff}
                      </div>
                      <div className={`text-xs ${isSelected ? colors.text : 'text-gray-500'}`}>
                        Сотрудников на смене
                      </div>
                    </div>
                  </div>

                  <div className="mt-4 pt-4 border-t border-gray-200">
                    <div className="flex items-center justify-between text-sm">
                      <span className={isSelected ? colors.text : 'text-gray-600'}>
                        Руководитель: {workshop.manager}
                      </span>
                    </div>
                    <div className="flex items-center justify-between text-sm mt-1">
                      <span className={isSelected ? colors.text : 'text-gray-600'}>
                        Ср. время: {workshop.avgCompletionTime}
                      </span>
                    </div>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      )}

      {/* Контент в зависимости от режима просмотра */}
      {viewMode === 'board' && currentWorkshop && (
        <div className="bg-white rounded-xl border border-gray-200 overflow-hidden">
          <div className="p-6 border-b border-gray-200">
            <div className="flex items-center space-x-4">
              <div
                className={`w-16 h-16 ${getWorkshopColorClasses(currentWorkshop.color).accent} rounded-xl flex items-center justify-center`}
              >
                <i
                  className={`${currentWorkshop.id === 'leather' ? 'ri-hammer-line' : currentWorkshop.id === 'shoe' ? 'ri-t-shirt-line' : 'ri-cpu-line'} text-2xl text-white`}
                ></i>
              </div>
              <div>
                <h3 className="text-xl font-semibold text-gray-900">{currentWorkshop.name}</h3>
                <p className="text-gray-600">{currentWorkshop.description}</p>
                <p className="text-sm text-gray-500 mt-1">Руководитель: {currentWorkshop.manager}</p>
              </div>
            </div>
          </div>

          <WorkshopBoard workshop={currentWorkshop} />
        </div>
      )}

      {viewMode === 'technology' && <TechnologyCards />}
      {viewMode === 'materials' && <MaterialsInventory />}
      {viewMode === 'staff' && <StaffManagement />}
    </div>
  );
}
