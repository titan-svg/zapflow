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
  CopyIcon,
} from '@/components/ui/Icons';
import { templates } from '@/data/mockData';

export default function TemplatesPage() {
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('all');

  const navItems = [
    { href: '/dashboard', icon: DashboardIcon, label: 'Dashboard' },
    { href: '/automations', icon: BotIcon, label: 'Automações' },
    { href: '/keywords', icon: KeywordIcon, label: 'Palavras-chave' },
    { href: '/messages', icon: MessageIcon, label: 'Mensagens' },
    { href: '/templates', icon: TemplateIcon, label: 'Templates', active: true },
    { href: '/settings', icon: SettingsIcon, label: 'Configurações' },
  ];

  const categories = ['all', ...Array.from(new Set(templates.map(t => t.category)))];

  const filteredTemplates = templates.filter(t => {
    const matchesSearch = t.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         t.content.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesCategory = selectedCategory === 'all' || t.category === selectedCategory;
    return matchesSearch && matchesCategory;
  });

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
            <h1 className="text-xl font-semibold text-slate-900">Templates</h1>
          </div>
          <Button size="sm">
            <PlusIcon className="w-4 h-4" />
            Novo Template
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
                  placeholder="Buscar templates..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="input-field pl-10"
                />
              </div>
              <select
                value={selectedCategory}
                onChange={(e) => setSelectedCategory(e.target.value)}
                className="input-field sm:w-48"
              >
                <option value="all">Todas categorias</option>
                {categories.filter(c => c !== 'all').map(cat => (
                  <option key={cat} value={cat}>{cat}</option>
                ))}
              </select>
            </div>
          </div>

          {/* Templates Grid */}
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4">
            {filteredTemplates.map((template) => (
              <div key={template.id} className="card p-6">
                <div className="flex items-start justify-between mb-4">
                  <div>
                    <h3 className="font-semibold text-slate-900 mb-1">{template.name}</h3>
                    <span className="badge badge-info">{template.category}</span>
                  </div>
                  <div className="flex gap-1">
                    <button className="p-2 text-slate-400 hover:text-primary hover:bg-primary/10 rounded-lg transition-colors">
                      <CopyIcon className="w-4 h-4" />
                    </button>
                    <button className="p-2 text-slate-400 hover:text-primary hover:bg-primary/10 rounded-lg transition-colors">
                      <EditIcon className="w-4 h-4" />
                    </button>
                    <button className="p-2 text-slate-400 hover:text-red-500 hover:bg-red-50 rounded-lg transition-colors">
                      <TrashIcon className="w-4 h-4" />
                    </button>
                  </div>
                </div>
                <div className="bg-slate-50 rounded-xl p-4 mb-4">
                  <p className="text-sm text-slate-600">{template.content}</p>
                </div>
                <div className="flex items-center justify-between text-sm">
                  <div className="flex flex-wrap gap-1">
                    {template.variables.map((v, i) => (
                      <span key={i} className="px-2 py-0.5 bg-primary/10 text-primary rounded text-xs">
                        {`{{${v}}}`}
                      </span>
                    ))}
                  </div>
                  <span className="text-slate-500">{template.usageCount} usos</span>
                </div>
              </div>
            ))}
          </div>

          {filteredTemplates.length === 0 && (
            <div className="text-center py-12">
              <div className="w-16 h-16 bg-slate-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <TemplateIcon className="w-8 h-8 text-slate-400" />
              </div>
              <h3 className="text-lg font-semibold text-slate-900 mb-2">Nenhum template encontrado</h3>
              <p className="text-slate-500 mb-4">Crie seu primeiro template de mensagem</p>
              <Button>
                <PlusIcon className="w-4 h-4" />
                Novo Template
              </Button>
            </div>
          )}
        </main>
      </div>
    </div>
  );
}
