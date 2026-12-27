'use strict';

(() => {
  const $ = seletor => document.querySelector(seletor);
  const busca = $('#busca');
  const filtros = $('#filtros');
  const modal = $('dialog');
  const grade = $('#grade');
  const modeloCard = $('#produto').content.firstElementChild;
  const whatsapp = $('#whatsapp').href;
  const normalizar = texto => texto.normalize('NFD').replace(/\p{M}/gu, '').toLowerCase().trim();
  let atual = null;

  function iniciarMenus() {
    const contatos = $('.contatos');
    const botao = $('#menu-mobile');
    const navegacao = $('.navegacao');
    const compacto = matchMedia('(max-width: 48rem)');
    const abrir = ativo => botao.setAttribute('aria-expanded', String(ativo));
    botao.hidden = false;
    botao.addEventListener('click', () => abrir(botao.getAttribute('aria-expanded') !== 'true'));
    compacto.addEventListener('change', () => abrir(false));

    function fecharFora(evento) {
      const ativouLink = evento.type === 'click' && evento.target.closest('a');
      if (ativouLink || !contatos.contains(evento.target)) contatos.open = false;
      if (ativouLink || !navegacao.contains(evento.target)) abrir(false);
    }
    document.addEventListener('click', fecharFora);
    document.addEventListener('focusin', fecharFora);
    document.addEventListener('keydown', evento => {
      if (evento.key !== 'Escape') return;
      if (contatos.open) {
        contatos.open = false;
        $('#contato').focus();
      } else if (botao.getAttribute('aria-expanded') === 'true') {
        abrir(false);
        botao.focus();
      }
    });
  }

  function prepararLista(lista) {
    return lista.filter(item =>
      typeof item?.nome === 'string' && item.nome.trim() &&
      typeof item.categoria === 'string' && item.categoria.trim()
    ).map(item => ({
      ...item,
      nome: item.nome.trim(),
      categoria: item.categoria.trim(),
      preco: typeof item.preco === 'string' && item.preco.trim() ? item.preco : 'Sob consulta',
      outra: Midia.fotoValida(item.outra) ? item.outra : '',
      termo: normalizar(item.nome),
      alternativa: false
    }));
  }

  function corAtual(item) {
    return item.alternativa ? item.outraCor : item.cor;
  }

  function atualizarPedido(item, destino) {
    const cor = corAtual(item);
    const descricao = item.nome + (cor ? ' (cor ' + cor + ')' : '');
    const link = destino.querySelector('.acao');
    link.href = whatsapp + '?text=' + encodeURIComponent('Olá! Quero a peça: ' + descricao);
    if (destino !== modal) link.setAttribute('aria-label', 'Pedir ' + descricao);

    const botao = destino.querySelector('.cor');
    botao.hidden = !item.outra;
    if (item.outra) botao.setAttribute('aria-label', 'Ver outra cor de ' + descricao);
  }

  function atualizarDetalhes(item) {
    atualizarPedido(item, modal);
    $('#cor-atual').textContent = corAtual(item) ? 'Cor: ' + corAtual(item) : '';
    Midia.produto($('#visual'), item, true);
  }

  function trocarCor(item) {
    item.alternativa = !item.alternativa;
    atualizarPedido(item, item.card);
    Midia.produto(item.card.querySelector('.foto'), item);
    if (atual === item) atualizarDetalhes(item);
    else $('#aviso-cor').textContent = corAtual(item) ? 'Cor: ' + corAtual(item) : 'Foto alterada';
  }

  function abrir(item) {
    atual = item;
    $('#nome').textContent = item.nome;
    $('#categoria').textContent = item.categoria;
    $('#preco').textContent = item.preco;
    atualizarDetalhes(item);
    modal.showModal();
    $('.conteudo').scrollTop = 0;
  }

  function iniciarDetalhes() {
    $('.fechar').addEventListener('click', () => modal.close());
    $('.dados .cor').addEventListener('click', () => trocarCor(atual));
    modal.addEventListener('click', evento => {
      if (evento.target !== modal) return;
      const { top, right, bottom, left } = modal.getBoundingClientRect();
      if (evento.clientX < left || evento.clientX > right ||
          evento.clientY < top || evento.clientY > bottom) modal.close();
    });
    modal.addEventListener('close', () => {
      if (modal.open) return;
      atual = null;
      $('#visual').replaceChildren();
    });
  }

  function criarCard(item) {
    const card = modeloCard.cloneNode(true);
    const foto = card.querySelector('.foto');
    const botao = card.querySelector('h3 button');
    botao.textContent = item.nome;
    botao.addEventListener('click', () => abrir(item));
    card.querySelector('p').textContent = item.preco;
    if (item.outra) card.querySelector('.cor').addEventListener('click', () => trocarCor(item));
    atualizarPedido(item, card);
    Midia.produto(foto, item);
    Midia.prepararCard(foto, item);
    return card;
  }

  function iniciarCatalogo(lista) {
    const capas = new Map();
    const botoes = new Map();
    let categoria = '';
    const observar = 'IntersectionObserver' in window ? new IntersectionObserver(entradas => {
      for (const { target, isIntersecting } of entradas) {
        if (!isIntersecting) continue;
        target.classList.add('entrar');
        observar.unobserve(target);
      }
    }) : null;

    // Cada card é criado uma vez. A busca não descarta fotos nem escolhas de cor.
    for (const item of lista) {
      if (!capas.has(item.categoria) || item.capa) capas.set(item.categoria, item);
      item.card = criarCard(item);
      grade.append(item.card);
      observar?.observe(item.card);
    }

    function filtrar() {
      const termo = normalizar(busca.value);
      let total = 0;
      for (const item of lista) {
        const oculto = (categoria !== '' && item.categoria !== categoria) || !item.termo.includes(termo);
        if (item.card.hidden !== oculto) item.card.hidden = oculto;
        if (!oculto) total++;
      }
      $('#total').textContent = total === 1 ? '1 peça' : total + ' peças';
      $('#vazio').hidden = total > 0;
    }

    function selecionar(nome, limpar = false) {
      if (limpar) busca.value = '';
      categoria = nome;
      for (const [chave, botao] of botoes) {
        botao.setAttribute('aria-pressed', String(chave === nome));
      }
      filtrar();
      const ativo = botoes.get(nome);
      filtros.scrollLeft = ativo.offsetLeft - (filtros.clientWidth - ativo.offsetWidth) / 2;
    }

    for (const nome of ['', ...capas.keys()]) {
      const botao = document.createElement('button');
      botao.textContent = nome || 'Todas';
      botao.addEventListener('click', () => selecionar(nome));
      filtros.append(botao);
      botoes.set(nome, botao);
    }

    for (const [nome, item] of capas) {
      const atalho = document.createElement('a');
      atalho.href = '#catalogo';
      Midia.foto(atalho, item.foto, '');
      const legenda = document.createElement('span');
      legenda.className = 'legenda';
      legenda.textContent = nome;
      atalho.append(legenda);
      atalho.addEventListener('click', () => selecionar(nome, true));
      $('#mosaico').append(atalho);
    }

    busca.addEventListener('input', filtrar);
    $('.lupa').addEventListener('click', evento => {
      evento.preventDefault();
      busca.focus({ preventScroll: true });
      $('#catalogo').scrollIntoView();
    });
    $('#vazio button').addEventListener('click', () => {
      selecionar('', true);
      busca.focus();
    });
    for (const link of document.querySelectorAll('#todas, .marca a, #principal a[href="#catalogo"]')) {
      link.addEventListener('click', () => selecionar('', true));
    }

    $('#estado').hidden = true;
    for (const controle of document.querySelectorAll('#principal a, .lupa, #categorias, .busca, #filtros')) {
      controle.hidden = false;
    }
    selecionar('');
  }

  iniciarMenus();
  const dados = typeof ITENS !== 'undefined' && Array.isArray(ITENS) ? ITENS : null;
  const lista = dados && typeof Midia !== 'undefined' ? prepararLista(dados) : [];
  if (lista.length) {
    iniciarDetalhes();
    iniciarCatalogo(lista);
    if (lista.length < dados.length) {
      $('#estado').textContent = 'Algumas peças não puderam ser exibidas. Consulte o ateliê pelo WhatsApp.';
      $('#estado').hidden = false;
    }
  } else {
    $('#mensagem').textContent = dados?.length === 0
      ? 'Ainda não há peças cadastradas. Para consultar outras opções,'
      : 'Não foi possível carregar o catálogo. Para tentar novamente,';
  }
})();
