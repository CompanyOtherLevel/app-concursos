"use client";

import { CheckCircle2, XCircle, Trophy, Clock, Target, TrendingUp, ChevronDown, ChevronUp, Home, RotateCcw } from 'lucide-react';
import Link from 'next/link';
import { useState } from 'react';
import { questoesMock } from '@/lib/data/questoes';

export default function ResultadoSimuladoPage() {
  const [questaoExpandida, setQuestaoExpandida] = useState<number | null>(null);

  // Dados mockados do resultado
  const resultado = {
    questoesCorretas: 28,
    questoesTotais: 40,
    percentualAcerto: 70,
    tempoGasto: 185, // minutos
    tempoTotal: 240,
    notaCorte: 68.5,
    nomeSimulado: 'Simulado FGV - Tribunais',
    banca: 'FGV'
  };

  // Simulando respostas do usuário
  const respostasUsuario = questoesMock.slice(0, 8).map((questao, index) => ({
    questao,
    respostaUsuario: index % 3 === 0 ? 'x' : questao.respostaCorreta, // Simula alguns erros
    correta: index % 3 !== 0
  }));

  const toggleQuestao = (index: number) => {
    setQuestaoExpandida(questaoExpandida === index ? null : index);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-purple-50">
      <div className="container mx-auto px-4 py-8">
        <div className="max-w-5xl mx-auto">
          {/* Header com Resultado Principal */}
          <div className="bg-white rounded-2xl shadow-2xl p-8 mb-8">
            {/* Troféu e Título */}
            <div className="text-center mb-8">
              <div className="inline-flex items-center justify-center w-20 h-20 bg-gradient-to-r from-yellow-400 to-orange-500 rounded-full mb-4 shadow-lg">
                <Trophy className="w-10 h-10 text-white" />
              </div>
              <h1 className="text-3xl md:text-4xl font-bold text-gray-900 mb-2">
                Simulado Concluído!
              </h1>
              <p className="text-lg text-gray-600">{resultado.nomeSimulado}</p>
            </div>

            {/* Cards de Estatísticas */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
              {/* Pontuação */}
              <div className="bg-gradient-to-br from-blue-50 to-purple-50 rounded-xl p-6 border-2 border-blue-200">
                <div className="flex items-center gap-3 mb-2">
                  <Target className="w-6 h-6 text-blue-600" />
                  <h3 className="font-bold text-gray-700">Pontuação</h3>
                </div>
                <p className="text-4xl font-bold text-gray-900 mb-1">
                  {resultado.questoesCorretas}/{resultado.questoesTotais}
                </p>
                <p className="text-sm text-gray-600">questões corretas</p>
              </div>

              {/* Percentual */}
              <div className="bg-gradient-to-br from-green-50 to-emerald-50 rounded-xl p-6 border-2 border-green-200">
                <div className="flex items-center gap-3 mb-2">
                  <TrendingUp className="w-6 h-6 text-green-600" />
                  <h3 className="font-bold text-gray-700">Aproveitamento</h3>
                </div>
                <p className="text-4xl font-bold text-gray-900 mb-1">
                  {resultado.percentualAcerto}%
                </p>
                <p className="text-sm text-gray-600">de acertos</p>
              </div>

              {/* Tempo */}
              <div className="bg-gradient-to-br from-orange-50 to-yellow-50 rounded-xl p-6 border-2 border-orange-200">
                <div className="flex items-center gap-3 mb-2">
                  <Clock className="w-6 h-6 text-orange-600" />
                  <h3 className="font-bold text-gray-700">Tempo Gasto</h3>
                </div>
                <p className="text-4xl font-bold text-gray-900 mb-1">
                  {Math.floor(resultado.tempoGasto / 60)}h{resultado.tempoGasto % 60}m
                </p>
                <p className="text-sm text-gray-600">de {Math.floor(resultado.tempoTotal / 60)}h disponíveis</p>
              </div>
            </div>

            {/* Comparação com Nota de Corte */}
            <div className="bg-gradient-to-r from-purple-100 to-pink-100 rounded-xl p-6 border-2 border-purple-300">
              <h3 className="font-bold text-lg text-gray-900 mb-4">Comparação com Nota de Corte</h3>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
                <div>
                  <p className="text-sm text-gray-600 mb-1">Nota de corte da última prova</p>
                  <p className="text-2xl font-bold text-gray-900">{resultado.notaCorte}%</p>
                </div>
                <div>
                  <p className="text-sm text-gray-600 mb-1">Seu desempenho neste simulado</p>
                  <p className="text-2xl font-bold text-gray-900">{resultado.percentualAcerto}%</p>
                </div>
              </div>
              {resultado.percentualAcerto >= resultado.notaCorte ? (
                <div className="bg-green-100 border-2 border-green-400 rounded-lg p-4 flex items-center gap-3">
                  <CheckCircle2 className="w-6 h-6 text-green-600 flex-shrink-0" />
                  <p className="text-green-800 font-semibold">
                    Parabéns! Você está {(resultado.percentualAcerto - resultado.notaCorte).toFixed(1)} pontos acima da nota de corte!
                  </p>
                </div>
              ) : (
                <div className="bg-yellow-100 border-2 border-yellow-400 rounded-lg p-4 flex items-center gap-3">
                  <Target className="w-6 h-6 text-yellow-600 flex-shrink-0" />
                  <p className="text-yellow-800 font-semibold">
                    Você está {(resultado.notaCorte - resultado.percentualAcerto).toFixed(1)} pontos abaixo da nota de corte. Continue treinando!
                  </p>
                </div>
              )}
            </div>

            {/* Botões de Ação */}
            <div className="flex flex-col sm:flex-row gap-4 mt-8">
              <Link 
                href="/dashboard"
                className="flex-1 bg-gradient-to-r from-blue-600 to-purple-600 text-white py-3 rounded-xl font-semibold text-center hover:shadow-lg transition-all flex items-center justify-center gap-2"
              >
                <Home className="w-5 h-5" />
                Voltar ao Início
              </Link>
              <button className="flex-1 bg-white border-2 border-gray-300 text-gray-700 py-3 rounded-xl font-semibold hover:bg-gray-50 transition-all flex items-center justify-center gap-2">
                <RotateCcw className="w-5 h-5" />
                Refazer Erradas
              </button>
            </div>
          </div>

          {/* Gabarito Detalhado */}
          <div className="bg-white rounded-2xl shadow-xl p-6 md:p-8">
            <h2 className="text-2xl font-bold text-gray-900 mb-6">Gabarito Comentado</h2>
            
            <div className="space-y-4">
              {respostasUsuario.map((item, index) => (
                <div 
                  key={item.questao.id}
                  className={`border-2 rounded-xl overflow-hidden transition-all ${
                    item.correta 
                      ? 'border-green-300 bg-green-50' 
                      : 'border-red-300 bg-red-50'
                  }`}
                >
                  {/* Header da Questão */}
                  <button
                    onClick={() => toggleQuestao(index)}
                    className="w-full p-4 flex items-center justify-between hover:bg-white hover:bg-opacity-50 transition-all"
                  >
                    <div className="flex items-center gap-4">
                      {item.correta ? (
                        <CheckCircle2 className="w-6 h-6 text-green-600 flex-shrink-0" />
                      ) : (
                        <XCircle className="w-6 h-6 text-red-600 flex-shrink-0" />
                      )}
                      <div className="text-left">
                        <p className="font-bold text-gray-900">Questão {index + 1}</p>
                        <p className="text-sm text-gray-600">{item.questao.disciplina}</p>
                      </div>
                    </div>
                    <div className="flex items-center gap-4">
                      <div className="text-right hidden sm:block">
                        <p className="text-sm text-gray-600">Sua resposta: 
                          <span className={`font-bold ml-1 ${item.correta ? 'text-green-600' : 'text-red-600'}`}>
                            {item.respostaUsuario.toUpperCase()}
                          </span>
                        </p>
                        {!item.correta && (
                          <p className="text-sm text-gray-600">Correta: 
                            <span className="font-bold text-green-600 ml-1">
                              {item.questao.respostaCorreta.toUpperCase()}
                            </span>
                          </p>
                        )}
                      </div>
                      {questaoExpandida === index ? (
                        <ChevronUp className="w-5 h-5 text-gray-600" />
                      ) : (
                        <ChevronDown className="w-5 h-5 text-gray-600" />
                      )}
                    </div>
                  </button>

                  {/* Conteúdo Expandido */}
                  {questaoExpandida === index && (
                    <div className="p-4 bg-white border-t-2 border-gray-200">
                      {/* Enunciado */}
                      <div className="mb-4">
                        <h4 className="font-bold text-gray-900 mb-2">Enunciado:</h4>
                        <p className="text-gray-700 whitespace-pre-line">{item.questao.enunciado}</p>
                      </div>

                      {/* Alternativas */}
                      <div className="mb-4">
                        <h4 className="font-bold text-gray-900 mb-2">Alternativas:</h4>
                        <div className="space-y-2">
                          {item.questao.alternativas.map((alt) => {
                            const isCorreta = alt.id === item.questao.respostaCorreta;
                            const isUsuario = alt.id === item.respostaUsuario;

                            return (
                              <div 
                                key={alt.id}
                                className={`p-3 rounded-lg border-2 ${
                                  isCorreta 
                                    ? 'bg-green-100 border-green-400' 
                                    : isUsuario 
                                    ? 'bg-red-100 border-red-400'
                                    : 'bg-gray-50 border-gray-200'
                                }`}
                              >
                                <div className="flex items-start gap-3">
                                  <span className="font-bold text-gray-700">
                                    {alt.id.toUpperCase()})
                                  </span>
                                  <p className="flex-1 text-gray-700">{alt.texto}</p>
                                  {isCorreta && (
                                    <CheckCircle2 className="w-5 h-5 text-green-600 flex-shrink-0" />
                                  )}
                                  {isUsuario && !isCorreta && (
                                    <XCircle className="w-5 h-5 text-red-600 flex-shrink-0" />
                                  )}
                                </div>
                              </div>
                            );
                          })}
                        </div>
                      </div>

                      {/* Comentário Explicativo */}
                      {item.questao.comentarioExplicativo && (
                        <div className="bg-blue-50 border-2 border-blue-200 rounded-lg p-4">
                          <h4 className="font-bold text-blue-900 mb-2 flex items-center gap-2">
                            <Target className="w-5 h-5" />
                            Explicação:
                          </h4>
                          <p className="text-blue-800">{item.questao.comentarioExplicativo}</p>
                        </div>
                      )}
                    </div>
                  )}
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
