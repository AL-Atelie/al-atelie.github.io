'use strict';

// Script clássico para que a vitrine também funcione ao abrir index.html localmente.
const Midia = (() => {
  const reduzir = matchMedia('(prefers-reduced-motion: reduce)');
  const mouse = matchMedia('(hover: hover) and (pointer: fine)');
  let biblioteca;

  function caminhoLocal(valor) {
    return typeof valor === 'string' && /^(?:\.\/)?[\p{L}\p{N} _./-]+$/u.test(valor)
      && !valor.startsWith('/') && !valor.split('/').includes('..');
  }

  function fotoValida(valor) {
    return caminhoLocal(valor) && /\.(webp|jpe?g|png|avif)$/i.test(valor);
  }

  function prepararImagem(img, origem) {
    const carregou = () => img.classList.add('pronta');
    const falhou = () => {
      // As fotos originais do catálogo permanecem disponíveis em JPEG.
      if (/\.webp$/i.test(img.getAttribute('src'))) {
        img.src = origem.replace(/\.webp$/i, '.jpg');
        return;
      }
      const aviso = document.createElement('span');
      aviso.className = 'sem-foto';
      aviso.textContent = 'Foto indisponível';
      img.replaceWith(aviso);
    };

    img.onload = carregou;
    img.onerror = falhou;
    if (!fotoValida(origem)) {
      falhou();
    } else if (!img.hasAttribute('src')) {
      img.src = origem;
    } else if (img.complete) {
      if (img.naturalWidth) carregou();
      else falhou();
    }
  }

  function foto(destino, origem, alt, destaque = false) {
    const img = new Image();
    img.alt = alt;
    img.width = 720;
    img.height = 900;
    img.loading = destaque ? 'eager' : 'lazy';
    img.decoding = 'async';
    destino.replaceChildren(img);
    prepararImagem(img, origem);
  }

  function girar(modelo, ativo) {
    modelo.toggleAttribute('auto-rotate', ativo);
    if (modelo.closest('dialog')) {
      document.querySelector('#rotacao').textContent = ativo ? 'Pausar rotação' : 'Girar peça';
    }
  }

  // Só baixa o visualizador quando a peça com GLB recebe interação.
  async function modelo(destino, item, detalhe = false) {
    if (!caminhoLocal(item.modelo) || !/\.glb$/i.test(item.modelo)) return;
    const imagemInicial = destino.firstElementChild;
    try {
      biblioteca ??= import('https://cdn.jsdelivr.net/npm/@google/model-viewer@4.0.0/dist/model-viewer.min.js');
      await biblioteca;
    } catch {
      biblioteca = null;
      return;
    }
    // Uma troca de cor ou o fechamento do diálogo pode ocorrer durante o download.
    if (destino.firstElementChild !== imagemInicial || destino.querySelector('model-viewer')) return;
    if (!detalhe && !destino.closest('article').matches(':hover')) return;

    const visor = document.createElement('model-viewer');
    visor.setAttribute('alt', 'Modelo 3D de ' + item.nome);
    visor.setAttribute('auto-rotate-delay', '0');
    visor.setAttribute('rotation-per-second', '28deg');
    visor.toggleAttribute('camera-controls', detalhe);
    if (!detalhe) {
      visor.tabIndex = -1;
      visor.setAttribute('aria-hidden', 'true');
    }
    visor.addEventListener('load', () => {
      if (!visor.isConnected) return;
      visor.classList.add('pronto');
      girar(visor, !reduzir.matches);
      if (detalhe) document.querySelector('#rotacao').hidden = false;
    }, { once: true });
    visor.addEventListener('error', () => {
      if (!visor.isConnected) return;
      visor.remove();
      if (detalhe) document.querySelector('#rotacao').hidden = true;
    }, { once: true });
    visor.setAttribute('src', item.modelo);
    destino.append(visor);
  }

  document.querySelectorAll('.capa img').forEach(img => prepararImagem(img, img.getAttribute('src')));
  document.querySelector('#rotacao').addEventListener('click', () => {
    const visor = document.querySelector('#visual model-viewer');
    if (visor) girar(visor, !visor.hasAttribute('auto-rotate'));
  });
  reduzir.addEventListener('change', () => {
    for (const visor of document.querySelectorAll('model-viewer.pronto')) girar(visor, !reduzir.matches);
  });

  function prepararCard(destino, item) {
    if (!item.modelo) return;
    const card = destino.closest('article');
    card.addEventListener('pointerenter', () => {
      if (mouse.matches && !item.alternativa) modelo(destino, item);
    });
    card.addEventListener('pointerleave', () => destino.querySelector('model-viewer')?.remove());
  }

  function produto(destino, item, detalhe = false) {
    const origem = item.alternativa ? item.outra : item.foto;
    const alt = item.alternativa ? item.altOutra : item.alt;
    foto(destino, origem, alt || item.nome, detalhe);
    if (detalhe) {
      document.querySelector('#rotacao').hidden = true;
      if (!item.alternativa) modelo(destino, item, true);
    }
  }

  return { fotoValida, foto, prepararCard, produto };
})();
