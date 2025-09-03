
'use client';

import { useState } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';

export default function Header() {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const pathname = usePathname();

  const navigation = [
    { name: 'Главная', href: '/', icon: 'ri-home-line' },
    { name: 'Пациенты', href: '/patients', icon: 'ri-user-heart-line' },
    { name: 'Очередь', href: '/queue', icon: 'ri-calendar-schedule-line' },
    { name: 'Заказы', href: '/orders', icon: 'ri-shopping-bag-line' },
    { name: 'Склад', href: '/warehouse', icon: 'ri-archive-line' },
    { name: 'Отчеты', href: '/reports', icon: 'ri-bar-chart-line' }
  ];

  return (
    <header className="fixed top-0 left-0 right-0 bg-white border-b border-gray-200 z-50">
      <div className="px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          {/* New Flat Blue Logo */}
          <div className="flex items-center space-x-4">
            <div className="flex items-center space-x-3">
              {/* Clean Flat Medical Icon */}
              <div className="relative">
                <div className="w-12 h-12 bg-gradient-to-r from-sky-400 to-blue-500 rounded-xl flex items-center justify-center">
                  <div className="relative">
                    <div className="w-7 h-7 flex items-center justify-center">
                      <div className="w-5 h-1 bg-white rounded-full"></div>
                      <div className="absolute w-1 h-5 bg-white rounded-full"></div>
                    </div>
                  </div>
                </div>
                {/* Simple indicator dots */}
                <div className="absolute -top-1 -right-1 w-3 h-3 bg-sky-300 rounded-full"></div>
                <div className="absolute -bottom-1 -left-1 w-2 h-2 bg-blue-300 rounded-full"></div>
              </div>
              
              {/* Clean Logo Typography */}
              <div>
                <div className="flex items-center space-x-2">
                  <h1 className="text-2xl font-bold bg-gradient-to-r from-sky-500 to-blue-600 bg-clip-text text-transparent tracking-tight">
                    АИС РУПОИ
                  </h1>
                  <div className="px-2 py-1 bg-gradient-to-r from-sky-400 to-blue-500 text-white text-xs font-bold rounded-md uppercase tracking-wide">
                    КР
                  </div>
                </div>
                <p className="text-xs text-gray-600 font-medium tracking-wide">
                  Протезно-ортопедические изделия
                </p>
              </div>
            </div>
          </div>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex space-x-1">
            {navigation.map((item) => {
              const isActive = pathname === item.href;
              return (
                <Link
                  key={item.name}
                  href={item.href}
                  className={`flex items-center px-4 py-2 rounded-lg text-sm font-medium transition-all duration-200 whitespace-nowrap ${
                    isActive
                      ? 'bg-gradient-to-r from-sky-500 to-blue-500 text-white'
                      : 'text-gray-600 hover:bg-sky-50 hover:text-blue-600'
                  }`}
                >
                  <i className={`${item.icon} mr-2`}></i>
                  {item.name}
                </Link>
              );
            })}
          </nav>

          {/* User Menu */}
          <div className="flex items-center space-x-4">
            <div className="hidden md:flex items-center space-x-3">
              <div className="w-8 h-8 bg-sky-50 rounded-full flex items-center justify-center hover:bg-sky-100 transition-colors">
                <i className="ri-notification-3-line text-sky-600"></i>
              </div>
              <div className="w-8 h-8 bg-gradient-to-r from-sky-400 to-blue-500 rounded-full flex items-center justify-center">
                <span className="text-white text-sm font-bold">АС</span>
              </div>
              <div className="text-right">
                <p className="text-sm font-medium text-gray-900">Админ Системы</p>
                <p className="text-xs text-sky-600">Администратор</p>
              </div>
            </div>

            {/* Mobile menu button */}
            <button
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              className="md:hidden w-8 h-8 flex items-center justify-center text-gray-600 hover:text-sky-600 cursor-pointer"
            >
              <i className={isMobileMenuOpen ? 'ri-close-line' : 'ri-menu-line'}></i>
            </button>
          </div>
        </div>

        {/* Mobile Navigation */}
        {isMobileMenuOpen && (
          <div className="md:hidden border-t border-gray-200 py-4">
            <nav className="space-y-2">
              {navigation.map((item) => {
                const isActive = pathname === item.href;
                return (
                  <Link
                    key={item.name}
                    href={item.href}
                    onClick={() => setIsMobileMenuOpen(false)}
                    className={`flex items-center px-4 py-3 rounded-lg text-sm font-medium transition-colors ${
                      isActive
                        ? 'bg-gradient-to-r from-sky-500 to-blue-500 text-white'
                        : 'text-gray-600 hover:bg-sky-50 hover:text-blue-600'
                    }`}
                  >
                    <i className={`${item.icon} mr-3`}></i>
                    {item.name}
                  </Link>
                );
              })}
            </nav>
            
            <div className="mt-4 pt-4 border-t border-gray-200">
              <div className="flex items-center px-4 py-2">
                <div className="w-10 h-10 bg-gradient-to-r from-sky-400 to-blue-500 rounded-full flex items-center justify-center mr-3">
                  <span className="text-white font-bold">АС</span>
                </div>
                <div>
                  <p className="text-sm font-medium text-gray-900">Админ Системы</p>
                  <p className="text-xs text-sky-600">Администратор</p>
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    </header>
  );
}
