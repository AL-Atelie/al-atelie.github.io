// Para cadastrar uma peça, duplique um bloco { ... }, mantendo a vírgula.
// Use caminhos locais como "img/peca.webp" e "modelos/peca.glb".
// Com duas cores, preencha cor, outra, outraCor e altOutra como no balde.
// Opcionalmente, marque uma peça por categoria com capa: true para o mosaico.
const ITENS = [
  {
    "nome": "Bandeja organizadora de maquiagem",
    "categoria": "Organização",
    "preco": "Sob consulta",
    "foto": "img/bandeja-organizadora-de-maquiagem.webp",
    "modelo": "",
    "alt": "Bandeja branca canelada com divisórias para cosméticos e pincéis"
  },
  {
    "nome": "Porta-guardanapo de laço",
    "categoria": "Casa",
    "preco": "Sob consulta",
    "foto": "img/porta-guardanapo-de-laco.webp",
    "modelo": "",
    "alt": "Laço dourado prendendo um guardanapo verde sobre a mesa"
  },
  {
    "nome": "Jogo quatro em linha",
    "categoria": "Games",
    "preco": "Sob consulta",
    "foto": "img/jogo-quatro-em-linha.webp",
    "modelo": "",
    "alt": "Grade azul vertical com fichas vermelhas e azuis"
  },
  {
    "nome": "Chaveiro de nome com pingente",
    "categoria": "Personalizados",
    "preco": "Sob consulta",
    "foto": "img/chaveiro-de-nome-com-pingente.webp",
    "modelo": "",
    "alt": "Chaveiros em tons pastel com nomes e pequenos pingentes"
  },
  {
    "nome": "Jacaré articulado",
    "categoria": "Brinquedos",
    "preco": "Sob consulta",
    "foto": "img/jacare-articulado.webp",
    "modelo": "",
    "alt": "Jacaré verde com corpo segmentado e cauda comprida"
  },
  {
    "nome": "Topo de bolo Happy New Year",
    "categoria": "Festas",
    "preco": "Sob consulta",
    "foto": "img/topo-de-bolo-happy-new-year.webp",
    "modelo": "",
    "alt": "Letras cursivas pretas sobre bolo branco"
  },
  {
    "nome": "Vaso espiral para flores",
    "categoria": "Decoração",
    "preco": "Sob consulta",
    "foto": "img/vaso-espiral-para-flores.webp",
    "modelo": "",
    "alt": "Vasos rosa, amarelo e verde com tulipas"
  },
  {
    "nome": "Haste com nome personalizado",
    "categoria": "Personalizados",
    "preco": "Sob consulta",
    "foto": "img/haste-com-nome-personalizado.webp",
    "modelo": "",
    "alt": "Haste azul com o nome Arthur na vertical"
  },
  {
    "nome": "Placa de mesa personalizada",
    "categoria": "Personalizados",
    "preco": "Sob consulta",
    "foto": "img/placa-de-mesa-personalizada.webp",
    "modelo": "",
    "alt": "Placa azul com letras douradas e suporte inclinado"
  },
  {
    "nome": "Nome decorativo em duas camadas",
    "categoria": "Personalizados",
    "preco": "Sob consulta",
    "foto": "img/nome-decorativo-em-duas-camadas.webp",
    "modelo": "",
    "alt": "Nomes Bianca e Maria em relevo rosa e cinza"
  },
  {
    "nome": "Pote redondo com tampa de rosca",
    "categoria": "Organização",
    "preco": "Sob consulta",
    "foto": "img/pote-redondo-com-tampa-de-rosca.webp",
    "modelo": "",
    "alt": "Pote bege aberto com a tampa apoiada ao lado"
  },
  {
    "nome": "Caixa retangular canelada com tampa",
    "categoria": "Organização",
    "preco": "Sob consulta",
    "foto": "img/caixa-retangular-canelada-com-tampa.webp",
    "modelo": "",
    "alt": "Caixa azul-marinho com laterais caneladas"
  },
  {
    "nome": "Identificador de copo com nome",
    "categoria": "Personalizados",
    "preco": "Sob consulta",
    "foto": "img/identificador-de-copo-com-nome.webp",
    "modelo": "",
    "alt": "Marcador preto com nome preso à borda de um copo transparente"
  },
  {
    "nome": "Identificador de lápis com nome",
    "categoria": "Personalizados",
    "preco": "Sob consulta",
    "foto": "img/identificador-de-lapis-com-nome.webp",
    "modelo": "",
    "alt": "Lápis coloridos com nomes em relevo"
  },
  {
    "nome": "Chaveiro de nome com contorno",
    "categoria": "Personalizados",
    "preco": "Sob consulta",
    "foto": "img/chaveiro-de-nome-com-contorno.webp",
    "modelo": "",
    "alt": "Chaveiros coloridos com letras brancas e argolas"
  },
  {
    "nome": "Organizador de papéis em níveis",
    "categoria": "Organização",
    "preco": "Sob consulta",
    "foto": "img/organizador-de-papeis-em-niveis.webp",
    "modelo": "",
    "alt": "Estrutura branca com bandejas coloridas sobrepostas"
  },
  {
    "nome": "Organizador de mesa com suporte para celular",
    "categoria": "Organização",
    "preco": "Sob consulta",
    "foto": "img/organizador-de-mesa-com-suporte-para-celular.webp",
    "modelo": "",
    "alt": "Organizador preto e laranja com celular e porta-lápis"
  },
  {
    "nome": "Inicial decorativa com nome",
    "categoria": "Personalizados",
    "preco": "Sob consulta",
    "foto": "img/inicial-decorativa-com-nome.webp",
    "modelo": "",
    "alt": "Letra M azul com nome em branco sobreposto"
  },
  {
    "nome": "Letreiro de nome cursivo",
    "categoria": "Personalizados",
    "preco": "Sob consulta",
    "foto": "img/letreiro-de-nome-cursivo.webp",
    "modelo": "",
    "alt": "Nome Leonardo em azul-claro com contorno branco"
  },
  {
    "nome": "Chaveiro de nome cursivo",
    "categoria": "Personalizados",
    "preco": "Sob consulta",
    "foto": "img/chaveiro-de-nome-cursivo.webp",
    "modelo": "",
    "alt": "Chaveiro azul com nome Antonio em branco e corrente metálica"
  },
  {
    "nome": "Nomes personalizados com símbolos",
    "categoria": "Personalizados",
    "preco": "Sob consulta",
    "foto": "img/nomes-personalizados-com-simbolos.webp",
    "modelo": "",
    "alt": "Letras em diferentes estilos e cores com pequenos desenhos"
  },
  {
    "nome": "Organizador vertical com divisórias",
    "categoria": "Organização",
    "preco": "Sob consulta",
    "foto": "img/organizador-vertical-com-divisorias.webp",
    "modelo": "",
    "alt": "Duas torres estreitas em azul e amarelo com nichos inclinados"
  },
  {
    "nome": "Caixa organizadora de pilhas AA e AAA",
    "categoria": "Organização",
    "preco": "Sob consulta",
    "foto": "img/caixa-organizadora-de-pilhas-aa-e-aaa.webp",
    "modelo": "",
    "alt": "Caixas brancas abertas com pilhas separadas por tamanho"
  },
  {
    "nome": "Organizador de mesa com gaveta",
    "categoria": "Organização",
    "preco": "Sob consulta",
    "foto": "img/organizador-de-mesa-com-gaveta.webp",
    "modelo": "",
    "alt": "Organizador rosa com compartimentos para canetas e gaveta frontal"
  },
  {
    "nome": "Divisórias de gaveta para talheres",
    "categoria": "Organização",
    "preco": "Sob consulta",
    "foto": "img/divisorias-de-gaveta-para-talheres.webp",
    "modelo": "",
    "alt": "Gaveta com talheres separados em compartimentos"
  },
  {
    "nome": "Mini molduras ornamentais",
    "categoria": "Decoração",
    "preco": "Sob consulta",
    "foto": "img/mini-molduras-ornamentais.webp",
    "modelo": "",
    "alt": "Molduras brancas ovais e retangulares com bordas trabalhadas"
  },
  {
    "nome": "Organizador de bancada com bandeja",
    "categoria": "Organização",
    "preco": "Sob consulta",
    "foto": "img/organizador-de-bancada-com-bandeja.webp",
    "modelo": "",
    "alt": "Conjunto de recipientes brancos sobre bandeja bege"
  },
  {
    "nome": "Miniatura de carro off-road",
    "categoria": "Brinquedos",
    "preco": "Sob consulta",
    "foto": "img/miniatura-de-carro-off-road.webp",
    "modelo": "",
    "alt": "Pequeno carro cinza com janelas e rodas em relevo"
  },
  {
    "nome": "Miniatura de cachorro de orelhas longas",
    "categoria": "Decoração",
    "preco": "Sob consulta",
    "foto": "img/miniatura-de-cachorro-de-orelhas-longas.webp",
    "modelo": "",
    "alt": "Cachorro preto com orelhas caídas"
  },
  {
    "nome": "Porta-canetas com suporte para bloco",
    "categoria": "Organização",
    "preco": "Sob consulta",
    "foto": "img/porta-canetas-com-suporte-para-bloco.webp",
    "modelo": "",
    "alt": "Organizador azul com canetas e bloco espiral"
  },
  {
    "nome": "Miniatura de rena",
    "categoria": "Decoração",
    "preco": "Sob consulta",
    "foto": "img/miniatura-de-rena.webp",
    "modelo": "",
    "alt": "Rena marrom com chifres escuros entre os dedos"
  },
  {
    "nome": "Mini estante de livros",
    "categoria": "Decoração",
    "preco": "Sob consulta",
    "foto": "img/mini-estante-de-livros.webp",
    "modelo": "",
    "alt": "Estantes marrons com fileiras de livros vermelhos"
  },
  {
    "nome": "Mini patinhos",
    "categoria": "Brinquedos",
    "preco": "Sob consulta",
    "foto": "img/mini-patinhos.webp",
    "modelo": "",
    "alt": "Grupo de patinhos amarelos com bico laranja"
  },
  {
    "nome": "Miniatura de cachorro salsicha",
    "categoria": "Decoração",
    "preco": "Sob consulta",
    "foto": "img/miniatura-de-cachorro-salsicha.webp",
    "modelo": "",
    "alt": "Cachorrinho marrom sobre a ponta de um dedo"
  },
  {
    "nome": "Mini coelhos",
    "categoria": "Decoração",
    "preco": "Sob consulta",
    "foto": "img/mini-coelhos.webp",
    "modelo": "",
    "alt": "Coelhinhos de orelhas compridas em verde, branco e preto"
  },
  {
    "nome": "Miniatura de banana",
    "categoria": "Decoração",
    "preco": "Sob consulta",
    "foto": "img/miniatura-de-banana.webp",
    "modelo": "",
    "alt": "Banana amarela em miniatura na ponta de um dedo"
  },
  {
    "nome": "Torre de dados casa medieval",
    "categoria": "Games",
    "preco": "Sob consulta",
    "foto": "img/torre-de-dados-casa-medieval.webp",
    "modelo": "",
    "alt": "Casa com telhado escuro e pátio cercado para dados"
  },
  {
    "nome": "Torre de dados castelo",
    "categoria": "Games",
    "preco": "Sob consulta",
    "foto": "img/torre-de-dados-castelo.webp",
    "modelo": "",
    "alt": "Torre preta com ameias e bandeja para dados"
  },
  {
    "nome": "Xadrez com personagens coloridos",
    "categoria": "Games",
    "preco": "Sob consulta",
    "foto": "img/xadrez-com-personagens-coloridos.webp",
    "modelo": "",
    "alt": "Tabuleiro quadriculado com peças coloridas e caixas ao fundo"
  },
  {
    "nome": "Jogo de sequência de cores",
    "categoria": "Games",
    "preco": "Sob consulta",
    "foto": "img/jogo-de-sequencia-de-cores.webp",
    "modelo": "",
    "alt": "Tabuleiro vermelho perfurado com pinos e estojo preto"
  },
  {
    "nome": "Torre de dados com arco",
    "categoria": "Games",
    "preco": "Sob consulta",
    "foto": "img/torre-de-dados-com-arco.webp",
    "modelo": "",
    "alt": "Torre cinza com textura de pedra e abertura em arco"
  },
  {
    "nome": "Pedestal decorativo fundo do mar",
    "categoria": "Decoração",
    "preco": "Sob consulta",
    "foto": "img/pedestal-decorativo-fundo-do-mar.webp",
    "modelo": "",
    "alt": "Pedestais em tons pastel com caudas de sereia e estrelas-do-mar"
  },
  {
    "nome": "Torre de dados dragão",
    "categoria": "Games",
    "preco": "Sob consulta",
    "foto": "img/torre-de-dados-dragao.webp",
    "modelo": "",
    "alt": "Dragão branco de boca aberta com bandeja circular"
  },
  {
    "nome": "Estojo para dados de RPG",
    "categoria": "Games",
    "preco": "Sob consulta",
    "foto": "img/estojo-para-dados-de-rpg.webp",
    "modelo": "",
    "alt": "Estojos com torre, dados e bandeja em duas combinações de cores"
  },
  {
    "nome": "Torre de dados com escada em espiral",
    "categoria": "Games",
    "preco": "Sob consulta",
    "foto": "img/torre-de-dados-com-escada-em-espiral.webp",
    "modelo": "",
    "alt": "Torre dourada com escada externa e dados na base"
  },
  {
    "nome": "Estátua de dragão alado com chamas",
    "categoria": "Decoração",
    "preco": "Sob consulta",
    "foto": "img/estatua-de-dragao-alado-com-chamas.webp",
    "modelo": "",
    "alt": "Duas versões de dragão alado com chamas na cauda e na base"
  },
  {
    "nome": "Jogo da forca",
    "categoria": "Games",
    "preco": "Sob consulta",
    "foto": "img/jogo-da-forca.webp",
    "modelo": "",
    "alt": "Tabuleiro preto com letras, forca e peças amarelas"
  },
  {
    "nome": "Escultura de dois rostos",
    "categoria": "Decoração",
    "preco": "Sob consulta",
    "foto": "img/escultura-de-dois-rostos.webp",
    "modelo": "",
    "alt": "Dois rostos brancos frente a frente sobre uma base entrelaçada"
  },
  {
    "nome": "Escultura abstrata de figura sentada",
    "categoria": "Decoração",
    "preco": "Sob consulta",
    "foto": "img/escultura-abstrata-de-figura-sentada.webp",
    "modelo": "",
    "alt": "Figura bege sentada com as mãos junto ao rosto"
  },
  {
    "nome": "Mini cachorro balão",
    "categoria": "Decoração",
    "preco": "Sob consulta",
    "foto": "img/mini-cachorro-balao.webp",
    "modelo": "",
    "alt": "Cachorrinho rosa em formato de balão sobre um dedo"
  },
  {
    "nome": "Topo de bolo casal de noivos",
    "categoria": "Festas",
    "preco": "Sob consulta",
    "foto": "img/topo-de-bolo-casal-de-noivos.webp",
    "modelo": "",
    "alt": "Escultura branca de noivos abraçados"
  },
  {
    "nome": "Topo de bolo com frase personalizada",
    "categoria": "Festas",
    "preco": "Sob consulta",
    "foto": "img/topo-de-bolo-com-frase-personalizada.webp",
    "modelo": "",
    "alt": "Topo rosa com texto em relevo e haste central"
  },
  {
    "nome": "Topo de bolo Happy Birthday pixelado",
    "categoria": "Festas",
    "preco": "Sob consulta",
    "foto": "img/topo-de-bolo-happy-birthday-pixelado.webp",
    "modelo": "",
    "alt": "Letras verdes em blocos com contorno preto e duas hastes"
  },
  {
    "nome": "Topo de bolo Happy Birthday cursivo",
    "categoria": "Festas",
    "preco": "Sob consulta",
    "foto": "img/topo-de-bolo-happy-birthday-cursivo.webp",
    "modelo": "",
    "alt": "Letras lilás em duas linhas com haste central"
  },
  {
    "nome": "Topo de bolo Happy Birthday Beautiful",
    "categoria": "Festas",
    "preco": "Sob consulta",
    "foto": "img/topo-de-bolo-happy-birthday-beautiful.webp",
    "modelo": "",
    "alt": "Topo dourado com letras ornamentais e flores sobre o bolo"
  },
  {
    "nome": "Topo de bolo com nome e idade",
    "categoria": "Festas",
    "preco": "Sob consulta",
    "foto": "img/topo-de-bolo-com-nome-e-idade.webp",
    "modelo": "",
    "alt": "Número sete verde-claro com nome amarelo em relevo"
  },
  {
    "nome": "Vaso canelado com boca inclinada",
    "categoria": "Decoração",
    "preco": "Sob consulta",
    "foto": "img/vaso-canelado-com-boca-inclinada.webp",
    "modelo": "",
    "alt": "Vaso bege com base arredondada e abertura assimétrica"
  },
  {
    "nome": "Gancho de parede para chaves",
    "categoria": "Organização",
    "preco": "Sob consulta",
    "foto": "img/gancho-de-parede-para-chaves.webp",
    "modelo": "",
    "alt": "Gancho cinza com chaves e controle pendurados"
  },
  {
    "nome": "Vaso escultural de folhas",
    "categoria": "Decoração",
    "preco": "Sob consulta",
    "foto": "img/vaso-escultural-de-folhas.webp",
    "modelo": "",
    "alt": "Vaso claro com formas onduladas que lembram folhas sobrepostas"
  },
  {
    "nome": "Escultura abstrata alongada",
    "categoria": "Decoração",
    "preco": "Sob consulta",
    "foto": "img/escultura-abstrata-alongada.webp",
    "modelo": "",
    "alt": "Figura preta alta de linhas curvas e base arredondada"
  },
  {
    "nome": "Pote com tampa e textura de ondas",
    "categoria": "Organização",
    "preco": "Sob consulta",
    "foto": "img/pote-com-tampa-e-textura-de-ondas.webp",
    "modelo": "",
    "alt": "Potes rosa-escuro de duas alturas com puxador redondo"
  },
  {
    "nome": "Escultura de figura lendo",
    "categoria": "Decoração",
    "preco": "Sob consulta",
    "foto": "img/escultura-de-figura-lendo.webp",
    "modelo": "",
    "alt": "Figura sentada de pernas cruzadas com livro aberto"
  },
  {
    "nome": "Vaso branco com frisos em espiral",
    "categoria": "Decoração",
    "preco": "Sob consulta",
    "foto": "img/vaso-branco-com-frisos-em-espiral.webp",
    "modelo": "",
    "alt": "Vaso branco de gargalo estreito e linhas torcidas"
  },
  {
    "nome": "Escultura de cavalo em movimento",
    "categoria": "Decoração",
    "preco": "Sob consulta",
    "foto": "img/escultura-de-cavalo-em-movimento.webp",
    "modelo": "",
    "alt": "Cavalo branco com crina e cauda onduladas"
  },
  {
    "nome": "Cabideiro de parede com ganchos angulares",
    "categoria": "Organização",
    "preco": "Sob consulta",
    "foto": "img/cabideiro-de-parede-com-ganchos-angulares.webp",
    "modelo": "",
    "alt": "Barra marrom com cinco ganchos, chaves e toalha"
  },
  {
    "nome": "Vaso com textura de bolhas",
    "categoria": "Decoração",
    "preco": "Sob consulta",
    "foto": "img/vaso-com-textura-de-bolhas.webp",
    "modelo": "",
    "alt": "Vasos branco, azul e preto com relevo arredondado"
  },
  {
    "nome": "Cachepô facetado",
    "categoria": "Decoração",
    "preco": "Sob consulta",
    "foto": "img/cachepo-facetado.webp",
    "modelo": "",
    "alt": "Cachepô branco geométrico com suculenta"
  },
  {
    "nome": "Cachepô canelado com pratinho",
    "categoria": "Decoração",
    "preco": "Sob consulta",
    "foto": "img/cachepo-canelado-com-pratinho.webp",
    "modelo": "",
    "alt": "Cachepô verde-oliva baixo sobre base circular"
  },
  {
    "nome": "Cobra articulada",
    "categoria": "Brinquedos",
    "preco": "Sob consulta",
    "foto": "img/cobra-articulada.webp",
    "modelo": "",
    "alt": "Cobras flexíveis com segmentos coloridos"
  },
  {
    "nome": "Cachepô bicolor",
    "categoria": "Decoração",
    "preco": "Sob consulta",
    "foto": "img/cachepo-bicolor.webp",
    "modelo": "",
    "alt": "Cachepô marrom e branco com planta de folhas verdes"
  },
  {
    "nome": "Gancho de parede gatinho",
    "categoria": "Organização",
    "preco": "Sob consulta",
    "foto": "img/gancho-de-parede-gatinho.webp",
    "modelo": "",
    "alt": "Cabeça de gato rosa sobre base redonda"
  },
  {
    "nome": "Gancho de parede elefante",
    "categoria": "Organização",
    "preco": "Sob consulta",
    "foto": "img/gancho-de-parede-elefante.webp",
    "modelo": "",
    "alt": "Elefante cinza com a tromba levantada"
  },
  {
    "nome": "Gancho de parede coelho",
    "categoria": "Organização",
    "preco": "Sob consulta",
    "foto": "img/gancho-de-parede-coelho.webp",
    "modelo": "",
    "alt": "Gancho rosa com orelhas compridas"
  },
  {
    "nome": "Gancho de parede golfinho",
    "categoria": "Organização",
    "preco": "Sob consulta",
    "foto": "img/gancho-de-parede-golfinho.webp",
    "modelo": "",
    "alt": "Golfinho azul-claro sobre base branca"
  },
  {
    "nome": "Gancho de parede curvo",
    "categoria": "Organização",
    "preco": "Sob consulta",
    "foto": "img/gancho-de-parede-curvo.webp",
    "modelo": "",
    "alt": "Gancho laranja com dois pontos de fixação"
  },
  {
    "nome": "Suporte de prateleira com reforço",
    "categoria": "Casa",
    "preco": "Sob consulta",
    "foto": "img/suporte-de-prateleira-com-reforco.webp",
    "modelo": "",
    "alt": "Suporte cinza vazado com braço diagonal"
  },
  {
    nome: "Pote com 4 divisórias",
    categoria: "Organização",
    preco: "Sob consulta",
    foto: "img/pote.webp",
    modelo: "",
    alt: "Pote rosa com tampa e quatro divisórias internas"
  },
  {
    nome: "Balde com 4 compartimentos",
    categoria: "Casa",
    preco: "Sob consulta",
    foto: "img/balde-rosa.webp",
    modelo: "",
    outra: "img/balde-verde.webp",
    alt: "Balde rosa com quatro compartimentos e tampa separada",
    altOutra: "Balde verde com quatro compartimentos e tampa separada",
    cor: "rosa",
    outraCor: "verde"
  },
  {
    nome: "Porta-copo com alça",
    categoria: "Casa",
    preco: "Sob consulta",
    foto: "img/porta-copos.webp",
    modelo: "",
    alt: "Porta-copos com alça em rosa, verde e bege"
  },
  {
    nome: "Porta-filtro de café canelado",
    categoria: "Casa",
    preco: "Sob consulta",
    foto: "img/porta-filtro.webp",
    modelo: "",
    alt: "Porta-filtro bege com laterais caneladas"
  },
  {
    nome: "Prateleira arco de 2 andares",
    categoria: "Organização",
    preco: "Sob consulta",
    foto: "img/prateleira.webp",
    modelo: "",
    alt: "Prateleira rosa e branca com laterais em arco"
  },
  {
    nome: "Porta-controles remotos",
    categoria: "Organização",
    preco: "Sob consulta",
    foto: "img/porta-controles.webp",
    modelo: "",
    alt: "Porta-controles branco com dois controles remotos"
  },
  {
    nome: "Porta-cotonetes coelho",
    categoria: "Organização",
    preco: "Sob consulta",
    foto: "img/coelho.webp",
    modelo: "",
    alt: "Coelho branco com hastes de algodão nas costas"
  },
  {
    nome: "Suporte para jogos de Switch",
    categoria: "Games",
    preco: "Sob consulta",
    foto: "img/suporte-jogos.webp",
    modelo: "",
    alt: "Suporte vermelho com divisórias para jogos de Switch"
  },
  {
    nome: "Suporte de controle Yoshi",
    categoria: "Games",
    preco: "Sob consulta",
    foto: "img/suporte-controle.webp",
    modelo: "",
    alt: "Yoshi verde segurando um controle preto",
    capa: true
  },
  {
    nome: "Estojo personalizado com nome",
    categoria: "Personalizados",
    preco: "Sob consulta",
    foto: "img/estojo.webp",
    modelo: "",
    alt: "Estojo lilás e turquesa com o nome Alice"
  },
  {
    nome: "Kit sorveteria",
    categoria: "Brinquedos",
    preco: "Sob consulta",
    foto: "img/sorveteria.webp",
    modelo: "",
    alt: "Balcão rosa com três casquinhas de sorvete"
  },
  {
    nome: "Kit panelinhas",
    categoria: "Brinquedos",
    preco: "Sob consulta",
    foto: "img/panelinhas.webp",
    modelo: "",
    alt: "Duas panelinhas brancas com tampas e uma frigideira",
    capa: true
  },
  {
    nome: "Kit donuts",
    categoria: "Brinquedos",
    preco: "Sob consulta",
    foto: "img/donuts.webp",
    modelo: "",
    alt: "Donuts coloridos com coberturas e confeitos"
  },
  {
    nome: "Kit cozinha sensorial Macarrãozinho",
    categoria: "Brinquedos",
    preco: "Sob consulta",
    foto: "img/kit-macarrao.webp",
    modelo: "",
    alt: "Prato de macarrão com tomates e acompanhamentos"
  },
  {
    nome: "Kit dinossauros com baú personalizado",
    categoria: "Brinquedos",
    preco: "Sob consulta",
    foto: "img/dinos.webp",
    modelo: "",
    alt: "Baú marrom aberto com dinossauros coloridos"
  },
  {
    nome: "Mini toppers 2027",
    categoria: "Festas",
    preco: "Sob consulta",
    foto: "img/toppers-2027.webp",
    modelo: "",
    alt: "Quatro mini toppers dourados sobre doces"
  },
  {
    nome: "Topo de bolo 2027",
    categoria: "Festas",
    preco: "Sob consulta",
    foto: "img/topo-2027.webp",
    modelo: "",
    alt: "Topo dourado com estrelas e o número 2027"
  },
  {
    nome: "Topo de bolo Merry Christmas",
    categoria: "Festas",
    preco: "Sob consulta",
    foto: "img/topo-natal.webp",
    modelo: "",
    alt: "Topo vermelho com a frase Merry Christmas"
  },
  {
    nome: "Enfeite Ele Vive",
    categoria: "Decoração",
    preco: "Sob consulta",
    foto: "img/ele-vive.webp",
    modelo: "",
    alt: "Enfeite branco e dourado com a frase Ele Vive"
  },
  {
    nome: "Porta-guardanapo de Natal com rena",
    categoria: "Festas",
    preco: "Sob consulta",
    foto: "img/porta-guardanapo.webp",
    modelo: "",
    alt: "Porta-guardanapo com silhueta de rena"
  },
  {
    nome: "Caixa organizadora de fraldas",
    categoria: "Organização",
    preco: "Sob consulta",
    foto: "img/caixa-fraldas.webp",
    modelo: "",
    alt: "Caixa branca com abertura frontal para fraldas"
  },
  {
    nome: "Porta-algodão e cotonetes canelado",
    categoria: "Organização",
    preco: "Sob consulta",
    foto: "img/algodao-cotonete.webp",
    modelo: "",
    alt: "Dois recipientes canelados com algodão e cotonetes"
  },
  {
    nome: "Topo de bolo de Natal colorido",
    categoria: "Festas",
    preco: "Sob consulta",
    foto: "img/topo-natal-colorido.webp",
    modelo: "",
    alt: "Topo Merry Christmas colorido com presentes"
  },
  {
    nome: "Enfeite lhama com cachecol",
    categoria: "Decoração",
    preco: "Sob consulta",
    foto: "img/lhama.webp",
    modelo: "",
    alt: "Lhama clara com cachecol"
  },
  {
    nome: "Porta-filtro de café grão",
    categoria: "Casa",
    preco: "Sob consulta",
    foto: "img/filtro-cafe.webp",
    modelo: "",
    alt: "Porta-filtro com desenho vazado de um grão de café"
  },
  {
    nome: "Suporte dobrável para celular",
    categoria: "Organização",
    preco: "Sob consulta",
    foto: "img/suporte-celular.webp",
    modelo: "",
    alt: "Celular em suporte rosa e exemplo dobrado"
  },
];
