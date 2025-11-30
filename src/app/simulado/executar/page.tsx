"use client";

import { useState, useEffect } from 'react';
import { Clock, ChevronLeft, ChevronRight, Flag, Grid3x3, X, CheckCircle2, Circle, AlertCircle } from 'lucide-react';
import { questoesMock } from '@/lib/data/questoes';
import { Questao } from '@/lib/types';

export default function ExecutarSimuladoPage() {
  // Estado do simulado
  const [questoes] = useState<Questao[]>(questoesMock.slice(0, 8)); // 8 questões para demo
  const [questaoAtual, setQuestaoAtual] = useState(0);
  const [respostas, setRespostas] = useState<{ [key: number]: string }>({});
  const [marcadasRevisao, setMarcadasRevisao] = useState<Set<number>>(new Set());
  const [tempoRestante, setTempoRestante] = useState(60 * 60); // 60 minutos em segundos
  const [mostrarMapa, setMostrarMapa] = useState(false);
  const [mostrarAlerta, setMostrarAlerta] = useState(false);
  const [alertaTipo, setAlertaTipo] = useState<'10min' | '5min' | 'fim'>('10min');

  // Cronômetro
  useEffect(() => {
    const timer = setInterval(() => {
      setTempoRestante((prev) => {
        if (prev <= 0) {
          clearInterval(timer);
          finalizarSimulado();
          return 0;
        }

        // Alertas de tempo
        if (prev === 600) { // 10 minutos
          setAlertaTipo('10min');
          setMostrarAlerta(true);
        } else if (prev === 300) { // 5 minutos
          setAlertaTipo('5min');
          setMostrarAlerta(true);
        }

        return prev - 1;
      });
    }, 1000);

    return () => clearInterval(timer);
  }, []);

  const formatarTempo = (segundos: number) => {
    const horas = Math.floor(segundos / 3600);
    const minutos = Math.floor((segundos % 3600) / 60);
    const segs = segundos % 60;
    return `${horas.toString().padStart(2, '0')}:${minutos.toString().padStart(2, '0')}:${segs.toString().padStart(2, '0')}`;
  };

  const selecionarResposta = (alternativaId: string) => {
    setRespostas({ ...respostas, [questaoAtual]: alternativaId });
  };

  const proximaQuestao = () => {
    if (questaoAtual < questoes.length - 1) {
      setQuestaoAtual(questaoAtual + 1);
    }
  };

  const questaoAnterior = () => {
    if (questaoAtual > 0) {
      setQuestaoAtual(questaoAtual - 1);
    }
  };

  const marcarRevisao = () => {
    const novasMarcadas = new Set(marcadasRevisao);
    if (novasMarcadas.has(questaoAtual)) {
      novasMarcadas.delete(questaoAtual);
    } else {
      novasMarcadas.add(questaoAtual);
    }
    setMarcadasRevisao(novasMarcadas);
  };

  const finalizarSimulado = () => {
    // Redirecionar para página de resultado
    window.location.href = '/simulado/resultado';
  };

  const questao = questoes[questaoAtual];
  const progresso = ((questaoAtual + 1) / questoes.length) * 100;

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-purple-50">
      {/* Header Fixo */}
      <header className="bg-white shadow-md border-b-2 border-gray-200 sticky top-0 z-40">
        <div className="container mx-auto px-4 py-4">
          <div className="flex items-center justify-between flex-wrap gap-4">
            {/* Info do Simulado */}
            <div>
              <h1 className="text-lg md:text-xl font-bold text-gray-900">Simulado FGV - Tribunais</h1>
              <p className="text-sm text-gray-600">Banca: FGV • 40 questões</p>
            </div>

            {/* Cronômetro */}
            <div className={`flex items-center gap-2 px-4 py-2 rounded-xl font-bold text-lg ${
              tempoRestante < 600 ? 'bg-red-100 text-red-600' : 'bg-blue-100 text-blue-600'
            }`}>
              <Clock className="w-5 h-5" />
              {formatarTempo(tempoRestante)}
            </div>

            {/* Botão Mapa */}
            <button
              onClick={() => setMostrarMapa(true)}
              className="bg-gray-100 hover:bg-gray-200 text-gray-700 px-4 py-2 rounded-xl font-semibold flex items-center gap-2 transition-all"
            >
              <Grid3x3 className="w-5 h-5" />
              Mapa
            </button>
          </div>

          {/* Barra de Progresso */}
          <div className="mt-4">
            <div className="flex justify-between text-sm text-gray-600 mb-2">
              <span>Questão {questaoAtual + 1} de {questoes.length}</span>
              <span>{Math.round(progresso)}% concluído</span>
            </div>
            <div className="w-full bg-gray-200 rounded-full h-2">
              <div 
                className="bg-gradient-to-r from-blue-600 to-purple-600 h-2 rounded-full transition-all duration-300"
                style={{ width: `${progresso}%` }}
              />
            </div>
          </div>
        </div>
      </header>

      {/* Corpo da Questão */}
      <div className="container mx-auto px-4 py-8">
        <div className="max-w-4xl mx-auto">
          {/* Card da Questão */}
          <div className="bg-white rounded-2xl shadow-xl p-6 md:p-8 mb-6">
            {/* Cabeçalho da Questão */}
            <div className="flex items-center justify-between mb-6 pb-4 border-b-2 border-gray-200">
              <div className="flex items-center gap-3">
                <div className="bg-gradient-to-r from-blue-600 to-purple-600 text-white rounded-xl px-4 py-2 font-bold">
                  Q{questaoAtual + 1}
                </div>
                <div>
                  <p className="text-sm text-gray-600">Disciplina</p>
                  <p className="font-bold text-gray-900">{questao.disciplina}</p>
                </div>
              </div>
              <button
                onClick={marcarRevisao}
                className={`flex items-center gap-2 px-4 py-2 rounded-xl font-semibold transition-all ${
                  marcadasRevisao.has(questaoAtual)
                    ? 'bg-yellow-100 text-yellow-700 border-2 border-yellow-400'
                    : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
                }`}
              >
                <Flag className="w-5 h-5" />
                {marcadasRevisao.has(questaoAtual) ? 'Marcada' : 'Marcar'}
              </button>
            </div>

            {/* Enunciado */}
            <div className="mb-8">
              <p className="text-lg text-gray-800 leading-relaxed whitespace-pre-line">
                {questao.enunciado}
              </p>
            </div>

            {/* Alternativas */}
            <div className="space-y-3">
              {questao.alternativas.map((alternativa) => {
                const selecionada = respostas[questaoAtual] === alternativa.id;
                const isCertoErrado = questao.tipoQuestao === 'certo_errado';

                return (
                  <button
                    key={alternativa.id}
                    onClick={() => selecionarResposta(alternativa.id)}
                    className={`w-full text-left p-4 rounded-xl border-2 transition-all duration-200 ${
                      selecionada
                        ? 'bg-gradient-to-r from-blue-50 to-purple-50 border-blue-500 shadow-lg scale-[1.02]'
                        : 'bg-white border-gray-200 hover:border-gray-400 hover:shadow-md'
                    }`}
                  >
                    <div className="flex items-start gap-3">
                      <div className={`flex-shrink-0 w-8 h-8 rounded-full flex items-center justify-center font-bold ${
                        selecionada
                          ? 'bg-gradient-to-r from-blue-600 to-purple-600 text-white'
                          : 'bg-gray-200 text-gray-600'
                      }`}>
                        {alternativa.id.toUpperCase()}
                      </div>
                      <p className={`flex-1 ${selecionada ? 'font-semibold text-gray-900' : 'text-gray-700'}`}>
                        {alternativa.texto}
                      </p>
                      {selecionada && (
                        <CheckCircle2 className="w-6 h-6 text-blue-600 flex-shrink-0" />
                      )}
                    </div>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Navegação */}
          <div className="flex items-center justify-between gap-4">
            <button
              onClick={questaoAnterior}
              disabled={questaoAtual === 0}
              className="flex items-center gap-2 px-6 py-3 rounded-xl font-semibold bg-white border-2 border-gray-300 text-gray-700 hover:bg-gray-50 disabled:opacity-50 disabled:cursor-not-allowed transition-all"
            >
              <ChevronLeft className="w-5 h-5" />
              Anterior
            </button>

            <button
              onClick={() => {
                if (!respostas[questaoAtual]) {
                  // Pular questão
                  proximaQuestao();
                }
              }}
              className="px-6 py-3 rounded-xl font-semibold bg-gray-100 text-gray-600 hover:bg-gray-200 transition-all"
            >
              Pular
            </button>

            {questaoAtual === questoes.length - 1 ? (
              <button
                onClick={finalizarSimulado}
                className="flex items-center gap-2 px-6 py-3 rounded-xl font-semibold bg-gradient-to-r from-green-600 to-emerald-600 text-white hover:shadow-lg transition-all"
              >
                Finalizar Simulado
              </button>
            ) : (
              <button
                onClick={proximaQuestao}
                className="flex items-center gap-2 px-6 py-3 rounded-xl font-semibold bg-gradient-to-r from-blue-600 to-purple-600 text-white hover:shadow-lg transition-all"
              >
                Próxima
                <ChevronRight className="w-5 h-5" />
              </button>
            )}
          </div>
        </div>
      </div>

      {/* Modal Mapa de Questões */}
      {mostrarMapa && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-2xl shadow-2xl max-w-2xl w-full max-h-[80vh] overflow-y-auto">
            <div className="sticky top-0 bg-white border-b-2 border-gray-200 p-6 flex items-center justify-between">
              <h3 className="text-2xl font-bold text-gray-900">Mapa de Questões</h3>
              <button
                onClick={() => setMostrarMapa(false)}
                className="text-gray-500 hover:text-gray-700"
              >
                <X className="w-6 h-6" />
              </button>
            </div>
            <div className="p-6">
              <div className="grid grid-cols-5 sm:grid-cols-8 gap-3">
                {questoes.map((_, index) => {
                  const respondida = respostas[index] !== undefined;
                  const marcada = marcadasRevisao.has(index);
                  const atual = index === questaoAtual;

                  return (
                    <button
                      key={index}
                      onClick={() => {
                        setQuestaoAtual(index);
                        setMostrarMapa(false);
                      }}
                      className={`aspect-square rounded-xl font-bold text-lg transition-all ${
                        atual
                          ? 'bg-gradient-to-r from-blue-600 to-purple-600 text-white scale-110 shadow-lg'
                          : respondida
                          ? 'bg-green-100 text-green-700 border-2 border-green-400'
                          : marcada
                          ? 'bg-yellow-100 text-yellow-700 border-2 border-yellow-400'
                          : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
                      }`}
                    >
                      {index + 1}
                    </button>
                  );
                })}
              </div>

              {/* Legenda */}
              <div className="mt-6 grid grid-cols-2 sm:grid-cols-4 gap-4">
                <div className="flex items-center gap-2">
                  <div className="w-8 h-8 rounded-lg bg-gradient-to-r from-blue-600 to-purple-600" />
                  <span className="text-sm text-gray-600">Atual</span>
                </div>
                <div className="flex items-center gap-2">
                  <div className="w-8 h-8 rounded-lg bg-green-100 border-2 border-green-400" />
                  <span className="text-sm text-gray-600">Respondida</span>
                </div>
                <div className="flex items-center gap-2">
                  <div className="w-8 h-8 rounded-lg bg-yellow-100 border-2 border-yellow-400" />
                  <span className="text-sm text-gray-600">Revisão</span>
                </div>
                <div className="flex items-center gap-2">
                  <div className="w-8 h-8 rounded-lg bg-gray-100" />
                  <span className="text-sm text-gray-600">Não respondida</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Modal Alerta de Tempo */}
      {mostrarAlerta && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-2xl shadow-2xl max-w-md w-full p-6">
            <div className="flex items-center gap-4 mb-4">
              <div className="bg-red-100 rounded-full p-3">
                <AlertCircle className="w-8 h-8 text-red-600" />
              </div>
              <div>
                <h3 className="text-xl font-bold text-gray-900">Atenção!</h3>
                <p className="text-gray-600">
                  {alertaTipo === '10min' && 'Faltam apenas 10 minutos!'}
                  {alertaTipo === '5min' && 'Faltam apenas 5 minutos!'}
                  {alertaTipo === 'fim' && 'O tempo acabou!'}
                </p>
              </div>
            </div>
            <button
              onClick={() => setMostrarAlerta(false)}
              className="w-full bg-gradient-to-r from-blue-600 to-purple-600 text-white py-3 rounded-xl font-semibold hover:shadow-lg transition-all"
            >
              Continuar
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
