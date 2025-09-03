'use client';

import { useState } from 'react';
import Header from '../../components/Header';
import QueueManagement from '../../components/QueueManagement';
import QueueStats from '../../components/QueueStats';
import CommissionSchedule from '../../components/CommissionSchedule';
import PublicQueueCheck from '../../components/PublicQueueCheck';

export default function QueuePage() {
  const [activeTab, setActiveTab] = useState('management');

  const tabs = [
    { id: 'management', label: 'Управление очередью', icon: 'ri-list-check-3' },
    { id: 'commission', label: 'Медицинские комиссии', icon: 'ri-user-heart-line' },
    { id: 'public', label: 'Публичная проверка', icon: 'ri-search-eye-line' },
    { id: 'analytics', label: 'Аналитика очередей', icon: 'ri-bar-chart-line' }
  ];

  return (
    <div className="min-h-screen bg-slate-50">
      <Header />
      
      <main className="max-w-7xl mx-auto px-6 py-8">
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900">Система очередей</h1>
          <p className="text-gray-600 mt-1">Электронные очереди с прозрачным листом ожидания</p>
        </div>

        <QueueStats />

        <div className="bg-white rounded-xl shadow-sm border border-gray-100 mt-8">
          <div className="border-b border-gray-200">
            <nav className="flex space-x-8 px-6">
              {tabs.map((tab) => (
                <button
                  key={tab.id}
                  onClick={() => setActiveTab(tab.id)}
                  className={`py-4 px-1 border-b-2 font-medium text-sm transition-colors flex items-center space-x-2 ${
                    activeTab === tab.id
                      ? 'border-[#2E86AB] text-[#2E86AB]'
                      : 'border-transparent text-gray-500 hover:text-gray-700'
                  }`}
                >
                  <i className={`${tab.icon} text-lg`}></i>
                  <span>{tab.label}</span>
                </button>
              ))}
            </nav>
          </div>

          <div className="p-6">
            {activeTab === 'management' && <QueueManagement />}
            {activeTab === 'commission' && <CommissionSchedule />}
            {activeTab === 'public' && <PublicQueueCheck />}
            {activeTab === 'analytics' && (
              <div className="text-center py-12">
                <i className="ri-bar-chart-line text-4xl text-gray-400 mb-4"></i>
                <h3 className="text-lg font-medium text-gray-900 mb-2">Аналитика очередей</h3>
                <p className="text-gray-600">Статистика и отчеты по очередям в разработке</p>
              </div>
            )}
          </div>
        </div>
      </main>
    </div>
  );
}