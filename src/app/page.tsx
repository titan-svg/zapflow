'use client';

import { useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import Button from '@/components/ui/Button';
import {
  WhatsAppIcon,
  MenuIcon,
  XIcon,
  ArrowRightIcon,
  CheckCircleIcon,
  ZapIcon,
  MessageIcon,
  BotIcon,
  ClockIcon,
  TrendingUpIcon,
  KeywordIcon,
} from '@/components/ui/Icons';

export default function HomePage() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const features = [
    {
      icon: ZapIcon,
      title: 'Respostas Instantâneas',
      description: 'Responda automaticamente em menos de 1 segundo, 24 horas por dia, 7 dias por semana.',
    },
    {
      icon: KeywordIcon,
      title: 'Gatilhos por Palavras-chave',
      description: 'Configure palavras-chave específicas para acionar respostas personalizadas.',
    },
    {
      icon: BotIcon,
      title: 'Fluxos Inteligentes',
      description: 'Crie fluxos de conversação complexos com múltiplas condições e respostas.',
    },
    {
      icon: ClockIcon,
      title: 'Horário Comercial',
      description: 'Mensagens automáticas fora do horário de atendimento.',
    },
  ];

  const stats = [
    { value: '98%', label: 'Taxa de Resposta' },
    { value: '<1s', label: 'Tempo Médio' },
    { value: '10k+', label: 'Mensagens/Mês' },
    { value: '24/7', label: 'Disponibilidade' },
  ];

  return (
    <div className="min-h-screen bg-slate-50">
      {/* Navbar */}
      <nav className="bg-white/80 backdrop-blur-md shadow-sm sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <Link href="/" className="flex items-center gap-2">
              <div className="w-10 h-10 bg-gradient-primary rounded-xl flex items-center justify-center">
                <WhatsAppIcon className="w-6 h-6 text-white" />
              </div>
              <span className="text-xl font-bold">
                <span className="gradient-text">Zap</span>
                <span className="text-secondary">Flow</span>
              </span>
            </Link>
            <div className="hidden md:flex items-center gap-8">
              <a href="#features" className="text-slate-600 hover:text-primary transition-colors">Recursos</a>
              <a href="#how-it-works" className="text-slate-600 hover:text-primary transition-colors">Como Funciona</a>
              <a href="#pricing" className="text-slate-600 hover:text-primary transition-colors">Preços</a>
              <Link href="/login"><Button variant="outline" size="sm">Entrar</Button></Link>
              <Link href="/dashboard"><Button size="sm">Começar Grátis</Button></Link>
            </div>
            <button className="md:hidden p-2" onClick={() => setMobileMenuOpen(!mobileMenuOpen)}>
              {mobileMenuOpen ? <XIcon className="w-6 h-6" /> : <MenuIcon className="w-6 h-6" />}
            </button>
          </div>
        </div>
        {mobileMenuOpen && (
          <div className="md:hidden bg-white border-t px-4 py-4 space-y-4">
            <a href="#features" className="block text-slate-600 py-2">Recursos</a>
            <a href="#how-it-works" className="block text-slate-600 py-2">Como Funciona</a>
            <a href="#pricing" className="block text-slate-600 py-2">Preços</a>
            <Link href="/login"><Button variant="outline" className="w-full">Entrar</Button></Link>
            <Link href="/dashboard"><Button className="w-full">Começar Grátis</Button></Link>
          </div>
        )}
      </nav>

      {/* Hero Section */}
      <section className="relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-primary/5 via-transparent to-secondary/5"></div>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 lg:py-32">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div>
              <div className="inline-flex items-center gap-2 px-4 py-2 bg-primary/10 rounded-full text-primary text-sm font-medium mb-6">
                <ZapIcon className="w-4 h-4" />
                Automação Inteligente para WhatsApp
              </div>
              <h1 className="text-4xl lg:text-6xl font-bold text-slate-900 mb-6 leading-tight">
                Automatize suas{' '}
                <span className="gradient-text">Respostas</span> no{' '}
                <span className="text-primary">WhatsApp</span>
              </h1>
              <p className="text-lg text-slate-600 mb-8 leading-relaxed">
                Sistema inteligente de automação que responde suas mensagens instantaneamente,
                baseado em palavras-chave e gatilhos personalizados. Nunca mais perca um cliente!
              </p>
              <div className="flex flex-col sm:flex-row gap-4">
                <Link href="/dashboard">
                  <Button size="lg" className="w-full sm:w-auto">
                    Começar Gratuitamente
                    <ArrowRightIcon className="w-5 h-5" />
                  </Button>
                </Link>
                <Link href="#how-it-works">
                  <Button variant="outline" size="lg" className="w-full sm:w-auto">
                    Ver Demonstração
                  </Button>
                </Link>
              </div>
            </div>
            <div className="relative">
              <div className="relative rounded-2xl overflow-hidden shadow-2xl">
                <Image
                  src="https://images.unsplash.com/photo-1611746872915-64382b5c76da?w=800&h=600&fit=crop"
                  alt="WhatsApp Business Automation"
                  width={800}
                  height={600}
                  className="w-full"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-primary/20 to-transparent"></div>
              </div>
              {/* Floating Card */}
              <div className="absolute -left-8 bottom-1/4 bg-white rounded-xl shadow-lg p-4 hidden lg:block">
                <div className="flex items-center gap-3">
                  <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center">
                    <MessageIcon className="w-6 h-6 text-primary" />
                  </div>
                  <div>
                    <div className="text-2xl font-bold text-slate-900">9.635</div>
                    <div className="text-sm text-slate-500">Respostas automáticas</div>
                  </div>
                </div>
              </div>
              {/* Floating Badge */}
              <div className="absolute -right-4 top-1/4 bg-white rounded-xl shadow-lg p-3 hidden lg:flex items-center gap-2">
                <div className="w-8 h-8 bg-primary rounded-full flex items-center justify-center">
                  <CheckCircleIcon className="w-5 h-5 text-white" />
                </div>
                <span className="text-sm font-medium text-slate-700">Resposta enviada!</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-16 bg-gradient-primary">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-8">
            {stats.map((stat, index) => (
              <div key={index} className="text-center">
                <div className="text-4xl lg:text-5xl font-bold text-white mb-2">{stat.value}</div>
                <div className="text-white/80">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section id="features" className="py-20 lg:py-32">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl lg:text-4xl font-bold text-slate-900 mb-4">
              Recursos{' '}
              <span className="gradient-text">Poderosos</span>
            </h2>
            <p className="text-lg text-slate-600 max-w-2xl mx-auto">
              Tudo o que você precisa para automatizar seu atendimento no WhatsApp de forma profissional.
            </p>
          </div>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {features.map((feature, index) => {
              const Icon = feature.icon;
              return (
                <div key={index} className="card p-6 text-center group">
                  <div className="w-14 h-14 bg-gradient-primary rounded-xl flex items-center justify-center mx-auto mb-4 group-hover:scale-110 transition-transform">
                    <Icon className="w-7 h-7 text-white" />
                  </div>
                  <h3 className="text-lg font-bold text-slate-900 mb-2">{feature.title}</h3>
                  <p className="text-slate-600 text-sm">{feature.description}</p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* How It Works */}
      <section id="how-it-works" className="py-20 bg-slate-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl lg:text-4xl font-bold text-slate-900 mb-4">
              Como{' '}
              <span className="gradient-text">Funciona</span>
            </h2>
            <p className="text-lg text-slate-600 max-w-2xl mx-auto">
              Configure sua automação em 3 passos simples
            </p>
          </div>
          <div className="grid md:grid-cols-3 gap-8">
            {[
              { step: '01', title: 'Configure Palavras-chave', description: 'Defina as palavras ou frases que irão acionar suas respostas automáticas.' },
              { step: '02', title: 'Crie suas Respostas', description: 'Escreva mensagens personalizadas para cada situação do seu negócio.' },
              { step: '03', title: 'Ative e Relaxe', description: 'Sua automação funciona 24/7, respondendo clientes instantaneamente.' },
            ].map((item, index) => (
              <div key={index} className="relative">
                <div className="card p-8 text-center h-full">
                  <div className="text-6xl font-bold text-primary/10 mb-4">{item.step}</div>
                  <h3 className="text-xl font-bold text-slate-900 mb-3">{item.title}</h3>
                  <p className="text-slate-600">{item.description}</p>
                </div>
                {index < 2 && (
                  <div className="hidden md:block absolute top-1/2 -right-4 transform -translate-y-1/2 z-10">
                    <ArrowRightIcon className="w-8 h-8 text-primary" />
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Benefits Section */}
      <section className="py-20 lg:py-32">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <div className="relative">
              <Image
                src="https://images.unsplash.com/photo-1556761175-b413da4baf72?w=800&h=600&fit=crop"
                alt="Equipe usando ZapFlow"
                width={800}
                height={600}
                className="rounded-2xl shadow-xl"
              />
            </div>
            <div>
              <h2 className="text-3xl lg:text-4xl font-bold text-slate-900 mb-6">
                Por que escolher o{' '}
                <span className="gradient-text">ZapFlow</span>?
              </h2>
              <p className="text-lg text-slate-600 mb-8">
                Nossa plataforma foi desenvolvida para negócios que precisam de atendimento ágil e profissional.
              </p>
              <div className="space-y-4">
                {[
                  'Resposta instantânea em menos de 1 segundo',
                  'Configuração simples sem conhecimento técnico',
                  'Múltiplos gatilhos e palavras-chave',
                  'Histórico completo de conversas',
                  'Métricas e relatórios detalhados',
                  'Suporte técnico especializado',
                ].map((item, index) => (
                  <div key={index} className="flex items-center gap-3">
                    <CheckCircleIcon className="w-6 h-6 text-primary flex-shrink-0" />
                    <span className="text-slate-700">{item}</span>
                  </div>
                ))}
              </div>
              <div className="mt-8">
                <Link href="/dashboard">
                  <Button size="lg">
                    Experimentar Agora
                    <ArrowRightIcon className="w-5 h-5" />
                  </Button>
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-gradient-dark">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <div className="w-16 h-16 bg-primary/20 rounded-2xl flex items-center justify-center mx-auto mb-6">
            <WhatsAppIcon className="w-10 h-10 text-primary" />
          </div>
          <h2 className="text-3xl lg:text-4xl font-bold text-white mb-6">
            Pronto para Automatizar seu WhatsApp?
          </h2>
          <p className="text-lg text-slate-300 mb-8 max-w-2xl mx-auto">
            Comece gratuitamente e veja como o ZapFlow pode transformar seu atendimento ao cliente.
          </p>
          <Link href="/dashboard">
            <Button size="lg" className="bg-white text-primary hover:bg-slate-100">
              Criar Conta Grátis
              <ArrowRightIcon className="w-5 h-5" />
            </Button>
          </Link>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-slate-900 text-white py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-4 gap-8 mb-8">
            <div>
              <div className="flex items-center gap-2 mb-4">
                <div className="w-10 h-10 bg-gradient-primary rounded-xl flex items-center justify-center">
                  <WhatsAppIcon className="w-6 h-6 text-white" />
                </div>
                <span className="text-xl font-bold">ZapFlow</span>
              </div>
              <p className="text-slate-400 text-sm">
                Automação inteligente de respostas para WhatsApp Business.
              </p>
            </div>
            <div>
              <h4 className="font-semibold mb-4">Produto</h4>
              <ul className="space-y-2 text-slate-400 text-sm">
                <li><Link href="/dashboard" className="hover:text-white transition-colors">Dashboard</Link></li>
                <li><Link href="/automations" className="hover:text-white transition-colors">Automações</Link></li>
                <li><Link href="/templates" className="hover:text-white transition-colors">Templates</Link></li>
              </ul>
            </div>
            <div>
              <h4 className="font-semibold mb-4">Recursos</h4>
              <ul className="space-y-2 text-slate-400 text-sm">
                <li><a href="#features" className="hover:text-white transition-colors">Funcionalidades</a></li>
                <li><a href="#how-it-works" className="hover:text-white transition-colors">Como Funciona</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Suporte</a></li>
              </ul>
            </div>
            <div>
              <h4 className="font-semibold mb-4">Legal</h4>
              <ul className="space-y-2 text-slate-400 text-sm">
                <li><a href="#" className="hover:text-white transition-colors">Privacidade</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Termos de Uso</a></li>
              </ul>
            </div>
          </div>
          <div className="border-t border-slate-800 pt-8 text-center text-slate-400 text-sm">
            <p>&copy; 2026 ZapFlow. Todos os direitos reservados.</p>
          </div>
        </div>
      </footer>
    </div>
  );
}
