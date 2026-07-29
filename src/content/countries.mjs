export const DEFAULT_COUNTRY_CODE = 'KE';

export const countries = Object.freeze([
  { code: 'KE', name: 'Kenya', flag: '🇰🇪' },
  { code: 'TZ', name: 'Tanzania', flag: '🇹🇿' },
  { code: 'UG', name: 'Uganda', flag: '🇺🇬' },
  { code: 'ZA', name: 'South Africa', flag: '🇿🇦' },
  { code: 'GM', name: 'Gambia', flag: '🇬🇲' },
  { code: 'MR', name: 'Mauritania', flag: '🇲🇷' },
  { code: 'NG', name: 'Nigeria', flag: '🇳🇬' },
  { code: 'GH', name: 'Ghana', flag: '🇬🇭' },
  { code: 'SN', name: 'Senegal', flag: '🇸🇳' },
  { code: 'US', name: 'USA', flag: '🇺🇸' }
]);

export function renderCountrySelector() {
  const selected = countries.find(({ code }) => code === DEFAULT_COUNTRY_CODE);
  const options = countries.map(({ code, name, flag }) => `
      <button
        class="country-option"
        type="button"
        role="menuitemradio"
        tabindex="-1"
        aria-checked="${code === DEFAULT_COUNTRY_CODE}"
        data-country-code="${code}"
        data-country-name="${name}"
        data-country-flag="${flag}"
      >
        <span class="country-option-flag" aria-hidden="true">${flag}</span>
        <span class="country-option-name">${name}</span>
        <span class="country-option-code">${code}</span>
      </button>`).join('');

  return `
  <div class="country-selector" data-country-selector>
    <button
      class="lang"
      type="button"
      aria-label="Country: ${selected.name}. Select country"
      aria-haspopup="menu"
      aria-expanded="false"
      aria-controls="country-menu"
      data-country-trigger
    >
      <span class="country-flag" aria-hidden="true" data-country-flag>${selected.flag}</span>
      <span class="country-code" data-country-code>${selected.code}</span>
      <svg class="country-chevron" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
        <polyline points="6 9 12 15 18 9"></polyline>
      </svg>
    </button>
    <div class="country-menu" id="country-menu" role="menu" aria-label="Select country" data-country-menu hidden>
      <div class="country-menu-title">Select country</div>
      ${options}
    </div>
  </div>`.trim();
}
