/* European Football Predictor · buscador de equipos
   Añade filtros por nombre a los cuatro selectores sin modificar datos ni cálculos. */
(function () {
  'use strict';
  const fields = {
    home: ['homeSearch', 'Buscar equipo local…'],
    away: ['awaySearch', 'Buscar equipo visitante…'],
    resultHome: ['resultHomeSearch', 'Buscar equipo local…'],
    resultAway: ['resultAwaySearch', 'Buscar equipo visitante…']
  };
  const normalize = value => String(value || '')
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .toLocaleLowerCase('es');

  const originalFillSelect = window.fillSelect;
  if (typeof originalFillSelect !== 'function') {
    console.error('Buscador: no se encontró fillSelect. Comprueba el orden de los scripts.');
    return;
  }

  window.fillSelect = function (id, filter, selected) {
    const field = fields[id];
    const search = field && document.getElementById(field[0]);
    const query = normalize(search ? search.value : '');
    const combinedFilter = club => (!filter || filter(club)) &&
      (!query || normalize(club.name).includes(query));
    return originalFillSelect.call(this, id, combinedFilter, selected);
  };

  Object.keys(fields).forEach(id => {
    const select = document.getElementById(id);
    if (!select) return;
    const [inputId, placeholder] = fields[id];
    if (document.getElementById(inputId)) return;
    const input = document.createElement('input');
    input.type = 'search';
    input.id = inputId;
    input.placeholder = placeholder;
    input.setAttribute('aria-label', placeholder.replace('…', ''));
    input.autocomplete = 'off';
    input.style.marginBottom = '7px';
    input.addEventListener('input', () => {
      const current = select.value;
      window.fillSelect(id, () => true, current);
    });
    select.parentNode.insertBefore(input, select);
  });
})();
