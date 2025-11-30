"use client";

import { useState } from 'react';
import { Brain, Play, ChevronLeft } from 'lucide-react';
import Link from 'next/link';
import { disciplinas } from '@/lib/data/questoes';
import { bancas } from '@/lib/data/bancas';

export default function TreinoDisciplinaPage() {
  const [disciplinaSelecionada, setDisciplinaSelecionada] = useState('');
  const [bancaSelecionada, setBancaSelecionada] = useState('');
  const [quantidadeQuestoes, setQuantidadeQuestoes] = useState(10);

  const iniciarTreino = () => {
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
              <Brain className="w-8 h-8 text-green-600" />
              Treino por Disciplina
            </h1>
            <p className="text-lg text-gray-600">
              Foque em matérias específicas para melhorar seu desempenho
            </p>
          </div>

          {/* Formulário */}
          <div className="bg-white rounded-2xl shadow-xl p-6 md:p-8 space-y-8">
            {/* Selecionar Disciplina */}
            <div>
              <label className="block text-lg font-bold text-gray-900 mb-4">
                1. Selecione a Disciplina
              </label>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                {disciplinas.map((disciplina) => (
                  <button
                    key={disciplina}
                    onClick={() => setDisciplinaSelecionada(disciplina)}
                    className={`p-4 rounded-xl border-2 transition-all text-left font-semibold ${
                      disciplinaSelecionada === disciplina
                        ? 'border-green-500 bg-green-50 shadow-lg scale-105'
                        : 'border-gray-200 hover:border-gray-400 hover:shadow-md'
                    }`}
                  >
                    {disciplina}
                  </button>
                ))}
              </div>
            </div>

            {/* Selecionar Banca (Opcional) */}
            <div>
              <label className="block text-lg font-bold text-gray-900 mb-4">
                2. Filtrar por Banca (opcional)
              </label>
              <div className="grid grid-cols-2 md:grid-cols-3 gap-3">
                <button
                  onClick={() => setBancaSelecionada('')}
                  className={`p-4 rounded-xl border-2 transition-all font-semibold ${
                    bancaSelecionada === ''
                      ? 'border-green-500 bg-green-50 shadow-lg'
                      : 'border-gray-200 hover:border-gray-400'
                  }`}
                >
                  Todas as Bancas
                </button>
                {bancas.map((banca) => (
                  <button
                    key={banca.id}
                    onClick={() => setBancaSelecionada(banca.id)}
                    className={`p-4 rounded-xl border-2 transition-all ${
                      bancaSelecionada === banca.id
                        ? 'border-green-500 bg-green-50 shadow-lg'
                        : 'border-gray-200 hover:border-gray-400'
                    }`}
                  >
                    <div className="flex items-center gap-2">
                      <div 
                        className="w-3 h-3 rounded-full"
                        style={{ backgroundColor: banca.cor }}
                      />
                      <span className="font-semibold text-gray-900">{banca.nome}</span>
                    </div>
                  </button>
                ))}
              </div>
            </div>

            {/* Quantidade de Questões */}
            <div>
              <label className="block text-lg font-bold text-gray-900 mb-4">
                3. Quantidade de Questões
              </label>
              <div className="flex flex-wrap gap-3">
                {[5, 10, 20, 30, 50].map((qtd) => (
                  <button
                    key={qtd}
                    onClick={() => setQuantidadeQuestoes(qtd)}
                    className={`px-6 py-3 rounded-xl font-bold text-lg transition-all ${
                      quantidadeQuestoes === qtd
                        ? 'bg-gradient-to-r from-green-600 to-emerald-600 text-white shadow-lg scale-110'
                        : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                    }`}
                  >
                    {qtd}
                  </button>
                ))}
              </div>
            </div>

            {/* Info sobre Tempo */}
            <div className="bg-blue-50 border-2 border-blue-200 rounded-xl p-4">
              <p className="text-blue-800 font-medium">
                💡 <strong>Dica:</strong> No modo treino, você pode estudar sem pressão de tempo. 
                Foque em entender cada questão!
              </p>
            </div>

            {/* Resumo */}
            {disciplinaSelecionada && (
              <div className="bg-gradient-to-r from-green-50 to-emerald-50 border-2 border-green-200 rounded-xl p-6">
                <h3 className="font-bold text-lg text-gray-900 mb-3">Resumo do Treino</h3>
                <div className="space-y-2 text-gray-700">
                  <p><span className="font-semibold">Disciplina:</span> {disciplinaSelecionada}</p>
                  <p><span className="font-semibold">Banca:</span> {bancaSelecionada ? bancas.find(b => b.id === bancaSelecionada)?.nome : 'Todas'}</p>
                  <p><span className="font-semibold">Questões:</span> {quantidadeQuestoes}</p>
                  <p><span className="font-semibold">Modo:</span> Treino (sem cronômetro)</p>
                </div>
              </div>
            )}

            {/* Botão Iniciar */}
            <button
              onClick={iniciarTreino}
              disabled={!disciplinaSelecionada}
              className="w-full bg-gradient-to-r from-green-600 to-emerald-600 text-white py-4 rounded-xl font-bold text-lg shadow-lg hover:shadow-2xl disabled:opacity-50 disabled:cursor-not-allowed transition-all flex items-center justify-center gap-3"
            >
              <Play className="w-6 h-6" />
              Começar Treino
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
