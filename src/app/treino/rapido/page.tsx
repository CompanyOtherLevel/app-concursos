"use client";

import { useState } from 'react';
import { Zap, Play, ChevronLeft } from 'lucide-react';
import Link from 'next/link';

export default function TreinoRapidoPage() {
  const [quantidadeSelecionada, setQuantidadeSelecionada] = useState(10);

  const opcoes = [
    { 
      quantidade: 10, 
      tempo: 30, 
      descricao: 'Perfeito para uma pausa rápida',
      cor: 'from-green-400 to-emerald-500'
    },
    { 
      quantidade: 20, 
      tempo: 60, 
      descricao: 'Ideal para treino diário',
      cor: 'from-blue-400 to-cyan-500'
    },
    { 
      quantidade: 30, 
      tempo: 90, 
      descricao: 'Sessão completa de estudo',
      cor: 'from-purple-400 to-pink-500'
    }
  ];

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
          <div className="mb-8 text-center">
            <div className="inline-flex items-center justify-center w-16 h-16 bg-gradient-to-r from-orange-400 to-yellow-500 rounded-2xl mb-4 shadow-lg">
              <Zap className="w-8 h-8 text-white" />
            </div>
            <h1 className="text-3xl md:text-4xl font-bold text-gray-900 mb-2">
              Treino Rápido
            </h1>
            <p className="text-lg text-gray-600">
              Escolha a quantidade de questões e comece agora mesmo!
            </p>
          </div>

          {/* Cards de Opções */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
            {opcoes.map((opcao) => (
              <button
                key={opcao.quantidade}
                onClick={() => setQuantidadeSelecionada(opcao.quantidade)}
                className={`relative overflow-hidden rounded-2xl p-8 transition-all duration-300 ${
                  quantidadeSelecionada === opcao.quantidade
                    ? 'scale-110 shadow-2xl'
                    : 'scale-100 shadow-lg hover:scale-105'
                }`}
              >
                {/* Background Gradient */}
                <div className={`absolute inset-0 bg-gradient-to-br ${opcao.cor} opacity-90`} />
                
                {/* Conteúdo */}
                <div className="relative z-10 text-white text-center">
                  <div className="text-6xl font-bold mb-2">{opcao.quantidade}</div>
                  <div className="text-xl font-semibold mb-3">questões</div>
                  <div className="bg-white bg-opacity-20 rounded-lg px-4 py-2 mb-3 backdrop-blur-sm">
                    <p className="text-sm font-medium">~{opcao.tempo} minutos</p>
                  </div>
                  <p className="text-sm opacity-90">{opcao.descricao}</p>
                </div>

                {/* Indicador de Seleção */}
                {quantidadeSelecionada === opcao.quantidade && (
                  <div className="absolute top-4 right-4 bg-white rounded-full p-2 shadow-lg">
                    <div className="w-3 h-3 bg-green-500 rounded-full" />
                  </div>
                )}
              </button>
            ))}
          </div>

          {/* Informações Adicionais */}
          <div className="bg-white rounded-2xl shadow-xl p-6 md:p-8 mb-8">
            <h3 className="text-xl font-bold text-gray-900 mb-4">Como funciona o Treino Rápido?</h3>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <div className="text-center">
                <div className="bg-blue-100 w-12 h-12 rounded-full flex items-center justify-center mx-auto mb-3">
                  <span className="text-2xl font-bold text-blue-600">1</span>
                </div>
                <h4 className="font-bold text-gray-900 mb-2">Questões Variadas</h4>
                <p className="text-sm text-gray-600">
                  Mix de bancas e disciplinas para treino completo
                </p>
              </div>

              <div className="text-center">
                <div className="bg-purple-100 w-12 h-12 rounded-full flex items-center justify-center mx-auto mb-3">
                  <span className="text-2xl font-bold text-purple-600">2</span>
                </div>
                <h4 className="font-bold text-gray-900 mb-2">Sem Pressão</h4>
                <p className="text-sm text-gray-600">
                  Tempo sugerido, mas você controla seu ritmo
                </p>
              </div>

              <div className="text-center">
                <div className="bg-green-100 w-12 h-12 rounded-full flex items-center justify-center mx-auto mb-3">
                  <span className="text-2xl font-bold text-green-600">3</span>
                </div>
                <h4 className="font-bold text-gray-900 mb-2">Correção Imediata</h4>
                <p className="text-sm text-gray-600">
                  Veja os comentários e aprenda com os erros
                </p>
              </div>
            </div>
          </div>

          {/* Resumo e Botão */}
          <div className="bg-gradient-to-r from-orange-50 to-yellow-50 rounded-2xl p-6 border-2 border-orange-200 mb-6">
            <div className="flex items-center justify-between flex-wrap gap-4">
              <div>
                <h3 className="font-bold text-xl text-gray-900 mb-1">Treino Selecionado</h3>
                <p className="text-gray-700">
                  <span className="font-bold text-2xl text-orange-600">{quantidadeSelecionada}</span> questões • 
                  <span className="font-semibold ml-2">~{opcoes.find(o => o.quantidade === quantidadeSelecionada)?.tempo} minutos</span>
                </p>
              </div>
              <button
                onClick={iniciarTreino}
                className="bg-gradient-to-r from-orange-500 to-yellow-500 text-white px-8 py-4 rounded-xl font-bold text-lg shadow-lg hover:shadow-2xl transition-all flex items-center gap-3"
              >
                <Play className="w-6 h-6" />
                Começar Agora
              </button>
            </div>
          </div>

          {/* Dica */}
          <div className="bg-blue-50 border-2 border-blue-200 rounded-xl p-4 text-center">
            <p className="text-blue-800 font-medium">
              💡 <strong>Dica:</strong> O treino rápido é perfeito para manter a consistência nos estudos. 
              Faça pelo menos um por dia!
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
