// Original artwork for the "Brands we've grown" cards, one per client business. Plain SVG, same style as industryArt.js.
// Keyed by Instagram handle. To use a real photo instead, set `image` on the client in lib/site.js.
const K = 'stroke="#141212" stroke-width="6" stroke-linejoin="round" stroke-linecap="round"';
const open = '<svg viewBox="0 0 480 480" preserveAspectRatio="xMidYMid slice" aria-hidden="true">';

export const workArt = {
  // Eyewear & free eye check-ups: eye chart and a big pair of glasses
  the_lenscare: `${open}
<rect width="480" height="480" fill="#1E6FA8"/>
<circle cx="410" cy="70" r="46" fill="#FFD54F"/>
<path d="M0 410H480V480H0Z" fill="#0F3D5C"/>
<rect x="140" y="36" width="200" height="236" rx="12" fill="#FFF6F2" ${K}/>
<g fill="#141212" font-family="Arial, Helvetica, sans-serif" font-weight="700" text-anchor="middle">
<text x="240" y="104" font-size="58">E</text><text x="240" y="150" font-size="36" letter-spacing="10">F P</text>
<text x="240" y="188" font-size="26" letter-spacing="8">T O Z</text><text x="240" y="220" font-size="18" letter-spacing="6">L P E D</text>
<text x="240" y="246" font-size="12" letter-spacing="5">P E C F D</text></g>
<path d="M150 266H330" stroke="#C11220" stroke-width="5"/>
<g ${K} stroke-width="12">
<path d="M84 330L36 296M396 330L444 296" fill="none"/>
<circle cx="164" cy="342" r="74" fill="#BFE6FF"/><circle cx="316" cy="342" r="74" fill="#BFE6FF"/>
<path d="M222 322Q240 300 258 322" fill="none"/></g>
<path d="M124 312Q140 290 168 288M276 312Q292 290 320 288" fill="none" stroke="#fff" stroke-width="10" stroke-linecap="round"/>
<path d="M60 120l6 16 16 6-16 6-6 16-6-16-16-6 16-6z" fill="#FFD54F"/>
</svg>`,

  // Skin & laser clinic: serum bottle, cream jar and a laser glow
  'lumeraa.clinic': `${open}
<rect width="480" height="480" fill="#F4C7BD"/>
<circle cx="240" cy="230" r="170" fill="#FBE2DA"/>
<path d="M480 0L250 210" stroke="#C11220" stroke-width="10" stroke-linecap="round" opacity=".85"/>
<path d="M480 40L262 222M440 0L238 200" stroke="#FF8A7A" stroke-width="4" stroke-linecap="round"/>
<circle cx="248" cy="212" r="22" fill="#fff" opacity=".9"/>
<path d="M0 404H480V480H0Z" fill="#C98B7A"/>
<g ${K}>
<path d="M214 150H266V120H214Z" fill="#141212"/>
<path d="M226 120V80C226 64 254 64 254 80V120" fill="#C11220"/>
<path d="M196 168Q196 150 214 150H266Q284 150 284 168V404H196Z" fill="#E9A23B"/>
<rect x="210" y="236" width="60" height="96" rx="6" fill="#FFF6F2"/>
<path d="M76 404V350Q76 330 96 330H160Q180 330 180 350V404Z" fill="#FFF6F2"/>
<path d="M70 330H186V306H70Z" fill="#5B2333"/>
<path d="M318 404V300Q318 280 338 280H386Q406 280 406 300V404Z" fill="#5B2333"/>
<path d="M336 280V250H368V280" fill="#FFF6F2"/></g>
<path d="M226 262H254M226 282H254M226 302H246" stroke="#C98B7A" stroke-width="5" stroke-linecap="round"/>
<circle cx="128" cy="368" r="12" fill="#F4C7BD"/>
<path d="M100 120l7 18 18 7-18 7-7 18-7-18-18-7 18-7zM392 200l5 13 13 5-13 5-5 13-5-13-13-5 13-5z" fill="#fff"/>
</svg>`,

  // Sunglasses & handbags: a red handbag with sunglasses in front
  bagsnshades_studio: `${open}
<rect width="480" height="480" fill="#E8B04A"/>
<path d="M0 0H480V120Q240 170 0 120Z" fill="#F2C46A"/>
<path d="M0 402H480V480H0Z" fill="#3A2A12"/>
<g ${K}>
<path d="M176 190Q176 110 240 110Q304 110 304 190" fill="none" stroke-width="14"/>
<path d="M120 196H360L382 402H98Z" fill="#C11220"/>
<path d="M120 196H360L366 250H114Z" fill="#8E0C17"/>
<rect x="218" y="238" width="44" height="34" rx="6" fill="#FFD54F"/></g>
<path d="M150 300Q240 320 330 300" fill="none" stroke="#8E0C17" stroke-width="5" stroke-dasharray="10 9"/>
<g ${K} stroke-width="9">
<path d="M64 370L30 344M416 370L450 344" fill="none"/>
<path d="M70 352Q70 334 90 334H200Q214 334 212 350L204 392Q200 418 172 418H110Q84 418 78 396Z" fill="#141212"/>
<path d="M410 352Q410 334 390 334H280Q266 334 268 350L276 392Q280 418 308 418H370Q396 418 402 396Z" fill="#141212"/>
<path d="M212 352Q240 336 268 352" fill="none"/></g>
<path d="M98 356L128 356M306 356L336 356" stroke="#fff" stroke-width="7" stroke-linecap="round" opacity=".7"/>
<path d="M410 90l6 16 16 6-16 6-6 16-6-16-16-6 16-6z" fill="#fff"/>
</svg>`,

  // Popsicles: three colourful ice lollies
  'papino.ice': `${open}
<rect width="480" height="480" fill="#6EC6FF"/>
<path d="M0 0H480V70Q440 110 400 70Q360 30 320 70Q280 110 240 70Q200 30 160 70Q120 110 80 70Q40 30 0 70Z" fill="#FF6FA8"/>
<path d="M0 420H480V480H0Z" fill="#2D7DD2"/>
<g ${K}>
<path d="M128 404V330M240 440V340M352 404V330" stroke="#D9A066" stroke-width="18"/>
<path d="M240 340V440" stroke="#141212" stroke-width="0"/>
<rect x="192" y="120" width="96" height="226" rx="48" fill="#FF6FA8"/>
<path d="M260 120Q288 128 288 168V176Q270 170 266 150Q262 132 250 124Z" fill="#6EC6FF"/>
<g transform="rotate(-14 128 250)"><rect x="88" y="160" width="80" height="176" rx="40" fill="#FFE066"/></g>
<g transform="rotate(14 352 250)"><rect x="312" y="160" width="80" height="176" rx="40" fill="#7FE0C8"/></g></g>
<path d="M210 210Q230 196 250 214M210 250Q230 236 250 254" fill="none" stroke="#fff" stroke-width="7" stroke-linecap="round" opacity=".8"/>
<g fill="#fff"><circle cx="110" cy="230" r="5"/><circle cx="130" cy="270" r="5"/><circle cx="350" cy="220" r="5"/><circle cx="366" cy="270" r="5"/></g>
<g fill="#C11220"><rect x="226" y="290" width="10" height="5" rx="2" transform="rotate(30 231 292)"/><rect x="252" y="170" width="10" height="5" rx="2"/><rect x="214" y="160" width="10" height="5" rx="2" transform="rotate(-30 219 162)"/></g>
<path d="M60 150l6 15 15 6-15 6-6 15-6-15-15-6 15-6zM420 140l5 13 13 5-13 5-5 13-5-13-13-5 13-5z" fill="#FFF3B0"/>
</svg>`,

  // Restaurant: a full thali with steam
  varahikitchen: `${open}
<rect width="480" height="480" fill="#C2410C"/>
<path d="M0 300H480V480H0Z" fill="#7A1F0E"/>
<g fill="#9A2A12"><path d="M0 330H480V350H0ZM0 380H480V400H0ZM0 430H480V450H0Z"/></g>
<path d="M200 60Q184 90 200 120T200 180M240 40Q224 74 240 108T240 172M280 60Q264 90 280 120T280 180" fill="none" stroke="#FFE2D8" stroke-width="7" stroke-linecap="round" opacity=".75"/>
<g ${K}>
<ellipse cx="240" cy="320" rx="200" ry="120" fill="#E5E7EB"/>
<ellipse cx="240" cy="320" rx="170" ry="98" fill="#F5F5F4"/>
<ellipse cx="240" cy="330" rx="62" ry="38" fill="#FFF6F2"/>
<ellipse cx="128" cy="290" rx="40" ry="24" fill="#F2C14E"/>
<ellipse cx="352" cy="290" rx="40" ry="24" fill="#16A34A"/>
<ellipse cx="160" cy="364" rx="40" ry="24" fill="#C11220"/>
<ellipse cx="320" cy="364" rx="40" ry="24" fill="#92400E"/>
<ellipse cx="240" cy="258" rx="44" ry="20" fill="#E9A23B"/></g>
<g fill="#FFF6F2"><circle cx="226" cy="322" r="5"/><circle cx="246" cy="334" r="5"/><circle cx="258" cy="318" r="5"/></g>
<path d="M220 254Q240 246 260 256" fill="none" stroke="#92400E" stroke-width="4" stroke-linecap="round"/>
</svg>`,

  // Turnkey villas & apartments: a lit-up modern villa with a golden key
  maahir_developers: `${open}
<rect width="480" height="480" fill="#1D2B3A"/>
<g fill="#fff" opacity=".8"><circle cx="40" cy="50" r="2.5"/><circle cx="130" cy="90" r="2"/><circle cx="250" cy="40" r="3"/><circle cx="350" cy="96" r="2"/><circle cx="440" cy="150" r="2.5"/><circle cx="80" cy="170" r="2"/></g>
<circle cx="380" cy="70" r="36" fill="#E0A84E"/><circle cx="396" cy="60" r="32" fill="#1D2B3A"/>
<path d="M0 404H480V480H0Z" fill="#2F4F3A"/>
<g ${K}>
<path d="M70 404V250H270V404Z" fill="#F5F0E6"/>
<path d="M150 250V160H390V404H270" fill="#E7DFD0"/>
<path d="M56 250H284M136 160H404" stroke-width="12"/>
<rect x="96" y="290" width="60" height="70" fill="#FFC94D"/>
<rect x="186" y="290" width="56" height="114" fill="#3E5C76"/>
<rect x="176" y="186" width="80" height="44" fill="#FFC94D"/>
<rect x="286" y="186" width="80" height="44" fill="#FFC94D"/>
<rect x="296" y="290" width="70" height="70" fill="#FFC94D"/></g>
<path d="M126 290V360M331 290V360M216 186V230M326 186V230" stroke="#141212" stroke-width="4"/>
<g ${K}><path d="M432 404V320" stroke="#5B3A1E" stroke-width="10"/><circle cx="432" cy="300" r="36" fill="#3F8F55"/></g>
<g transform="rotate(-25 70 110)" ${K}><circle cx="70" cy="110" r="22" fill="#E0A84E"/><circle cx="70" cy="110" r="8" fill="#1D2B3A"/><path d="M92 110H150M126 110V126M140 110V122" stroke="#E0A84E" stroke-width="12"/></g>
</svg>`,

  // Residential & commercial builder: tower under construction, crane, hard hat and blueprint
  wehomesofficial: `${open}
<rect width="480" height="480" fill="#CDEBD8"/>
<circle cx="90" cy="90" r="50" fill="#F2C14E"/>
<path d="M0 300Q120 260 240 300T480 290V480H0Z" fill="#7CC49A"/>
<path d="M0 410H480V480H0Z" fill="#0F5132"/>
<g ${K}>
<path d="M300 40V410M300 60H460M300 60H240M300 60L460 60M300 104L440 60M300 104L250 60" fill="none" stroke-width="7"/>
<rect x="232" y="56" width="22" height="22" fill="#141212"/>
<path d="M420 60V120" stroke-width="4"/><rect x="404" y="120" width="32" height="22" fill="#C11220"/>
<rect x="160" y="150" width="130" height="260" fill="#1F7A4D"/>
<path d="M160 190H290M160 230H290M160 270H290M160 310H290M160 350H290M225 150V410" stroke-width="4"/></g>
<g fill="#E9F5EC"><rect x="174" y="200" width="36" height="20"/><rect x="240" y="240" width="36" height="20"/><rect x="174" y="320" width="36" height="20"/><rect x="240" y="360" width="36" height="20"/></g>
<path d="M160 150V110H290V150M160 110L290 150M290 110L160 150" fill="none" stroke="#141212" stroke-width="4"/>
<g ${K}>
<path d="M40 404Q40 330 110 330Q180 330 180 404Z" fill="#F2C14E"/>
<path d="M28 404H192" stroke-width="12"/>
<path d="M110 330V300" stroke-width="10"/>
<rect x="330" y="350" width="120" height="60" rx="6" fill="#E9F5EC"/></g>
<path d="M346 370H434M346 390H404" stroke="#1F7A4D" stroke-width="5" stroke-linecap="round"/>
</svg>`,
};
