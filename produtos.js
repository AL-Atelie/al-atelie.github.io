// Para cadastrar uma peça, duplique um bloco { ... }, mantendo a vírgula.
// Use caminhos locais como "img/peca.webp" e "modelos/peca.glb".
// Com duas cores, preencha cor, outra, outraCor e altOutra como no balde.
// Opcionalmente, marque uma peça por categoria com capa: true para o mosaico.
const ITENS = [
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
