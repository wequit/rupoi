
'use client';

import { useState } from 'react';
import ReportsDashboard from '@/components/ReportsDashboard';
import PatientAnalytics from '@/components/PatientAnalytics';
import ProductionReports from '@/components/ProductionReports';
import FinancialReports from '@/components/FinancialReports';
import QualityControlReports from '@/components/QualityControlReports';
import ProductAnalytics from '@/components/ProductAnalytics';
import ReportSettings from '@/components/ReportSettings';

export default function ReportsPage() {
  const [activeSection, setActiveSection] = useState('dashboard');

  const sections = [
    { id: 'dashboard', name: 'Панель управления', icon: 'ri-dashboard-line' },
    { id: 'patients', name: 'Отчеты по пациентам', icon: 'ri-user-heart-line' },
    { id: 'production', name: 'Производственные отчеты', icon: 'ri-settings-3-line' },
    { id: 'products', name: 'Аналитика по изделиям', icon: 'ri-pie-chart-line' },
    { id: 'financial', name: 'Финансовый анализ', icon: 'ri-money-dollar-circle-line' },
    { id: 'quality', name: 'Контроль качества', icon: 'ri-shield-check-line' },
    { id: 'settings', name: 'Настройки отчетов', icon: 'ri-settings-4-line' }
  ];

  const renderContent = () => {
    switch (activeSection) {
      case 'dashboard':
        return <ReportsDashboard />;
      case 'patients':
        return <PatientAnalytics />;
      case 'production':
        return <ProductionReports />;
      case 'products':
        return <ProductAnalytics />;
      case 'financial':
        return <FinancialReports />;
      case 'quality':
        return <QualityControlReports />;
      case 'settings':
        return <ReportSettings />;
      default:
        return <ReportsDashboard />;
    }
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="p-6 max-w-[1600px] mx-auto">
        <div className="mb-8">
          <h1 className="text-2xl font-bold text-gray-900">Отчетность и аналитика</h1>
          <p className="text-gray-600 mt-2">Комплексная система анализа деятельности РУПОИ Кыргызстана</p>
        </div>

        {/* Навигация по разделам */}
        <div className="bg-white rounded-lg border border-gray-200 p-1 mb-8">
          <div className="flex flex-wrap gap-1">
            {sections.map((section) => (
              <button
                key={section.id}
                onClick={() => setActiveSection(section.id)}
                className={`flex items-center px-4 py-3 rounded-lg transition-colors whitespace-nowrap ${
                  activeSection === section.id
                    ? 'bg-[#2E86AB] text-white shadow-md'
                    : 'text-gray-600 hover:bg-gray-100 hover:text-gray-900'
                }`}
              >
                <i className={`${section.icon} mr-2`}></i>
                <span className="font-medium">{section.name}</span>
              </button>
            ))}
          </div>
        </div>

        {/* Контент раздела */}
        <div className="bg-white rounded-lg border border-gray-200 p-6">
          {renderContent()}
        </div>
      </div>
    </div>
  );
}
