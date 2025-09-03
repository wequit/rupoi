
'use client';

import { useState } from 'react';
import Header from '../../components/Header';
import PatientSearch from '../../components/PatientSearch';
import PatientList from '../../components/PatientList';
import AddPatientModal from '../../components/AddPatientModal';

export default function PatientsPage() {
  const [isAddModalOpen, setIsAddModalOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [filterCategory, setFilterCategory] = useState('all');

  return (
    <div className="min-h-screen bg-slate-50">
      <Header />
      
      <main className="max-w-7xl mx-auto px-6 py-8">
        <div className="flex items-center justify-between mb-8">
          <div>
            <h1 className="text-3xl font-bold text-gray-900">Картотека пациентов</h1>
            <p className="text-gray-600 mt-1">Управление личными делами пациентов</p>
          </div>
          <button 
            onClick={() => setIsAddModalOpen(true)}
            className="px-6 py-3 bg-[#2E86AB] text-white rounded-lg hover:bg-blue-600 transition-colors flex items-center space-x-2 whitespace-nowrap"
          >
            <i className="ri-add-line"></i>
            <span>Добавить пациента</span>
          </button>
        </div>

        <PatientSearch 
          searchQuery={searchQuery}
          setSearchQuery={setSearchQuery}
          filterCategory={filterCategory}
          setFilterCategory={setFilterCategory}
        />

        <PatientList 
          searchQuery={searchQuery}
          filterCategory={filterCategory}
        />

        {isAddModalOpen && (
          <AddPatientModal onClose={() => setIsAddModalOpen(false)} />
        )}
      </main>
    </div>
  );
}
