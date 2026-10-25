/* TypeFlow: bancos de palavras e metadados das categorias. */
const CATEGORY_BANKS = {
  "Tecnologia": [
    "código", "lógica", "navegador", "teclado", "monitor", "internet", "servidor", "cliente", "requisição", "resposta",
    "arquivo", "pasta", "software", "hardware", "programa", "aplicativo", "terminal", "sintaxe", "depuração", "variável",
    "função", "algoritmo", "sistema", "comando", "janela", "interface", "processador", "memória", "placa-mãe", "renderização",
    "compilador", "framework", "biblioteca", "banco", "rede", "dados", "script", "frontend", "backend", "desempenho"
  ],
  "Escola": [
    "professor", "aluno", "caderno", "quadro", "borracha", "caneta", "lapiseira", "atividade", "pesquisa", "trabalho",
    "matéria", "disciplina", "conteúdo", "prova", "resumo", "revisão", "explicação", "exercício", "aprendizado", "presença",
    "frequência", "boletim", "anotação", "intervalo", "turma", "carteira", "biblioteca", "laboratório", "seminário", "interpretação",
    "leitura", "redação", "geografia", "história", "ciências", "matemática", "gramática", "literatura", "avaliação", "concentração"
  ],
  "Objetos": [
    "garrafa", "mochila", "cadeira", "mesa", "relógio", "celular", "janela", "chave", "travesseiro", "almofada",
    "cobertor", "espelho", "ventilador", "televisão", "controle", "carregador", "tesoura", "martelo", "parafuso", "tomada",
    "lâmpada", "caneca", "colher", "garfo", "prato", "panela", "escova", "vassoura", "balde", "cortina",
    "armário", "gaveta", "tapete", "caderno", "notebook", "fone", "óculos", "pulseira", "cadeado", "envelope"
  ],
  "Esportes": [
    "futebol", "basquete", "vôlei", "xadrez", "corrida", "atleta", "treino", "partida", "campeonato", "gol",
    "drible", "chuteira", "raquete", "natação", "judô", "karatê", "ginástica", "ciclismo", "maratona", "resistência",
    "agilidade", "velocidade", "estratégia", "torcida", "uniforme", "medalha", "pódio", "cronômetro", "competição", "arbitragem",
    "alongamento", "preparação", "desempenho", "adversário", "finalização", "contra-ataque", "levantamento", "passe", "defesa", "ataque"
  ],
  "Música": [
    "melodia", "harmonia", "ritmo", "bateria", "guitarra", "violão", "teclado", "microfone", "playlist", "refrão",
    "estrofe", "cantor", "banda", "palco", "show", "ensaio", "composição", "acorde", "partitura", "arranjo",
    "batida", "afinação", "mixagem", "produção", "fones", "álbum", "single", "turnê", "grave", "agudo",
    "sintetizador", "percussão", "orquestra", "improviso", "indie", "rock", "kpop", "balada", "vinil", "streaming"
  ],
  "Cinema": [
    "roteiro", "diretor", "ator", "atriz", "câmera", "edição", "trilha", "estreia", "cartaz", "plateia",
    "sessão", "pipoca", "ingresso", "drama", "comédia", "terror", "suspense", "animação", "documentário", "franquia",
    "personagem", "enredo", "fotografia", "montagem", "sequência", "bastidores", "premiação", "bilheteria", "legendado", "dublado",
    "protagonista", "antagonista", "figurino", "cenário", "trailer", "curta-metragem", "longa-metragem", "adaptação", "episódio", "universo"
  ],
  "Palavras Difíceis": [
    "extraordinário", "responsabilidade", "desenvolvimento", "reconhecimento", "interdisciplinar", "otimização", "configuração", "característica", "acessibilidade", "indispensável",
    "inconstitucional", "extraoficialmente", "paralelepípedo", "inconfundivelmente", "desproporcional", "redirecionamento", "questionamento", "aperfeiçoamento", "imprevisibilidade", "extraordinariamente",
    "simultaneamente", "incompatibilidade", "internacionalização", "descentralização", "irreversibilidade", "especificamente", "incondicionalmente", "representatividade", "conscientização", "multidisciplinar",
    "eletrodoméstico", "otorrinolaringologista", "anticonstitucional", "impressionantemente", "intencionalidade", "profissionalizante", "transdisciplinar", "incompreensível", "sustentabilidade", "excepcionalmente"
  ]
};

const CATEGORY_META = {
  "Tecnologia": { icon: "cpu", description: "termos de informática e web" },
  "Escola": { icon: "graduation-cap", description: "vocabulário escolar e acadêmico" },
  "Objetos": { icon: "package", description: "itens do dia a dia" },
  "Esportes": { icon: "dumbbell", description: "palavras de treino e competição" },
  "Música": { icon: "music", description: "ritmo, instrumentos e produção" },
  "Cinema": { icon: "clapperboard", description: "filmes, séries e produção audiovisual" },
  "Palavras Difíceis": { icon: "brain-circuit", description: "termos longos que exigem atenção" }
};
