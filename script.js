$(document).ready(function() {
    
    // ===== DADOS DOS CURSOS =====
    const cursos = [
        {
            id: 1,
            titulo: "Desenvolvimento Web",
            descricao: "Aprenda HTML, CSS, JavaScript e crie websites modernos.",
            imagem: "https://images.unsplash.com/photo-1517694712202-14dd9538aa97?w=400&h=300&fit=crop"
        },
        {
            id: 2,
            titulo: "Banco de Dados",
            descricao: "Domine SQL, design de banco de dados e otimização.",
            imagem: "img/Banco.jpg"
        },
        {
            id: 3,
            titulo: "C#",
            descricao: "Programe aplicações com C# e .NET Framework.",
            imagem: "img/c.jpg"
        },
        {
            id: 4,
            titulo: "Java",
            descricao: "Develop robust applications using Java.",
            imagem: "img/java.png"
        },
        {
            id: 5,
            titulo: "Internet das Coisas",
            descricao: "Explore IoT com Arduino e Raspberry Pi.",
            imagem: "img/IOT.jpg"
        },
        {
            id: 6,
            titulo: "Inteligência Artificial",
            descricao: "Aprenda Machine Learning e Deep Learning.",
            imagem: "img/IA.jpg"
        }
    ];

    // ===== DADOS DOS PROFESSORES =====
    const professores = [
        {
            nome: "Prof. Carlos Silva",
            especializacao: "Desenvolvimento Web",
            foto: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150&h=150&fit=crop"
        },
        {
            nome: "Prof. Ana Costa",
            especializacao: "Inteligência Artificial",
            foto: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=150&h=150&fit=crop"
        },
        {
            nome: "Prof. João Santos",
            especializacao: "Banco de Dados",
            foto: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=150&h=150&fit=crop"
        },
        {
            nome: "Prof. Maria Oliveira",
            especializacao: "IoT",
            foto: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150&h=150&fit=crop"
        }
    ];

    // ===== RENDERIZAR CARDS DE CURSOS =====
    function renderCursos(cursosParaRender = cursos) {
        $("#cursosContainer").html("");
        
        cursosParaRender.forEach(curso => {
            const card = `
                <div class="col-lg-4 col-md-6 col-sm-12 mb-4 curso-item" data-curso="${curso.titulo.toLowerCase()}">
                    <div class="card curso-card">
                        <img src="${curso.imagem}" class="card-img-top" alt="${curso.titulo}">
                        <div class="card-body">
                            <h5 class="card-title">${curso.titulo}</h5>
                            <p class="card-text">${curso.descricao}</p>
                            <button class="btn btn-saiba-mais" onclick="scrollTo('#destaques')">Saiba Mais</button>
                        </div>
                    </div>
                </div>
            `;
            $("#cursosContainer").append(card);
        });
        
        atualizarItemCount();
    }

    // ===== RENDERIZAR CARROSSEL DE PROFESSORES =====
    function renderCarrossel() {
        let carouselHTML = "";
        
        professores.forEach((prof, index) => {
            const activeClass = index === 0 ? "active" : "";
            carouselHTML += `
                <div class="carousel-item ${activeClass}" data-bs-interval="5000">
                    <img src="${prof.foto}" alt="${prof.nome}">
                    <h5>${prof.nome}</h5>
                    <p>${prof.especializacao}</p>
                </div>
            `;
        });
        
        $("#carouselContent").html(carouselHTML);
    }

    // ===== DESAFIO NÍVEL 1: CONTADOR AUTOMÁTICO =====
    function atualizarItemCount() {
        const count = $(".curso-item:visible").length;
        $("#itemCount").text(count);
    }

    // ===== DESAFIO NÍVEL 2: BARRA DE PESQUISA =====
    $("#searchInput").on("keyup", function() {
        const searchTerm = $(this).val().toLowerCase();
        
        if (searchTerm === "") {
            $(".curso-item").show();
        } else {
            $(".curso-item").each(function() {
                const cursoNome = $(this).attr("data-curso");
                if (cursoNome.includes(searchTerm)) {
                    $(this).show();
                } else {
                    $(this).hide();
                }
            });
        }
        
        atualizarItemCount();
    });

    // ===== DESAFIO OBRIGATÓRIO: MOSTRAR/OCULTAR CONTEÚDO =====
    $("#toggleContentBtn").click(function() {
        $("#hiddenContent").slideToggle(300);
    });



    // ===== DESAFIO NÍVEL 4: FORMULÁRIO DE CONTATO =====
    $("#contactForm").submit(function(e) {
        e.preventDefault();
        
        const nome = $("#nomeContato").val();
        const email = $("#emailContato").val();
        const mensagem = $("#mensagemContato").val();
        
        if (nome === "" || email === "" || mensagem === "") {
            alert("Por favor, preencha todos os campos!");
            return;
        }
        
        // DESAFIO NÍVEL 5: CONFIRMAÇÃO COM ALERT
        const confirmado = confirm(`Obrigado por entrar em contato!\n\nNome: ${nome}\nE-mail: ${email}\n\nSua mensagem foi recebida com sucesso!`);
        
        if (confirmado) {
            this.reset();
            alert("Mensagem enviada com sucesso!");
        }
    });

    // ===== DESAFIO EXPERT: BOTÃO VOLTAR AO TOPO =====
    $(window).on("scroll", function() {
        if ($(this).scrollTop() > 300) {
            $("#backToTopBtn").fadeIn(200);
        } else {
            $("#backToTopBtn").fadeOut(200);
        }
    });

    $("#backToTopBtn").click(function() {
        $("html, body").animate({scrollTop: 0}, 600);
    });

    // ===== SCROLL SUAVE PARA LINKS =====
    function scrollTo(selector) {
        const target = $(selector);
        if (target.length) {
            $("html, body").animate({
                scrollTop: target.offset().top - 80
            }, 600);
        }
    }

    window.scrollTo = scrollTo;

    // ===== RELÓGIO DIGITAL E DATA ATUAL =====
    function atualizarDataHora() {
        const agora = new Date();
        
        const opcoes = { 
            weekday: 'long', 
            year: 'numeric', 
            month: 'long', 
            day: 'numeric' 
        };
        const dataFormatada = agora.toLocaleDateString('pt-BR', opcoes);
        
        const horas = String(agora.getHours()).padStart(2, '0');
        const minutos = String(agora.getMinutes()).padStart(2, '0');
        const segundos = String(agora.getSeconds()).padStart(2, '0');
        const horaFormatada = `${horas}:${minutos}:${segundos}`;
        
        const dataCapitalizada = dataFormatada.charAt(0).toUpperCase() + dataFormatada.slice(1);
        
        $("#dataAtual").text(dataCapitalizada);
        $("#horaAtual").text(horaFormatada);
    }

    atualizarDataHora();
    setInterval(atualizarDataHora, 1000);

    // ===== BOTÃO EXPLORE CURSOS =====
    $("#scrollCursos").click(function() {
        scrollTo("#cursos");
    });

    // ===== INICIALIZAÇÃO =====
    renderCursos();
    renderCarrossel();

    console.log("✓ Tech Academy iniciada!");
});

