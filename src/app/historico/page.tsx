"use client";

import { useState } from 'react';
import { TrendingUp, ChevronLeft, Calendar, Target, Clock, Award, Filter } from 'lucide-react';
import Link from 'next/link';
import { bancas } from '@/lib/data/bancas';
import { disciplinas } from '@/lib/data/questoes';

export default function HistoricoPage() {
  const [filtro, setFiltro] = useState<'todos' | 'banca' | 'disciplina'>('todos');
  const [filtroSelecionado, setFiltroSelecionado] = useState('');

  // Dados mockados de histórico
  const simulados = [
    {
      id: '1',
      tipo: 'Simulado por Banca',
      nome: 'FGV - Tribunais',
      data: '2025-01-15',
      questoesCorretas: 28,
      questoesTotais: 40,
      percentual: 70,
      tempoGasto: 185,
      banca: 'FGV',
      disciplinas: ['Português', 'RLM', 'Constitucional']
    },
    {
      id: '2',
      tipo: 'Simulado por Concurso',
      nome: 'Caixa 2025',
      data: '2025-01-14',
      questoesCorretas: 42,
      questoesTotais: 60,
      percentual: 70,
      tempoGasto: 220,
      banca: 'Cesgranrio',
      disciplinas: ['Português', 'Matemática', 'Conhecimentos Bancários']
    },
    {
      id: '3',
      tipo: 'Treino por Disciplina',
      nome: 'Português - FGV',
      data: '2025-01-13',
      questoesCorretas: 18,
      questoesTotais: 20,
      percentual: 90,
      tempoGasto: 45,
      banca: 'FGV',
      disciplinas: ['Português']
    },
    {
      id: '4',
      tipo: 'Simulado por Banca',
      nome: 'Cebraspe - Policial',
      data: '2025-01-12',
      questoesCorretas: 75,
      questoesTotais: 120,
      percentual: 62.5,
      tempoGasto: 280,
      banca: 'Cebraspe',
      disciplinas: ['Português', 'Constitucional', 'Administrativo']
    },
    {
      id: '5',
      tipo: 'Treino por Disciplina',
      nome: 'RLM - Todas as Bancas',
      data: '2025-01-11',
      questoesCorretas: 8,
      questoesTotais: 10,
      percentual: 80,
      tempoGasto: 25,
      banca: 'Misto',
      disciplinas: ['Raciocínio Lógico']
    }
  ];

  // Estatísticas gerais
  const stats = {
    totalSimulados: 15,
    percentualGeral: 72,
    tempoTotalEstudo: 2850, // minutos
    melhorDesempenho: 90
  };

  // Desempenho por banca
  const desempenhoBancas = [
    { banca: 'FGV', percentual: 78, cor: '#0066CC' },
    { banca: 'Cesgranrio', percentual: 75, cor: '#00A86B' },
    { banca: 'Cebraspe', percentual: 68, cor: '#DC143C' },
    { banca: 'Vunesp', percentual: 72, cor: '#FF6B35' }
  ];

  // Desempenho por disciplina
  const desempenhoDisciplinas = [
    { disciplina: 'Português', percentual: 82 },
    { disciplina: 'RLM', percentual: 75 },
    { disciplina: 'Constitucional', percentual: 68 },
    { disciplina: 'Administrativo', percentual: 70 },
    { disciplina: 'Matemática', percentual: 65 }
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-purple-50">
      {/* Header */}
      <header className="bg-white shadow-sm border-b border-gray-200">
        <div className="container mx-auto px-4 py-4">
          <Link href="/dashboard" className="flex items-center gap-2 text-gray-600 hover:text-gray-900 font-medium">
            <ChevronLeft className="w-5 h-5" />
            Voltar ao Dashboard
          </Link>
        </div>
      </header>

      <div className="container mx-auto px-4 py-8">
        <div className="max-w-6xl mx-auto">
          {/* Título */}
          <div className="mb-8">
            <h1 className="text-3xl md:text-4xl font-bold text-gray-900 mb-2 flex items-center gap-3">
              <TrendingUp className="w-8 h-8 text-blue-600" />
              Histórico e Desempenho
            </h1>
            <p className="text-lg text-gray-600">
              Acompanhe sua evolução e identifique pontos de melhoria
            </p>
          </div>

          {/* Cards de Estatísticas Gerais */}
          <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
            <div className="bg-white rounded-2xl p-6 shadow-lg">
              <div className="flex items-center gap-3 mb-2">
                <Award className="w-6 h-6 text-blue-600" />
                <h3 className="font-bold text-gray-700">Simulados</h3>
              </div>
              <p className="text-4xl font-bold text-gray-900">{stats.totalSimulados}</p>
              <p className="text-sm text-gray-600">realizados</p>
            </div>

            <div className="bg-white rounded-2xl p-6 shadow-lg">
              <div className="flex items-center gap-3 mb-2">
                <Target className="w-6 h-6 text-green-600" />
                <h3 className="font-bold text-gray-700">Média Geral</h3>
              </div>
              <p className="text-4xl font-bold text-gray-900">{stats.percentualGeral}%</p>
              <p className="text-sm text-gray-600">de acertos</p>
            </div>

            <div className="bg-white rounded-2xl p-6 shadow-lg">
              <div className="flex items-center gap-3 mb-2">
                <Clock className="w-6 h-6 text-orange-600" />
                <h3 className="font-bold text-gray-700">Tempo Total</h3>
              </div>
              <p className="text-4xl font-bold text-gray-900">{Math.floor(stats.tempoTotalEstudo / 60)}h</p>
              <p className="text-sm text-gray-600">de estudo</p>
            </div>

            <div className="bg-white rounded-2xl p-6 shadow-lg">
              <div className="flex items-center gap-3 mb-2">
                <TrendingUp className="w-6 h-6 text-purple-600" />
                <h3 className="font-bold text-gray-700">Melhor</h3>
              </div>
              <p className="text-4xl font-bold text-gray-900">{stats.melhorDesempenho}%</p>
              <p className="text-sm text-gray-600">desempenho</p>
            </div>
          </div>

          {/* Gráficos de Desempenho */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-8">
            {/* Desempenho por Banca */}
            <div className="bg-white rounded-2xl p-6 shadow-lg">
              <h3 className="text-xl font-bold text-gray-900 mb-6">Desempenho por Banca</h3>
              <div className="space-y-4">
                {desempenhoBancas.map((item) => (
                  <div key={item.banca}>
                    <div className="flex justify-between text-sm mb-2">
                      <div className="flex items-center gap-2">
                        <div 
                          className="w-3 h-3 rounded-full"
                          style={{ backgroundColor: item.cor }}
                        />
                        <span className="font-semibold text-gray-700">{item.banca}</span>
                      </div>
                      <span className="font-bold text-gray-900">{item.percentual}%</span>
                    </div>
                    <div className="w-full bg-gray-200 rounded-full h-3">
                      <div 
                        className="h-3 rounded-full transition-all duration-500"
                        style={{ 
                          width: `${item.percentual}%`,
                          backgroundColor: item.cor
                        }}
                      />
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Desempenho por Disciplina */}
            <div className="bg-white rounded-2xl p-6 shadow-lg">
              <h3 className="text-xl font-bold text-gray-900 mb-6">Desempenho por Disciplina</h3>
              <div className="space-y-4">
                {desempenhoDisciplinas.map((item) => {
                  const cor = item.percentual >= 75 ? 'bg-green-500' : item.percentual >= 60 ? 'bg-yellow-500' : 'bg-red-500';
                  return (
                    <div key={item.disciplina}>
                      <div className="flex justify-between text-sm mb-2">
                        <span className="font-semibold text-gray-700">{item.disciplina}</span>
                        <span className="font-bold text-gray-900">{item.percentual}%</span>
                      </div>
                      <div className="w-full bg-gray-200 rounded-full h-3">
                        <div 
                          className={`${cor} h-3 rounded-full transition-all duration-500`}
                          style={{ width: `${item.percentual}%` }}
                        />
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>

          {/* Histórico de Simulados */}
          <div className="bg-white rounded-2xl p-6 md:p-8 shadow-lg">
            <div className="flex items-center justify-between mb-6">
              <h3 className="text-2xl font-bold text-gray-900">Histórico de Simulados</h3>
              
              {/* Filtros */}
              <div className="flex items-center gap-3">
                <Filter className="w-5 h-5 text-gray-600" />
                <select
                  value={filtro}
                  onChange={(e) => {
                    setFiltro(e.target.value as any);
                    setFiltroSelecionado('');
                  }}
                  className="px-4 py-2 rounded-lg border-2 border-gray-300 focus:border-blue-500 focus:outline-none text-gray-700 font-medium"
                >
                  <option value="todos">Todos</option>
                  <option value="banca">Por Banca</option>
                  <option value="disciplina">Por Disciplina</option>
                </select>

                {filtro === 'banca' && (
                  <select
                    value={filtroSelecionado}
                    onChange={(e) => setFiltroSelecionado(e.target.value)}
                    className="px-4 py-2 rounded-lg border-2 border-gray-300 focus:border-blue-500 focus:outline-none text-gray-700"
                  >
                    <option value="">Todas as bancas</option>
                    {bancas.map(b => (
                      <option key={b.id} value={b.nome}>{b.nome}</option>
                    ))}
                  </select>
                )}

                {filtro === 'disciplina' && (
                  <select
                    value={filtroSelecionado}
                    onChange={(e) => setFiltroSelecionado(e.target.value)}
                    className="px-4 py-2 rounded-lg border-2 border-gray-300 focus:border-blue-500 focus:outline-none text-gray-700"
                  >
                    <option value="">Todas as disciplinas</option>
                    {disciplinas.map(d => (
                      <option key={d} value={d}>{d}</option>
                    ))}
                  </select>
                )}
              </div>
            </div>

            {/* Lista de Simulados */}
            <div className="space-y-4">
              {simulados.map((simulado) => (
                <div 
                  key={simulado.id}
                  className="border-2 border-gray-200 rounded-xl p-6 hover:shadow-lg transition-all"
                >
                  <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
                    <div className="flex-1">
                      <div className="flex items-center gap-3 mb-2">
                        <span className="px-3 py-1 bg-blue-100 text-blue-700 rounded-full text-xs font-semibold">
                          {simulado.tipo}
                        </span>
                        <h4 className="font-bold text-lg text-gray-900">{simulado.nome}</h4>
                      </div>
                      <div className="flex items-center gap-4 text-sm text-gray-600">
                        <div className="flex items-center gap-1">
                          <Calendar className="w-4 h-4" />
                          {new Date(simulado.data).toLocaleDateString('pt-BR')}
                        </div>
                        <div className="flex items-center gap-1">
                          <Clock className="w-4 h-4" />
                          {Math.floor(simulado.tempoGasto / 60)}h{simulado.tempoGasto % 60}m
                        </div>
                      </div>
                    </div>

                    <div className="flex items-center gap-6">
                      <div className="text-center">
                        <p className="text-3xl font-bold text-gray-900">{simulado.percentual}%</p>
                        <p className="text-sm text-gray-600">{simulado.questoesCorretas}/{simulado.questoesTotais} acertos</p>
                      </div>
                      <Link
                        href={`/simulado/resultado?id=${simulado.id}`}
                        className="bg-gradient-to-r from-blue-600 to-purple-600 text-white px-6 py-3 rounded-xl font-semibold hover:shadow-lg transition-all"
                      >
                        Ver Detalhes
                      </Link>
                    </div>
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
