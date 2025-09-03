
'use client';

import { useState } from 'react';
import Header from '../components/Header';
import PatientQueue from '../components/PatientQueue';
import QuickStats from '../components/QuickStats';
import RecentActivity from '../components/RecentActivity';

export default function Home() {
  const [userRole] = useState('registratura'); // registratura, medotdel, ceha, sklad, admin

  return (
    <div className="min-h-screen bg-slate-50">
      <Header />
      
      <main className="max-w-7xl mx-auto px-6 py-8">
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900 mb-2">
            АИС РУПОИ - Главная панель
          </h1>
          <p className="text-gray-600">
            Автоматизированная информационная система Республиканского учреждения протезно-ортопедических изделий
          </p>
        </div>

        <QuickStats />
        
        <div className="grid lg:grid-cols-3 gap-8 mt-8">
          <div className="lg:col-span-2">
            <PatientQueue />
          </div>
          <div>
            <RecentActivity />
          </div>
        </div>
      </main>
    </div>
  );
}
