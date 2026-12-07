(function () {
  // Botões de compra: com o link do checkout preenchido no <body data-checkout-url="...">,
  // todos os botões vão direto para ele. Vazio = rolam até a seção da oferta.
  var url = document.body.getAttribute('data-checkout-url') || '';
  if (url) {
    document.querySelectorAll('a[data-checkout]').forEach(function (a) { a.href = url; });
  }

  // Entrada suave dos blocos ao rolar + barras do ciclo.
  var els = document.querySelectorAll('.rv, .bars');
  if (!('IntersectionObserver' in window) || matchMedia('(prefers-reduced-motion: reduce)').matches) {
    els.forEach(function (el) { el.classList.add('is-in'); });
    return;
  }
  var io = new IntersectionObserver(function (entries) {
    entries.forEach(function (e) {
      if (e.isIntersecting) { e.target.classList.add('is-in'); io.unobserve(e.target); }
    });
  }, { rootMargin: '0px 0px -8% 0px', threshold: 0.08 });
  els.forEach(function (el) { io.observe(el); });
})();
