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
  SearchIcon,
  SendIcon,
  PhoneIcon,
  ZapIcon,
} from '@/components/ui/Icons';
import { conversations, getRelativeTime } from '@/data/mockData';

export default function MessagesPage() {
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [selectedConversation, setSelectedConversation] = useState(conversations[0]);
  const [newMessage, setNewMessage] = useState('');

  const navItems = [
    { href: '/dashboard', icon: DashboardIcon, label: 'Dashboard' },
    { href: '/automations', icon: BotIcon, label: 'Automações' },
    { href: '/keywords', icon: KeywordIcon, label: 'Palavras-chave' },
    { href: '/messages', icon: MessageIcon, label: 'Mensagens', active: true },
    { href: '/templates', icon: TemplateIcon, label: 'Templates' },
    { href: '/settings', icon: SettingsIcon, label: 'Configurações' },
  ];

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
        <header className="bg-white border-b border-slate-200 px-4 lg:px-8 h-16 flex items-center">
          <button className="lg:hidden p-2 mr-4" onClick={() => setSidebarOpen(!sidebarOpen)}>
            <MenuIcon className="w-6 h-6" />
          </button>
          <h1 className="text-xl font-semibold text-slate-900">Mensagens</h1>
        </header>

        <main className="flex-1 flex overflow-hidden">
          {/* Conversations List */}
          <div className="w-full md:w-80 lg:w-96 border-r border-slate-200 bg-white flex flex-col">
            <div className="p-4 border-b border-slate-200">
              <div className="relative">
                <SearchIcon className="w-5 h-5 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
                <input
                  type="text"
                  placeholder="Buscar conversas..."
                  className="input-field pl-10"
                />
              </div>
            </div>
            <div className="flex-1 overflow-y-auto">
              {conversations.map((conv) => (
                <button
                  key={conv.id}
                  onClick={() => setSelectedConversation(conv)}
                  className={`w-full p-4 flex items-center gap-3 hover:bg-slate-50 transition-colors border-b border-slate-100 text-left ${
                    selectedConversation.id === conv.id ? 'bg-primary/5' : ''
                  }`}
                >
                  <div className="w-12 h-12 bg-gradient-primary rounded-full flex items-center justify-center text-white font-semibold flex-shrink-0">
                    {conv.contactName.charAt(0)}
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center justify-between mb-1">
                      <span className="font-medium text-slate-900 truncate">{conv.contactName}</span>
                      <span className="text-xs text-slate-500">{getRelativeTime(conv.lastMessageTime)}</span>
                    </div>
                    <p className="text-sm text-slate-500 truncate">{conv.lastMessage}</p>
                  </div>
                  {conv.unreadCount > 0 && (
                    <span className="w-5 h-5 bg-primary rounded-full flex items-center justify-center text-white text-xs flex-shrink-0">
                      {conv.unreadCount}
                    </span>
                  )}
                </button>
              ))}
            </div>
          </div>

          {/* Chat Area */}
          <div className="hidden md:flex flex-1 flex-col bg-slate-100">
            {/* Chat Header */}
            <div className="bg-white border-b border-slate-200 px-6 py-4 flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 bg-gradient-primary rounded-full flex items-center justify-center text-white font-semibold">
                  {selectedConversation.contactName.charAt(0)}
                </div>
                <div>
                  <h2 className="font-semibold text-slate-900">{selectedConversation.contactName}</h2>
                  <p className="text-sm text-slate-500">{selectedConversation.contactPhone}</p>
                </div>
              </div>
              <button className="p-2 text-slate-400 hover:text-primary hover:bg-primary/10 rounded-lg transition-colors">
                <PhoneIcon className="w-5 h-5" />
              </button>
            </div>

            {/* Messages */}
            <div className="flex-1 overflow-y-auto p-6 space-y-4">
              {selectedConversation.messages.map((msg) => (
                <div
                  key={msg.id}
                  className={`flex ${msg.type === 'sent' ? 'justify-end' : 'justify-start'}`}
                >
                  <div className={`message-bubble ${msg.type === 'sent' ? 'message-sent' : 'message-received'}`}>
                    <p className="text-sm">{msg.content}</p>
                    <div className={`flex items-center gap-1 mt-1 ${msg.type === 'sent' ? 'justify-end' : ''}`}>
                      {msg.isAutomated && (
                        <ZapIcon className="w-3 h-3 text-primary" />
                      )}
                      <span className="text-xs text-slate-400">
                        {new Date(msg.timestamp).toLocaleTimeString('pt-BR', { hour: '2-digit', minute: '2-digit' })}
                      </span>
                    </div>
                  </div>
                </div>
              ))}
            </div>

            {/* Input Area */}
            <div className="bg-white border-t border-slate-200 p-4">
              <div className="flex items-center gap-3">
                <input
                  type="text"
                  placeholder="Digite uma mensagem..."
                  value={newMessage}
                  onChange={(e) => setNewMessage(e.target.value)}
                  className="input-field flex-1"
                />
                <Button>
                  <SendIcon className="w-5 h-5" />
                </Button>
              </div>
            </div>
          </div>
        </main>
      </div>
    </div>
  );
}
