"use client";

import { BookOpen, Target, TrendingUp, Award } from 'lucide-react';
import Link from 'next/link';

export default function LandingPage() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-purple-50">
      {/* Hero Section */}
      <div className="container mx-auto px-4 py-12 md:py-20">
        <div className="max-w-4xl mx-auto text-center">
          {/* Logo */}
          <div className="mb-8 flex justify-center">
            <div className="bg-gradient-to-r from-blue-600 to-purple-600 text-white rounded-2xl p-4 shadow-2xl">
              <BookOpen className="w-12 h-12 md:w-16 md:h-16" />
            </div>
          </div>

          {/* Título Principal */}
          <h1 className="text-4xl md:text-6xl font-bold text-gray-900 mb-6">
            Conquiste sua
            <span className="bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent"> Aprovação</span>
          </h1>

          <p className="text-lg md:text-xl text-gray-600 mb-12 max-w-2xl mx-auto">
            Treine questões de concursos federais e estaduais com simulados no estilo das principais bancas. 
            Prepare-se com inteligência e conquiste sua vaga!
          </p>

          {/* Botões de Ação */}
          <div className="flex flex-col sm:flex-row gap-4 justify-center mb-16">
            <Link 
              href="/dashboard"
              className="bg-gradient-to-r from-blue-600 to-purple-600 text-white px-8 py-4 rounded-xl font-semibold text-lg shadow-lg hover:shadow-2xl hover:scale-105 transition-all duration-300"
            >
              Começar Agora
            </Link>
            <Link 
              href="/dashboard"
              className="bg-white text-gray-700 px-8 py-4 rounded-xl font-semibold text-lg shadow-lg hover:shadow-2xl hover:scale-105 transition-all duration-300 border-2 border-gray-200"
            >
              Entrar como Convidado
            </Link>
          </div>

          {/* Features Cards */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-16">
            <div className="bg-white rounded-2xl p-6 shadow-lg hover:shadow-2xl transition-all duration-300 hover:scale-105">
              <div className="bg-blue-100 w-14 h-14 rounded-xl flex items-center justify-center mb-4 mx-auto">
                <Target className="w-7 h-7 text-blue-600" />
              </div>
              <h3 className="font-bold text-xl text-gray-900 mb-2">Simulados Realistas</h3>
              <p className="text-gray-600">
                Pratique com questões no estilo das principais bancas: FGV, Cesgranrio, Cebraspe, Vunesp e FCC
              </p>
            </div>

            <div className="bg-white rounded-2xl p-6 shadow-lg hover:shadow-2xl transition-all duration-300 hover:scale-105">
              <div className="bg-purple-100 w-14 h-14 rounded-xl flex items-center justify-center mb-4 mx-auto">
                <TrendingUp className="w-7 h-7 text-purple-600" />
              </div>
              <h3 className="font-bold text-xl text-gray-900 mb-2">Acompanhe seu Progresso</h3>
              <p className="text-gray-600">
                Relatórios detalhados por banca, disciplina e concurso para você saber onde melhorar
              </p>
            </div>

            <div className="bg-white rounded-2xl p-6 shadow-lg hover:shadow-2xl transition-all duration-300 hover:scale-105">
              <div className="bg-green-100 w-14 h-14 rounded-xl flex items-center justify-center mb-4 mx-auto">
                <Award className="w-7 h-7 text-green-600" />
              </div>
              <h3 className="font-bold text-xl text-gray-900 mb-2">Cronômetro Real</h3>
              <p className="text-gray-600">
                Treine com o tempo real das provas e desenvolva sua estratégia de resolução
              </p>
            </div>
          </div>

          {/* Bancas Disponíveis */}
          <div className="mt-16 bg-white rounded-2xl p-8 shadow-lg">
            <h3 className="text-2xl font-bold text-gray-900 mb-6">Bancas Disponíveis</h3>
            <div className="flex flex-wrap justify-center gap-4">
              {['FGV', 'Cesgranrio', 'Cebraspe', 'Vunesp', 'FCC', 'IBFC'].map((banca) => (
                <div 
                  key={banca}
                  className="bg-gradient-to-r from-blue-50 to-purple-50 px-6 py-3 rounded-xl font-semibold text-gray-700 border-2 border-gray-200"
                >
                  {banca}
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
