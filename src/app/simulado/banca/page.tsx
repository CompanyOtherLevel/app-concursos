"use client";

import { useState } from 'react';
import { Target, Clock, Play, ChevronLeft } from 'lucide-react';
import Link from 'next/link';
import { bancas } from '@/lib/data/bancas';

export default function SimuladoBancaPage() {
  const [bancaSelecionada, setBancaSelecionada] = useState('');
  const [tipoConcurso, setTipoConcurso] = useState<'federal' | 'estadual' | 'ambos'>('ambos');
  const [area, setArea] = useState('');
  const [quantidadeQuestoes, setQuantidadeQuestoes] = useState(20);
  const [tempoPersonalizado, setTempoPersonalizado] = useState(false);
  const [tempoMinutos, setTempoMinutos] = useState(60);

  const banca = bancas.find(b => b.id === bancaSelecionada);

  const iniciarSimulado = () => {
    // Redirecionar para execução do simulado
    window.location.href = '/simulado/executar';
  };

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
        <div className="max-w-4xl mx-auto">
          {/* Título */}
          <div className="mb-8">
            <h1 className="text-3xl md:text-4xl font-bold text-gray-900 mb-2 flex items-center gap-3">
              <Target className="w-8 h-8 text-blue-600" />
              Simulado por Banca
            </h1>
            <p className="text-lg text-gray-600">
              Configure seu simulado no estilo de uma banca específica
            </p>
          </div>

          {/* Formulário de Configuração */}
          <div className="bg-white rounded-2xl shadow-xl p-6 md:p-8 space-y-8">
            {/* Selecionar Banca */}
            <div>
              <label className="block text-lg font-bold text-gray-900 mb-4">
                1. Selecione a Banca
              </label>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {bancas.map((b) => (
                  <button
                    key={b.id}
                    onClick={() => setBancaSelecionada(b.id)}
                    className={`p-4 rounded-xl border-2 transition-all text-left ${
                      bancaSelecionada === b.id
                        ? 'border-blue-500 bg-blue-50 shadow-lg scale-105'
                        : 'border-gray-200 hover:border-gray-400 hover:shadow-md'
                    }`}
                  >
                    <div className="flex items-center gap-3 mb-2">
                      <div 
                        className="w-3 h-3 rounded-full"
                        style={{ backgroundColor: b.cor }}
                      />
                      <h3 className="font-bold text-gray-900">{b.nome}</h3>
                    </div>
                    <p className="text-sm text-gray-600">{b.descricaoEstilo}</p>
                  </button>
                ))}
              </div>
            </div>

            {/* Tipo de Concurso */}
            <div>
              <label className="block text-lg font-bold text-gray-900 mb-4">
                2. Tipo de Concurso
              </label>
              <div className="flex flex-wrap gap-3">
                {[
                  { value: 'ambos', label: 'Ambos' },
                  { value: 'federal', label: 'Federal' },
                  { value: 'estadual', label: 'Estadual' }
                ].map((tipo) => (
                  <button
                    key={tipo.value}
                    onClick={() => setTipoConcurso(tipo.value as any)}
                    className={`px-6 py-3 rounded-xl font-semibold transition-all ${
                      tipoConcurso === tipo.value
                        ? 'bg-gradient-to-r from-blue-600 to-purple-600 text-white shadow-lg'
                        : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                    }`}
                  >
                    {tipo.label}
                  </button>
                ))}
              </div>
            </div>

            {/* Área */}
            <div>
              <label className="block text-lg font-bold text-gray-900 mb-4">
                3. Área (opcional)
              </label>
              <select
                value={area}
                onChange={(e) => setArea(e.target.value)}
                className="w-full px-4 py-3 rounded-xl border-2 border-gray-300 focus:border-blue-500 focus:outline-none text-gray-700 font-medium"
              >
                <option value="">Todas as áreas</option>
                <option value="bancario">Bancário</option>
                <option value="tribunais">Tribunais</option>
                <option value="policial">Policial</option>
                <option value="fiscal">Fiscal</option>
                <option value="administrativo">Administrativo</option>
              </select>
            </div>

            {/* Quantidade de Questões */}
            <div>
              <label className="block text-lg font-bold text-gray-900 mb-4">
                4. Quantidade de Questões
              </label>
              <div className="space-y-4">
                <input
                  type="range"
                  min="10"
                  max="100"
                  step="10"
                  value={quantidadeQuestoes}
                  onChange={(e) => setQuantidadeQuestoes(Number(e.target.value))}
                  className="w-full h-2 bg-gray-200 rounded-lg appearance-none cursor-pointer accent-blue-600"
                />
                <div className="flex justify-between text-sm text-gray-600">
                  <span>10</span>
                  <span className="text-2xl font-bold text-gray-900">{quantidadeQuestoes}</span>
                  <span>100</span>
                </div>
                <div className="flex flex-wrap gap-2">
                  {[10, 20, 40, 60, 100].map((qtd) => (
                    <button
                      key={qtd}
                      onClick={() => setQuantidadeQuestoes(qtd)}
                      className={`px-4 py-2 rounded-lg font-semibold transition-all ${
                        quantidadeQuestoes === qtd
                          ? 'bg-blue-600 text-white'
                          : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                      }`}
                    >
                      {qtd}
                    </button>
                  ))}
                </div>
              </div>
            </div>

            {/* Tempo de Prova */}
            <div>
              <label className="block text-lg font-bold text-gray-900 mb-4">
                5. Tempo de Prova
              </label>
              <div className="space-y-4">
                <div className="flex items-center gap-3">
                  <input
                    type="checkbox"
                    id="tempo-personalizado"
                    checked={tempoPersonalizado}
                    onChange={(e) => setTempoPersonalizado(e.target.checked)}
                    className="w-5 h-5 text-blue-600 rounded focus:ring-2 focus:ring-blue-500"
                  />
                  <label htmlFor="tempo-personalizado" className="text-gray-700 font-medium">
                    Definir tempo personalizado
                  </label>
                </div>

                {tempoPersonalizado ? (
                  <div className="flex items-center gap-4">
                    <input
                      type="number"
                      min="10"
                      max="360"
                      value={tempoMinutos}
                      onChange={(e) => setTempoMinutos(Number(e.target.value))}
                      className="w-32 px-4 py-3 rounded-xl border-2 border-gray-300 focus:border-blue-500 focus:outline-none text-gray-700 font-bold text-center"
                    />
                    <span className="text-gray-700 font-medium">minutos</span>
                  </div>
                ) : (
                  <div className="bg-blue-50 border-2 border-blue-200 rounded-xl p-4">
                    <p className="text-blue-800 font-medium flex items-center gap-2">
                      <Clock className="w-5 h-5" />
                      Tempo padrão: {Math.floor(quantidadeQuestoes * 3)} minutos
                    </p>
                  </div>
                )}
              </div>
            </div>

            {/* Resumo da Banca Selecionada */}
            {banca && (
              <div className="bg-gradient-to-r from-blue-50 to-purple-50 border-2 border-blue-200 rounded-xl p-6">
                <h3 className="font-bold text-lg text-gray-900 mb-2">Sobre a {banca.nome}</h3>
                <p className="text-gray-700">{banca.descricaoEstilo}</p>
              </div>
            )}

            {/* Botão Iniciar */}
            <button
              onClick={iniciarSimulado}
              disabled={!bancaSelecionada}
              className="w-full bg-gradient-to-r from-blue-600 to-purple-600 text-white py-4 rounded-xl font-bold text-lg shadow-lg hover:shadow-2xl disabled:opacity-50 disabled:cursor-not-allowed transition-all flex items-center justify-center gap-3"
            >
              <Play className="w-6 h-6" />
              Iniciar Simulado
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
