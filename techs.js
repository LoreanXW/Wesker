/* ===== DADOS DAS TECHS DO WESKER =====
   Edite só este arquivo. O index.html não precisa ser mexido pra adicionar/remover tech.
   Cada tech = T("Nome", dificuldade 0-5, ["Categoria principal","Secundária",...], {extras})
   Extras opcionais:
     resumo, alt, conferir, yt, mp4, passos, dica, curiosidade, videos, prereq
   prereq: array de nomes de techs que devem ser estudadas antes
================================================ */

const NIVEL = d => d === 0 ? "Fundamentos" : d <= 2 ? "Iniciante" : d === 3 ? "Intermediário" : d === 4 ? "Avançado" : "Extremo";
const DIFNOME = { 0: "Fundamentos", 1: "Muito fácil", 2: "Fácil", 3: "Intermediária", 4: "Difícil", 5: "Extremamente difícil" };
const T = (nome, dif, cats, x = {}) => ({ nome, dif, cats, ...x });

const TECHS = [
  // 0 - Fundamentos
  T("Fundamentos", 0, ["Fundamentos"], {
    resumo: "Veja a diferença entre usar o dash com e sem obstáculos à frente.",
    videos: [
      { yt: "r-5mAMbygaw", legenda: "Com obstáculos à frente do dash: você é interrompido durante o dash" },
      { yt: "06HBlPk1WX4", legenda: "Sem obstáculos à frente do dash: o movimento completo da Hug Tech" }
    ]
  }),

  // 1/5 - Iniciante
  T("Urobend", 1, ["Urobend"], { yt: "q1wHWc89qPM" }),
  T("Rebound Tech", 1, ["Rebound"], { videos: [{ yt: "HMarwPHy-Ug", legenda: "Rebound Tech" }, { yt: "umCB7IbIbeU", legenda: "Rebound Tech variação 2" }] }),
  T("V1 Tech", 1, ["V1"], { yt: "IERQgjPVec4" }),
  T("Skinny Bert", 1, ["Skinny", "Collision"], { yt: "ZDwNqcha2TE" }),
  T("Wall Slide", 1, ["Slide", "Collision"], { yt: "O3W0pFtDmE4" }),
  T("Sky Wesker em escada", 1, ["Sky"], { yt: "vQmTdoHYzHc" }),
  T("Sky Wesker", 1, ["Sky"], { yt: "P15FTWr3X_I" }),

  // 2/5
  T("Flick", 2, ["Flick"], { yt: "DynBplZvByw" }),
  T("Sky Insta", 2, ["Sky", "Insta"], { yt: "PZo8KjH6LAE", prereq: ["Sky Wesker"] }),
  T("Normal Hug", 2, ["Hug"], { yt: "tBFufGJsw_w", conferir: true }),
  T("Urosnap", 2, ["Snap"], { conferir: true }),
  T("Pallet Slide", 2, ["Slide", "Collision"], { yt: "s9uVnfo0SAk", conferir: true }),
  T("Scootslide", 2, ["Slide", "Collision"], { yt: "AhWQgatzLl0", conferir: true }),

  // 3/5 - Intermediário
  T("Hug Tech", 3, ["Hug"], { yt: "lTQcQ771jcw", prereq: ["Fundamentos", "Normal Hug"] }),
  T("Insta Hug", 3, ["Hug", "Insta"], { yt: "aaUYDPVJ84I", prereq: ["Hug Tech"] }),
  T("Bluetooth Hug", 3, ["Bluetooth", "Hug"], { yt: "S6QT5PT8UEk", prereq: ["Hug Tech"] }),
  T("True Bluetooth", 3, ["Bluetooth"], { yt: "-Au4zwa1w3k", alt: "Bluetooth", prereq: ["Bluetooth Hug"] }),
  T("Moonbound", 3, ["Moonbound", "Rebound"], { yt: "kBOqZ6U_HGg", prereq: ["Rebound Tech"] }),
  T("Rebound Hug", 3, ["Rebound", "Hug"], { yt: "uR84uaiSt9I", prereq: ["Rebound Tech", "Hug Tech"] }),
  T("Insta Rebound", 3, ["Rebound", "Insta"], { yt: "YOMuDTjCGA0", prereq: ["Rebound Tech"] }),
  T("Zeyyn Tech", 3, ["Zeyyn", "Hug"], { yt: "GuAM1tPTzWQ", prereq: ["Hug Tech"] }),
  T("Insta Bluetooth", 3, ["Bluetooth", "Insta"], { yt: "9G-p1sdD2Fw", conferir: true, prereq: ["Bluetooth Hug"] }),

  // 4/5 - Avançado
  T("Bluetooth Rebound Hug", 4, ["Bluetooth", "Rebound", "Hug"], { yt: "lOdpZvbNiHA", prereq: ["Bluetooth Hug", "Rebound Hug"] }),
  T("Bluetooth Insta Hug", 4, ["Bluetooth", "Insta", "Hug"], { yt: "HyI6--i7ByY", prereq: ["Bluetooth Hug", "Insta Hug"] }),
  T("MJ Tech", 4, ["MJ", "Insta"], { yt: "LR6pcT8w9HE", prereq: ["Insta Hug"] }),
  T("0 Degree Insta", 4, ["Insta", "Flick"], { yt: "gEMNEKYQJwY", prereq: ["Insta Hug", "Flick"] }),
  T("Z1 Hug", 4, ["Z1", "Hug"], { yt: "JarW4GeJ2aA", prereq: ["Hug Tech"] }),
  T("Z1 Insta Hug", 4, ["Z1", "Insta", "Hug"], { yt: "VG3rG7dU4G0", prereq: ["Z1 Hug", "Insta Hug"] }),
  T("Moonbound Bluetooth Hug", 4, ["Moonbound", "Bluetooth", "Hug"], { yt: "aHeVOeyVu6Y", prereq: ["Moonbound", "Bluetooth Hug"] }),
  T("Reverse Hug", 4, ["Reverse", "Hug"], { yt: "PSbiZjgUsz8", alt: "Reverse Hug Tech", conferir: true, prereq: ["Hug Tech"] }),

  // 5/5 - Extremo
  T("Reverse Insta Hug", 5, ["Reverse", "Insta", "Hug"], { yt: "SM5ATVCem_g", prereq: ["Reverse Hug"] }),
  T("Omni Bluetooth Tech", 5, ["Omni", "Bluetooth", "Hug"], { yt: "yf4Dey_JnME", prereq: ["Bluetooth Hug"] }),
  T("V1 Bluetooth Hug", 5, ["V1", "Bluetooth", "Hug"], { yt: "eSbtNVChUnI", prereq: ["V1 Tech", "Bluetooth Hug"] }),
  T("Moonbound Reverse", 5, ["Moonbound", "Reverse"], { yt: "t4QZCwU4VQ4", prereq: ["Moonbound", "Reverse Hug"] }),
  T("Reverse Double Hug", 5, ["Reverse", "Double", "Hug"], { yt: "5SJrRYSBjDA", prereq: ["Reverse Hug"] }),
  T("Zeyyn Tooth", 5, ["Zeyyn", "Hug"], { yt: "ZwQ2xqqmIj4", conferir: true, prereq: ["Zeyyn Tech"] }),
  T("Reverse Zeyyn", 5, ["Zeyyn", "Reverse"], { yt: "nIghBrUrt34", conferir: true, prereq: ["Zeyyn Tech", "Reverse Hug"] }),
  T("Omni Hug", 5, ["Omni", "Hug"], { yt: "OFsujaLHmQ8", alt: "Omni Hug Tech", conferir: true, prereq: ["Hug Tech"] }),
  T("V1 Hug", 5, ["V1", "Hug"], { yt: "Akgc8i0LsX0", conferir: true, prereq: ["V1 Tech", "Hug Tech"] }),
  T("Moontooth", 5, ["Moonbound", "Hug"], { yt: "OSOFMqlfdoI", conferir: true, prereq: ["Moonbound", "Zeyyn Tooth"] }),
  T("Insta Hug com 360 Graus", 5, ["Hug", "Insta"], { yt: "ATjK-A_12zg", prereq: ["Insta Hug"] })
].sort((a, b) => a.dif - b.dif).map((t, i) => ({ ...t, id: i + 1, nivel: NIVEL(t.dif) }));

/* Tips & Tricks por tech */
const TIPS = {
  "Urobend": [["Aprenda a reconhecer as bordas das estruturas antes de tentar fazer curvas.", "Observe como a câmera influencia sua trajetória.", "Treine em paredes com geometria simples antes de tentar em estruturas irregulares.", "Não confunda uma curva normal com uma execução de Urobend."]],
  "Rebound Tech": [["Comece treinando em paredes planas.", "Preste atenção na direção em que o personagem sai da interação.", "Experimente diferentes ângulos de aproximação.", "Não tente aprender Rebound em estruturas com muitos obstáculos pequenos."], "Aprenda a prever o espaço disponível depois da mudança de trajetória."],
  "V1 Tech": [["Domine primeiro o Bound convencional.", "Preste atenção na transição entre os movimentos.", "Compare gravações de execuções bem-sucedidas e malsucedidas."], "Procure manter consistência entre as tentativas, em vez de mudar vários parâmetros de uma vez."],
  "Skinny Bert": [["Observe a geometria das estruturas.", "Aprenda a identificar obstáculos que interferem na colisão.", "Comece por estruturas simples e estreitas.", "Observe a relação entre o espaço visual e a área de colisão."], "Estude como a posição da câmera altera a percepção do espaço disponível."],
  "Wall Slide": [["Comece estudando paredes com superfícies regulares.", "Observe como o personagem interage com a lateral da estrutura.", "Compare paredes lisas com paredes que possuem partes salientes."], "Aprenda a reconhecer quando a geometria da estrutura interrompe a trajetória."],
  "Sky Wesker": [["Observe as diferenças de altura do terreno.", "Estude como as elevações e quedas afetam o Bound.", "Use gravações para analisar a trajetória vertical."], "Compare o comportamento em terrenos planos e em terrenos com desníveis."],
  "Flick": [["Trabalhe sua familiaridade com a sensibilidade do mouse.", "Não altere a sensibilidade constantemente.", "Observe a trajetória final, não apenas a velocidade da movimentação da câmera.", "Treine primeiro em situações previsíveis.", "O Flick é fundamento de várias outras variações do Wesker."], "Aprenda a distinguir um Flick controlado de uma correção exagerada."],
  "Fundamentos": [["O jogo não entende que você está encostando em alguma coisa: ele entende o ponto em que o dash foi acionado e verifica se há alguma estrutura no caminho.", "Se houver obstáculo à frente do dash, você é interrompido no meio dele, mesmo quando está deslizando pela estrutura, porque o jogo entendeu que o dash foi usado onde havia obstáculos.", "Sem obstáculos à frente do dash, você consegue fazer todo o movimento da Hug Tech."]],
  "Sky Wesker em escada": [["Aperte Tab para o jogo travar e você voar durante o dash."]],
  "Normal Hug": [["Aprenda a identificar estruturas que permitem interação próxima com suas bordas.", "Observe o indicador de ativação do Bound.", "Comece com cantos simples.", "Estude a relação entre a câmera, a superfície e o movimento lateral."], "Compare diferentes ângulos de visão para entender como a trajetória muda."],
  "Insta Hug": [["Domine o Hug normal antes de tentar a variante instantânea.", "Preste atenção à transição entre as etapas do Bound.", "Analise a execução em câmera lenta.", "Não confunda velocidade de execução com consistência."], "Compare a execução manual com a execução instantânea."],
  "Bluetooth Hug": [["Estude primeiro o Hug e o Bluetooth separadamente.", "Observe as interações com estruturas e superfícies.", "Analise a trajetória completa em vez de olhar apenas para o momento da captura.", "Registre quais tipos de estruturas permitem reproduzir o resultado."]],
  "True Bluetooth": [["Diferencie o True Bluetooth das variações comuns de Bluetooth.", "Compare vídeos de execuções bem-sucedidas.", "Observe as mudanças de direção durante o Bound."], "Estude a consistência da interação com a estrutura em diferentes mapas."],
  "Rebound Hug": [["Aprenda Rebound e Hug individualmente.", "Observe como a trajetória muda depois da interação com a parede.", "Compare os ângulos de saída."], "Preste atenção na continuidade do movimento entre as duas famílias de mecânicas."],
  "Insta Rebound": [["Tenha domínio do Rebound convencional.", "Estude a diferença entre uma execução normal e uma instantânea.", "Use gravações para identificar inconsistências."], "Priorize repetibilidade em vez de tentar conseguir a execução mais rápida possível."],
  "Insta Bluetooth": [["Estude o Bluetooth convencional primeiro.", "Compare o comportamento das versões instantâneas.", "Observe a trajetória final."], "Não considere uma execução bem-sucedida como prova de consistência; repita o teste."],
  "Bluetooth Rebound Hug": [["Domine as três famílias separadamente.", "Observe cada transição na gravação.", "Identifique qual parte da execução está causando inconsistência.", "Evite treinar todas as variações de uma vez."], "Analise a trajetória resultante da combinação completa."],
  "Bluetooth Insta Hug": [["Aprenda Bluetooth e Insta Hug separadamente.", "Preste atenção à continuidade entre as etapas.", "Compare execuções em diferentes estruturas."], "Observe se o resultado permanece consistente quando muda a geometria do ambiente."],
  "Moonbound": [["Estude a movimentação vertical e horizontal.", "Observe como a câmera acompanha a trajetória.", "Compare terrenos planos e estruturas com desníveis.", "Use gravações para estudar a distância percorrida."], "Procure entender quais elementos do terreno influenciam o resultado."],
  "Moonbound Bluetooth Hug": [["Aprenda Moonbound e Bluetooth Hug separadamente.", "Identifique as características de cada etapa.", "Observe a trajetória completa.", "Compare a execução em diferentes geometrias."], "Estude como as três mecânicas interagem sem assumir que todas as estruturas produzem o mesmo resultado."],
  "Zeyyn Tech": [["Estude a técnica original antes de tentar suas variantes.", "Observe o posicionamento da câmera.", "Compare demonstrações de diferentes jogadores."], "Procure identificar o que diferencia essa técnica de um Hug convencional."],
  "MJ Tech": [["Estude a demonstração original da técnica.", "Observe a orientação da câmera.", "Analise a transição entre os movimentos."], "Compare a MJ Tech com outras variações Insta, sem presumir que possuem a mesma execução."],
  "0 Degree Insta": [["Preste atenção na orientação inicial da câmera.", "Analise a trajetória em câmera lenta.", "Compare a execução com outros Insta."], "Observe o quanto pequenas mudanças na orientação alteram o resultado."],
  "Z1 Hug": [["Domine o Hug convencional primeiro.", "Estude a demonstração específica da família Z1.", "Compare os pontos de contato com a estrutura."], "Identifique as características que tornam essa variação diferente de outros Hugs."],
  "Z1 Insta Hug": [["Aprenda Z1 Hug antes.", "Observe a transição instantânea.", "Grave várias tentativas para comparar consistência."], "Analise separadamente a parte Z1 e a parte Insta."],
  "Sky Insta": [["Estude Sky Wesker primeiro.", "Observe as mudanças de altura.", "Compare a trajetória com a versão convencional."], "Analise a execução em mapas com diferentes elevações."],
  "Reverse Hug": [["Estude primeiro o Hug convencional.", "Observe a orientação da câmera na demonstração.", "Compare o resultado com o Reverse Insta Hug."], "Aprenda a identificar as diferenças de trajetória entre as variantes."],
  "Reverse Insta Hug": [["Domine o Reverse Hug antes.", "Observe a transição instantânea.", "Analise o movimento quadro a quadro.", "Compare diferentes demonstrações da técnica."], "Separe os erros de orientação dos erros de timing."],
  "Reverse Zeyyn": [["Estude Zeyyn Tech e Reverse separadamente.", "Observe as diferenças de orientação.", "Compare a trajetória com a versão original."], "Não confunda uma variação Reverse com uma execução convencional feita em outro ângulo."],
  "Zeyyn Tooth": [["Domine os fundamentos da família Zeyyn.", "Assista à demonstração original para identificar suas particularidades.", "Observe a interação com a geometria da estrutura."], "Compare com Moontooth, pois são nomes diferentes no catálogo."],
  "Omni Hug": [["Estude Hug e as variações Bluetooth antes.", "Observe a trajetória completa da execução.", "Compare diferentes exemplos da técnica."], "Procure identificar quais partes são essenciais e quais são características específicas da demonstração."],
  "Omni Bluetooth Tech": [["Domine Bluetooth convencional.", "Estude Omni Hug separadamente.", "Observe as transições entre as mecânicas.", "Compare a execução em diferentes ambientes."], "Não confunda Omni Bluetooth com Omni Hug; são técnicas catalogadas separadamente."],
  "V1 Hug": [["Estude V1 Tech primeiro.", "Compare a técnica com Hug convencional.", "Analise as diferenças na trajetória."], "Grave as execuções para identificar quais elementos pertencem à família V1."],
  "V1 Bluetooth Hug": [["Domine V1 e Bluetooth Hug separadamente.", "Observe a continuidade entre as duas mecânicas.", "Compare a execução com V1 Hug."], "Analise as diferenças entre as versões que utilizam e não utilizam Bluetooth."],
  "Moonbound Reverse": [["Aprenda Moonbound e Reverse individualmente.", "Observe a orientação da câmera durante a execução.", "Compare a trajetória com Moonbound convencional."], "Analise a diferença entre o movimento vertical e a mudança de direção."],
  "Reverse Double Hug": [["Domine Hug e Reverse antes.", "Observe as duas interações separadamente.", "Compare gravações completas.", "Identifique em qual transição a execução deixa de ser consistente."], "Priorize entender a estrutura da combinação, em vez de memorizar apenas uma demonstração."],
  "Pallet Slide": [["Estude a geometria do pallet.", "Observe as diferenças entre pallets de mapas diferentes.", "Analise a interação entre a colisão e a superfície."], "Compare gravações de diferentes ângulos para entender quais características do pallet influenciam a técnica."],
  "Urosnap": [["Observe como a câmera influencia a direção final.", "Compare a execução com Flick convencional.", "Analise a movimentação em câmera lenta."], "Observe a diferença entre a orientação visual e a trajetória efetiva."],
  "Scootslide": [["Estude a relação entre o movimento lateral e as estruturas.", "Observe como a superfície interfere no deslocamento.", "Compare com Wall Slide."], "Analise a continuidade do movimento durante a interação."],
  "Moontooth": [["Estude Moonbound e Zeyyn Tooth separadamente.", "Compare a trajetória das duas técnicas.", "Observe a interação com estruturas de diferentes alturas."], "Identifique quais características são específicas do Moontooth."]
};

// Aplica os tips nas techs
TECHS.forEach(t => {
  const k = TIPS[t.nome];
  if (k) {
    t.dicas = k[0];
    t.avancada = k[1];
  }
});

/* Dicas gerais */
const DICAS = [
  { t: "FPS e consistência", d: "O comportamento de algumas técnicas de Hug foi documentado como dependente da taxa de quadros. Não existe uma configuração universal que garanta a mesma execução para todos." },
  { t: "Sensibilidade", d: "Mantenha uma configuração consistente enquanto aprende. Alterar a sensibilidade constantemente dificulta comparar resultados." },
  { t: "Consistência", d: "não fique triste caso não consiga acertar de primeira, segunda, terceira, decima tentativa, Techs de Wesker alem de tudo, são bugs de colisão com estruturas, identifique os padrões delas, dos seus Dashs, aplique quantas vezes forem necessarias, apenas, não desista." },
  { t: "Conhecimento dos mapas", d: "Aprenda quais estruturas possuem superfícies, bordas e colisões diferentes. Uma técnica não necessariamente terá o mesmo comportamento em todas elas." },
  { t: "Escadinha", d: "Wesker e igual uma escada, ele é por degrais de aprendizados, comece pelo o facil, depois intermediario e por fim, avançado, que você ira dominalo por completo, e se você for persistente, ira dominar o Wesker." }
];

/* Curiosidades por categoria */
const CURIOS = [
  { t: "Hug Tech", tag: "Hug", d: "O nome Hug vem da ideia de utilizar as estruturas como referência para realizar curvas extremamente próximas às paredes. É uma das famílias mais conhecidas entre os jogadores avançados de Wesker." },
  { t: "Bluetooth Tech", tag: "Bluetooth", d: "O nome Bluetooth faz referência à sensação de realizar interações à distância com estruturas e colisões. A família ficou conhecida pelas possibilidades de interação pouco intuitivas com o ambiente." },
  { t: "Flick Tech", tag: "Flick", d: "Os Flicks permitem alterar rapidamente a direção do movimento durante o uso do poder. Pequenas diferenças na execução podem mudar completamente a trajetória do Wesker." },
  { t: "Rebound Tech", tag: "Rebound", d: "Os Rebounds exploram as interações do poder com obstáculos. Uma das características mais interessantes dessa família é a possibilidade de aproveitar o ambiente para alterar a movimentação." },
  { t: "Moonbound Tech", tag: "Moonbound", d: "O nome Moonbound é uma das nomenclaturas mais características da comunidade de Wesker. Suas variações mostram como jogadores foram explorando diferentes possibilidades de movimentação." },
  { t: "Sky Tech", tag: "Sky", d: "As técnicas Sky chamam atenção por explorarem movimentos verticais. São especialmente interessantes de observar em mapas com diferentes alturas." },
  { t: "Slide / Collision Tech", tag: "Slide", d: "Nem toda interação interessante do Wesker acontece durante um ataque. Algumas técnicas exploram justamente a maneira como o personagem interage com paredes, pallets e outras estruturas." },
  { t: "Reverse Tech", tag: "Reverse", d: "As técnicas Reverse exploram variações de direção e execução. São um bom exemplo de como uma mesma família de mecânicas pode gerar diversas combinações." },
  { t: "Insta", tag: "Insta", d: "O termo é utilizado para identificar variações que priorizam uma execução instantânea ou rápida." },
  { t: "V1", tag: "V1", d: "O nome V1 ajuda a identificar uma família específica de técnicas e suas variações." },
  { t: "Z1", tag: "Z1", d: "É uma nomenclatura utilizada para diferenciar técnicas de uma mesma linhagem." },
  { t: "Zeyyn", tag: "Zeyyn", d: "O nome está associado à nomenclatura da comunidade, que frequentemente homenageia jogadores e criadores." },
  { t: "MJ", tag: "MJ", d: "Uma família de técnicas identificada por uma nomenclatura própria." },
  { t: "Omni", tag: "Omni", d: "O nome aparece em combinações avançadas de técnicas do Wesker." },
  { t: "Double", tag: "Double", d: "Identifica variações que envolvem uma combinação dupla de movimentos." },
  { t: "Urobend", tag: "Urobend", d: "Uma das nomenclaturas que fazem referência ao próprio poder Uroboros." }
];

/* Referências */
const REFS = [
  { t: "SaltNest — Every Wesker Hug Tech in 2026", u: "https://www.youtube.com/watch?v=oPlzfgs-M6I", d: "Catálogo atualizado com ênfase em variantes de Hug." },
  { t: "Volkuz — How to Do All Wesker Techs", u: "https://www.youtube.com/watch?v=NyOFAQ6JSEA", d: "Fundamentos, Urobend, Rebound, Hug, Moonbound e Zeyyn." },
  { t: "Steam Guide — About HugTech on Wesker", u: "https://steamcommunity.com/sharedfiles/filedetails/?id=3451114464", d: "Explicações e observações sobre estruturas." },
  { t: "Lorean — Guia Hug Tech", u: "https://www.youtube.com/watch?v=seFISaBAV3I&t=544s", d: "Explicações sobre a grande maioria das techs que eu conhecia na época." }
];

const EXTRA = [];

/* Trilha de aprendizado sugerida (ordem recomendada) */
const TRILHA = [
  { nivel: "Fundamentos", desc: "Entenda como o dash funciona com e sem obstáculos." },
  { nivel: "Iniciante", desc: "Urobend, Rebound, Sky, Flick, Normal Hug..." },
  { nivel: "Intermediário", desc: "Hug Tech, Insta Hug, Bluetooth, Moonbound, Rebound Hug..." },
  { nivel: "Avançado", desc: "Combinações de Bluetooth + Rebound + Insta, Reverse, Z1..." },
  { nivel: "Extremo", desc: "Reverse Insta, Omni, V1, Moontooth, 360..." }
];

/* ===== GRUPOS DAS CATEGORIAS (botões do filtro de techs) =====
   Cada grupo mostra suas categorias lado a lado. Categoria que não estiver
   em nenhum grupo aparece sozinha em "Outras", então nada some do site. */
const GRUPOS = [
  { t: "Fundamentos e movimentos", cats: ["Fundamentos", "Urobend", "Flick", "Sky", "Snap"] },
  { t: "Colisões", cats: ["Skinny", "Slide", "Collision"] },
  { t: "Hug e Bluetooth", cats: ["Hug", "Bluetooth"] },
  { t: "Rebound e Moonbound", cats: ["Rebound", "Moonbound"] },
  { t: "Variações", cats: ["Insta", "Reverse", "Omni", "Double"] },
  { t: "Famílias da comunidade", cats: ["V1", "Z1", "Zeyyn", "MJ"] }
];
