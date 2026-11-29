// Tema düğmesi, kod kopyalama ve liste süzgeci.
(function () {
  var root = document.documentElement;
  var toggle = document.querySelector('.theme-toggle');
  if (toggle) toggle.addEventListener('click', function () {
    var dark = root.classList.toggle('dark');
    try { localStorage.setItem('theme', dark ? 'dark' : 'light'); } catch (e) {}
  });

  document.querySelectorAll('.prose pre').forEach(function (pre) {
    if (!navigator.clipboard) return;
    var b = document.createElement('button');
    b.className = 'copy-btn'; b.type = 'button'; b.textContent = 'Kopyala';
    b.addEventListener('click', function () {
      navigator.clipboard.writeText((pre.querySelector('code') || pre).innerText.trimEnd()).then(function () {
        b.textContent = 'Kopyalandı'; setTimeout(function () { b.textContent = 'Kopyala'; }, 1500);
      });
    });
    pre.appendChild(b);
  });

  document.querySelectorAll('input[data-filter]').forEach(function (input) {
    var items = document.querySelectorAll(input.dataset.filter);
    var norm = function (s) { return s.toLocaleLowerCase('tr'); };
    input.addEventListener('input', function () {
      var q = norm(input.value.trim());
      items.forEach(function (li) { li.hidden = q && norm(li.textContent).indexOf(q) < 0; });
    });
  });
})();
