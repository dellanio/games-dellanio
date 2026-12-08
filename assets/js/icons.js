/*
 * Ícones da parede: traços originais em 64x64, desenhados à mão para este site.
 * São arquétipos genéricos de games (controle, fliperama, moeda, poção...),
 * sem personagens de jogos de terceiros.
 * Cada valor é o miolo de um <symbol viewBox="0 0 64 64">.
 */
window.ICONS = {
  controller:
    '<path d="M16 22h32a11 11 0 0 1 10.8 9l2.6 14.6a6.5 6.5 0 0 1-11 5.6L44 45H20l-6.4 6.2a6.5 6.5 0 0 1-11-5.6L5.2 31A11 11 0 0 1 16 22z"/>' +
    '<path d="M15 33h10M20 28v10M29 30h6"/><circle cx="43" cy="31" r="2.2"/><circle cx="49" cy="36" r="2.2"/>',
  joystick:
    '<path d="M10 56l6-10h32l6 10z"/><path d="M32 46V22"/><circle cx="32" cy="15" r="8"/><circle cx="44" cy="51" r="2"/>',
  arcade:
    '<path d="M18 6h28l3 10v42H15V16z"/><rect x="21" y="14" width="22" height="16" rx="2"/><path d="M15 36h34M25 44v-5M29 52h6"/>' +
    '<circle cx="25" cy="38" r="2.5"/><circle cx="36" cy="42" r="2"/><circle cx="42" cy="42" r="2"/>',
  cartridge:
    '<path d="M14 8h36v46h-6v4H20v-4h-6z"/><rect x="20" y="14" width="24" height="18" rx="2"/><path d="M20 40h24M20 46h24"/>',
  coin:
    '<circle cx="32" cy="32" r="22"/><circle cx="32" cy="32" r="15"/><path d="M32 22v20"/>',
  heart:
    '<path d="M16 12h12v4h8v-4h12v4h4v16h-4v4h-4v4h-4v4h-4v4h-8v-4h-4v-4h-4v-4h-4v-4h-4V16h4z"/>',
  mushroom:
    '<path d="M8 34a24 22 0 0 1 48 0z"/><path d="M22 34v14a5 5 0 0 0 5 5h10a5 5 0 0 0 5-5V34"/>' +
    '<circle cx="22" cy="24" r="4"/><circle cx="42" cy="24" r="4"/><circle cx="32" cy="16" r="3"/>',
  ghost:
    '<path d="M14 56V30a18 18 0 0 1 36 0v26l-6-6-6 6-6-6-6 6-6-6z"/><circle cx="26" cy="30" r="3"/><circle cx="38" cy="30" r="3"/>',
  ufo:
    '<ellipse cx="32" cy="36" rx="26" ry="9"/><path d="M18 33a14 14 0 0 1 28 0M24 46l-6 12M40 46l6 12"/>' +
    '<circle cx="20" cy="38" r="1.8"/><circle cx="32" cy="40" r="1.8"/><circle cx="44" cy="38" r="1.8"/>',
  blocks:
    '<path d="M6 8h30v10H26v10H16V18H6z"/><path d="M16 8v10M26 8v10M16 18h10"/>' +
    '<path d="M38 30h10v20h10v10H38z"/><path d="M38 40h10M38 50h10M48 50v10"/>',
  sword:
    '<path d="M32 4l5 6v30H27V10z"/><path d="M18 40h28M32 40v12M32 12v24"/><circle cx="32" cy="56" r="3.5"/>',
  shield:
    '<path d="M32 5l21 8v16c0 15-10 24-21 30C21 53 11 44 11 29V13z"/><path d="M32 15v34M19 27h26"/>',
  potion:
    '<path d="M25 6h14"/><path d="M28 6v14L15 44a10 10 0 0 0 9 14h16a10 10 0 0 0 9-14L36 20V6"/><path d="M18 40h28"/>' +
    '<circle cx="27" cy="48" r="2.5"/><circle cx="36" cy="51" r="1.8"/><circle cx="33" cy="44" r="1.5"/>',
  star:
    '<path d="M32 5l7.6 17.4 18.9 1.7-14.3 12.5 4.2 18.5L32 45.4 15.6 55.1l4.2-18.5L5.5 24.1l18.9-1.7z"/>',
  rocket:
    '<path d="M32 5c10 8 14 20 12 34H20c-2-14 2-26 12-34z"/><circle cx="32" cy="22" r="5"/>' +
    '<path d="M20 30l-8 10v9l9-6M44 30l8 10v9l-9-6M26 44l6 13 6-13"/>',
  dice:
    '<rect x="10" y="10" width="44" height="44" rx="8"/><circle cx="22" cy="22" r="3"/><circle cx="42" cy="22" r="3"/>' +
    '<circle cx="32" cy="32" r="3"/><circle cx="22" cy="42" r="3"/><circle cx="42" cy="42" r="3"/>',
  handheld:
    '<rect x="15" y="4" width="34" height="56" rx="5"/><rect x="20" y="10" width="24" height="20" rx="2"/>' +
    '<path d="M21 42h10M26 37v10M36 54l4-2M41 55l4-2"/><circle cx="39" cy="44" r="2.2"/><circle cx="44" cy="39" r="2.2"/>',
  tv:
    '<rect x="7" y="18" width="50" height="38" rx="6"/><rect x="13" y="24" width="32" height="26" rx="4"/>' +
    '<path d="M24 18L16 5M40 18l8-13"/><circle cx="51" cy="31" r="2"/><circle cx="51" cy="40" r="2"/>',
  trophy:
    '<path d="M20 8h24v14a12 12 0 0 1-24 0z"/><path d="M20 12h-7a7 7 0 0 0 7 12M44 12h7a7 7 0 0 1-7 12M32 34v8"/>' +
    '<path d="M25 42h14v8H25zM20 50h24v7H20z"/>',
  bomb:
    '<circle cx="28" cy="38" r="17"/><path d="M38 24l5-5"/><path d="M43 19c3-3 7-2 8 2"/>' +
    '<path d="M53 12V7M57 16h5M56 13l3-3"/><path d="M19 33a9 9 0 0 1 7-7"/>',
  bolt:
    '<path d="M37 4L14 36h16l-4 24 24-34H34z"/>',
  key:
    '<circle cx="18" cy="32" r="10"/><path d="M28 32h28M48 32v8M55 32v6"/>',
  chest:
    '<path d="M8 28h48v26H8z"/><path d="M8 28a24 15 0 0 1 48 0M8 38h48"/><rect x="28" y="34" width="8" height="9" rx="1"/>',
  gem:
    '<path d="M18 10h28l10 14-24 32L8 24z"/><path d="M8 24h48M25 10l-5 14 12 32 12-32-5-14"/>',
  headphones:
    '<path d="M12 40v-8a20 20 0 0 1 40 0v8"/><rect x="7" y="38" width="11" height="17" rx="4"/><rect x="46" y="38" width="11" height="17" rx="4"/>',
  dpad:
    '<path d="M24 6h16v18h18v16H40v18H24V40H6V24h18z"/><path d="M32 12l-3 5h6zM32 52l-3-5h6zM12 32l5-3v6zM52 32l-5-3v6z"/>',
  pointer:
    '<path d="M16 6v44l11-11 8 18 7-3-8-18h16z"/>',
  flag:
    '<path d="M16 58V6"/><path d="M16 8h32l-7 9 7 9H16"/>',
  crown:
    '<path d="M8 48l4-30 12 14 8-20 8 20 12-14 4 30z"/><path d="M10 55h44"/>',
  slime:
    '<path d="M10 52c0-16 10-30 22-30s22 14 22 30z"/><circle cx="25" cy="38" r="3"/><circle cx="39" cy="38" r="3"/><path d="M27 46c3 3 7 3 10 0"/>',
  pizza:
    '<path d="M8 12c16-6 32-6 48 0L32 58z"/><path d="M11 18c14-5 28-5 42 0"/>' +
    '<circle cx="26" cy="26" r="3"/><circle cx="38" cy="30" r="3"/><circle cx="31" cy="40" r="2.5"/>',
  soda:
    '<path d="M18 18h28l-4 40H22z"/><path d="M16 18h32M34 18l6-14h6M20 30h24"/>',
  burger:
    '<path d="M10 30a22 16 0 0 1 44 0z"/><path d="M8 36c6 4 10-4 16 0s10-4 16 0 10-4 16 0"/>' +
    '<path d="M10 44h44v4a6 6 0 0 1-6 6H16a6 6 0 0 1-6-6z"/><path d="M24 22l2-2M34 20l2 2M42 24l2-2"/>',
  castle:
    '<path d="M8 58V26h8v6h8v-6h8v6h8v-6h8v6h8v-6h0v32z"/><path d="M26 58V46a6 6 0 0 1 12 0v12"/><path d="M32 26V8l10 4-10 4"/>'
};
