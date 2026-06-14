// ==========================================================================
// ARRAYS DE DADOS (CARREGAMENTO DINÂMICO)
// ==========================================================================

const DADOS_DIAGNOSTICO = [
    {
        icone: "⚠️",
        titulo: "Passivo Ambiental",
        explicacao: "Dejetos animais acumulados a céu aberto liberam altas concentrações de gás metano de forma descontrolada na nossa atmosfera."
    },
    {
        icone: "💧",
        titulo: "Riscos Hídricos",
        explicacao: "A infiltração no solo de resíduos brutos não tratados contamina os aquíferos locais e polui as bacias hidrográficas das proximidades."
    },
    {
        icone: "💡",
        titulo: "Dependência Energética",
        explicacao: "Produtores rurais enfrentam tarifas de eletricidade voláteis e combustíveis fósseis logisticamente caros para alimentar seus maquinários."
    }
];

const DADOS_PANORAMA = [
    { num: "25x+", titulo: "Poder de Estufa", explicacao: "O metano retém muito mais radiação térmica do que o $CO_2$ quando emitido diretamente." },
    { num: "40%", titulo: "Economia Química", explicacao: "Redução média de gastos com adubação mineral artificial via fertilização com biofertilizante." },
    { num: "365", titulo: "Dias de Autonomia", explicacao: "Diferente da solar e eólica, a produção por biomassa é contínua e previsível o ano inteiro." }
];

const DADOS_SOLUCOES = [
    {
        icone: "🏗️",
        titulo: "Biodigestores de Lagoa Coberta",
        descricao: "Sistemas eficientes e de custo acessível ideais para a suinocultura e pecuária leiteira tropical."
    },
    {
        icone: "⚙️",
        titulo: "Sistemas de Cogeração",
        descricao: "Motores adaptados que queimam o biogás, gerando energia elétrica e reaproveitando o calor térmico."
    },
    {
        icone: "🚜",
        titulo: "Refino em Biometano",
        descricao: "Purificação avançada que retira impurezas do biogás transformando-o em substituto perfeito do Diesel para frotas rurais."
    }
];

// ==========================================================================
// INICIALIZAÇÃO E INJEÇÃO DINÂMICA
// ==========================================================================

document.addEventListener("DOMContentLoaded", () => {
    carregarCards("grid-diagnostico", DADOS_DIAGNOSTICO);
    carregarCards("grid-panorama", DADOS_PANORAMA, true);
    carregarCards("grid-solucoes", DADOS_SOLUCOES);
    
    inicializarAcessibilidade();
    inicializarMenuMobile();
    inicializarGaleriaHero();
    inicializarSimulador();
    inicializarAbas();
    inicializarCarrossel();
    inicializarAcordeao();
});

// Função Reutilizável para renderização de cards
function carregarCards(containerId, arrayDados, ehPanorama = false) {
    const container = document.getElementById(containerId);
    if (!container) return;

    container.innerHTML = arrayDados.map(item => {
        if(ehPanorama) {
            return `
                <article class="indicador-item">
                    <span class="num">${item.num}</span>
                    <h3>${item.titulo}</h3>
                    <p>${item.explicacao}</p>
                </article>
            `;
        }
        return `
            <article class="card-dinamico">
                <span class="card-icone" aria-hidden="true">${item.icone}</span>
                <h3>${item.titulo}</h3>
                <p>${item.explicacao || item.descricao}</p>
            </article>
        `;
    }).join('');
}

// ==========================================================================
// ACESSIBILIDADE (FONTE E CONTRASTE)
// ==========================================================================

function inicializarAcessibilidade() {
    const btnContraste = document.getElementById("btn-alt-contraste");
    const btnAumentar = document.getElementById("btn-aumentar-fonte");
    const btnDiminuir = document.getElementById("btn-diminuir-fonte");
    let escalaAtual = 100;

    btnContraste.addEventListener("click", () => {
        document.body.classList.toggle("alto-contraste");
    });

    btnAumentar.addEventListener("click", () => {
        if (escalaAtual < 130) {
            escalaAtual += 10;
            document.documentElement.style.setProperty('--font-scale', `${escalaAtual}%`);
        }
    });

    btnDiminuir.addEventListener("click", () => {
        if (escalaAtual > 90) {
            escalaAtual -= 10;
            document.documentElement.style.setProperty('--font-scale', `${escalaAtual}%`);
        }
    });
}

// Menu Mobile Responsivo
function inicializarMenuMobile() {
    const toggle = document.querySelector(".menu-toggle");
    const menu = document.querySelector(".menu-links");
    
    toggle.addEventListener("click", () => {
        const expandido = toggle.getAttribute("aria-expanded") === "true";
        toggle.setAttribute("aria-expanded", !expandido);
        menu.classList.toggle("aberto");
    });
}

// ==========================================================================
// GALERIA DA HERO SECTION
// ==========================================================================

function inicializarGaleriaHero() {
    const itens = document.querySelectorAll(".galeria-item");
    const prev = document.getElementById("prev-galeria");
    const next = document.getElementById("next-galeria");
    let indice = 0;

    if(itens.length === 0) return;

    function mostrar(id) {
        itens.forEach(i => i.classList.remove("ativa"));
        itens[id].classList.add("ativa");
    }

    next.addEventListener("click", () => {
        indice = (indice + 1) % itens.length;
        mostrar(indice);
    });

    prev.addEventListener("click", () => {
        indice = (indice - 1 + itens.length) % itens.length;
        mostrar(indice);
    });
}

// ==========================================================================
// 3. LABORATÓRIO VIRTUAL (SIMULADOR INTERATIVO)
// ==========================================================================

function inicializarSimulador() {
    const btn = document.getElementById("btn-simular");
    const tempInput = document.getElementById("range-temperatura");
    const tempVal = document.getElementById("val-temp");
    const select = document.getElementById("select-biomassa");
    const barra = document.getElementById("barra-gas");
    const texto = document.getElementById("texto-resultado");

    tempInput.addEventListener("input", (e) => {
        tempVal.textContent = e.target.value;
    });

    btn.addEventListener("click", () => {
        const temp = parseInt(tempInput.value);
        const tipo = select.value;
        let rendimentoBase = 0;

        // Regra Pedagógica dos Fatores do Biodigestor
        if (tipo === "suino") rendimentoBase = 70;
        else if (tipo === "bovino") rendimentoBase = 50;
        else if (tipo === "avicola") rendimentoBase = 85;
        else rendimentoBase = 60;

        // Temperatura ideal para bactérias mesófilas (~35°C a 38°C)
        let fatorTemperatura = 1;
        if (temp < 20) fatorTemperatura = 0.2;
        else if (temp >= 20 && temp < 30) fatorTemperatura = 0.6;
        else if (temp >= 35 && temp <= 40) fatorTemperatura = 1.2; // Ótimo científico
        else if (temp > 45) fatorTemperatura = 0.4; // Bactérias morrem ou precisam de regime termófilo especializado

        const resultadoFinal = Math.min(Math.round(rendimentoBase * fatorTemperatura), 100);

        barra.style.width = `${resultadoFinal}%`;
        
        if(resultadoFinal > 80) {
            texto.innerHTML = `<strong>Rendimento Excelente (${resultadoFinal}%)!</strong> Combinação perfeita. A temperatura está ideal para a atividade microbiológica anaeróbia decompor o material rápido.`;
        } else if (resultadoFinal >= 50) {
            texto.innerHTML = `<strong>Rendimento Estável (${resultadoFinal}%)!</strong> Produção moderada de Metano. Ajustar a temperatura mais próximo a 37°C pode otimizar as colônias biológicas.`;
        } else {
            texto.innerHTML = `<strong>Rendimento Baixo (${resultadoFinal}%)!</strong> Alerta crítico. Temperaturas extremas inibem ou matam as bactérias metanogênicas estruturais.`;
        }
    });
}

// ==========================================================================
// 5. SISTEMA DE ABAS (IMPACTOS)
// ==========================================================================

function inicializarAbas() {
    const listaAbas = document.querySelector('.abas-lista');
    if (!listaAbas) return;
    
    const abas = listaAbas.querySelectorAll('[role="tab"]');
    const paineis = document.querySelectorAll('[role="tabpanel"]');

    abas.forEach(aba => {
        aba.addEventListener('click', () => {
            abas.forEach(a => {
                a.setAttribute('aria-selected', 'false');
                a.setAttribute('tabindex', '-1');
            });
            paineis.forEach(p => p.classList.add('escondido'));

            aba.setAttribute('aria-selected', 'true');
            aba.removeAttribute('tabindex');
            const idPainel = aba.getAttribute('aria-controls');
            document.getElementById(idPainel).classList.remove('escondido');
        });
    });
}

// ==========================================================================
// 6. CARROSSEL INTERATIVO
// ==========================================================================

function inicializarCarrossel() {
    const trilho = document.getElementById("carrossel-slides");
    const slides = document.querySelectorAll(".carrossel-slide");
    const indicadores = document.querySelectorAll(".carrossel .indicador");
    const btnNext = document.querySelector(".btn-next");
    const btnPrev = document.querySelector(".btn-prev");
    
    let atual = 0;
    let timerAutoplay;

    if(slides.length === 0) return;

    function atualizarCarrossel(idx) {
        slides.forEach(s => s.classList.remove("ativa"));
        indicadores.forEach(i => i.classList.remove("ativa"));
        
        trilho.style.transform = `translateX(-${idx * 100}%)`;
        slides[idx].classList.add("ativa");
        indicadores[idx].classList.add("ativa");
        atual = idx;
    }

    function avançar() {
        let proximo = (atual + 1) % slides.length;
        atualizarCarrossel(proximo);
    }

    btnNext.addEventListener("click", avançar);
    btnPrev.addEventListener("click", () => {
        let anterior = (atual - 1 + slides.length) % slides.length;
        atualizarCarrossel(anterior);
    });

    indicadores.forEach(ind => {
        ind.addEventListener("click", (e) => {
            let alvo = parseInt(e.target.getAttribute("data-slide"));
            atualizarCarrossel(alvo);
        });
    });

    // Autoplay com Pausa em Hover
    function iniciarAutoplay() { timerAutoplay = setInterval(avançar, 5000); }
    function pararAutoplay() { clearInterval(timerAutoplay); }

    trilho.addEventListener("mouseenter", pararAutoplay);
    trilho.addEventListener("mouseleave", iniciarAutoplay);
    
    iniciarAutoplay();
}

// ==========================================================================
// 9. ACORDEÃO EXPANSÍVEL (FAQ)
// ==========================================================================

function inicializarAcordeao() {
    const gatilhos = document.querySelectorAll(".acordeao-gatilho");

    gatilhos.forEach(gatilho => {
        gatilho.addEventListener("click", () => {
            const expandido = gatilho.getAttribute("aria-expanded") === "true";
            const idPainel = gatilho.getAttribute("aria-controls");
            const painel = document.getElementById(idPainel);
            const icone = gatilho.querySelector(".icone-acordeao");

            // Fecha todos antes de abrir o atual (Garantia de apenas um aberto)
            gatilhos.forEach(g => {
                g.setAttribute("aria-expanded", "false");
                document.getElementById(g.getAttribute("aria-controls")).setAttribute("hidden", "");
                const ic = g.querySelector(".icone-acordeao");
                if(ic) ic.textContent = "➕";
            });

            if (!expandido) {
                gatilho.setAttribute("aria-expanded", "true");
                painel.removeAttribute("hidden");
                if(icone) icone.textContent = "➖";
            }
        });
    });
}