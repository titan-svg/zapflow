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
  XIcon,
  TrendingUpIcon,
  UsersIcon,
  ClockIcon,
  ZapIcon,
  BellIcon,
  UserIcon,
  LogOutIcon,
  ChevronDownIcon,
} from '@/components/ui/Icons';
import { dashboardStats, recentActivity, conversations, automations } from '@/data/mockData';

export default function DashboardPage() {
  const [sidebarOpen, setSidebarOpen] = useState(false);

  const navItems = [
    { href: '/dashboard', icon: DashboardIcon, label: 'Dashboard', active: true },
    { href: '/automations', icon: BotIcon, label: 'Automações' },
    { href: '/keywords', icon: KeywordIcon, label: 'Palavras-chave' },
    { href: '/messages', icon: MessageIcon, label: 'Mensagens' },
    { href: '/templates', icon: TemplateIcon, label: 'Templates' },
    { href: '/settings', icon: SettingsIcon, label: 'Configurações' },
  ];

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
              <Link
                key={item.href}
                href={item.href}
                className={`sidebar-link ${item.active ? 'active' : ''}`}
              >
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

      {/* Mobile overlay */}
      {sidebarOpen && (
        <div className="fixed inset-0 bg-black/50 z-40 lg:hidden" onClick={() => setSidebarOpen(false)} />
      )}

      {/* Main Content */}
      <div className="flex-1 flex flex-col min-h-screen">
        {/* Header */}
        <header className="bg-white border-b border-slate-200 px-4 lg:px-8 h-16 flex items-center justify-between">
          <div className="flex items-center gap-4">
            <button className="lg:hidden p-2" onClick={() => setSidebarOpen(!sidebarOpen)}>
              <MenuIcon className="w-6 h-6" />
            </button>
            <h1 className="text-xl font-semibold text-slate-900">Dashboard</h1>
          </div>
          <div className="flex items-center gap-4">
            <button className="relative p-2 text-slate-400 hover:text-slate-600">
              <BellIcon className="w-6 h-6" />
              <span className="absolute top-1 right-1 w-2 h-2 bg-primary rounded-full"></span>
            </button>
            <div className="flex items-center gap-2">
              <div className="w-8 h-8 bg-gradient-primary rounded-full flex items-center justify-center">
                <UserIcon className="w-5 h-5 text-white" />
              </div>
              <span className="hidden md:inline text-sm font-medium text-slate-700">Usuário</span>
            </div>
          </div>
        </header>

        {/* Dashboard Content */}
        <main className="flex-1 p-4 lg:p-8">
          {/* Stats Grid */}
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
            <div className="stat-card">
              <div className="flex items-center justify-between mb-4">
                <div className="w-12 h-12 bg-primary/10 rounded-xl flex items-center justify-center">
                  <MessageIcon className="w-6 h-6 text-primary" />
                </div>
                <span className="badge badge-success">+12%</span>
              </div>
              <div className="text-2xl font-bold text-slate-900">{dashboardStats.totalMessages.toLocaleString()}</div>
              <div className="text-sm text-slate-500">Total de Mensagens</div>
            </div>
            <div className="stat-card">
              <div className="flex items-center justify-between mb-4">
                <div className="w-12 h-12 bg-secondary/10 rounded-xl flex items-center justify-center">
                  <ZapIcon className="w-6 h-6 text-secondary" />
                </div>
                <span className="badge badge-success">+8%</span>
              </div>
              <div className="text-2xl font-bold text-slate-900">{dashboardStats.automatedResponses.toLocaleString()}</div>
              <div className="text-sm text-slate-500">Respostas Automáticas</div>
            </div>
            <div className="stat-card">
              <div className="flex items-center justify-between mb-4">
                <div className="w-12 h-12 bg-blue-100 rounded-xl flex items-center justify-center">
                  <BotIcon className="w-6 h-6 text-blue-600" />
                </div>
              </div>
              <div className="text-2xl font-bold text-slate-900">{dashboardStats.activeAutomations}</div>
              <div className="text-sm text-slate-500">Automações Ativas</div>
            </div>
            <div className="stat-card">
              <div className="flex items-center justify-between mb-4">
                <div className="w-12 h-12 bg-amber-100 rounded-xl flex items-center justify-center">
                  <TrendingUpIcon className="w-6 h-6 text-amber-600" />
                </div>
              </div>
              <div className="text-2xl font-bold text-slate-900">{dashboardStats.responseRate}%</div>
              <div className="text-sm text-slate-500">Taxa de Resposta</div>
            </div>
          </div>

          <div className="grid lg:grid-cols-3 gap-6">
            {/* Recent Conversations */}
            <div className="lg:col-span-2 card p-6">
              <div className="flex items-center justify-between mb-6">
                <h2 className="text-lg font-semibold text-slate-900">Conversas Recentes</h2>
                <Link href="/messages">
                  <Button variant="ghost" size="sm">Ver todas</Button>
                </Link>
              </div>
              <div className="space-y-4">
                {conversations.slice(0, 5).map((conv) => (
                  <div key={conv.id} className="flex items-center gap-4 p-3 rounded-xl hover:bg-slate-50 transition-colors">
                    <div className="w-12 h-12 bg-gradient-primary rounded-full flex items-center justify-center text-white font-semibold">
                      {conv.contactName.charAt(0)}
                    </div>
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center justify-between mb-1">
                        <span className="font-medium text-slate-900">{conv.contactName}</span>
                        <span className="text-xs text-slate-500">
                          {new Date(conv.lastMessageTime).toLocaleTimeString('pt-BR', { hour: '2-digit', minute: '2-digit' })}
                        </span>
                      </div>
                      <div className="flex items-center gap-2">
                        <p className="text-sm text-slate-500 truncate">{conv.lastMessage}</p>
                        {conv.isAutomated && (
                          <span className="badge badge-info text-xs">Auto</span>
                        )}
                      </div>
                    </div>
                    {conv.unreadCount > 0 && (
                      <span className="w-6 h-6 bg-primary rounded-full flex items-center justify-center text-white text-xs">
                        {conv.unreadCount}
                      </span>
                    )}
                  </div>
                ))}
              </div>
            </div>

            {/* Activity & Top Keywords */}
            <div className="space-y-6">
              {/* Recent Activity */}
              <div className="card p-6">
                <h2 className="text-lg font-semibold text-slate-900 mb-4">Atividade Recente</h2>
                <div className="space-y-4">
                  {recentActivity.map((activity, index) => (
                    <div key={index} className="flex items-start gap-3">
                      <div className={`w-2 h-2 rounded-full mt-2 ${
                        activity.type === 'automation' ? 'bg-primary' :
                        activity.type === 'message' ? 'bg-blue-500' :
                        'bg-amber-500'
                      }`}></div>
                      <div>
                        <p className="text-sm text-slate-700">{activity.message}</p>
                        <span className="text-xs text-slate-400">{activity.time}</span>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Top Keywords */}
              <div className="card p-6">
                <h2 className="text-lg font-semibold text-slate-900 mb-4">Top Palavras-chave</h2>
                <div className="space-y-3">
                  {dashboardStats.topKeywords.map((kw, index) => (
                    <div key={index} className="flex items-center justify-between">
                      <span className="text-sm text-slate-700">{kw.keyword}</span>
                      <div className="flex items-center gap-2">
                        <div className="w-24 h-2 bg-slate-100 rounded-full overflow-hidden">
                          <div
                            className="h-full bg-gradient-primary rounded-full"
                            style={{ width: `${(kw.count / dashboardStats.topKeywords[0].count) * 100}%` }}
                          ></div>
                        </div>
                        <span className="text-xs text-slate-500 w-10 text-right">{kw.count}</span>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>

          {/* Active Automations */}
          <div className="mt-6 card p-6">
            <div className="flex items-center justify-between mb-6">
              <h2 className="text-lg font-semibold text-slate-900">Automações Ativas</h2>
              <Link href="/automations">
                <Button variant="outline" size="sm">Gerenciar</Button>
              </Link>
            </div>
            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
              {automations.filter(a => a.isActive).slice(0, 3).map((auto) => (
                <div key={auto.id} className="p-4 border border-slate-200 rounded-xl">
                  <div className="flex items-center justify-between mb-2">
                    <h3 className="font-medium text-slate-900">{auto.name}</h3>
                    <span className="badge badge-success">Ativo</span>
                  </div>
                  <p className="text-sm text-slate-500 mb-3">{auto.trigger}</p>
                  <div className="flex items-center justify-between text-sm">
                    <span className="text-slate-500">{auto.responseCount.toLocaleString()} respostas</span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </main>
      </div>
    </div>
  );
}
