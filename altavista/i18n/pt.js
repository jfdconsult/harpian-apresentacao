// Português (Brasil). Placeholders: {nome} = nome do cliente; {advisor} / {Advisor} = "seu advisor {nome}" (minúsculo / com inicial maiúscula); {cur} = moeda.
// Textos com <b> são HTML confiável (só deste arquivo). Metas = objetivo de referência líquido de taxas, SEM garantia: compliance valida antes de uso real.
window.I18N = {
  lang: "pt", htmlLang: "pt-BR", locale: "pt-BR", currency: "R$",
  ui: {
    nav: "Principal", activeItem: "{nome} USA", activeShort: "USA",
    heroBtn1: "Descobrir meu perfil", heroBtn2: "Ver as estratégias",
    estr: { eyebrow: "Três portfólios, uma combinação para cada cliente", title: "Três portfólios que se combinam para o seu número de risco.", sub: "Cada portfólio pode ser investido isoladamente ou combinado com os demais. Faça o scanner e o teste do seu Risk Number para descobrir a combinação adequada ao seu perfil." },
    metas: { eyebrow: "Sua meta financeira", title: "Defina o investimento, o prazo e o resultado esperado.", sub: "Depois de descobrir seu Risk Number, simule quanto vai investir, por quanto tempo e qual saldo espera alcançar. A taxa anualizada ajuda a calibrar a combinação de portfólios.", initial: "Quanto você vai investir?", horizon: "Horizonte de investimento", target: "Qual saldo você espera alcançar?", returnLabel: "Taxa interna de retorno anualizada", returnNote: "Referência matemática para calibrar os portfólios; não é promessa de rentabilidade." },
    card: { goal: "Objetivo líquido de referência", vol: "Volatilidade", risk: "Número de risco", pick: "Quero esta estratégia" },
    info: { gestaoCard: "Entender como esta estratégia é gerida", vol: "Entender por que a carteira rotaciona", perfis: "Ver os portfólios por perfil", gestao: "Ver a gestão por dentro",
            arq: "Ver a arquitetura da nota", deposito: "Ver como o dinheiro entra e quem faz o quê", terminal: "Ver o que o escritório acompanha" },
    como: { eyebrow: "Como funciona", title: "Do seu perfil ao investimento, em três passos.",
            s1: ["Descubra seu perfil", "Escaneie e conheça seu Risk Number para saber quanto do patrimônio faz sentido no exterior."],
            s2: ["Escolha e distribua", "Defina a estratégia e quanto alocar. Você vê tudo antes de decidir."],
            s3: ["Invista com seu advisor", "Compra, acompanhamento e rebalanceamento com {advisor}."] },
    risk: { eyebrow: "Seu perfil de alocação no exterior", title: "Escaneie, responda e descubra seu Risk Number.",
            sub: "Um questionário rápido, feito para você explorar: mude as respostas e veja seu número mudar. Com ele, a conversa sobre quanto levar para o exterior e qual estratégia escolher fica concreta.",
            l1: "<b>Escaneie</b> o QR Code com a câmera do celular.", l2: "<b>Responda</b> ao questionário na plataforma oficial e descubra seu Risk Number.", l3: "<b>Converse</b> com {advisor}, que recebe o seu resultado.",
            consent: "Ao concluir, seu resultado é enviado a {advisor} para revisão, para que ele possa orientar sua alocação. O Risk Number® é calculado na plataforma da Nitrogen Wealth, Inc., titular da marca e do algoritmo.",
            qrPlaceholder: "QR Code do Risk Number<br>(a inserir)", qrAria: "Espaço reservado para o QR Code do Risk Number", qrAlt: "QR Code para descobrir seu Risk Number" },
    agir: { eyebrow: "Faça agora", title: "Escolha, aloque, compre, indique e rebalanceie.",
            tabsAria: "Ações", tabs: { escolher: "Escolher produto", alocar: "Alocação", comprar: "Comprar", indicar: "Indicar", rebalancear: "Rebalancear" },
            escolher: { qual: "Qual estratégia?", perfil: "Perfil", email: "Quero receber o material desta estratégia", emailPh: "seu@email.com", btn: "Receber material" },
            alocar: { rn: "Meu Risk Number (opcional)", rnPh: "ex.: o número do questionário", pat: "Patrimônio financeiro ({cur})", pct: "Quanto no exterior?", pctAria: "Percentual no exterior", val: "Valor no exterior:", btn: "Salvar simulação" },
            comprar: { estr: "Estratégia", valor: "Valor da aplicação ({cur})", valorPh: "ex.: 250000", nome: "Seu nome", btn: "Pedir para {advisor}" },
            indicar: { nome: "Nome de quem você indica", contato: "E-mail ou telefone", btn: "Enviar indicação" },
            rebal: { estr: "Estratégia", peso: "Peso desejado na carteira", pesoAria: "Peso desejado", btn: "Solicitar rebalanceamento" },
            demo: "Demonstração: os formulários não enviam nem guardam dados.", toast: "Demonstração: nada foi enviado." },
    advisor: { eyebrow: "Atendimento", title: "Fale com {advisor}.", sub: "Ele acompanha seu perfil, a alocação e os próximos passos.", btn: "Falar agora" },
    porTras: { eyebrow: "Por trás de tudo", title: "Como tudo isso funciona por dentro.",
               sub: "A arquitetura, a gestão e o terminal do escritório, em uma apresentação curta. Em qualquer tema desta página, o botão <b>i</b> abre o trecho certo, e dentro dela há sempre o caminho de volta.", btn: "Abrir a apresentação" },
    legal: "Página de demonstração para discussão. Os objetivos são referências líquidas de taxas de administração e de performance, não constituem garantia nem promessa de rentabilidade; rentabilidade passada não garante rentabilidade futura. Metas, produtos e fluxo operacional dependem de validação jurídica e de compliance. Investimentos envolvem riscos, inclusive de perda do capital e cambial.",
    overlayAria: "Apresentação: por trás desta página", frameTitle: "Apresentação"
  },
  content: {
    advisorLabel: "seu advisor {nome}",
    hero: { title: "Seu patrimônio também em dólar, com a assinatura da {nome}.", lead: "Três estratégias americanas, desenhadas para cada perfil, acompanhadas pelo seu advisor {nome}." },
    products: [
      { id: "fi", name: "{nome} US Fixed Income", profile: "Conservador", invests: "Treasuries, bonds e ETFs de renda fixa, inclusive de outros países.", goal: "Treasury + 2 a 3 p.p.", vol: 1, volLabel: "Muito baixa", risk: 28, volNote: null },
      { id: "etf", name: "{nome} US ETFs", profile: "Moderado", invests: "Estratégias setoriais com ETFs temáticos, com rotação entre setores.", goal: "Em torno de 8 a 10% ao ano", vol: 2, volLabel: "Baixa", risk: 35, volNote: "Objetivo: volatilidade bem menor que a de um ETF do S&P 500." },
      { id: "stk", name: "{nome} US Stocks", profile: "Arrojado", invests: "Ações americanas selecionadas, com rotação ativa das posições.", goal: "S&P 500 + 5 p.p.", vol: 4, volLabel: "Média-alta", risk: 52, volNote: "Objetivo: volatilidade menor que a do S&P 500." }
    ],
    gestao: { eyebrow: "Como a gestão decide", title: "A carteira rotaciona entre ataque e defesa, com o gestor no comando.",
      sub: "É essa rotação que busca reduzir a volatilidade em relação ao mercado. A máquina lê os dados; a decisão final é do gestor e fica registrada.",
      cards: [
        { t: "Ataque", p: "Em regime favorável, a carteira busca os líderes de momento dentro de cada setor, com preço na faixa fundamentalista e sinais vitais saudáveis." },
        { t: "Defesa", p: "Quando o regime vira, a carteira sai do risco para ETFs defensivos (Treasuries, bonds, TIPS, ouro) e volta quando o regime melhora." },
        { t: "Decisão do gestor", p: "O gestor decide comprar ou não, montar ou não a carteira. Cada decisão registra quem decidiu, quando e com quais dados." } ] },
    nota: { eyebrow: "O que você compra", title: "Uma nota {nome}, listada, com preço diário e liquidez.",
      sub: "Um papel só, com ISIN próprio, listado em Viena e liquidado via Euroclear. O emissor é independente: emite a nota e não gere o dinheiro. Emissão, custódia, execução, auditoria e preço ficam com instituições diferentes.",
      cards: [
        { t: "Sucessão", p: "Um papel listado, simples de transferir e de deixar de herança." },
        { t: "Imposto no resgate*", p: "Tese de diferimento: o ganho aparece quando a nota é vendida ou resgatada." },
        { t: "Liquidez", p: "D+3 a D+4 para executar e liquidar; no máximo 5 dias úteis, sem carência." },
        { t: "Preço diário", p: "Valor da cota calculado todo dia e visível na Bloomberg." },
        { t: "Relatórios", p: "Todos os relatórios do portfólio, sob demanda." },
        { t: "Acompanhamento", p: "{Advisor} acompanha posições, decisões e riscos, com terminal próprio." } ],
      rodape: "* Tese, não garantia: depende do enquadramento do instrumento e da jurisdição de cada investidor; este material não é consultoria jurídica, tributária ou contábil. A nota é obrigação de recurso limitado do emissor e tem risco de mercado, do emissor e da estrutura." }
  }
};
