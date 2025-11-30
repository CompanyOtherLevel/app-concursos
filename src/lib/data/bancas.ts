import { Banca } from '../types';

export const bancas: Banca[] = [
  {
    id: 'fgv',
    nome: 'FGV',
    estiloQuestao: 'multipla_escolha',
    descricaoEstilo: 'Questões de múltipla escolha com 5 alternativas. Conhecida por textos longos e interpretação aprofundada.',
    cor: '#0066CC'
  },
  {
    id: 'cesgranrio',
    nome: 'Cesgranrio',
    estiloQuestao: 'multipla_escolha',
    descricaoEstilo: 'Múltipla escolha objetiva com 5 alternativas. Foco em conhecimento direto e aplicação prática.',
    cor: '#00A86B'
  },
  {
    id: 'cebraspe',
    nome: 'Cebraspe (Cespe/UnB)',
    estiloQuestao: 'certo_errado',
    descricaoEstilo: 'Questões de CERTO ou ERRADO. Famosa pelas pegadinhas conceituais e detalhes técnicos.',
    cor: '#DC143C'
  },
  {
    id: 'vunesp',
    nome: 'Vunesp',
    estiloQuestao: 'multipla_escolha',
    descricaoEstilo: 'Múltipla escolha com 5 alternativas. Questões claras e objetivas, foco em concursos estaduais de SP.',
    cor: '#FF6B35'
  },
  {
    id: 'fcc',
    nome: 'FCC',
    estiloQuestao: 'multipla_escolha',
    descricaoEstilo: 'Múltipla escolha tradicional. Questões bem elaboradas com foco em tribunais e área fiscal.',
    cor: '#6A0DAD'
  },
  {
    id: 'ibfc',
    nome: 'IBFC',
    estiloQuestao: 'multipla_escolha',
    descricaoEstilo: 'Múltipla escolha com 4 ou 5 alternativas. Questões diretas e de dificuldade moderada.',
    cor: '#FF8C00'
  }
];
