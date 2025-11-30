// 📚 Tipos e Interfaces do Sistema de Concursos

export interface Banca {
  id: string;
  nome: string;
  estiloQuestao: 'multipla_escolha' | 'certo_errado' | 'misto';
  descricaoEstilo: string;
  cor: string; // Cor temática da banca para UI
}

export interface Concurso {
  id: string;
  nome: string;
  tipo: 'federal' | 'estadual';
  orgao: string;
  cargo: string;
  bancaId: string;
  ano: number;
  area: 'bancario' | 'tribunais' | 'policial' | 'fiscal' | 'administrativo' | 'outros';
  numeroQuestoesProva: number;
  tipoQuestao: 'multipla_escolha_5' | 'certo_errado';
  duracaoProvaMinutos: number;
  notaCorteUltimaProva?: number;
  infoNotaCorte?: string;
}

export interface Alternativa {
  id: string;
  texto: string;
}

export interface Questao {
  id: string;
  concursoId?: string;
  bancaId: string;
  disciplina: string;
  enunciado: string;
  alternativas: Alternativa[];
  tipoQuestao: 'multipla_escolha_5' | 'certo_errado';
  respostaCorreta: string; // ID da alternativa ou "C"/"E"
  comentarioExplicativo?: string;
}

export interface SimuladoConfiguracao {
  id: string;
  tipoSimulado: 'por_banca' | 'por_concurso' | 'por_disciplina' | 'misto';
  bancaId?: string;
  concursoId?: string;
  disciplinasSelecionadas?: string[];
  quantidadeQuestoes: number;
  duracaoMinutos: number;
  ordemQuestoes: 'aleatoria' | 'sequencial';
}

export interface RespostaUsuario {
  questaoId: string;
  respostaSelecionada?: string;
  marcadaRevisao: boolean;
  tempoResposta: number; // em segundos
}

export interface SimuladoEmAndamento {
  configuracao: SimuladoConfiguracao;
  questoes: Questao[];
  respostas: RespostaUsuario[];
  questaoAtual: number;
  tempoRestante: number; // em segundos
  iniciado: Date;
}

export interface ResultadoSimulado {
  id: string;
  configuracao: SimuladoConfiguracao;
  dataRealizacao: Date;
  questoesCorretas: number;
  questoesTotais: number;
  percentualAcerto: number;
  tempoGasto: number; // em minutos
  respostas: RespostaUsuario[];
  questoes: Questao[];
}

export interface DesempenhoUsuario {
  totalSimulados: number;
  percentualAcertoGeral: number;
  desempenhoPorBanca: { [bancaId: string]: number };
  desempenhoPorDisciplina: { [disciplina: string]: number };
  historicoSimulados: ResultadoSimulado[];
}
