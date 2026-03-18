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
  SaveIcon,
  UserIcon,
  BellIcon,
  ClockIcon,
  CheckCircleIcon,
} from '@/components/ui/Icons';

export default function SettingsPage() {
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [activeTab, setActiveTab] = useState('profile');
  const [saved, setSaved] = useState(false);

  const navItems = [
    { href: '/dashboard', icon: DashboardIcon, label: 'Dashboard' },
    { href: '/automations', icon: BotIcon, label: 'Automações' },
    { href: '/keywords', icon: KeywordIcon, label: 'Palavras-chave' },
    { href: '/messages', icon: MessageIcon, label: 'Mensagens' },
    { href: '/templates', icon: TemplateIcon, label: 'Templates' },
    { href: '/settings', icon: SettingsIcon, label: 'Configurações', active: true },
  ];

  const handleSave = () => {
    setSaved(true);
    setTimeout(() => setSaved(false), 2000);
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
            <h1 className="text-xl font-semibold text-slate-900">Configurações</h1>
          </div>
          <Button size="sm" onClick={handleSave}>
            {saved ? (
              <>
                <CheckCircleIcon className="w-4 h-4" />
                Salvo
              </>
            ) : (
              <>
                <SaveIcon className="w-4 h-4" />
                Salvar
              </>
            )}
          </Button>
        </header>

        <main className="flex-1 p-4 lg:p-8">
          {/* Tabs */}
          <div className="card p-2 mb-6">
            <div className="flex gap-2">
              {[
                { id: 'profile', label: 'Perfil', icon: UserIcon },
                { id: 'notifications', label: 'Notificações', icon: BellIcon },
                { id: 'schedule', label: 'Horários', icon: ClockIcon },
                { id: 'whatsapp', label: 'WhatsApp', icon: WhatsAppIcon },
              ].map((tab) => (
                <button
                  key={tab.id}
                  onClick={() => setActiveTab(tab.id)}
                  className={`flex items-center gap-2 px-4 py-2 rounded-lg transition-colors flex-1 sm:flex-none ${
                    activeTab === tab.id
                      ? 'bg-gradient-primary text-white'
                      : 'text-slate-600 hover:bg-slate-100'
                  }`}
                >
                  <tab.icon className="w-5 h-5" />
                  <span className="hidden sm:inline">{tab.label}</span>
                </button>
              ))}
            </div>
          </div>

          {/* Profile Settings */}
          {activeTab === 'profile' && (
            <div className="card p-6">
              <h2 className="text-lg font-semibold text-slate-900 mb-6">Informações do Perfil</h2>
              <div className="space-y-4">
                <div className="grid sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-medium text-slate-700 mb-2">Nome</label>
                    <input type="text" defaultValue="Empresa Demo" className="input-field" />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-slate-700 mb-2">Email</label>
                    <input type="email" defaultValue="contato@empresa.com" className="input-field" />
                  </div>
                </div>
                <div>
                  <label className="block text-sm font-medium text-slate-700 mb-2">Telefone WhatsApp</label>
                  <input type="tel" defaultValue="+55 11 99999-9999" className="input-field" />
                </div>
                <div>
                  <label className="block text-sm font-medium text-slate-700 mb-2">Descrição da Empresa</label>
                  <textarea rows={3} defaultValue="Descrição da sua empresa..." className="input-field" />
                </div>
              </div>
            </div>
          )}

          {/* Notifications Settings */}
          {activeTab === 'notifications' && (
            <div className="card p-6">
              <h2 className="text-lg font-semibold text-slate-900 mb-6">Preferências de Notificações</h2>
              <div className="space-y-4">
                {[
                  { label: 'Novas mensagens', desc: 'Notificar quando receber novas mensagens' },
                  { label: 'Automações acionadas', desc: 'Notificar quando uma automação responder' },
                  { label: 'Relatórios diários', desc: 'Receber resumo diário por email' },
                  { label: 'Alertas de erro', desc: 'Notificar em caso de falhas no sistema' },
                ].map((item, index) => (
                  <div key={index} className="flex items-center justify-between p-4 border border-slate-200 rounded-xl">
                    <div>
                      <h3 className="font-medium text-slate-900">{item.label}</h3>
                      <p className="text-sm text-slate-500">{item.desc}</p>
                    </div>
                    <label className="relative inline-flex items-center cursor-pointer">
                      <input type="checkbox" defaultChecked className="sr-only peer" />
                      <div className="w-11 h-6 bg-slate-200 peer-focus:ring-2 peer-focus:ring-primary/20 rounded-full peer peer-checked:after:translate-x-full after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-primary"></div>
                    </label>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Schedule Settings */}
          {activeTab === 'schedule' && (
            <div className="card p-6">
              <h2 className="text-lg font-semibold text-slate-900 mb-6">Horário de Atendimento</h2>
              <div className="space-y-4">
                {[
                  { day: 'Segunda-feira', start: '08:00', end: '18:00', active: true },
                  { day: 'Terça-feira', start: '08:00', end: '18:00', active: true },
                  { day: 'Quarta-feira', start: '08:00', end: '18:00', active: true },
                  { day: 'Quinta-feira', start: '08:00', end: '18:00', active: true },
                  { day: 'Sexta-feira', start: '08:00', end: '18:00', active: true },
                  { day: 'Sábado', start: '09:00', end: '13:00', active: true },
                  { day: 'Domingo', start: '', end: '', active: false },
                ].map((item, index) => (
                  <div key={index} className="flex items-center gap-4 p-4 border border-slate-200 rounded-xl">
                    <label className="relative inline-flex items-center cursor-pointer">
                      <input type="checkbox" defaultChecked={item.active} className="sr-only peer" />
                      <div className="w-11 h-6 bg-slate-200 peer-focus:ring-2 peer-focus:ring-primary/20 rounded-full peer peer-checked:after:translate-x-full after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-primary"></div>
                    </label>
                    <span className="w-32 font-medium text-slate-900">{item.day}</span>
                    <div className="flex items-center gap-2">
                      <input type="time" defaultValue={item.start} className="input-field w-28" disabled={!item.active} />
                      <span className="text-slate-400">às</span>
                      <input type="time" defaultValue={item.end} className="input-field w-28" disabled={!item.active} />
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* WhatsApp Settings */}
          {activeTab === 'whatsapp' && (
            <div className="card p-6">
              <h2 className="text-lg font-semibold text-slate-900 mb-6">Configurações do WhatsApp</h2>
              <div className="space-y-6">
                <div className="p-4 bg-primary/5 border border-primary/20 rounded-xl">
                  <div className="flex items-center gap-3 mb-2">
                    <div className="w-10 h-10 bg-primary rounded-full flex items-center justify-center">
                      <WhatsAppIcon className="w-6 h-6 text-white" />
                    </div>
                    <div>
                      <h3 className="font-medium text-slate-900">WhatsApp Conectado</h3>
                      <p className="text-sm text-primary">+55 11 99999-9999</p>
                    </div>
                  </div>
                  <span className="badge badge-success">Ativo</span>
                </div>
                <div>
                  <label className="block text-sm font-medium text-slate-700 mb-2">Mensagem de Boas-vindas Padrão</label>
                  <textarea
                    rows={3}
                    defaultValue="Olá! Bem-vindo(a) à nossa empresa! Como posso ajudá-lo(a) hoje?"
                    className="input-field"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-slate-700 mb-2">Mensagem Fora do Horário</label>
                  <textarea
                    rows={3}
                    defaultValue="Olá! Recebemos sua mensagem, mas estamos fora do horário de atendimento. Retornaremos assim que possível!"
                    className="input-field"
                  />
                </div>
              </div>
            </div>
          )}
        </main>
      </div>
    </div>
  );
}
