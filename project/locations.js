(function () {
  'use strict';

  const data = Array.isArray(window.DASHDROP_LOCATIONS) ? window.DASHDROP_LOCATIONS : [];
  const list = document.getElementById('locations-list');
  const count = document.getElementById('location-count');
  const search = document.getElementById('location-search');

  if (!list) return;

  const totalCities = data.reduce((sum, group) => sum + group.cities.length, 0);

  function render(groups) {
    list.innerHTML = groups.map((group, index) => {
      const cityLinks = group.cities.map(city => (
        `<a class="city-link" href="#find-a-ride">${city}</a>`
      )).join('');
      const open = index === 0 ? ' open' : '';
      return `
        <details class="location-group"${open}>
          <summary>${group.country}</summary>
          <div class="city-grid">${cityLinks}</div>
        </details>
      `;
    }).join('');

    const visibleCities = groups.reduce((sum, group) => sum + group.cities.length, 0);
    list.classList.toggle('is-empty', groups.length === 0);
    if (count) {
      count.textContent = groups.length === data.length
        ? `${data.length} regions · ${totalCities} cities`
        : `${groups.length} matching regions · ${visibleCities} cities`;
    }
  }

  function filterLocations(query) {
    const q = query.trim().toLowerCase();
    if (!q) return data;

    return data.reduce((matches, group) => {
      const countryMatch = group.country.toLowerCase().includes(q);
      const cities = countryMatch
        ? group.cities
        : group.cities.filter(city => city.toLowerCase().includes(q));

      if (countryMatch || cities.length) {
        matches.push({ country: group.country, cities });
      }
      return matches;
    }, []);
  }

  search && search.addEventListener('input', () => render(filterLocations(search.value)));
  render(data);
})();
