import { Questao } from '../types';

// Questões mockadas para demonstração
export const questoesMock: Questao[] = [
  // Questões FGV - Língua Portuguesa
  {
    id: 'q1',
    bancaId: 'fgv',
    disciplina: 'Língua Portuguesa',
    enunciado: 'Leia o texto a seguir:\n\n"A tecnologia digital transformou profundamente as relações sociais contemporâneas, criando novas formas de interação que transcendem as barreiras geográficas tradicionais."\n\nAssinale a alternativa que apresenta corretamente a função sintática do termo sublinhado "que transcendem as barreiras geográficas tradicionais".',
    alternativas: [
      { id: 'a', texto: 'Oração subordinada adjetiva restritiva' },
      { id: 'b', texto: 'Oração subordinada adjetiva explicativa' },
      { id: 'c', texto: 'Oração subordinada substantiva objetiva direta' },
      { id: 'd', texto: 'Oração coordenada sindética aditiva' },
      { id: 'e', texto: 'Oração subordinada adverbial consecutiva' }
    ],
    tipoQuestao: 'multipla_escolha_5',
    respostaCorreta: 'a',
    comentarioExplicativo: 'A oração "que transcendem as barreiras geográficas tradicionais" é uma oração subordinada adjetiva restritiva, pois restringe o sentido de "formas de interação" e é introduzida pelo pronome relativo "que".'
  },
  {
    id: 'q2',
    bancaId: 'fgv',
    disciplina: 'Raciocínio Lógico',
    enunciado: 'Em uma empresa, 60% dos funcionários são homens. Entre os homens, 40% têm mais de 30 anos. Entre as mulheres, 50% têm mais de 30 anos. Qual o percentual de funcionários da empresa que têm mais de 30 anos?',
    alternativas: [
      { id: 'a', texto: '42%' },
      { id: 'b', texto: '44%' },
      { id: 'c', texto: '45%' },
      { id: 'd', texto: '46%' },
      { id: 'e', texto: '48%' }
    ],
    tipoQuestao: 'multipla_escolha_5',
    respostaCorreta: 'b',
    comentarioExplicativo: 'Homens com +30 anos: 60% × 40% = 24%. Mulheres com +30 anos: 40% × 50% = 20%. Total: 24% + 20% = 44%.'
  },

  // Questões Cebraspe - Certo/Errado
  {
    id: 'q3',
    bancaId: 'cebraspe',
    disciplina: 'Direito Constitucional',
    enunciado: 'De acordo com a Constituição Federal de 1988, os direitos e garantias fundamentais têm aplicação imediata, não dependendo de regulamentação infraconstitucional para produzirem efeitos.',
    alternativas: [
      { id: 'c', texto: 'CERTO' },
      { id: 'e', texto: 'ERRADO' }
    ],
    tipoQuestao: 'certo_errado',
    respostaCorreta: 'c',
    comentarioExplicativo: 'CERTO. O art. 5º, §1º da CF/88 estabelece que "as normas definidoras dos direitos e garantias fundamentais têm aplicação imediata".'
  },
  {
    id: 'q4',
    bancaId: 'cebraspe',
    disciplina: 'Direito Administrativo',
    enunciado: 'A administração pública pode revogar seus próprios atos quando estes forem ilegais ou inoportunos, independentemente de decisão judicial.',
    alternativas: [
      { id: 'c', texto: 'CERTO' },
      { id: 'e', texto: 'ERRADO' }
    ],
    tipoQuestao: 'certo_errado',
    respostaCorreta: 'e',
    comentarioExplicativo: 'ERRADO. A administração pode ANULAR atos ilegais e REVOGAR atos inoportunos ou inconvenientes. A revogação não se aplica a atos ilegais, apenas a atos legais que se tornaram inconvenientes.'
  },

  // Questões Cesgranrio - Conhecimentos Bancários
  {
    id: 'q5',
    bancaId: 'cesgranrio',
    disciplina: 'Conhecimentos Bancários',
    enunciado: 'O Conselho Monetário Nacional (CMN) é o órgão máximo do Sistema Financeiro Nacional. Entre suas atribuições, NÃO se inclui:',
    alternativas: [
      { id: 'a', texto: 'Fixar diretrizes e normas da política cambial' },
      { id: 'b', texto: 'Disciplinar o crédito em todas as suas modalidades' },
      { id: 'c', texto: 'Executar a política monetária através de operações de mercado aberto' },
      { id: 'd', texto: 'Regular a constituição e o funcionamento das instituições financeiras' },
      { id: 'e', texto: 'Autorizar as emissões de papel-moeda' }
    ],
    tipoQuestao: 'multipla_escolha_5',
    respostaCorreta: 'c',
    comentarioExplicativo: 'A execução da política monetária através de operações de mercado aberto é atribuição do BANCO CENTRAL, não do CMN. O CMN formula as políticas, e o Bacen as executa.'
  },
  {
    id: 'q6',
    bancaId: 'cesgranrio',
    disciplina: 'Matemática Financeira',
    enunciado: 'Um capital de R$ 10.000,00 foi aplicado a juros simples durante 8 meses à taxa de 2% ao mês. O montante ao final do período será de:',
    alternativas: [
      { id: 'a', texto: 'R$ 11.200,00' },
      { id: 'b', texto: 'R$ 11.400,00' },
      { id: 'c', texto: 'R$ 11.600,00' },
      { id: 'd', texto: 'R$ 11.800,00' },
      { id: 'e', texto: 'R$ 12.000,00' }
    ],
    tipoQuestao: 'multipla_escolha_5',
    respostaCorreta: 'c',
    comentarioExplicativo: 'Juros = C × i × t = 10.000 × 0,02 × 8 = 1.600. Montante = Capital + Juros = 10.000 + 1.600 = R$ 11.600,00.'
  },

  // Questões Vunesp
  {
    id: 'q7',
    bancaId: 'vunesp',
    disciplina: 'Direito Processual Civil',
    enunciado: 'Segundo o Código de Processo Civil, o prazo para a interposição de apelação é de:',
    alternativas: [
      { id: 'a', texto: '5 dias úteis' },
      { id: 'b', texto: '10 dias úteis' },
      { id: 'c', texto: '15 dias úteis' },
      { id: 'd', texto: '20 dias úteis' },
      { id: 'e', texto: '30 dias úteis' }
    ],
    tipoQuestao: 'multipla_escolha_5',
    respostaCorreta: 'c',
    comentarioExplicativo: 'O prazo para interposição de apelação é de 15 (quinze) dias úteis, conforme art. 1.003, §5º do CPC/2015.'
  },

  // Questões FCC
  {
    id: 'q8',
    bancaId: 'fcc',
    disciplina: 'Direito Tributário',
    enunciado: 'Considere as seguintes afirmações sobre o princípio da anterioridade tributária:\n\nI. A União pode cobrar tributos no mesmo exercício financeiro em que foi publicada a lei que os instituiu.\n\nII. A anterioridade nonagesimal exige que decorra o prazo mínimo de 90 dias entre a publicação da lei e a cobrança do tributo.\n\nIII. O Imposto sobre Produtos Industrializados (IPI) está sujeito à anterioridade anual.\n\nEstá correto o que se afirma APENAS em:',
    alternativas: [
      { id: 'a', texto: 'I' },
      { id: 'b', texto: 'II' },
      { id: 'c', texto: 'III' },
      { id: 'd', texto: 'I e II' },
      { id: 'e', texto: 'II e III' }
    ],
    tipoQuestao: 'multipla_escolha_5',
    respostaCorreta: 'b',
    comentarioExplicativo: 'Apenas a afirmação II está correta. I está errada porque a regra geral é a anterioridade. III está errada porque o IPI não se sujeita à anterioridade anual, apenas à nonagesimal.'
  }
];

// Função para gerar questões aleatórias baseadas em filtros
export function gerarQuestoes(
  quantidade: number,
  bancaId?: string,
  disciplina?: string,
  concursoId?: string
): Questao[] {
  let questoesFiltradas = [...questoesMock];

  if (bancaId) {
    questoesFiltradas = questoesFiltradas.filter(q => q.bancaId === bancaId);
  }

  if (disciplina) {
    questoesFiltradas = questoesFiltradas.filter(q => q.disciplina === disciplina);
  }

  if (concursoId) {
    questoesFiltradas = questoesFiltradas.filter(q => q.concursoId === concursoId);
  }

  // Se não houver questões suficientes, duplicar as existentes
  while (questoesFiltradas.length < quantidade) {
    questoesFiltradas = [...questoesFiltradas, ...questoesMock];
  }

  // Embaralhar e retornar a quantidade solicitada
  return questoesFiltradas
    .sort(() => Math.random() - 0.5)
    .slice(0, quantidade);
}

export const disciplinas = [
  'Língua Portuguesa',
  'Raciocínio Lógico',
  'Matemática',
  'Matemática Financeira',
  'Conhecimentos Bancários',
  'Direito Constitucional',
  'Direito Administrativo',
  'Direito Tributário',
  'Direito Processual Civil',
  'Direito Penal',
  'Informática',
  'Atualidades',
  'Legislação Específica'
];
