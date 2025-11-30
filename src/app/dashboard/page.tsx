"use client";

import { BookOpen, Target, Brain, Zap, Clock, TrendingUp, Award, ChevronRight } from 'lucide-react';
import Link from 'next/link';

export default function DashboardPage() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-purple-50">
      {/* Header */}
      <header className="bg-white shadow-sm border-b border-gray-200">
        <div className="container mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="bg-gradient-to-r from-blue-600 to-purple-600 text-white rounded-xl p-2">
                <BookOpen className="w-6 h-6" />
              </div>
              <h1 className="text-xl font-bold text-gray-900">ConcursoPrep</h1>
            </div>
            <Link 
              href="/historico"
              className="text-gray-600 hover:text-gray-900 font-medium flex items-center gap-2"
            >
              <TrendingUp className="w-5 h-5" />
              Meu Desempenho
            </Link>
          </div>
        </div>
      </header>

      <div className="container mx-auto px-4 py-8">
        {/* Saudação */}
        <div className="mb-8">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-2">
            Olá, Concurseiro! 👋
          </h2>
          <p className="text-lg text-gray-600">
            Pronto para treinar hoje? Escolha seu modo de estudo:
          </p>
        </div>

        {/* Cards de Ação Principal */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-12">
          {/* Simulado por Banca */}
          <Link href="/simulado/banca">
            <div className="bg-white rounded-2xl p-6 shadow-lg hover:shadow-2xl transition-all duration-300 hover:scale-105 cursor-pointer border-2 border-transparent hover:border-blue-500">
              <div className="bg-blue-100 w-14 h-14 rounded-xl flex items-center justify-center mb-4">
                <Target className="w-7 h-7 text-blue-600" />
              </div>
              <h3 className="font-bold text-xl text-gray-900 mb-2">Simulado por Banca</h3>
              <p className="text-gray-600 text-sm mb-4">
                Treine no estilo específico de cada banca organizadora
              </p>
              <div className="flex items-center text-blue-600 font-semibold">
                Começar <ChevronRight className="w-5 h-5 ml-1" />
              </div>
            </div>
          </Link>

          {/* Simulado por Concurso */}
          <Link href="/simulado/concurso">
            <div className="bg-white rounded-2xl p-6 shadow-lg hover:shadow-2xl transition-all duration-300 hover:scale-105 cursor-pointer border-2 border-transparent hover:border-purple-500">
              <div className="bg-purple-100 w-14 h-14 rounded-xl flex items-center justify-center mb-4">
                <Award className="w-7 h-7 text-purple-600" />
              </div>
              <h3 className="font-bold text-xl text-gray-900 mb-2">Simulado por Concurso</h3>
              <p className="text-gray-600 text-sm mb-4">
                Simule provas reais de concursos específicos
              </p>
              <div className="flex items-center text-purple-600 font-semibold">
                Começar <ChevronRight className="w-5 h-5 ml-1" />
              </div>
            </div>
          </Link>

          {/* Treino por Disciplina */}
          <Link href="/treino/disciplina">
            <div className="bg-white rounded-2xl p-6 shadow-lg hover:shadow-2xl transition-all duration-300 hover:scale-105 cursor-pointer border-2 border-transparent hover:border-green-500">
              <div className="bg-green-100 w-14 h-14 rounded-xl flex items-center justify-center mb-4">
                <Brain className="w-7 h-7 text-green-600" />
              </div>
              <h3 className="font-bold text-xl text-gray-900 mb-2">Treino por Disciplina</h3>
              <p className="text-gray-600 text-sm mb-4">
                Foque em matérias específicas que precisa melhorar
              </p>
              <div className="flex items-center text-green-600 font-semibold">
                Começar <ChevronRight className="w-5 h-5 ml-1" />
              </div>
            </div>
          </Link>

          {/* Treino Rápido */}
          <Link href="/treino/rapido">
            <div className="bg-white rounded-2xl p-6 shadow-lg hover:shadow-2xl transition-all duration-300 hover:scale-105 cursor-pointer border-2 border-transparent hover:border-orange-500">
              <div className="bg-orange-100 w-14 h-14 rounded-xl flex items-center justify-center mb-4">
                <Zap className="w-7 h-7 text-orange-600" />
              </div>
              <h3 className="font-bold text-xl text-gray-900 mb-2">Treino Rápido</h3>
              <p className="text-gray-600 text-sm mb-4">
                10, 20 ou 30 questões para treinar rapidamente
              </p>
              <div className="flex items-center text-orange-600 font-semibold">
                Começar <ChevronRight className="w-5 h-5 ml-1" />
              </div>
            </div>
          </Link>
        </div>

        {/* Atalhos Rápidos */}
        <div className="bg-white rounded-2xl p-6 shadow-lg mb-8">
          <h3 className="text-xl font-bold text-gray-900 mb-4 flex items-center gap-2">
            <Clock className="w-6 h-6 text-blue-600" />
            Atalhos Rápidos
          </h3>
          <div className="bg-gradient-to-r from-blue-50 to-purple-50 rounded-xl p-4 border-2 border-blue-200">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-gray-600 mb-1">Último simulado</p>
                <p className="font-bold text-gray-900">Simulado FGV - Tribunais</p>
                <p className="text-sm text-gray-600">Questão 15 de 40 • 68% concluído</p>
              </div>
              <Link 
                href="/simulado/executar"
                className="bg-gradient-to-r from-blue-600 to-purple-600 text-white px-6 py-3 rounded-xl font-semibold hover:shadow-lg transition-all duration-300"
              >
                Continuar
              </Link>
            </div>
          </div>
        </div>

        {/* Resumo de Desempenho */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Taxa de Acertos Geral */}
          <div className="bg-white rounded-2xl p-6 shadow-lg">
            <h4 className="text-lg font-bold text-gray-900 mb-4">Taxa de Acertos Geral</h4>
            <div className="flex items-center justify-center mb-4">
              <div className="relative w-32 h-32">
                <svg className="w-full h-full transform -rotate-90">
                  <circle
                    cx="64"
                    cy="64"
                    r="56"
                    stroke="#E5E7EB"
                    strokeWidth="12"
                    fill="none"
                  />
                  <circle
                    cx="64"
                    cy="64"
                    r="56"
                    stroke="url(#gradient)"
                    strokeWidth="12"
                    fill="none"
                    strokeDasharray={`${72 * 2 * Math.PI * 0.352} ${72 * 2 * Math.PI}`}
                    strokeLinecap="round"
                  />
                  <defs>
                    <linearGradient id="gradient" x1="0%" y1="0%" x2="100%" y2="100%">
                      <stop offset="0%" stopColor="#3B82F6" />
                      <stop offset="100%" stopColor="#9333EA" />
                    </linearGradient>
                  </defs>
                </svg>
                <div className="absolute inset-0 flex items-center justify-center">
                  <span className="text-3xl font-bold text-gray-900">72%</span>
                </div>
              </div>
            </div>
            <p className="text-center text-gray-600">Baseado em 15 simulados realizados</p>
          </div>

          {/* Desempenho por Banca */}
          <div className="bg-white rounded-2xl p-6 shadow-lg">
            <h4 className="text-lg font-bold text-gray-900 mb-4">Desempenho por Banca</h4>
            <div className="space-y-3">
              {[
                { banca: 'FGV', acerto: 78, cor: 'bg-blue-500' },
                { banca: 'Cesgranrio', acerto: 75, cor: 'bg-green-500' },
                { banca: 'Cebraspe', acerto: 68, cor: 'bg-red-500' },
                { banca: 'Vunesp', acerto: 72, cor: 'bg-orange-500' }
              ].map((item) => (
                <div key={item.banca}>
                  <div className="flex justify-between text-sm mb-1">
                    <span className="font-medium text-gray-700">{item.banca}</span>
                    <span className="font-bold text-gray-900">{item.acerto}%</span>
                  </div>
                  <div className="w-full bg-gray-200 rounded-full h-2">
                    <div 
                      className={`${item.cor} h-2 rounded-full transition-all duration-500`}
                      style={{ width: `${item.acerto}%` }}
                    />
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Desempenho por Disciplina */}
          <div className="bg-white rounded-2xl p-6 shadow-lg">
            <h4 className="text-lg font-bold text-gray-900 mb-4">Desempenho por Disciplina</h4>
            <div className="space-y-3">
              {[
                { disciplina: 'Português', acerto: 82, cor: 'bg-purple-500' },
                { disciplina: 'RLM', acerto: 75, cor: 'bg-blue-500' },
                { disciplina: 'Constitucional', acerto: 68, cor: 'bg-red-500' },
                { disciplina: 'Administrativo', acerto: 70, cor: 'bg-yellow-500' }
              ].map((item) => (
                <div key={item.disciplina}>
                  <div className="flex justify-between text-sm mb-1">
                    <span className="font-medium text-gray-700">{item.disciplina}</span>
                    <span className="font-bold text-gray-900">{item.acerto}%</span>
                  </div>
                  <div className="w-full bg-gray-200 rounded-full h-2">
                    <div 
                      className={`${item.cor} h-2 rounded-full transition-all duration-500`}
                      style={{ width: `${item.acerto}%` }}
                    />
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
