'use client';

import { useState } from 'react';
import Link from 'next/link';
import Button from '@/components/ui/Button';
import {
  WhatsAppIcon,
  DashboardIcon,
  BotIcon,
  KeywordIcon,
  MessageIcon,
  TemplateIcon,
  SettingsIcon,
  MenuIcon,
  LogOutIcon,
  PlusIcon,
  EditIcon,
  TrashIcon,
  PlayIcon,
  PauseIcon,
  SearchIcon,
  ZapIcon,
} from '@/components/ui/Icons';
import { automations } from '@/data/mockData';

export default function AutomationsPage() {
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [searchTerm, setSearchTerm] = useState('');
  const [filterStatus, setFilterStatus] = useState<'all' | 'active' | 'inactive'>('all');

  const navItems = [
    { href: '/dashboard', icon: DashboardIcon, label: 'Dashboard' },
    { href: '/automations', icon: BotIcon, label: 'Automações', active: true },
    { href: '/keywords', icon: KeywordIcon, label: 'Palavras-chave' },
    { href: '/messages', icon: MessageIcon, label: 'Mensagens' },
    { href: '/templates', icon: TemplateIcon, label: 'Templates' },
    { href: '/settings', icon: SettingsIcon, label: 'Configurações' },
  ];

  const filteredAutomations = automations.filter(auto => {
    const matchesSearch = auto.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         auto.trigger.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesFilter = filterStatus === 'all' ||
                         (filterStatus === 'active' && auto.isActive) ||
                         (filterStatus === 'inactive' && !auto.isActive);
    return matchesSearch && matchesFilter;
  });

  return (
    <div className="min-h-screen bg-slate-50 flex">
      {/* Sidebar */}
      <aside className={`fixed lg:static inset-y-0 left-0 z-50 w-64 bg-white border-r border-slate-200 transform transition-transform lg:transform-none ${sidebarOpen ? 'translate-x-0' : '-translate-x-full'}`}>
        <div className="flex flex-col h-full">
          <div className="p-4 border-b border-slate-200">
            <Link href="/" className="flex items-center gap-2">
              <div className="w-10 h-10 bg-gradient-primary rounded-xl flex items-center justify-center">
                <WhatsAppIcon className="w-6 h-6 text-white" />
              </div>
              <span className="text-xl font-bold">
                <span className="gradient-text">Zap</span>
                <span className="text-secondary">Flow</span>
              </span>
            </Link>
          </div>
          <nav className="flex-1 p-4 space-y-1">
            {navItems.map((item) => (
              <Link key={item.href} href={item.href} className={`sidebar-link ${item.active ? 'active' : ''}`}>
                <item.icon className="w-5 h-5" />
                {item.label}
              </Link>
            ))}
          </nav>
          <div className="p-4 border-t border-slate-200">
            <Link href="/login" className="sidebar-link text-red-500 hover:bg-red-50 hover:text-red-600">
              <LogOutIcon className="w-5 h-5" />
              Sair
            </Link>
          </div>
        </div>
      </aside>

      {sidebarOpen && <div className="fixed inset-0 bg-black/50 z-40 lg:hidden" onClick={() => setSidebarOpen(false)} />}

      <div className="flex-1 flex flex-col min-h-screen">
        <header className="bg-white border-b border-slate-200 px-4 lg:px-8 h-16 flex items-center justify-between">
          <div className="flex items-center gap-4">
            <button className="lg:hidden p-2" onClick={() => setSidebarOpen(!sidebarOpen)}>
              <MenuIcon className="w-6 h-6" />
            </button>
            <h1 className="text-xl font-semibold text-slate-900">Automações</h1>
          </div>
          <Button size="sm">
            <PlusIcon className="w-4 h-4" />
            Nova Automação
          </Button>
        </header>

        <main className="flex-1 p-4 lg:p-8">
          {/* Filters */}
          <div className="card p-4 mb-6">
            <div className="flex flex-col sm:flex-row gap-4">
              <div className="flex-1 relative">
                <SearchIcon className="w-5 h-5 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
                <input
                  type="text"
                  placeholder="Buscar automações..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="input-field pl-10"
                />
              </div>
              <div className="flex gap-2">
                {(['all', 'active', 'inactive'] as const).map((status) => (
                  <button
                    key={status}
                    onClick={() => setFilterStatus(status)}
                    className={`px-4 py-2 rounded-lg text-sm font-medium transition-colors ${
                      filterStatus === status
                        ? 'bg-primary text-white'
                        : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
                    }`}
                  >
                    {status === 'all' ? 'Todas' : status === 'active' ? 'Ativas' : 'Inativas'}
                  </button>
                ))}
              </div>
            </div>
          </div>

          {/* Automations List */}
          <div className="space-y-4">
            {filteredAutomations.map((auto) => (
              <div key={auto.id} className="card p-6">
                <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
                  <div className="flex items-start gap-4">
                    <div className={`w-12 h-12 rounded-xl flex items-center justify-center ${
                      auto.isActive ? 'bg-primary/10' : 'bg-slate-100'
                    }`}>
                      <BotIcon className={`w-6 h-6 ${auto.isActive ? 'text-primary' : 'text-slate-400'}`} />
                    </div>
                    <div>
                      <div className="flex items-center gap-2 mb-1">
                        <h3 className="font-semibold text-slate-900">{auto.name}</h3>
                        <span className={`badge ${auto.isActive ? 'badge-success' : 'badge-warning'}`}>
                          {auto.isActive ? 'Ativo' : 'Inativo'}
                        </span>
                      </div>
                      <p className="text-sm text-slate-500 mb-2">{auto.description}</p>
                      <div className="flex items-center gap-4 text-sm text-slate-500">
                        <span className="flex items-center gap-1">
                          <ZapIcon className="w-4 h-4" />
                          {auto.trigger}
                        </span>
                        <span>{auto.responseCount.toLocaleString()} respostas</span>
                      </div>
                    </div>
                  </div>
                  <div className="flex items-center gap-2">
                    <button className={`p-2 rounded-lg transition-colors ${
                      auto.isActive
                        ? 'text-amber-500 hover:bg-amber-50'
                        : 'text-primary hover:bg-primary/10'
                    }`}>
                      {auto.isActive ? <PauseIcon className="w-5 h-5" /> : <PlayIcon className="w-5 h-5" />}
                    </button>
                    <button className="p-2 text-slate-400 hover:text-primary hover:bg-primary/10 rounded-lg transition-colors">
                      <EditIcon className="w-5 h-5" />
                    </button>
                    <button className="p-2 text-slate-400 hover:text-red-500 hover:bg-red-50 rounded-lg transition-colors">
                      <TrashIcon className="w-5 h-5" />
                    </button>
                  </div>
                </div>
                <div className="mt-4 p-4 bg-slate-50 rounded-xl">
                  <p className="text-sm text-slate-600">
                    <strong>Resposta:</strong> {auto.response}
                  </p>
                </div>
              </div>
            ))}
          </div>

          {filteredAutomations.length === 0 && (
            <div className="text-center py-12">
              <div className="w-16 h-16 bg-slate-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <BotIcon className="w-8 h-8 text-slate-400" />
              </div>
              <h3 className="text-lg font-semibold text-slate-900 mb-2">Nenhuma automação encontrada</h3>
              <p className="text-slate-500 mb-4">Crie sua primeira automação para começar</p>
              <Button>
                <PlusIcon className="w-4 h-4" />
                Nova Automação
              </Button>
            </div>
          )}
        </main>
      </div>
    </div>
  );
}
