(() => {
  "use strict";

  const catalogo = document.querySelector(".catalogo-procedimentos");

  if (!catalogo) return;

  const lista = document.getElementById("lista-procedimentos");
  const filtros = catalogo.querySelectorAll(".catalogo-filtro");
  const busca = document.getElementById("buscar-procedimento");
  const vazio = document.getElementById("catalogo-vazio");

  if (!lista || !busca || !vazio) return;

  const whatsapp = "553187996633";

  const pastaImagens = "assets/imagens/";

  const categorias = {
    "day-spa": "Day Spa",
    "relaxamento": "Relaxamento",
    "banhos": "Banhos terapêuticos",
    "casal": "Casal",
    "gestantes": "Gestantes e infantis",
    "estetica": "Estética integrativa",
    "saude": "Saúde integrada",
    "pacotes": "Pacotes"
  };


 
// CATÁLOGO DE PROCEDIMENTOS


  const procedimentos = [

    
// DAY SPA
    

    {
      categoria: "day-spa",
      nome: "Day Spa + Vitalidade",
      duracao: "8 horas",
      valor: "R$ 1.502,00",
      imagem: "dayspa+vitalidade.jpg",
      link: "https://lakespaselect.com/experiencia-vinho-and-relax-pre-carnaval",
      descricao: "Nossa experiência mais completa de cuidado e bem-estar. Inclui escalda-pés, esfoliação e hidratação corporal, massagem com pedras quentes, banho de imersão com cromoterapia, massagem craniana, drenagem facial e corporal, argiloterapia facial e pausas para alimentação."
    },

    {
      categoria: "day-spa",
      nome: "Day Relax",
      duracao: "1 dia",
      valor: "A partir de R$ 1.365,00",
      imagem: "day-relax-procedimento.jpg",
      link: "https://lakespaselect.com/momento-deguste",
      descricao: "Uma experiência com hospedagem no hotel eSuites, café da manhã, escalda-pés, massagem craniana, massagem relaxante, banho de imersão com cromoterapia e argiloterapia facial. Sujeito à disponibilidade de hospedagem."
    },

    {
      categoria: "day-spa",
      nome: "Day Spa + Autocuidado",
      duracao: "6 horas",
      valor: "R$ 1.144,00",
      imagem: "DaySpa+Autocuidado-6h.jpg",
      link: "https://lakespaselect.com/experiencia-refugio-express",
      descricao: "Uma jornada de autocuidado com escalda-pés, esfoliação e hidratação corporal, massagem com pedras quentes, banho de imersão, massagem craniana, limpeza de pele, drenagem facial e pausa para alimentação."
    },

    {
      categoria: "day-spa",
      nome: "Day Spa + Relaxamento",
      duracao: "4 horas",
      valor: "R$ 903,00",
      imagem: "DaySpa+Relaxamento-4h.jpg",
      link: "https://lakespaselect.com/experiencia-weekend-connection-premium",
      descricao: "Quatro horas dedicadas ao seu bem-estar, com escalda-pés, massagem relaxante corporal, banho de imersão, massagem craniana e argiloterapia facial."
    },

// RELAXAMENTO

    {
      categoria: "relaxamento",
      nome: "Massagem Relaxante com Banho de Imersão",
      duracao: "1h20min",
      valor: "R$ 393,00",
      imagem: "massagem-com-banho.jpg",
      link: "https://lakespaselect.com/experiencia-ritual-de-equilibrio-and-luz",
      descricao: "Uma combinação de massagem relaxante e banho de imersão preparado com sais, espuma e óleos essenciais, proporcionando uma experiência sensorial de cuidado."
    },

    {
      categoria: "relaxamento",
      nome: "Lake Massagem",
      duracao: "1h20min",
      valor: "R$ 368,00",
      imagem: "lake-massagem.png",
      link:"https://lakespaselect.com/experiencia-janeiro-reset-total",
      descricao: "Uma experiência que começa com escalda-pés, seguida de massagem relaxante em todo o corpo, associada a técnicas de alongamento."
    },

    {
      categoria: "relaxamento",
      nome: "Massagem Craniana",
      duracao: "45 minutos",
      valor: "R$ 231,00",
      imagem: "massagem-craniana-procedimento.jpg",
      link:"https://lakespaselect.com/massagem-craniana",
      descricao: "Massagem com foco no couro cabeludo, face, pescoço e ombros, dedicada ao relaxamento e ao alívio das tensões acumuladas."
    },

    {
      categoria: "relaxamento",
      nome: "Massagem Relaxante com Pedras Quentes",
      duracao: "1 hora",
      valor: "R$ 289,00",
      imagem: "massagem-com-pedras-procedimento.jpg",
      link:"https://lakespaselect.com/massagem-relaxante-com-pedras-quentes",
      descricao: "Uma combinação de técnicas de massagem corporal com o calor das pedras, favorecendo o relaxamento muscular e proporcionando uma agradável sensação de conforto."
    },

    {
      categoria: "relaxamento",
      nome: "Massagem Relaxante",
      duracao: "50 minutos",
      valor: "R$ 252,00",
      imagem: "massagem-relaxante.jpg",
      link:"https://lakespaselect.com/massagem-relaxante",
      descricao: "Movimentos suaves e técnicas de massagem corporal voltados ao relaxamento e ao alívio das tensões do dia a dia."
    },

    {
      categoria: "relaxamento",
      nome: "Deep Tissue",
      duracao: "1 hora",
      valor: "R$ 278,00",
      imagem: "Deep-Tissue.jpg",
      link:"https://lakespaselect.com/deep-tissue",
      descricao: "Massagem de intensidade mais profunda, direcionada às tensões musculares. Especialmente indicada para quem busca um trabalho muscular mais intenso, conforme avaliação profissional."
    },

    {
      categoria: "relaxamento",
      nome: "Escalda-pés",
      duracao: "30 minutos",
      valor: "R$ 185,00",
      imagem: "escalda-pes.jpg",
      link:"https://lakespaselect.com/escalda-pes",
      descricao: "Imersão dos pés em água aquecida, com sais, ervas e aromaterapia, finalizada com uma relaxante massagem podal."
    },

    {
      categoria: "relaxamento",
      nome: "Cromoterapia",
      duracao: "30 minutos",
      valor: "R$ 139,00",
      imagem: "Cromoterapia.jpg",
      link:"https://lakespaselect.com/cromoterapia",
      descricao: "Uma experiência complementar que utiliza luzes coloridas e cristais em um ambiente preparado para proporcionar tranquilidade e relaxamento."
    },

    {
      categoria: "relaxamento",
      nome: "Massagem Deguste",
      duracao: "30 minutos",
      valor: "R$ 185,00",
      imagem: "massagem-desguste.jpg",
      link:"https://lakespaselect.com/massagem-deguste",
      descricao: "Uma pausa de cuidado com foco nas costas, ombros e pescoço, ideal para quem dispõe de pouco tempo."
    },

    {
      categoria: "relaxamento",
      nome: "Massagem Vitalidade",
      duracao: "1h40min",
      valor: "R$ 520,00",
      imagem: "Massagem-da-Vitalidade.jpg",
      link:"https://lakespaselect.com/massagem-da-vitalidade",
      descricao: "Protocolo desenvolvido por Grasiela Dias que combina massagem relaxante, eletroterapia e técnicas personalizadas conforme as necessidades de cada cliente."
    },

    {
      categoria: "relaxamento",
      nome: "Aplicação de Tape",
      duracao: "A partir de 30 minutos",
      valor: "R$ 74,00",
      imagem: "Tape.jpg",
      link:"https://lakespaselect.com/aplicacao-de-tape",
      descricao: "Aplicação personalizada de bandagens elásticas para oferecer suporte muscular e articular, conforme avaliação profissional."
    },

 // BANHOS TERAPÊUTICOS
   
    {
      categoria: "banhos",
      nome: "Vinhoterapia",
      duracao: "2 horas",
      valor: "R$ 578,00",
      imagem: "Vinhoterapia.jpg",
      link:"https://lakespaselect.com/vinhoterapia-",
      descricao: "Um ritual com esfoliação corporal, hidratação com óleo vegetal, massagem relaxante e banho de imersão com cromoterapia, acompanhado de vinho, uvas e chocolate."
    },

    {
      categoria: "banhos",
      nome: "Banho Cleópatra",
      duracao: "2 horas",
      valor: "R$ 567,00",
      imagem: "banho-cleopatra.jpg",
      link:"https://lakespaselect.com/banho-cleopatra",
      descricao: "Inspirado nos rituais de beleza de Cleópatra, combina esfoliação, hidratação corporal, massagem relaxante e banho de imersão com leite e pétalas de rosas."
    },

    {
      categoria: "banhos",
      nome: "Banhos Naturais",
      duracao: "30 minutos",
      valor: "R$ 174,00",
      imagem: "banhos-naturais.jpg",
      link:"https://lakespaselect.com/banhos-naturais",
      descricao: "Banho de imersão com água aquecida, essências e cromoterapia, ideal para complementar sua experiência de relaxamento."
    },

// EXPERIÊNCIAS PARA CASAL
   
    {
      categoria: "casal",
      nome: "Day Spa + Vitalidade Casal",
      duracao: "8 horas",
      valor: "R$ 2.760,00",
      imagem: "daysp+vitalidade-casal.jpg",
      descricao: "Nossa experiência mais completa para compartilhar momentos de relaxamento, massagens, banho de imersão, cuidados corporais e faciais e pausas para alimentação."
    },

    {
      categoria: "casal",
      nome: "Day Spa + Autocuidado Casal",
      duracao: "6 horas",
      valor: "R$ 2.078,00",
      imagem: "dayspa+autocuidado-casal.jpg",
      descricao: "Uma jornada de autocuidado a dois com escalda-pés, esfoliação, hidratação, massagem com pedras quentes, banho de imersão, massagem craniana e cuidados faciais."
    },

    {
      categoria: "casal",
      nome: "Day Spa + Relaxamento Casal",
      duracao: "4 horas",
      valor: "A partir de R$ 1.520,00",
      imagem: "Day-Spa-Casal.jpg",
      descricao: "Uma experiência a dois com escalda-pés, massagem relaxante corporal, banho de imersão, massagem craniana e argiloterapia facial. Aos sábados, domingos e feriados: R$ 1.740,00, mediante disponibilidade."
    },

    {
      categoria: "casal",
      nome: "Day Relax Casal",
      duracao: "1 dia",
      valor: "A partir de R$ 2.048,00",
      imagem: "Day-Relax-Casal2.jpg",
      link:"https://lakespaselect.com/day-relax-casal-",
      descricao: "Uma experiência de hospedagem e bem-estar a dois, com café da manhã, massagens, escalda-pés, banho de imersão e argiloterapia facial. Consulte a tarifa para a data desejada."
    },

    {
      categoria: "casal",
      nome: "Massagem com Pedras Quentes Casal",
      duracao: "1 hora",
      valor: "R$ 566,00",
      imagem: "Massagem-Relaxante-com-Pedras-Quentes-Casal.jpg",
      link:"https://lakespaselect.com/massagem-relaxante-com-pedras-quente",
      descricao: "Compartilhem uma experiência de relaxamento corporal, complementada pelo calor das pedras quentes."
    },

    {
      categoria: "casal",
      nome: "Massagem Relaxante Casal",
      duracao: "50 minutos",
      valor: "R$ 495,00",
      imagem: "Massagem-Relaxante·Casal.jpg",
      descricao: "Um momento de conexão e tranquilidade, com massagens relaxantes em uma experiência preparada especialmente para duas pessoas."
    },

    {
      categoria: "casal",
      nome: "Lake Massagem Casal",
      duracao: "1h20min",
      valor: "R$ 682,00",
      imagem: "Lake-Massagem·Casal.jpg",
      link:"https://lakespaselect.com/lake-massagem-casal",
      descricao: "Escalda-pés seguido de massagem relaxante corporal, com movimentos suaves e técnicas de alongamento, em uma experiência compartilhada."
    },

    {
      categoria: "casal",
      nome: "Vinhoterapia Casal",
      duracao: "2 horas",
      valor: "R$ 1.132,00",
      imagem: "vinhoterapia-casal.jpg",
      link:"https://lakespaselect.com/vinhoterapia-casal",
      descricao: "Uma experiência sensorial a dois com esfoliação, hidratação, massagem relaxante e banho de imersão com blend de vinho, acompanhado de vinho, uvas e chocolate."
    },

    {
      categoria: "casal",
      nome: "Massagem Relaxante com Banho de Imersão Casal",
      duracao: "1h20min",
      valor: "R$ 735,00",
      imagem: "Massagem-Relaxante-com-Banho-deImersão·Casal.jpg",
      descricao: "Desfrutem de 50 minutos de massagem relaxante, seguidos de um banho de imersão com espuma, óleos essenciais e cromoterapia."
    },

    // GESTANTES E INFANTIS

    {
      categoria: "gestantes",
      nome: "Ritual Príncipe & Princesa",
      duracao: "1 hora",
      valor: "R$ 289,00",
      link:"https://lakespaselect.com/ritual-principe-and-princesa",
      imagem: "Ritual-Príncipe-&-Princesa.jpg",
      descricao: "Uma experiência para crianças de 2 a 14 anos, com massagem suave e banho de imersão com espuma e luzes."
    },

    {
      categoria: "gestantes",
      nome: "Massagem Infantil",
      duracao: "30 minutos",
      valor: "R$ 174,00",
      imagem: "Massagem-Infantil.jpg",
      link:"https://lakespaselect.com/massagem-infantil",
      descricao: "Uma massagem suave e delicada, preparada especialmente para proporcionar conforto e relaxamento às crianças."
    },

    {
      categoria: "gestantes",
      nome: "Massagem Futura Mamãe",
      duracao: "1 hora",
      valor: "R$ 289,00",
      imagem: "futura-mamae.jpg",
      link:"https://lakespaselect.com/massagem-futura-mamae",
      descricao: "Protocolo com movimentos suaves e técnicas adaptadas à gestação. Consulte nossa equipe sobre o período gestacional indicado e as condições para atendimento."
    },

    // ESTÉTICA INTEGRATIVA

    {
      categoria: "estetica",
      nome: "Drenagem Linfática Corporal",
      duracao: "1 hora",
      valor: "R$ 255,00",
      imagem: "Drenagem-Linfática-Corporal.jpg",
      link:"https://lakespaselect.com/drenagem-linfatica-corporal",
      descricao: "Técnica de massagem suave que estimula o fluxo linfático e pode auxiliar na redução de determinados tipos de inchaço."
    },

    {
      categoria: "estetica",
      nome: "Massagem Modeladora",
      duracao: "1 hora",
      valor: "R$ 255,00",
      imagem: "massagem-modeladora.jpg",
      link:"https://lakespaselect.com/massagem-modeladora",
      descricao: "Técnica de massagem corporal com movimentos intensos, direcionada aos cuidados estéticos e ao contorno corporal."
    },

    {
      categoria: "estetica",
      nome: "Ozonioterapia",
      duracao: "1 hora",
      valor: "R$ 289,00",
      imagem: "ozonioterapia.png",
      link:"https://lakespaselect.com/ozonioterapia",
      descricao: "Procedimento realizado mediante avaliação profissional. Consulte nossa equipe sobre indicações, limitações e contraindicações."
    },

    {
      categoria: "estetica",
      nome: "Limpeza de Pele",
      duracao: "1h30min a 2h",
      valor: "R$ 289,00",
      imagem: "Limpeza-de-Pele.jpg",
      link:"https://lakespaselect.com/limpeza-de-pele",
      descricao: "Protocolo com higienização, esfoliação, extração de impurezas, tonificação e hidratação, adaptado às características da pele."
    },

    {
      categoria: "estetica",
      nome: "Argiloterapia Facial",
      duracao: "50 minutos",
      valor: "R$ 255,00",
      imagem: "Argiloterapia-Facial.jpg",
      link:"https://lakespaselect.com/argiloterapia-facial",
      descricao: "Cuidado facial sem extração, com argilas e ativos selecionados conforme as necessidades individuais da pele."
    },

    {
      categoria: "estetica",
      nome: "Esfoliação + Hidratação Corporal",
      duracao: "1 hora",
      valor: "R$ 289,00",
      imagem: "Esfoliação+Hidratação-Corporal.jpg",
      link:"https://lakespaselect.com/esfoliacao-hidratacao-corporal-",
      descricao: "Uma combinação de esfoliação para remoção de células mortas e hidratação corporal, proporcionando uma sensação de maciez e renovação."
    },

    {
      categoria: "estetica",
      nome: "Lipocavitação + Modeladora Localizada",
      duracao: "1 hora",
      valor: "R$ 289,00",
      imagem: "modeladora-localizada.jpg",
      link:"https://lakespaselect.com/lipocavitacao-modeladora-localizada",
      descricao: "Protocolo estético que combina tecnologia de ultrassom e massagem modeladora localizada, mediante avaliação individual."
    },

    {
      categoria: "estetica",
      nome: "Radiofrequência",
      duracao: "1h30min",
      valor: "R$ 324,00",
      imagem: "radiofrequencia.jpg",
      link:"https://lakespaselect.com/radiofrequencia",
      descricao: "Protocolo que associa radiofrequência e drenagem linfática, direcionado aos cuidados com a textura e firmeza da pele."
    },

    // SAÚDE INTEGRADA
  
    {
      categoria: "saude",
      nome: "Programa de Saúde Integrada",
      duracao: "3 a 15 dias",
      valor: "Diária a partir de R$ 1.260,00",
      imagem: "saude-integarada-procedimento.jpg",
      link:"https://lakespaselect.com/saude-integrada",
      descricao: "Programa personalizado com hospedagem, alimentação balanceada, acompanhamento nutricional, exercícios orientados, apoio psicológico, massagens, terapias integrativas e cuidados estéticos."
    },

    // PACOTES E GRUPOS

    {
      categoria: "pacotes",
      nome: "Lake Vitality",
      duracao: "6 meses de validade",
      valor: "R$ 1.500,00",
      imagem: "lake-vitality.jpg",
      descricao: "Uma jornada contínua de autocuidado com 8 Lake Coins para utilização nos procedimentos participantes, além de condições exclusivas para membros."
    }

  ];

  // CONFIGURAÇÕES DOS FILTROS

  let categoriaAtual = "todos";

  // Permite pesquisar palavras com ou sem acentos

  function normalizar(texto) {
    return texto
      .normalize("NFD")
      .replace(/[\u0300-\u036f]/g, "")
      .toLowerCase();
  }

  // Proteção dos textos inseridos no HTML

  function escaparHTML(texto) {
    return String(texto).replace(/[&<>"']/g, caractere => ({
      "&": "&amp;",
      "<": "&lt;",
      ">": "&gt;",
      '"': "&quot;",
      "'": "&#39;"
    })[caractere]);
  }

  // CRIAÇÃO DOS CARDS

  function criarCard(procedimento) {

    const mensagem = encodeURIComponent(
      `Olá! Gostaria de saber mais sobre o procedimento ${procedimento.nome} do Lake Spa.`
    );

    const linkWhatsApp =
      `https://wa.me/${whatsapp}?text=${mensagem}`;

    return `

      <article class="catalogo-card">

        <div class="catalogo-foto">

          <img
            src="${pastaImagens}${escaparHTML(procedimento.imagem)}"
            alt="${escaparHTML(procedimento.nome)}"
            loading="lazy">

        </div>

        <div class="catalogo-conteudo">

          <span class="catalogo-categoria">
            ${escaparHTML(categorias[procedimento.categoria])}
          </span>

          <h3>
            ${escaparHTML(procedimento.nome)}
          </h3>

          <p class="catalogo-descricao">
            ${escaparHTML(procedimento.descricao)}
          </p>

          <div class="catalogo-informacoes">

            <span class="catalogo-duracao">
              ${escaparHTML(procedimento.duracao)}
            </span>

            <strong class="catalogo-valor">
              ${escaparHTML(procedimento.valor)}
            </strong>

          </div>

<a
  class="button button-blue massage-cta"
  href="${escaparHTML(procedimento.link || linkWhatsApp)}"
  target="_blank"
  rel="noopener noreferrer">

  Agendar experiência
  <span aria-hidden="true">↗</span>

</a>

        </div>

      </article>

    `;

  }

  // EXIBIÇÃO DOS PROCEDIMENTOS

  function exibirProcedimentos() {

    const termo = normalizar(busca.value.trim());

    const resultados = procedimentos.filter(procedimento => {

      const categoriaCorreta =
        categoriaAtual === "todos" ||
        procedimento.categoria === categoriaAtual;

      const texto = normalizar(
        procedimento.nome + " " +
        procedimento.descricao + " " +
        categorias[procedimento.categoria]
      );

      const textoCorreto = texto.includes(termo);

      return categoriaCorreta && textoCorreto;

    });

    lista.innerHTML = resultados
      .map(criarCard)
      .join("");

    vazio.hidden = resultados.length !== 0;


    // Oculta imagens ainda não adicionadas à pasta

    lista.querySelectorAll("img").forEach(imagem => {

      const ocultarImagem = () => {
        imagem.hidden = true;
        imagem.style.display = "none";
      };

      imagem.addEventListener("error", ocultarImagem, {
        once: true
      });

      if (imagem.complete && imagem.naturalWidth === 0) {
        ocultarImagem();
      }

    });

  }

  // CLIQUE NAS CATEGORIAS

  filtros.forEach(filtro => {

    filtro.addEventListener("click", () => {

      categoriaAtual = filtro.dataset.categoria;

      filtros.forEach(item => {

        item.classList.remove("ativo");

        item.setAttribute(
          "aria-pressed",
          "false"
        );

      });

      filtro.classList.add("ativo");

      filtro.setAttribute(
        "aria-pressed",
        "true"
      );

      // Limpa a pesquisa ao trocar de categoria

      busca.value = "";

      exibirProcedimentos();

    });

  });

  // CAMPO DE BUSCA

  busca.addEventListener("input", () => {

    exibirProcedimentos();

  });

  // CARREGAMENTO INICIAL

  exibirProcedimentos();

})();