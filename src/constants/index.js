const navLinks = [
  {
    name: "Trabalho",
    link: "#work",
  },
  {
    name: "Experiência",
    link: "#experience",
  },
  {
    name: "Skills",
    link: "#skills",
  },
  {
    name: "Certificações",
    link: "#testimonials",
  },
];

const words = [
  { text: "Ideias", imgPath: "/assets/public/images/ideas.svg" },
  { text: "Conceitos", imgPath: '/assets/public/images/concepts.svg' },
  { text: "Designs", imgPath: '/assets/public/images/designs.svg' },
  { text: "Códigos", imgPath: "/assets/public/images/code.svg" },
  { text: "Ideias", imgPath: "/assets/public/images/ideas.svg" },
  { text: "Conceitos", imgPath: '/assets/public/images/concepts.svg' },
  { text: "Designs", imgPath: '/assets/public/images/designs.svg' },
  { text: "Códigos", imgPath: '/assets/public/images/code.svg' },
];

const counterItems = [
  { value: 6, suffix: "+", label: "Anos de Experiência" },
  { value: 20, suffix: "+", label: "Certificações" },
  { value: 2, suffix: "+", label: "Projetos Criados" },
  { value: 120, suffix: "%", label: "Vontade de Crescer Profissionalmente" },
];

const logoIconsList = [
  {
    imgPath: "/assets/public/images/logos/logoExcel.png",
  },
  {
    imgPath: "/assets/public/images/logos/logoPowerBi.png",
  },
  {
    imgPath: "/assets/public/images/logos/logoSap.png",
  },
  {
    imgPath: "/assets/public/images/logos/logosenai.png",
  },
  {
    imgPath: "/assets/public/images/logos/python.svg",
  },
  {
    imgPath: "/assets/public/images/logos/react.png",
  },
  {
    imgPath: "/assets/public/images/logos/company-logo-2.png",
  },
  {
    imgPath: "/assets/public/images/logos/logo.revit.png",
  },
  {
    imgPath: "/assets/public/images/logos/logoWord.jpg",
  },
  {
    imgPath: "/assets/public/images/logos/logoPowerpoint.jpg",
  },
  {
    imgPath: "/assets/public/images/logos/sketchuplogo.png",
  },
  {
    imgPath: "/assets/public/images/logos/Autocad.logo.png",
  },
];

const abilities = [
  {
    imgPath: "/assets/public/images/seo.png",
    title: "Foco na Qualidade",
    desc: "Entregar resultados de alta qualidade, mantendo a atenção a cada detalhe.",
  },
  {
    imgPath: "/assets/public/images/chat.png",
    title: "Comunicação",
    desc: "Uma das etapas mais importantes para garantir uma excelente entrega de resultados.",
  },
  {
    imgPath: "/assets/public/images/time.png",
    title: "Entrega no Prazo",
    desc: "Garantir que os projetos sejam concluídos dentro do prazo, com qualidade e atenção aos detalhes.",
  },
];

const techStackImgs = [
  {
    name: "Excel",
    imgPath: "/assets/public/images/logos/logoExcel.png",
  },
  {
    name: "PowerBI",
    imgPath: "/assets/public/images/logos/iconePbi.png",
  },
  {
    name: "SAP",
    imgPath: "/assets/public/images/logos/logoSap.png",
  },
  {
    name: "Word",
    imgPath: "/assets/public/images/logos/logoWord.jpg",
  },
  {
    name: "AutoCad 2D e 3D",
    imgPath: "/assets/public/images/logos/iconeAuto.jpg",
  },
];

const techStackIcons = [
  {
    name: "React Developer",
    modelPath: "/assets/public/models/react_logo-transformed.glb",
    scale: 1,
    rotation: [0, 0, 0],
  },
  {
    name: "Python Developer",
    modelPath: "/assets/public/models/python-transformed.glb",
    scale: 0.8,
    rotation: [0, 0, 0],
  },
  {
    name: "Backend Developer",
    modelPath: "/assets/public/models/node-transformed.glb",
    scale: 5,
    rotation: [0, -Math.PI / 2, 0],
  },
  {
    name: "Interactive Developer",
    modelPath: "/assets/public/models/three.js-transformed.glb",
    scale: 0.05,
    rotation: [0, 0, 0],
  },
  {
    name: "Project Manager",
    modelPath: "/assets/public/models/git-svg-transformed.glb",
    scale: 0.05,
    rotation: [0, -Math.PI / 4, 0],
  },
];

const expCards = [
  {
    review:
      "Atuação Estratégica: Designado para missão como Analista de SAP, atuando diretamente com o corpo gerencial na interpretação de dados operacionais e suporte à tomada de decisão.Domínio Técnico (Em desenvolvimento): Participação no programa 'Olhando para o Futuro' para especialização em nível de Operador III, focando no controle de variáveis críticas do chocolate (têmpera, descristalização e estabilidade térmica).Eficiência e Custos (Projeto White Belt): Responsável por projeto de melhoria contínua focado na análise de rentabilidade de insumos. O estudo visa otimizar o uso de adições para reduzir o consumo excedente de massa Baton Leite, impactando diretamente na redução do custo fixo da unidade.Visão Analítica: Transição do perfil operacional para um olhar voltado à performance, utilizando a vivência em campo para alimentar análises de variações de uso e produtividade.",
    imgPath: '/assets/public/images/logos/nestle.png',
    logoPath: '/assets/public/images/logos/logonestle.jpg',
    title: "Nestlé/Garoto - Missão Analista de SAP / Olhando Para o Futuro: Operador III",
    date: "Abril 2024 - Presente",
    responsibilities: [
      "Inteligência de Dados e Dashboards (Power BI & Excel): Desenvolvimento e manutenção de indicadores (KPIs) de nível fabril. Criação de dashboards dinâmicos e relatórios automatizados para suporte à tomada de decisão de gestores e equipes técnicas, otimizando o fluxo de informações da unidade.",
      "Gestão de Performance Operacional: Monitoramento contínuo via sistemas DMO Performance e DMO Process. Realização de análises críticas de desempenho (diário, semanal e mensal) por setor e linha de produção, identificando gargalos e oportunidades de melhoria.",
      "Controle de Variação de Uso e Estoque: Responsável pela análise detalhada de variações de consumo de insumos. Gestão de saldos e movimentações para garantir a acuracidade entre o físico e o sistema.",
      "Projeto Estratégico (White-Belt): Liderança de iniciativa focada na otimização da composição de produtos (Ex: Crunch e Diplomata). Através do controle rigoroso da variação de uso de adições (Rice e Crocante Mel), foi possível reduzir o consumo excedente de massa Baton Leite, gerando impacto direto na rentabilidade e redução de custos de fabricação.",
      "Domínio Técnico em Ecossistema SAP: Operação avançada com foco em processos de manufatura e logística, utilizando as principais transações do sistema: WM (Gestão de Armazém): LX02, LT10, LT32. PP (Planejamento e Produção): CS03, COID, COR06, CORT, MB31, MB1A. MM (Gestão de Materiais): MM01, MM02, MM03.Análises sobre Variações de Uso do Setor/Linha: diário, semanal e mensal.",
      "Projeto White-Belt: Variação de Uso, dando Lucro nas adições como Rice e Crocante Mel dos produtos Crunch e Diplomata, onde utiliza menos adição e em contrapartida utiliza-se mais massa Baton Leite, dando um gasto imenso para a fábrica pois a massa é o material mais caro"
    ],
  },
  {
    review:
      "Minha jornada na Nestlé começou no coração da operação: a linha de embalagem. Foi onde tive meu primeiro contato com a dinâmica de uma produção de grande escala, o que despertou meu interesse pela excelência operacional. Em poucos meses, dominei o funcionamento dos equipamentos e a gestão documental do setor, assumindo a responsabilidade pelos lançamentos no sistema DMO. Essa experiência foi o alicerce necessário para desenvolver a disciplina e o rigor técnico que carrego hoje em minhas funções analíticas.",
    imgPath: '/assets/public/images/logos/nestle.png',
    logoPath: '/assets/public/images/logos/logonestle.jpg',
    title: "Nestlé/Garoto - Auxiliar-Embalagem",
    date: "Dezembro 2023 - Abril 2024",
    responsibilities: [
      "Operação de Linhas de Alta Velocidade: Garantia do fluxo contínuo de embalagem e envase, respeitando os padrões de segurança e produtividade.",
      "Limpeza na troca de produtos, visando sempre a segurança e bem estar.",
      "Sempre dando suporte ao Operador de linha.",
      "Interesse em conhecer o funcionamento das máquinas.",
    ],
  },
  {
    review:
      "Vendas e Consultoria Técnica: Responsável pelo atendimento presencial e via WhatsApp, realizando o cálculo técnico de materiais para construção (m² para pisos, cubagem de cimento e rendimento de argamassa), garantindo a compra precisa e a satisfação do cliente. Comunicação e Negociação: Desenvolvimento de habilidades avançadas de comunicação e atendimento ao público, focadas em entender a necessidade do cliente e oferecer a melhor solução para a obra. Logística e Conferência: Atuação na conferência e devolução de mercadorias, além da entrega de materiais no balcão, garantindo que o produto físico estivesse em total conformidade com o pedido.Gestão de Estoque (Aprendizado): Início da trajetória como Aprendiz, sendo responsável pela organização estratégica de corredores e manutenção do layout da loja para melhor experiência do consumidor.",
    imgPath: '/assets/public/images/logos/logoNilo.jpg',
    logoPath: '/assets/public/images/logos/nilo.jpg',
    title: "Depósito Nilo - Materiais p/ Construção : Aprendiz/Estoquista - Conferente - Vendedor",
    date: "Agosto 2019 - Novembro 2023",
    responsibilities: [
      "Atendimento Consultivo e Ciclo de Venda: Responsável pelo suporte integral ao cliente, desde a especificação técnica de materiais (cálculo de m² e insumos) até o fechamento do pedido e entrega final no balcão.",
      "isual Merchandising e Organização: Idealização e implementação de layouts estratégicos para exposição de produtos, visando facilitar a jornada de compra do cliente e a organização estética do ponto de venda.",
      "Gestão de Logística Reversa: Responsável pelo processo de devolução de mercadorias para clientes Pessoa Física e Jurídica (B2B/B2C), garantindo agilidade, conformidade e a manutenção do bom relacionamento com o parceiro.",
      "Excelência Operacional: Promoção reconhecida pela liderança após período como Aprendiz, demonstrando rápida curva de aprendizado, proatividade na manutenção da loja e facilidade em negociações."
    ],
  },
];

const expLogos = [
  {
    name: "logo1",
    imgPath: "/assets/public/images/logo1.png",
  },
  {
    name: "logo2",
    imgPath: "/assets/public/images/logo2.png",
  },
  {
    name: "logo3",
    imgPath: "/assets/public/images/logo3.png",
  },
];

const testimonials = [
  {
    name: "Formação Acadêmica: Tecnólogo",
    mentions: "@senaitaubate",
    review:
      "Análise e Desenvolvimento de Sistemas. - Em andamento",
    imgPath: "/assets/public/images/logos/senaifacul.png",
  },
  {
    name: "Formação Acadêmica: Técnico",
    mentions: "@etecmachadodeassis",
    review:
      "Mecânica Industrial. Concluído",
    imgPath: "/assets/public/images/logos/etec.logo.webp",
  },
  {
    name: "Curso: Microsoft PowerBi",
    mentions: "@senaisjc",
    review:
      "Hard Skill em Microsoft PowerBI. - 2025",
    imgPath: "/assets/public/images/logos/senai.logo.png",
  },
  {
    name: "Curso: Fundamentos do Python ",
    mentions: "@senaipindamonhangaba",
    review:
      "Soft Skill em Fundamentos do Python 1 (cisco). - 2025",
    imgPath: "/assets/public/images/logos/senai.logo.png",
  },
  {
    name: "Curso: I.A Generativa",
    mentions: "@senaitaubate",
    review:
      "Soft Skill em Fundamentos de Inteligência Artificial Generativa - Google Cloud. - 2026",
    imgPath: "/assets/public/images/logos/senai.logo.png",
  },
  {
    name: "Curso: Excel & Dashboard",
    mentions: "@laseridiomas&microcad",
    review:
      "Excel/Dashboard básico e intermediário. - 2016",
    imgPath: "/assets/public/images/logos/laser.jpg",
  },

   {
    name: "Curso: AutoCad 2D e 3D",
    mentions: "@etecmachadodeassis",
    review:
      "AutoCad 2D e 3D inicio ao intermediário. - 2020 - 2022",
    imgPath: "/assets/public/images/logos/etec.logo.webp",
  },
  
   {
    name: "Curso: Pacote Office e Internet",
    mentions: "@brasiltreina",
    review:
      "Pacote Office (Word, PowerPoint e Excel). - 2015",
    imgPath: "/assets/public/images/logos/laser.jpg",
  },
  
   {
    name: "Curso: Introdução à Programação",
    mentions: "@ebac",
    review:
      "Introdução à Programação - 2024",
    imgPath: "/assets/public/images/logos/ebac.png",
  },
     {
    name: "Curso: Profissão: Ti do Zero ao Pro",
    mentions: "@ebac",
    review:
      "Profissão: Ti do Zero ao Pro - 2024",
    imgPath: "/assets/public/images/logos/ebac.png",
  },
     {
    name: "Curso: Plano de Carreira",
    mentions: "@ebac",
    review:
      "Plano de Carreira - 2025",
    imgPath: "/assets/public/images/logos/ebac.png",
  },
     {
    name: "Curso: Inteligência Artificial",
    mentions: "@ebac",
    review:
      "I.A - 2025",
    imgPath: "/assets/public/images/logos/ebac.png",
  },
    {
    name: "Curso: Extending cloud solutions with SAP",
    mentions: "@sapmylearning",
    review:
      "Extending cloud solutions with SAP Cloud Applications Studio - 2026",
    imgPath: "/assets/public/images/logos/logosap.png",
  },
    {
    name: "Curso: Extending SAP Sales and Service Cloud ",
    mentions: "@sapmylearning",
    review:
      "Extending SAP Sales and Service Cloud with SAP Cloud Applications Studio - 2026",
    imgPath: "/assets/public/images/logos/logosap.png",
  },
    {
    name: "Curso: Inglês ",
    mentions: "@easyenglish_dani",
    review:
      "Inglês básico - 2025 - 2026",
    imgPath: "/assets/public/images/logos/easy.logo.jpg",
  },
    {
    name: "Curso: Espanhol ",
    mentions: "@easyenglish_dani",
    review:
      "Espanhol básico - 2026",
    imgPath: "/assets/public/images/logos/easy.logo.jpg",
    
  },
   {
    name: "Curso: Introducing SAP ABAP ",
    mentions: "@esapmylearning",
    review:
      "Introducing SAP ABAP Platform Fundamentals - Record of Achievement - 2026",
    imgPath: "/assets/public/images/logos/logosap.png",
    
  },
  {
    name: " SAP ABAP ",
    mentions: "@esapmylearning",
    review:
      "Badge",
    imgPath: "/assets/public/images/logos/badgeSAP.png",
    
  },
  {
    name: " SAP CLOUD Solutions ",
    mentions: "@esapmylearning",
    review:
      "Badge",
    imgPath: "/assets/public/images/logos/badgeSAP3.png",
    
  },
  {
    name: " Fundamentos Python 1 ",
    mentions: "@cisco",
    review:
      "Badge",
    imgPath: "/assets/public/images/logos/badgePy.png",
    
  },
   {
    name: " Linux ",
    mentions: "@cisco",
    review:
      "Badge",
    imgPath: "/assets/public/images/logos/badgeLinux.png",
    
  },

];

const socialImgs = [
  {
    name: "insta",
    url: "https://www.instagram.com/",
    imgPath: "/images/insta.png",
  },
  {
    name: "fb",
    url: "https://www.facebook.com/",
    imgPath: "/images/fb.png",
  },
  {
    name: "x",
    url: "https://www.x.com/",
    imgPath: "/images/x.png",
  },
  {
    name: "linkedin",
    url: "https://www.linkedin.com/",
    imgPath: "/images/linkedin.png",
  },
];

export {
  words,
  abilities,
  logoIconsList,
  counterItems,
  expCards,
  expLogos,
  testimonials,
  socialImgs,
  techStackIcons,
  techStackImgs,
  navLinks,
};