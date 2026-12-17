const AULAS = [
  {
    "num": 1,
    "titulo": "Aula 1",
    "ementa": "Definição de vetor como uma classe de equivalência de segmentos orientados.",
    "resumo": "Um segmento orientado AB possui origem A, extremidade B, direção (reta suporte), sentido (de A para B) e comprimento (módulo). Dois segmentos orientados são equipolentes quando têm mesma direção, mesmo sentido e mesmo comprimento. Um vetor é a classe de equivalência de todos os segmentos orientados equipolentes entre si.",
    "formulas": [
      "AB ~ CD ⇔ mesma direção, mesmo sentido e |AB| = |CD|",
      "Vetor nulo: 0 = AA (origem coincide com a extremidade)",
      "Vetor oposto de v = AB é −v = BA"
    ],
    "exemplo": "No espaço euclidiano, todos os lados opostos e paralelos de um paralelogramo ABCD representam o mesmo vetor: AB = DC e AD = BC."
  },
  {
    "num": 2,
    "titulo": "Aula 2",
    "ementa": "Operações com vetores: soma, produto por escalar e combinação linear.",
    "resumo": "As operações fundamentais permitem construir novos vetores a partir de vetores dados. A soma pode ser feita geometricamente pela regra do triângulo ou do paralelogramo. O produto por escalar α∈ℝ altera o módulo (e inverte o sentido se α<0). Uma combinação linear de v₁,...,vₙ é qualquer expressão da forma α₁v₁ + ... + αₙvₙ.",
    "formulas": [
      "Regra do triângulo: AB + BC = AC",
      "Multiplicação por escalar: |α·v| = |α|·|v|",
      "Combinação linear: w = α₁v₁ + α₂v₂ + ... + αₙvₙ"
    ],
    "exemplo": "Se u = (1, 2) e v = (3, -1), então 2u − v = (2, 4) − (3, -1) = (-1, 5)."
  },
  {
    "num": 3,
    "titulo": "Aula 3",
    "ementa": "Vetores na geometria e na física: análise de forças e decomposição de vetores.",
    "resumo": "Na física e na engenharia, grandezas como força, velocidade e deslocamento são modeladas por vetores. A força resultante é a soma vetorial de todas as forças atuantes. Decompor um vetor significa expressá-lo como soma de componentes em direções perpendiculares (geralmente os eixos x e y).",
    "formulas": [
      "Força resultante: F_R = Σ Fᵢ = F₁ + F₂ + ... + Fₙ",
      "Decomposição no plano: F_x = |F|·cos(θ),  F_y = |F|·sen(θ)",
      "Equilíbrio estático: Σ Fᵢ = 0"
    ],
    "exemplo": "Uma força de 100 N inclinada a 60° em relação à horizontal tem componentes F_x = 100·cos(60°) = 50 N e F_y = 100·sen(60°) ≈ 86,6 N."
  },
  {
    "num": 4,
    "titulo": "Aula 4",
    "ementa": "Dependência e independência linear de vetores.",
    "resumo": "Um conjunto {v₁, ..., vₙ} é linearmente independente (LI) se a única solução para α₁v₁ + ... + αₙvₙ = 0 for a trivial (α₁ = ... = αₙ = 0). Caso exista algum αᵢ ≠ 0, os vetores são linearmente dependentes (LD). Geometricamente: 2 vetores são LD se forem colineares; 3 vetores são LD se forem coplanares.",
    "formulas": [
      "LI: α₁v₁ + α₂v₂ + ... + αₙvₙ = 0 ⇒ α₁ = α₂ = ... = αₙ = 0",
      "Em ℝ²: mais de 2 vetores são sempre LD",
      "Em ℝ³: mais de 3 vetores são sempre LD"
    ],
    "exemplo": "No ℝ³, os vetores u = (1, 0, 0), v = (0, 1, 0) e w = (0, 0, 1) são LI; já (1, 1, 0), (2, 2, 0) e (0, 0, 1) são LD pois o segundo é o dobro do primeiro."
  },
  {
    "num": 5,
    "titulo": "Aula 5",
    "ementa": "Definição do conceito de base (canônicas e não canônicas), aplicações a R² e R³.",
    "resumo": "Uma base de um espaço vetorial é um conjunto LI que gera todo o espaço. No ℝ², qualquer par de vetores LI forma uma base; no ℝ³, qualquer trinca de vetores LI forma uma base. As coordenadas de um vetor em relação a uma base são únicas.",
    "formulas": [
      "Base canônica de ℝ²: {i = (1,0), j = (0,1)}",
      "Base canônica de ℝ³: {i = (1,0,0), j = (0,1,0), k = (0,0,1)}",
      "Vetor em base B = {e₁, e₂, e₃}: v = x·e₁ + y·e₂ + z·e₃ = (x, y, z)_B"
    ],
    "exemplo": "Para a base não canônica B = {(1,1), (1,-1)} de ℝ², o vetor (4, 2) escreve-se como 3(1,1) + 1(1,-1), logo suas coordenadas em B são (3, 1)_B."
  },
  {
    "num": 6,
    "titulo": "Aula 6",
    "ementa": "Produto escalar: definição, propriedades, norma de vetores, distância, desigualdades de Cauchy-Schwarz e triangular.",
    "resumo": "O produto escalar associa dois vetores a um número real, permitindo definir comprimento (norma), ângulo entre vetores e distância entre pontos. É comutativo, distributivo em relação à soma e homogêneo.",
    "formulas": [
      "u · v = u₁v₁ + u₂v₂ + u₃v₃ = |u|·|v|·cos(θ)",
      "Norma: |u| = √(u · u)   |   Distância: d(A, B) = |B − A|",
      "Cauchy-Schwarz: |u · v| ≤ |u|·|v|",
      "Desigualdade triangular: |u + v| ≤ |u| + |v|"
    ],
    "exemplo": "Para u = (3, 4) e v = (-4, 3), temos u·v = -12 + 12 = 0, logo u e v são ortogonais (θ = 90°). A norma de u é |u| = √(9 + 16) = 5."
  },
  {
    "num": 7,
    "titulo": "Aula 7",
    "ementa": "Projeção ortogonal de vetores. Bases ortonormais em R² e R³.",
    "resumo": "A projeção ortogonal de u sobre v (v ≠ 0) é o vetor paralelo a v que melhor aproxima u. Uma base é ortogonal se seus vetores são dois a dois ortogonais, e ortonormal se, além disso, todos têm norma igual a 1.",
    "formulas": [
      "proj_v(u) = ((u · v) / (v · v)) · v",
      "Base ortonormal {e₁, e₂, e₃}: eᵢ · eⱼ = δᵢⱼ (1 se i=j, 0 se i≠j)",
      "Coordenadas em base ortonormal: v = (v·e₁)e₁ + (v·e₂)e₂ + (v·e₃)e₃"
    ],
    "exemplo": "A projeção de u = (2, 3) sobre v = (1, 0) é proj_v(u) = (2/1)·(1, 0) = (2, 0)."
  },
  {
    "num": 8,
    "titulo": "Aula 8",
    "ementa": "Equação da reta: vetorial, simétrica e paramétrica; retas paralelas, ortogonais e coincidentes. Aplicações a R² e R³.",
    "resumo": "Uma reta fica determinada por um ponto P₀ = (x₀, y₀, z₀) e um vetor diretor v = (a, b, c) ≠ 0. Duas retas são paralelas se seus vetores diretores são múltiplos, e ortogonais se o produto escalar entre eles for zero.",
    "formulas": [
      "Vetorial: P = P₀ + t·v,  t ∈ ℝ",
      "Paramétrica: x = x₀ + at,  y = y₀ + bt,  z = z₀ + ct",
      "Simétrica (a,b,c ≠ 0): (x − x₀)/a = (y − y₀)/b = (z − z₀)/c"
    ],
    "exemplo": "A reta que passa por (1, 2, 0) com direção v = (2, -1, 3) tem equação paramétrica: x = 1+2t, y = 2−t, z = 3t."
  },
  {
    "num": 9,
    "titulo": "Aula 9",
    "ementa": "Lugares geométricos e parábola: definição, equação em R² com centro na origem e elementos (foco, diretriz, vértice).",
    "resumo": "Um lugar geométrico é o conjunto de pontos que satisfazem uma propriedade geométrica. A parábola é o lugar geométrico dos pontos do plano equidistantes de um ponto fixo (foco F) e de uma reta fixa (diretriz d).",
    "formulas": [
      "Eixo de simetria vertical: x² = 4py  (F = (0, p), diretriz y = −p)",
      "Eixo de simetria horizontal: y² = 4px  (F = (p, 0), diretriz x = −p)",
      "Vértice na origem: V = (0, 0)"
    ],
    "exemplo": "A parábola x² = 8y tem 4p = 8 ⇒ p = 2. Logo, o vértice é (0,0), o foco é F(0, 2) e a diretriz é a reta y = −2."
  },
  {
    "num": 10,
    "titulo": "Aula 10",
    "ementa": "Elipse e hipérbole: equações gerais com centro na origem e elementos (focos, diretrizes, vértices, assíntotas).",
    "resumo": "Na elipse, a soma das distâncias a dois focos fixos é constante (2a). Na hipérbole, o módulo da diferença das distâncias a dois focos fixos é constante (2a). Ambas possuem excentricidade e = c/a.",
    "formulas": [
      "Elipse (eixo maior em x): x²/a² + y²/b² = 1,  com a² = b² + c²  (e < 1)",
      "Hipérbole (eixo real em x): x²/a² − y²/b² = 1,  com c² = a² + b²  (e > 1)",
      "Assíntotas da hipérbole: y = ±(b/a)·x"
    ],
    "exemplo": "A elipse x²/25 + y²/9 = 1 possui a = 5, b = 3 e c = √(25−9) = 4, com focos em (±4, 0) e excentricidade e = 4/5 = 0,8."
  },
  {
    "num": 11,
    "titulo": "Aula 11",
    "ementa": "Translações: aplicação ao estudo das equações da parábola, elipse e hipérbole com centro em ponto (h,k).",
    "resumo": "Uma translação de eixos para uma nova origem O' = (h, k) relaciona as coordenadas antigas (x, y) às novas (x', y') por x' = x − h e y' = y − k. Isso permite reconhecer cônicas deslocadas completando quadrados.",
    "formulas": [
      "Parábola: (x − h)² = 4p(y − k)  ou  (y − k)² = 4p(x − h)",
      "Elipse: (x − h)²/a² + (y − k)²/b² = 1",
      "Hipérbole: (x − h)²/a² − (y − k)²/b² = 1"
    ],
    "exemplo": "A equação (x − 2)²/16 + (y + 1)²/9 = 1 representa uma elipse com centro em C(2, −1), semieixos a = 4 e b = 3."
  },
  {
    "num": 12,
    "titulo": "Aula 12",
    "ementa": "Rotações: aplicação ao estudo das equações com eixo principal não paralelo aos eixos coordenados; equação geral de segundo grau em duas variáveis.",
    "resumo": "Quando uma equação geral de 2º grau apresenta o termo misto Bxy (B ≠ 0), a cônica está rotacionada em relação aos eixos coordenados. Uma rotação de ângulo θ elimina o termo misto.",
    "formulas": [
      "Equação geral: Ax² + Bxy + Cy² + Dx + Ey + F = 0",
      "Transformação: x = x'cosθ − y'senθ,  y = x'senθ + y'cosθ",
      "Ângulo para eliminar Bxy: cotg(2θ) = (A − C)/B"
    ],
    "exemplo": "Para a hipérbole equilátera xy = 1 (A=0, B=1, C=0), temos cotg(2θ) = 0 ⇒ θ = 45°, obtendo-se (x')²/2 − (y')²/2 = 1."
  },
  {
    "num": 13,
    "titulo": "Aula 13",
    "ementa": "Curvas paramétricas no plano: y = f(x), circunferência e velocidade de curvas paramétricas.",
    "resumo": "Uma curva paramétrica expressa as coordenadas em função de um parâmetro t: γ(t) = (x(t), y(t)). O vetor derivada γ'(t) representa o vetor velocidade, tangente à curva em cada instante t.",
    "formulas": [
      "Gráfico de função: γ(t) = (t, f(t))",
      "Circunferência de raio R: x(t) = R·cos(t),  y(t) = R·sen(t),  t ∈ [0, 2π]",
      "Vetor velocidade: γ'(t) = (x'(t), y'(t))   |   Rapidez: |γ'(t)|"
    ],
    "exemplo": "Para γ(t) = (3cos t, 3sen t), a velocidade é γ'(t) = (−3sen t, 3cos t), com rapidez constante |γ'(t)| = 3."
  },
  {
    "num": 14,
    "titulo": "Aula 14",
    "ementa": "Coordenadas polares: descrição de curvas como cardioides e rosáceas.",
    "resumo": "Em coordenadas polares, cada ponto é identificado pela distância r à origem (polo) e pelo ângulo θ em relação ao eixo polar. Muitas curvas simétricas têm equações muito simples nesse sistema.",
    "formulas": [
      "Conversão: x = r·cos(θ),  y = r·sen(θ),  r² = x² + y²",
      "Cardioide: r = a(1 ± cos θ)  ou  r = a(1 ± sen θ)",
      "Rosácea: r = a·cos(nθ) ou r = a·sen(nθ)  (n pétalas se ímpar; 2n se par)"
    ],
    "exemplo": "A equação r = 2·cos(3θ) descreve uma rosácea de 3 pétalas de comprimento 2."
  },
  {
    "num": 15,
    "titulo": "Aula 15",
    "ementa": "Produto vetorial: definição, propriedades e produto misto.",
    "resumo": "O produto vetorial u × v (definido em ℝ³) gera um vetor ortogonal a u e v, com direção dada pela regra da mão direita. Seu módulo é a área do paralelogramo formado por u e v. O produto misto [u, v, w] mede o volume do paralelepípedo.",
    "formulas": [
      "u × v = det | i  j  k / u₁ u₂ u₃ / v₁ v₂ v₃ |",
      "Área do paralelogramo: A = |u × v|",
      "Produto misto: [u, v, w] = u · (v × w)  (Volume V = |[u, v, w]|)"
    ],
    "exemplo": "Três vetores u, v, w em ℝ³ são coplanares se, e somente se, o produto misto [u, v, w] = 0."
  },
  {
    "num": 16,
    "titulo": "Aula 16",
    "ementa": "Equação do plano: vetorial, paramétrica e cartesiana. Aplicações em R³.",
    "resumo": "Um plano em ℝ³ pode ser determinado por um ponto P₀ e dois vetores diretores LI (u e v), ou por um ponto P₀ e um vetor normal n = (a, b, c) ≠ 0 perpendicular ao plano.",
    "formulas": [
      "Vetorial: P = P₀ + s·u + t·v,  s, t ∈ ℝ",
      "Cartesiana (geral): ax + by + cz + d = 0,  onde n = (a, b, c)",
      "Distância de ponto P₁ ao plano: d(P₁, π) = |ax₁ + by₁ + cz₁ + d| / √(a² + b² + c²)"
    ],
    "exemplo": "O plano que passa por (1, 0, 2) com vetor normal n = (2, -1, 3) tem equação 2(x−1) − y + 3(z−2) = 0 ⇒ 2x − y + 3z − 8 = 0."
  },
  {
    "num": 17,
    "titulo": "Aula 17",
    "ementa": "Posições relativas entre retas, planos e retas com planos em R³.",
    "resumo": "Analisar posições relativas consiste em comparar os vetores diretores (v) das retas e os vetores normais (n) dos planos, além de verificar se possuem pontos em comum.",
    "formulas": [
      "Dois planos π₁, π₂: paralelos se n₁ // n₂; concorrentes caso contrário",
      "Reta r e plano π: paralelos se v · n = 0; transversais se v · n ≠ 0",
      "Duas retas em ℝ³: paralelas, coincidentes, concorrentes ou reversas (não coplanares)"
    ],
    "exemplo": "Se r tem vetor diretor v = (1, 2, -1) e π tem normal n = (2, 0, 2), como v·n = 2 + 0 − 2 = 0, a reta é paralela ao plano (ou está contida nele)."
  },
  {
    "num": 18,
    "titulo": "Aula 18",
    "ementa": "Superfícies quádricas centrais: elipsoides, hiperboloides de uma e duas folhas.",
    "resumo": "Superfícies quádricas são gráficos de equações do 2º grau em x, y e z. As quádricas centrais possuem centro de simetria e, na forma canônica, apresentam apenas termos quadráticos e uma constante.",
    "formulas": [
      "Elipsoide: x²/a² + y²/b² + z²/c² = 1",
      "Hiperboloide de uma folha: x²/a² + y²/b² − z²/c² = 1",
      "Hiperboloide de duas folhas: −x²/a² − y²/b² + z²/c² = 1"
    ],
    "exemplo": "No hiperboloide de uma folha x² + y² − z² = 1, os cortes por planos z = k são circunferências de raio √(1 + k²)."
  },
  {
    "num": 19,
    "titulo": "Aula 19",
    "ementa": "Superfícies quádricas: cone, paraboloide elíptico e hiperbólico, e formas quádricas degeneradas.",
    "resumo": "O cone elíptico é uma superfície regrada homogênea. Os paraboloides não têm centro de simetria e apresentam uma variável linear. As formas degeneradas incluem pares de planos, uma reta ou um único ponto.",
    "formulas": [
      "Cone elíptico: x²/a² + y²/b² = z²/c²",
      "Paraboloide elíptico: z = x²/a² + y²/b²",
      "Paraboloide hiperbólico (sela): z = y²/b² − x²/a²"
    ],
    "exemplo": "A superfície z = x² + y² é um paraboloide circular voltado para cima, cujo corte por z = 4 é a circunferência x² + y² = 4."
  },
  {
    "num": 20,
    "titulo": "Aula 20",
    "ementa": "Intersecção de superfícies no R³: quádricas com planos e quádricas com retas.",
    "resumo": "A intersecção de uma quádrica com um plano produz uma cônica (elipse, parábola, hipérbole) ou um caso degenerado. A intersecção com uma reta é obtida substituindo as equações paramétricas da reta na equação da quádrica.",
    "formulas": [
      "Quádrica ∩ Plano: resolver o sistema substituindo uma variável ou usando traços",
      "Quádrica ∩ Reta: gera uma equação do 2º grau em t (0, 1 ou 2 pontos reais)"
    ],
    "exemplo": "A intersecção da esfera x² + y² + z² = 9 com o plano z = 2 é a circunferência x² + y² = 5 no plano z = 2."
  },
  {
    "num": 21,
    "titulo": "Aula 21",
    "ementa": "Coordenadas cilíndricas: descrição geral.",
    "resumo": "As coordenadas cilíndricas (r, θ, z) estendem as coordenadas polares do plano xy adicionando a altura cartesiana z. São ideais para descrever cilindros, cones e paraboloides com simetria axial em torno do eixo z.",
    "formulas": [
      "x = r·cos(θ),  y = r·sen(θ),  z = z",
      "r² = x² + y²,  tg(θ) = y/x  (r ≥ 0,  0 ≤ θ < 2π)"
    ],
    "exemplo": "Um cilindro circular reto x² + y² = R² de altura h tem equação simplesmente r = R, 0 ≤ z ≤ h em coordenadas cilíndricas."
  },
  {
    "num": 22,
    "titulo": "Aula 22",
    "ementa": "Coordenadas esféricas: descrição geral.",
    "resumo": "As coordenadas esféricas (ρ, θ, φ) representam um ponto pela distância ρ à origem, pelo ângulo azimutal θ no plano xy e pelo ângulo polar φ medido a partir do semieixo z positivo.",
    "formulas": [
      "x = ρ·sen(φ)·cos(θ),  y = ρ·sen(φ)·sen(θ),  z = ρ·cos(φ)",
      "ρ = √(x² + y² + z²)  (ρ ≥ 0,  0 ≤ θ < 2π,  0 ≤ φ ≤ π)"
    ],
    "exemplo": "Uma esfera de raio R centrada na origem x² + y² + z² = R² é descrita simplesmente por ρ = R em coordenadas esféricas."
  }
];

document.addEventListener("DOMContentLoaded", () => {
  const anoSpan = document.getElementById("ano");
  if (anoSpan) {
    anoSpan.textContent = new Date().getFullYear();
  }

  const buscaInput = document.getElementById("busca-aula");
  const cards = document.querySelectorAll(".aula-card");
  const semResultados = document.getElementById("sem-resultados");

  if (buscaInput) {
    buscaInput.addEventListener("input", () => {
      const termo = buscaInput.value.toLowerCase().trim();
      let visiveis = 0;

      cards.forEach((card) => {
        const texto = card.textContent.toLowerCase();
        const corresponde = texto.includes(termo);
        card.style.display = corresponde ? "" : "none";
        if (corresponde) visiveis++;
      });

      if (semResultados) {
        semResultados.classList.toggle("hidden", visiveis > 0);
      }
    });
  }

  // Modal
  const modal = document.getElementById("modal-aula");
  const modalBadge = document.getElementById("modal-badge");
  const modalTitulo = document.getElementById("modal-titulo");
  const modalResumo = document.getElementById("modal-resumo");
  const modalFormulas = document.getElementById("modal-formulas");
  const modalExemplo = document.getElementById("modal-exemplo");
  const modalFechar = document.getElementById("modal-fechar");
  const modalBackdrop = modal.querySelector(".modal-backdrop");
  const btnAnterior = document.getElementById("btn-anterior");
  const btnProxima = document.getElementById("btn-proxima");

  let aulaAtualIdx = 0;

  function abrirAula(num) {
    const idx = AULAS.findIndex((a) => a.num === num);
    if (idx === -1) return;
    aulaAtualIdx = idx;
    const aula = AULAS[idx];

    modalBadge.textContent = aula.titulo;
    modalTitulo.textContent = aula.ementa;
    modalResumo.textContent = aula.resumo;
    modalFormulas.innerHTML = aula.formulas.map((f) => `<li>${f}</li>`).join("");
    modalExemplo.textContent = aula.exemplo;

    btnAnterior.disabled = idx === 0;
    btnProxima.disabled = idx === AULAS.length - 1;

    modal.classList.remove("hidden");
    document.body.style.overflow = "hidden";
  }

  function fecharModal() {
    modal.classList.add("hidden");
    document.body.style.overflow = "";
  }

  cards.forEach((card) => {
    card.addEventListener("click", () => abrirAula(Number(card.dataset.aula)));
    card.addEventListener("keydown", (e) => {
      if (e.key === "Enter" || e.key === " ") {
        e.preventDefault();
        abrirAula(Number(card.dataset.aula));
      }
    });
  });

  modalFechar.addEventListener("click", fecharModal);
  modalBackdrop.addEventListener("click", fecharModal);
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && !modal.classList.contains("hidden")) fecharModal();
  });

  btnAnterior.addEventListener("click", () => {
    if (aulaAtualIdx > 0) abrirAula(AULAS[aulaAtualIdx - 1].num);
  });
  btnProxima.addEventListener("click", () => {
    if (aulaAtualIdx < AULAS.length - 1) abrirAula(AULAS[aulaAtualIdx + 1].num);
  });
});
