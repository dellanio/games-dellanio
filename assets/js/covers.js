/*
 * Capas ilustradas das janelas (SVG 320x180), uma por jogo.
 * Servem até existir uma captura de tela: em games.js, preencha `image`
 * com o caminho da imagem e a capa desenhada deixa de ser usada.
 */
(function () {
  const open = (extra = '') =>
    `<svg viewBox="0 0 320 180" preserveAspectRatio="xMidYMid slice" aria-hidden="true" focusable="false" ${extra}>`;

  window.COVERS = {
    pianco:
      open('shape-rendering="crispEdges"') +
      '<defs><linearGradient id="pc-sky" x1="0" x2="0" y1="0" y2="1"><stop offset="0" stop-color="#ff6b3d"/><stop offset=".55" stop-color="#ffb35c"/><stop offset="1" stop-color="#ffe0a3"/></linearGradient></defs>' +
      '<rect width="320" height="180" fill="url(#pc-sky)"/>' +
      '<g fill="#fff4c9"><rect x="216" y="38" width="48" height="48"/><rect x="208" y="46" width="64" height="32"/><rect x="224" y="30" width="32" height="64"/></g>' +
      '<path d="M0 120L30 108 70 116 120 98 170 112 220 96 270 110 320 100V180H0z" fill="#d9774a" shape-rendering="geometricPrecision"/>' +
      '<rect y="140" width="320" height="40" fill="#9c5531"/>' +
      '<g fill="#7a3f22"><rect x="20" y="152" width="24" height="4"/><rect x="140" y="162" width="36" height="4"/><rect x="262" y="150" width="20" height="4"/></g>' +
      '<g fill="#2e7a47"><rect x="72" y="56" width="18" height="90"/><rect x="74" y="52" width="14" height="4"/>' +
      '<rect x="48" y="84" width="12" height="40"/><rect x="50" y="80" width="8" height="4"/><rect x="48" y="118" width="30" height="12"/>' +
      '<rect x="102" y="70" width="12" height="44"/><rect x="104" y="66" width="8" height="4"/><rect x="84" y="104" width="30" height="12"/></g>' +
      '<g fill="#58b06e"><rect x="77" y="58" width="3" height="84"/><rect x="52" y="86" width="2" height="34"/><rect x="106" y="72" width="2" height="38"/></g>' +
      '<rect x="78" y="48" width="6" height="4" fill="#ff5f8a"/>' +
      '<g fill="#3b3540"><rect x="132" y="126" width="38" height="8"/><rect x="146" y="134" width="14" height="6"/><rect x="140" y="140" width="26" height="5"/></g>' +
      '<rect x="186" y="118" width="48" height="26" fill="#f4dcb6"/>' +
      '<path d="M180 120L210 102 240 120z" fill="#b5462c" shape-rendering="geometricPrecision"/>' +
      '<rect x="204" y="128" width="10" height="16" fill="#5b2f1c"/><rect x="220" y="124" width="8" height="8" fill="#5b2f1c"/>' +
      '</svg>',

    cangaco:
      open() +
      '<defs><linearGradient id="cg-sky" x1="0" x2="0" y1="0" y2="1"><stop offset="0" stop-color="#2a1846"/><stop offset=".55" stop-color="#7a3b5e"/><stop offset="1" stop-color="#e0794a"/></linearGradient></defs>' +
      '<rect width="320" height="180" fill="url(#cg-sky)"/>' +
      '<g fill="#fff3d6"><rect x="30" y="22" width="3" height="3"/><rect x="82" y="40" width="2" height="2"/><rect x="128" y="16" width="3" height="3"/><rect x="200" y="30" width="2" height="2"/><rect x="292" y="62" width="3" height="3"/></g>' +
      '<circle cx="252" cy="44" r="17" fill="#ffe9b8"/><circle cx="259" cy="39" r="15" fill="#4a2350"/>' +
      '<path d="M0 132L50 118 104 128 170 112 236 126 290 114 320 120V180H0z" fill="#3a1f33"/>' +
      '<rect y="146" width="320" height="34" fill="#5a2f2a"/>' +
      '<path d="M20 160l14-4 10 6M250 166l16-5 12 4" stroke="#3d1d1b" stroke-width="2" fill="none"/>' +
      '<path d="M112 118Q160 34 208 118z" fill="#6e3f22"/>' +
      '<path d="M86 124Q160 56 234 124Q160 102 86 124z" fill="#9a5b30"/>' +
      '<path d="M94 121Q160 64 226 121" stroke="#e8b04a" stroke-width="3" fill="none"/>' +
      '<path d="M160 76l4 9 10 1-8 6 3 10-9-6-9 6 3-10-8-6 10-1z" fill="#ffd23f"/>' +
      '<circle cx="124" cy="106" r="4" fill="#ffd23f"/><circle cx="196" cy="106" r="4" fill="#ffd23f"/>' +
      '<g shape-rendering="crispEdges">' +
      '<rect x="22" y="150" width="20" height="20" fill="#8b8f99"/><rect x="22" y="150" width="20" height="4" fill="#b4b8c1"/>' +
      '<rect x="48" y="150" width="20" height="20" fill="#c7ccd3"/><rect x="52" y="156" width="4" height="4" fill="#e07a3a"/><rect x="60" y="162" width="4" height="4" fill="#e07a3a"/>' +
      '<rect x="74" y="150" width="20" height="20" fill="#1e1b22"/><rect x="78" y="155" width="4" height="4" fill="#4b4552"/><rect x="85" y="162" width="4" height="4" fill="#4b4552"/>' +
      '</g></svg>',

    bomb:
      open('shape-rendering="crispEdges"') +
      '<defs><pattern id="ba-chk" width="32" height="32" patternUnits="userSpaceOnUse"><rect width="32" height="32" fill="#1f6b3a"/><rect width="16" height="16" fill="#23793f"/><rect x="16" y="16" width="16" height="16" fill="#23793f"/></pattern></defs>' +
      '<rect width="320" height="180" fill="url(#ba-chk)"/>' +
      '<g fill="#5d6470"><rect x="48" y="36" width="26" height="26"/><rect x="118" y="36" width="26" height="26"/><rect x="246" y="36" width="26" height="26"/><rect x="48" y="118" width="26" height="26"/><rect x="246" y="118" width="26" height="26"/></g>' +
      '<g fill="#8a93a0"><rect x="48" y="36" width="26" height="5"/><rect x="118" y="36" width="26" height="5"/><rect x="246" y="36" width="26" height="5"/><rect x="48" y="118" width="26" height="5"/><rect x="246" y="118" width="26" height="5"/></g>' +
      '<g fill="#a0522d"><rect x="190" y="36" width="26" height="26"/><rect x="12" y="78" width="26" height="26"/><rect x="190" y="118" width="26" height="26"/></g>' +
      '<g fill="#7a3d20"><rect x="190" y="48" width="26" height="2"/><rect x="202" y="36" width="2" height="12"/><rect x="12" y="90" width="26" height="2"/><rect x="190" y="130" width="26" height="2"/></g>' +
      '<g><rect x="92" y="80" width="140" height="22" fill="#ff8a3d"/><rect x="151" y="20" width="22" height="142" fill="#ff8a3d"/>' +
      '<rect x="98" y="86" width="128" height="10" fill="#ffe066"/><rect x="157" y="26" width="10" height="130" fill="#ffe066"/>' +
      '<rect x="150" y="79" width="24" height="24" fill="#fff8d6"/></g>' +
      '<circle cx="226" cy="150" r="13" fill="#141218" shape-rendering="geometricPrecision"/><rect x="220" y="143" width="5" height="4" fill="#5a5560"/>' +
      '<rect x="232" y="132" width="4" height="6" fill="#c9a26b"/><rect x="234" y="126" width="6" height="6" fill="#ffd23f"/>' +
      '<g shape-rendering="geometricPrecision"><circle cx="24" cy="24" r="10" fill="#ff3d7f"/><circle cx="296" cy="24" r="10" fill="#2de2ff"/><circle cx="24" cy="156" r="10" fill="#ffd23f"/><circle cx="296" cy="156" r="10" fill="#a77bff"/></g>' +
      '<g fill="#fff"><rect x="19" y="20" width="3" height="5"/><rect x="26" y="20" width="3" height="5"/><rect x="291" y="20" width="3" height="5"/><rect x="298" y="20" width="3" height="5"/><rect x="19" y="152" width="3" height="5"/><rect x="26" y="152" width="3" height="5"/><rect x="291" y="152" width="3" height="5"/><rect x="298" y="152" width="3" height="5"/></g>' +
      '</svg>',

    poeira:
      open() +
      '<defs><linearGradient id="pp-sky" x1="0" x2="0" y1="0" y2="1"><stop offset="0" stop-color="#3fb6c4"/><stop offset="1" stop-color="#ffd7a1"/></linearGradient></defs>' +
      '<rect width="320" height="180" fill="url(#pp-sky)"/>' +
      '<polygon points="70,30 86,42 82,62 62,66 52,48" fill="#fff1c7"/>' +
      '<polygon points="0,122 36,68 92,70 124,122" fill="#c4683b"/><polygon points="36,68 92,70 66,122" fill="#a9532c"/>' +
      '<polygon points="176,122 206,58 270,56 304,122" fill="#b85c34"/><polygon points="206,58 238,92 270,56" fill="#d9824f"/><polygon points="238,92 304,122 176,122" fill="#94461f"/>' +
      '<polygon points="0,122 320,122 320,180 0,180" fill="#e0a565"/>' +
      '<polygon points="0,150 120,128 160,180 0,180" fill="#cf9150"/><polygon points="160,180 220,134 320,160 320,180" fill="#c98845"/>' +
      '<polygon points="136,150 140,96 152,92 156,150" fill="#3f8f4f"/><polygon points="140,96 152,92 148,150" fill="#2f7340"/>' +
      '<polygon points="122,120 124,104 136,106 136,124" fill="#3f8f4f"/><polygon points="156,116 168,110 170,92 160,90 158,108" fill="#2f7340"/>' +
      '<rect x="234" y="124" width="28" height="36" rx="5" fill="#7a4a26"/><rect x="234" y="132" width="28" height="4" fill="#3a2a20"/><rect x="234" y="148" width="28" height="4" fill="#3a2a20"/>' +
      '<g fill="#fff3dc" opacity=".55"><circle cx="40" cy="140" r="3"/><circle cx="58" cy="132" r="2"/><circle cx="196" cy="146" r="3"/><circle cx="214" cy="138" r="2"/><circle cx="290" cy="132" r="2.5"/></g>' +
      '</svg>',

    rts:
      open() +
      '<defs><linearGradient id="rt-sky" x1="0" x2="0" y1="0" y2="1"><stop offset="0" stop-color="#7cc8ff"/><stop offset="1" stop-color="#dff3ff"/></linearGradient></defs>' +
      '<rect width="320" height="180" fill="url(#rt-sky)"/>' +
      '<g fill="#fff"><rect x="34" y="26" width="54" height="12" rx="6"/><rect x="48" y="18" width="28" height="12" rx="6"/><rect x="224" y="38" width="62" height="12" rx="6"/><rect x="240" y="30" width="30" height="12" rx="6"/></g>' +
      '<path d="M0 128Q60 96 130 120T320 112V180H0z" fill="#4a9440"/>' +
      '<path d="M0 146Q90 124 170 142T320 136V180H0z" fill="#5fae4f"/>' +
      '<path d="M-10 172Q80 150 140 164T330 158" stroke="#4fb3ff" stroke-width="9" fill="none"/>' +
      '<g shape-rendering="crispEdges">' +
      '<rect x="120" y="92" width="80" height="48" fill="#a8adb7"/>' +
      '<g fill="#a8adb7"><rect x="120" y="86" width="10" height="6"/><rect x="138" y="86" width="10" height="6"/><rect x="172" y="86" width="10" height="6"/><rect x="190" y="86" width="10" height="6"/></g>' +
      '<rect x="104" y="74" width="24" height="66" fill="#9298a3"/><rect x="192" y="74" width="24" height="66" fill="#9298a3"/>' +
      '<g fill="#9298a3"><rect x="104" y="68" width="6" height="6"/><rect x="113" y="68" width="6" height="6"/><rect x="122" y="68" width="6" height="6"/><rect x="192" y="68" width="6" height="6"/><rect x="201" y="68" width="6" height="6"/><rect x="210" y="68" width="6" height="6"/></g>' +
      '<rect x="146" y="58" width="28" height="36" fill="#b9bec8"/>' +
      '<g fill="#b9bec8"><rect x="146" y="52" width="6" height="6"/><rect x="157" y="52" width="6" height="6"/><rect x="168" y="52" width="6" height="6"/></g>' +
      '<rect x="114" y="88" width="4" height="10" fill="#4a3a30"/><rect x="202" y="88" width="4" height="10" fill="#4a3a30"/><rect x="157" y="68" width="6" height="10" fill="#4a3a30"/>' +
      '</g>' +
      '<path d="M148 140v-14a12 12 0 0 1 24 0v14z" fill="#4a3a30"/>' +
      '<g stroke="#4a3a30" stroke-width="2"><path d="M116 68V48M204 68V48M160 52V32"/></g>' +
      '<g fill="#e23b3b"><path d="M117 48l14 5-14 5z"/><path d="M205 48l14 5-14 5z"/><path d="M161 32l14 5-14 5z"/></g>' +
      '<g><polygon points="40,138 52,104 64,138" fill="#2f7a3b"/><polygon points="52,104 64,138 54,138" fill="#25632f"/>' +
      '<polygon points="64,142 74,114 84,142" fill="#2f7a3b"/><polygon points="250,136 262,100 274,136" fill="#2f7a3b"/><polygon points="262,100 274,136 264,136" fill="#25632f"/>' +
      '<polygon points="276,142 286,116 296,142" fill="#2f7a3b"/></g>' +
      '</svg>',

    next:
      open() +
      '<defs><pattern id="nx-grid" width="20" height="20" patternUnits="userSpaceOnUse"><path d="M20 0H0V20" fill="none" stroke="#2c2436" stroke-width="1"/></pattern>' +
      '<pattern id="nx-stripe" width="24" height="24" patternUnits="userSpaceOnUse" patternTransform="rotate(45)"><rect width="24" height="24" fill="#1b1622"/><rect width="12" height="24" fill="#ffd23f"/></pattern></defs>' +
      '<rect width="320" height="180" fill="#16121c"/><rect width="320" height="180" fill="url(#nx-grid)"/>' +
      '<rect y="138" width="320" height="18" fill="url(#nx-stripe)"/>' +
      '<polygon points="160,36 186,132 134,132" fill="#ff8a3d"/>' +
      '<polygon points="153,62 167,62 172,82 148,82" fill="#fff4e6"/><polygon points="143,100 177,100 181,114 139,114" fill="#fff4e6"/>' +
      '<rect x="122" y="130" width="76" height="9" rx="2" fill="#e06a22"/>' +
      '<text x="160" y="28" text-anchor="middle" font-family="\'Press Start 2P\', monospace" font-size="12" fill="#a77bff">EM BREVE</text>' +
      '</svg>'
  };
})();
