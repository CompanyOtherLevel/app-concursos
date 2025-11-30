"use client";

import { useState } from 'react';
import { Award, Clock, Play, ChevronLeft, Search, Filter } from 'lucide-react';
import Link from 'next/link';
import { concursos } from '@/lib/data/concursos';
import { bancas } from '@/lib/data/bancas';

export default function SimuladoConcursoPage() {
  const [filtroTipo, setFiltroTipo] = useState<'todos' | 'federal' | 'estadual'>('todos');
  const [filtroArea, setFiltroArea] = useState('');
  const [busca, setBusca] = useState('');
  const [concursoSelecionado, setConcursoSelecionado] = useState('');
  const [modoReduzido, setModoReduzido] = useState(false);
  const [questoesReduzidas, setQuestoesReduzidas] = useState(30);

  const concursosFiltrados = concursos.filter(c => {
    const matchTipo = filtroTipo === 'todos' || c.tipo === filtroTipo;
    const matchArea = !filtroArea || c.area === filtroArea;
    const matchBusca = !busca || 
      c.nome.toLowerCase().includes(busca.toLowerCase()) ||
      c.orgao.toLowerCase().includes(busca.toLowerCase()) ||
      c.cargo.toLowerCase().includes(busca.toLowerCase());
    
    return matchTipo && matchArea && matchBusca;
  });

  const concurso = concursos.find(c => c.id === concursoSelecionado);
  const banca = concurso ? bancas.find(b => b.id === concurso.bancaId) : null;

  const iniciarSimulado = () => {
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
        <div className="max-w-6xl mx-auto">
          {/* Título */}
          <div className="mb-8">
            <h1 className="text-3xl md:text-4xl font-bold text-gray-900 mb-2 flex items-center gap-3">
              <Award className="w-8 h-8 text-purple-600" />
              Simulado por Concurso
            </h1>
            <p className="text-lg text-gray-600">
              Simule provas reais de concursos específicos
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {/* Filtros e Lista de Concursos */}
            <div className="lg:col-span-2 space-y-6">
              {/* Barra de Busca */}
              <div className="bg-white rounded-2xl shadow-lg p-4">
                <div className="relative">
                  <Search className="absolute left-4 top-1/2 transform -translate-y-1/2 w-5 h-5 text-gray-400" />
                  <input
                    type="text"
                    placeholder="Buscar por concurso, órgão ou cargo..."
                    value={busca}
                    onChange={(e) => setBusca(e.target.value)}
                    className="w-full pl-12 pr-4 py-3 rounded-xl border-2 border-gray-300 focus:border-blue-500 focus:outline-none text-gray-700"
                  />
                </div>
              </div>

              {/* Filtros */}
              <div className="bg-white rounded-2xl shadow-lg p-6">
                <h3 className="font-bold text-gray-900 mb-4 flex items-center gap-2">
                  <Filter className="w-5 h-5" />
                  Filtros
                </h3>
                <div className="space-y-4">
                  {/* Tipo */}
                  <div>
                    <label className="block text-sm font-semibold text-gray-700 mb-2">Tipo</label>
                    <div className="flex flex-wrap gap-2">
                      {[
                        { value: 'todos', label: 'Todos' },
                        { value: 'federal', label: 'Federal' },
                        { value: 'estadual', label: 'Estadual' }
                      ].map((tipo) => (
                        <button
                          key={tipo.value}
                          onClick={() => setFiltroTipo(tipo.value as any)}
                          className={`px-4 py-2 rounded-lg font-semibold transition-all ${
                            filtroTipo === tipo.value
                              ? 'bg-blue-600 text-white'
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
                    <label className="block text-sm font-semibold text-gray-700 mb-2">Área</label>
                    <select
                      value={filtroArea}
                      onChange={(e) => setFiltroArea(e.target.value)}
                      className="w-full px-4 py-2 rounded-lg border-2 border-gray-300 focus:border-blue-500 focus:outline-none text-gray-700"
                    >
                      <option value="">Todas as áreas</option>
                      <option value="bancario">Bancário</option>
                      <option value="tribunais">Tribunais</option>
                      <option value="policial">Policial</option>
                      <option value="fiscal">Fiscal</option>
                      <option value="administrativo">Administrativo</option>
                    </select>
                  </div>
                </div>
              </div>

              {/* Lista de Concursos */}
              <div className="space-y-4">
                {concursosFiltrados.map((c) => {
                  const bancaConcurso = bancas.find(b => b.id === c.bancaId);
                  const selecionado = concursoSelecionado === c.id;

                  return (
                    <button
                      key={c.id}
                      onClick={() => setConcursoSelecionado(c.id)}
                      className={`w-full bg-white rounded-xl p-6 shadow-lg hover:shadow-2xl transition-all text-left border-2 ${
                        selecionado 
                          ? 'border-purple-500 scale-[1.02]' 
                          : 'border-transparent'
                      }`}
                    >
                      <div className="flex items-start justify-between gap-4 mb-3">
                        <div className="flex-1">
                          <h3 className="font-bold text-lg text-gray-900 mb-1">{c.nome}</h3>
                          <p className="text-gray-600">{c.orgao} • {c.cargo}</p>
                        </div>
                        <div className="flex flex-col items-end gap-1">
                          <span className={`px-3 py-1 rounded-full text-xs font-semibold ${
                            c.tipo === 'federal' 
                              ? 'bg-blue-100 text-blue-700' 
                              : 'bg-green-100 text-green-700'
                          }`}>
                            {c.tipo === 'federal' ? 'Federal' : 'Estadual'}
                          </span>
                          <span className="text-sm text-gray-500">{c.ano}</span>
                        </div>
                      </div>

                      <div className="flex flex-wrap gap-3 text-sm">
                        <div className="flex items-center gap-1 text-gray-600">
                          <div 
                            className="w-3 h-3 rounded-full"
                            style={{ backgroundColor: bancaConcurso?.cor }}
                          />
                          <span className="font-medium">{bancaConcurso?.nome}</span>
                        </div>
                        <span className="text-gray-600">• {c.numeroQuestoesProva} questões</span>
                        <span className="text-gray-600">• {Math.floor(c.duracaoProvaMinutos / 60)}h{c.duracaoProvaMinutos % 60}m</span>
                      </div>

                      {c.notaCorteUltimaProva && (
                        <div className="mt-3 bg-yellow-50 border border-yellow-200 rounded-lg p-2">
                          <p className="text-xs text-yellow-800 font-medium">
                            {c.infoNotaCorte}
                          </p>
                        </div>
                      )}
                    </button>
                  );
                })}

                {concursosFiltrados.length === 0 && (
                  <div className="bg-white rounded-xl p-8 text-center">
                    <p className="text-gray-600">Nenhum concurso encontrado com os filtros selecionados.</p>
                  </div>
                )}
              </div>
            </div>

            {/* Painel de Configuração */}
            <div className="lg:col-span-1">
              <div className="bg-white rounded-2xl shadow-xl p-6 sticky top-4">
                {concurso ? (
                  <div className="space-y-6">
                    <div>
                      <h3 className="font-bold text-xl text-gray-900 mb-4">Configuração do Simulado</h3>
                      
                      {/* Detalhes do Concurso */}
                      <div className="bg-gradient-to-r from-purple-50 to-pink-50 rounded-xl p-4 mb-4 border-2 border-purple-200">
                        <h4 className="font-bold text-gray-900 mb-2">{concurso.nome}</h4>
                        <div className="space-y-1 text-sm text-gray-700">
                          <p><span className="font-semibold">Banca:</span> {banca?.nome}</p>
                          <p><span className="font-semibold">Questões:</span> {concurso.numeroQuestoesProva}</p>
                          <p><span className="font-semibold">Tipo:</span> {concurso.tipoQuestao === 'multipla_escolha_5' ? 'Múltipla Escolha' : 'Certo/Errado'}</p>
                          <p><span className="font-semibold">Duração:</span> {Math.floor(concurso.duracaoProvaMinutos / 60)}h{concurso.duracaoProvaMinutos % 60}m</p>
                        </div>
                      </div>

                      {/* Modo de Simulado */}
                      <div className="space-y-3">
                        <label className="block text-sm font-semibold text-gray-700">Modo do Simulado</label>
                        
                        <button
                          onClick={() => setModoReduzido(false)}
                          className={`w-full p-4 rounded-xl border-2 transition-all text-left ${
                            !modoReduzido
                              ? 'border-purple-500 bg-purple-50'
                              : 'border-gray-200 hover:border-gray-400'
                          }`}
                        >
                          <p className="font-bold text-gray-900">Simulado Completo</p>
                          <p className="text-sm text-gray-600">{concurso.numeroQuestoesProva} questões • {Math.floor(concurso.duracaoProvaMinutos / 60)}h{concurso.duracaoProvaMinutos % 60}m</p>
                        </button>

                        <button
                          onClick={() => setModoReduzido(true)}
                          className={`w-full p-4 rounded-xl border-2 transition-all text-left ${
                            modoReduzido
                              ? 'border-purple-500 bg-purple-50'
                              : 'border-gray-200 hover:border-gray-400'
                          }`}
                        >
                          <p className="font-bold text-gray-900">Simulado Reduzido</p>
                          <p className="text-sm text-gray-600">Questões aleatórias do estilo</p>
                        </button>

                        {modoReduzido && (
                          <div className="pl-4">
                            <label className="block text-sm font-semibold text-gray-700 mb-2">Quantidade de questões</label>
                            <select
                              value={questoesReduzidas}
                              onChange={(e) => setQuestoesReduzidas(Number(e.target.value))}
                              className="w-full px-4 py-2 rounded-lg border-2 border-gray-300 focus:border-purple-500 focus:outline-none text-gray-700"
                            >
                              <option value={20}>20 questões</option>
                              <option value={30}>30 questões</option>
                              <option value={40}>40 questões</option>
                            </select>
                          </div>
                        )}
                      </div>
                    </div>

                    {/* Botão Iniciar */}
                    <button
                      onClick={iniciarSimulado}
                      className="w-full bg-gradient-to-r from-purple-600 to-pink-600 text-white py-4 rounded-xl font-bold text-lg shadow-lg hover:shadow-2xl transition-all flex items-center justify-center gap-3"
                    >
                      <Play className="w-6 h-6" />
                      Iniciar Simulado
                    </button>
                  </div>
                ) : (
                  <div className="text-center py-8">
                    <Award className="w-16 h-16 text-gray-300 mx-auto mb-4" />
                    <p className="text-gray-600">Selecione um concurso para configurar seu simulado</p>
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
