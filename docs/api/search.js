(function () {
  var input = document.getElementById('search');
  var results = document.getElementById('results');
  var lists = document.getElementById('lists');
  if (!input || !results || typeof MITCAD_API_INDEX === 'undefined') { return; }
  function show() {
    var words = input.value.toLowerCase().split(/\s+/).filter(function (w) { return w; });
    results.innerHTML = '';
    lists.style.display = words.length ? 'none' : '';
    if (!words.length) { return; }
    var found = MITCAD_API_INDEX.filter(function (page) {
      var text = (page.t + ' ' + page.s + ' ' + page.k).toLowerCase();
      return words.every(function (w) { return text.indexOf(w) >= 0; });
    });
    found.sort(function (a, b) {
      var at = a.t.toLowerCase().indexOf(words[0]) >= 0 ? 0 : 1;
      var bt = b.t.toLowerCase().indexOf(words[0]) >= 0 ? 0 : 1;
      return at - bt;
    });
    found.slice(0, 100).forEach(function (page) {
      var li = document.createElement('li');
      var a = document.createElement('a');
      a.href = page.u;
      a.textContent = page.t;
      var kind = document.createElement('span');
      kind.className = 'kind';
      kind.textContent = ' ' + page.k + (page.s ? ': ' + page.s : '');
      li.appendChild(a);
      li.appendChild(kind);
      results.appendChild(li);
    });
    if (!found.length) {
      var none = document.createElement('li');
      none.textContent = 'Nothing found.';
      results.appendChild(none);
    }
  }
  input.addEventListener('input', show);
  show();
})();
