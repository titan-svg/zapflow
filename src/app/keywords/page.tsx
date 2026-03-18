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
  SearchIcon,
  ToggleIcon,
} from '@/components/ui/Icons';
import { keywords } from '@/data/mockData';

export default function KeywordsPage() {
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [searchTerm, setSearchTerm] = useState('');

  const navItems = [
    { href: '/dashboard', icon: DashboardIcon, label: 'Dashboard' },
    { href: '/automations', icon: BotIcon, label: 'Automações' },
    { href: '/keywords', icon: KeywordIcon, label: 'Palavras-chave', active: true },
    { href: '/messages', icon: MessageIcon, label: 'Mensagens' },
    { href: '/templates', icon: TemplateIcon, label: 'Templates' },
    { href: '/settings', icon: SettingsIcon, label: 'Configurações' },
  ];

  const filteredKeywords = keywords.filter(kw =>
    kw.keyword.toLowerCase().includes(searchTerm.toLowerCase()) ||
    kw.automationName.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const matchTypeLabels = {
    exact: 'Exata',
    contains: 'Contém',
    startsWith: 'Começa com',
  };

  return (
    <div className="min-h-screen bg-slate-50 flex">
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
            <h1 className="text-xl font-semibold text-slate-900">Palavras-chave</h1>
          </div>
          <Button size="sm">
            <PlusIcon className="w-4 h-4" />
            Nova Palavra-chave
          </Button>
        </header>

        <main className="flex-1 p-4 lg:p-8">
          {/* Search */}
          <div className="card p-4 mb-6">
            <div className="relative">
              <SearchIcon className="w-5 h-5 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
              <input
                type="text"
                placeholder="Buscar palavras-chave..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="input-field pl-10"
              />
            </div>
          </div>

          {/* Keywords Table */}
          <div className="card overflow-hidden">
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead className="bg-slate-50 border-b border-slate-200">
                  <tr>
                    <th className="text-left px-6 py-4 text-sm font-semibold text-slate-700">Palavra-chave</th>
                    <th className="text-left px-6 py-4 text-sm font-semibold text-slate-700">Automação</th>
                    <th className="text-left px-6 py-4 text-sm font-semibold text-slate-700">Tipo</th>
                    <th className="text-right px-6 py-4 text-sm font-semibold text-slate-700">Acionamentos</th>
                    <th className="text-center px-6 py-4 text-sm font-semibold text-slate-700">Status</th>
                    <th className="text-center px-6 py-4 text-sm font-semibold text-slate-700">Ações</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100">
                  {filteredKeywords.map((kw) => (
                    <tr key={kw.id} className="hover:bg-slate-50 transition-colors">
                      <td className="px-6 py-4">
                        <div className="flex items-center gap-2">
                          <KeywordIcon className="w-4 h-4 text-primary" />
                          <span className="font-medium text-slate-900">{kw.keyword}</span>
                        </div>
                      </td>
                      <td className="px-6 py-4">
                        <span className="text-slate-600">{kw.automationName}</span>
                      </td>
                      <td className="px-6 py-4">
                        <span className="badge badge-info">{matchTypeLabels[kw.matchType]}</span>
                      </td>
                      <td className="px-6 py-4 text-right">
                        <span className="text-slate-900 font-medium">{kw.hitCount}</span>
                      </td>
                      <td className="px-6 py-4 text-center">
                        <span className={`badge ${kw.isActive ? 'badge-success' : 'badge-warning'}`}>
                          {kw.isActive ? 'Ativo' : 'Inativo'}
                        </span>
                      </td>
                      <td className="px-6 py-4">
                        <div className="flex items-center justify-center gap-2">
                          <button className="p-2 text-slate-400 hover:text-primary hover:bg-primary/10 rounded-lg transition-colors">
                            <EditIcon className="w-5 h-5" />
                          </button>
                          <button className="p-2 text-slate-400 hover:text-red-500 hover:bg-red-50 rounded-lg transition-colors">
                            <TrashIcon className="w-5 h-5" />
                          </button>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

          {filteredKeywords.length === 0 && (
            <div className="text-center py-12">
              <div className="w-16 h-16 bg-slate-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <SearchIcon className="w-8 h-8 text-slate-400" />
              </div>
              <h3 className="text-lg font-semibold text-slate-900 mb-2">Nenhuma palavra-chave encontrada</h3>
              <p className="text-slate-500">Tente outro termo de busca</p>
            </div>
          )}
        </main>
      </div>
    </div>
  );
}
