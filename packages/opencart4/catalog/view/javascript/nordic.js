(function () {
  var mega = document.querySelector('#nf-mega');
  document.addEventListener('click', function (e) {
    if (e.target.closest('[data-nf-catalog]') && mega) mega.classList.toggle('is-open');
    if (e.target.closest('[data-nf-close-mega]') && mega) mega.classList.remove('is-open');
  });
})();
