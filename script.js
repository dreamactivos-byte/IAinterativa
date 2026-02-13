// Base de dados do portfólio
const portfolioInfo = {
    identificacao: {
        nome: "Mauro Silva",
        cargo: "Desenvolvedor Web",
        descricao: "Desenvolvedor web focado em front-end e aplicações interativas, com interesse em criar experiências digitais envolventes.",
        email: "seuemail@exemplo.com",
        linkedin: "link do linkedin",
        github: "link do github"
    },
    experiencia: [
        {
            cargo: "Desenvolvedor Front-end",
            empresa: "Dream Activos",
            periodo: "2025-actual",
            descricao: "Desenvolvimento de interfaces responsivas e interativas usando HTML, CSS, JavaScript e React,frameworks modernos."
        },
        {
            cargo: "Desenvolvimento Web",
            empresa: "Dream Activos",
            periodo: "2024 - 2025",
            descricao: "Apoio no desenvolvimento de sites, manutenção de projetos e otimização de código front-end."
        }
    ],
    habilidades: [
        "HTML", "CSS", "JavaScript", "React", "Node.js", "Git", "Figma", "Design ResponsivoHTML, CSS, JavaScript, React, Node.js, Git, Figma, Design Responsivo, Acessibilidade (WCAG), Boas Práticas de UX/UI, Metodologias Ágeis (Scrum/Kanban), Otimização de Performance, Testes de Código (Unitários e Funcionais)com mas de 8 anos de experiência e desenvolvimento wrb"
    ],
    projetos: [
        {
            nome: "Codedream",
            descricao: "codidream é a plataforma de codificação que transforma sonhos em sites reais. Codifique em qualquer idioma — HTML, CSS e JS adaptados à sua língua — e veja seu código automaticamente traduzido para inglês. Todos os projetos são hospedados instantaneamente, sem complicações. Codidream é produtividade, liberdade e inovação para desenvolvedores criativos.",
            tecnologias: ["tecnologias de desenvolvimento web , baico"],
            video: "cola aqui a URL do vídeo",
            linkExplicacao: "link da URL explicado no v"
        },
        {
            nome: "Tagsling",
            descricao: "Tagsling é o navegador inteligente que revoluciona a experiência de desenvolvedores. Renderize sites criados no Codidream em qualquer idioma instantaneamente, sem complicações. Prático, rápido e eficiente, Tagsling transforma a navegação em produtividade máxima, simplificando a vida dos profissionais.",
            tecnologias: ["Ferramentas web , front-end"],
            video: "cola aqui a URL do vídeo",
            linkExplicacao: "Dreamnavegator.netlify.app"
        },
        {
            nome: "ATschky",
            descricao: ".Gerencie suas vagas e candidatos de forma rápida e prática com o ATSchky! Publique vagas, acompanhe candidaturas, filtre talentos e mantenha toda a comunicação centralizada. Otimize seu recrutamento e encontre os melhores profissionais sem complicação.",
            tecnologias: ["HTML", "CSS", "JS", "API"],
            video: "cola aqui a URL do vídeo",
            linkExplicacao: "atschecry.netlify.app"
        },
        {
            nome: "WebExpert",
            descricao: "WebExpert é um modelo de linguagem avançado focado em desenvolvimento web, permitindo que especialistas conectem suas próprias chaves de API e comparem múltiplos modelos de linguagem simultaneamente. Com um sistema de input de dúvidas e seleção de modelos, os profissionais podem testar, analisar e escolher a resposta mais precisa para cada problema. WebExpert otimiza a criação de códigos, acelera a resolução de problemas complexos e promove decisões inteligentes e confiáveis em qualquer projeto web.",
            tecnologias: ["React", "Firebase"],
            video: "cola aqui a URL do vídeo",
            linkExplicacao: "https://codepen.io/Dream-Activos/pen/vEKjXxY",
        },
        {
            nome: "DreamIA",
            descricao: "DreamIA é a inteligência artificial que transforma até um milhão de tarefas em soluções precisas em minutos. Conectada a múltiplos modelos de linguagem, responde dúvidas em qualquer idioma e contexto, selecionando automaticamente o modelo mais eficiente. Velocidade, precisão e produtividade máxima em uma única IA.",
            tecnologias: ["HTML", "CSS", "JS"],
            video: "cola aqui a URL do vídeo",
            linkExplicacao: "Dreamia45.netlify.app"
        },
        {
            nome: "Vagachek++",
            descricao: "Vachek+ é uma ferramenta de análise inteligente de candidatos voltada para recrutadores. Integrada a sistemas ATS (Applicant Tracking System), a plataforma permite que os recrutadores verifiquem automaticamente os links dos perfis dos candidatos em redes sociais. Após a análise ATS de uma vaga, o Vachek+ compara o conteúdo dos perfis com os dados do currículo e identifica se as informações são compatíveis. Com base nessa comparação, ele gera um ranking dos candidatos, destacando os mais alinhados às exigências da vaga, facilitando decisões mais rápidas e precisas no processo de seleção.",
            tecnologias: ["React", "Node.js", "MongoDB"],
            video: "cola aqui a URL do vídeo",
            linkExplicacao: "check50.netlify.app"
        },
        {
            nome: "New55",
            descricao: "new55.netlify.app é uma plataforma online moderna desenvolvida para oferecer uma navegação rápida, leve e intuitiva. Criado com tecnologias web atuais, o site apresenta um design responsivo que se adapta facilmente a diferentes dispositivos, garantindo uma boa experiência tanto no telemóvel quanto no computador. O objetivo da plataforma é disponibilizar conteúdos e funcionalidades de forma organizada, simples e eficiente, proporcionando aos usuários um acesso rápido e prático às ferramentas e informações disponíveis.",
            tecnologias: ["HTML", "CSS", "JS"],
            video: "cola aqui a URL do vídeo",
            linkExplicacao: "new55.netlif.app"
        },
  {

    nome: "Dreamhostig",

    descricao: "Dreamhostig Seu site no ar. Hospede, gerencie e acelere seu site com o app moderno e seguro Dreamhostig. Instalação fácil, painel intuitivo, SSL grátis e suporte 24/7. Transforme suas ideias em presença online agora!",

    tecnologias: ["React", "API", "CSS"],

    video: "cola aqui a URL do vídeo",

    linkExplicacao: "Dreamhostig.netlify.app"

}
      
      
    ]
};

// Mostrar/esconder projetos
const toggleBtn = document.getElementById("toggleProjectsBtn");
const projectsSection = document.getElementById("projectsSection");
toggleBtn.addEventListener("click", () => {
    projectsSection.style.display = projectsSection.style.display === "none" ? "block" : "none";
});

// IA Ultra Avançada
const askBtn = document.getElementById("askBtn");
const userInput = document.getElementById("userQuestion");
const responseDiv = document.getElementById("iaResponse");

askBtn.addEventListener("click", () => {
    const question = userInput.value.toLowerCase().trim();
    let answer = "Desculpe, não entendi a pergunta. Tente perguntar sobre minhas experiências, habilidades ou projetos.";

    // === Sobre mim ===
    if (/sobre|quem é você/.test(question)) {
        answer = `${portfolioInfo.identificacao.nome} - ${portfolioInfo.identificacao.cargo}. ${portfolioInfo.identificacao.descricao}\nEmail: ${portfolioInfo.identificacao.email}\nLinkedIn: ${portfolioInfo.identificacao.linkedin}\nGitHub: ${portfolioInfo.identificacao.github}`;
    }

    // === Experiência ===
    else if (/experiência|trabalho|cargo|empresa/.test(question)) {
        answer = portfolioInfo.experiencia.map(exp =>
            `${exp.cargo} em ${exp.empresa} (${exp.periodo}): ${exp.descricao}`
        ).join("\n\n");
    }

    // === Habilidades ===
    else if (/habilidade|tecnologia|linguagem|skills|framework|ferramenta/.test(question)) {
        answer = `Minhas habilidades incluem: ${portfolioInfo.habilidades.join(", ")}.`;
    }

    // === Projetos ===
    else if (/projeto/.test(question)) {
        // Detectar se o usuário mencionou um número de projeto
        const projNumberMatch = question.match(/projeto\s*(\d+)/);
        if (projNumberMatch) {
            const projIndex = parseInt(projNumberMatch[1]) - 1;
            if (portfolioInfo.projetos[projIndex]) {
                const proj = portfolioInfo.projetos[projIndex];
                answer = `${proj.nome}: ${proj.descricao}\nTecnologias: ${proj.tecnologias.join(", ")}\nVídeo: ${proj.video}\nLink explicado: ${proj.linkExplicacao}`;
            } else {
                answer = "Não encontrei esse projeto na minha base de dados.";
            }
        } else if (/último/.test(question)) {
            const proj = portfolioInfo.projetos[portfolioInfo.projetos.length - 1];
            answer = `${proj.nome}: ${proj.descricao}\nTecnologias: ${proj.tecnologias.join(", ")}\nVídeo: ${proj.video}\nLink explicado: ${proj.linkExplicacao}`;
        } else {
            // Pergunta genérica sobre todos os projetos
            answer = portfolioInfo.projetos.map(proj =>
                `${proj.nome}: ${proj.descricao}\nTecnologias: ${proj.tecnologias.join(", ")}\nVídeo: ${proj.video}\nLink explicado: ${proj.linkExplicacao}`
            ).join("\n\n");
        }
    }

    responseDiv.textContent = answer;
    userInput.value = "";
});