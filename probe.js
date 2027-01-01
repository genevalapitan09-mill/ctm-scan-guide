/* Original probe-position illustration for each scan view.
   Side view of an extended neck (face to the left, anterior up) with the probe and its beam,
   plus a small front view of the larynx showing the probe footprint. */
window.probeSVG=function(view){
 const P={ // x along the neck axis (local units), plane
  'thyroid':[52,'T'],'ctm-t':[100,'T'],'cricoid-t':[121,'T'],'ring-t':[205,'T'],'ctm-l':[112,'L'],'pearls':[170,'L']}[view]||[52,'T'];
 const [px,pl]=P,T=pl==='T';
 const rings=[...Array(7)].map((_,i)=>`<rect x="${148+i*17}" y="-21" width="9" height="40" rx="4.5"/>`).join('');
 const probe=T
  ? `<g><rect x="${px-9}" y="-104" width="18" height="58" rx="6" fill="url(#pg)"/><rect x="${px-11}" y="-50" width="22" height="10" rx="3" fill="#cfd9de"/>
     <line x1="${px}" y1="-40" x2="${px}" y2="46" stroke="#36e0c6" stroke-width="3.2" opacity=".95"/></g>`
  : `<g><rect x="${px-38}" y="-40" width="76" height="72" fill="#36e0c6" opacity=".22"/><rect x="${px-40}" y="-52" width="80" height="12" rx="3" fill="#cfd9de"/>
     <path d="M${px-30},-52 L${px-20},-96 H${px+20} L${px+30},-52Z" fill="url(#pg)"/>
     <line x1="${px-38}" y1="-40" x2="${px+38}" y2="-40" stroke="#36e0c6" stroke-width="3.2"/></g>`;
 // which structure the beam crosses, for the label
 const name={'thyroid':'Thyroid cartilage','ctm-t':'Cricothyroid membrane','cricoid-t':'Cricoid cartilage','ring-t':'Tracheal ring + isthmus','ctm-l':'CTM, cricoid and T1','pearls':'Cricoid and tracheal rings'}[view];
 // front-view inset: footprint position (y in inset units)
 const fy={'thyroid':34,'ctm-t':58,'cricoid-t':70,'ring-t':104,'ctm-l':72,'pearls':96}[view];
 const foot=T?`<rect x="6" y="${fy-5}" width="68" height="10" rx="3" fill="#36e0c6" opacity=".9"/>`:`<rect x="35" y="${fy-30}" width="10" height="60" rx="3" fill="#36e0c6" opacity=".9"/>`;
 return `<svg viewBox="0 0 400 300" role="img" aria-label="Probe position: ${name}, ${T?'transverse':'longitudinal'}">
 <defs><linearGradient id="pg" x1="0" x2="1"><stop offset="0" stop-color="#9aa8b1"/><stop offset=".5" stop-color="#e9eef1"/><stop offset="1" stop-color="#8b98a1"/></linearGradient>
 <linearGradient id="sk" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#f0c3a6"/><stop offset="1" stop-color="#d49478"/></linearGradient></defs>
 <rect width="400" height="300" fill="#0b1418"/>
 <g transform="translate(150 112) scale(.8) rotate(24)">
  <path d="M262,-40 L-18,-40 C-30,-42 -40,-48 -46,-54 C-58,-58 -66,-56 -72,-62 C-78,-58 -84,-64 -82,-70 C-96,-72 -110,-80 -118,-96 C-124,-84 -132,-78 -134,-74 C-150,-74 -168,-60 -178,-36 C-190,-6 -186,36 -168,66 C-150,96 -118,106 -84,96 L-50,86 L262,84 Z" fill="url(#sk)" opacity=".95"/>
  <path d="M-150,-40 C-120,-52 -80,-48 -62,-30 L-30,-10 L-44,20 L-110,40 C-140,30 -156,0 -150,-40Z" fill="#c45a6e" opacity=".55"/>
  <g fill="#efe3cc" stroke="#b9a684" stroke-width="1">${[...Array(10)].map((_,i)=>`<rect x="${-20+i*27}" y="52" width="22" height="22" rx="5"/><rect x="${-14+i*27}" y="74" width="10" height="12" rx="3"/>`).join('')}</g>
  <rect x="96" y="22" width="166" height="11" rx="5.5" fill="#d98a92"/>
  <rect x="-10" y="-20" width="272" height="40" rx="10" fill="#d97b8d"/><rect x="-6" y="-12" width="268" height="24" rx="8" fill="#5a2333"/>
  <rect x="-10" y="-38" width="272" height="9" fill="#b84a3e" opacity=".75"/>
  <ellipse cx="-14" cy="-26" rx="9" ry="6" fill="#efe3cc" stroke="#b9a684"/>
  <g fill="#bcd9ee" stroke="#3f7cb0" stroke-width="1.4">
   <path d="M12,-30 L26,-37 L90,-25 L96,-6 L84,10 L42,13 L18,4 L8,-14Z" opacity=".9"/>
   <path d="M112,-24 L127,-24 L142,0 L141,22 L100,22 L104,8Z"/>
   ${rings}
  </g>
  <line x1="44" y1="-6" x2="86" y2="-4" stroke="#f3b6c0" stroke-width="3" stroke-linecap="round"/>
  <path d="M90,-25 L112,-24" stroke="#2fd08a" stroke-width="6" stroke-linecap="round"/>
  <ellipse cx="196" cy="-22" rx="30" ry="9" fill="#a8473a" opacity=".85"/>
  ${probe}
 </g>
 <g transform="translate(12 150) scale(.74)">
  <rect width="80" height="132" rx="10" fill="#14242a" stroke="#2a3d44"/>
  <g transform="translate(0 6)" fill="#bcd9ee" stroke="#3f7cb0" stroke-width="1.2">
   <path d="M14,14 L32,14 L40,22 L48,14 L66,14 C64,34 54,46 46,50 L34,50 C26,46 16,34 14,14Z"/>
   <path d="M34,50 L46,50 L49,62 L31,62Z" fill="#2fd08a" stroke="#1f9d68"/>
   <rect x="26" y="62" width="28" height="11" rx="4"/>
   ${[0,1,2,3,4].map(i=>`<rect x="29" y="${77+i*9}" width="22" height="6" rx="3"/>`).join('')}
   <path d="M18,92 C10,100 12,118 22,118 C30,118 30,96 26,90Z M62,92 C70,100 68,118 58,118 C50,118 50,96 54,90Z M26,96 H54 V104 H26Z" fill="#a8473a" stroke="none" opacity=".85"/>
  </g>
  ${foot}
 </g>
 <g font-family="Plus Jakarta Sans, system-ui, sans-serif">
  <rect x="84" y="254" width="${Math.min(304,name.length*7.4+(T?116:128))}" height="32" rx="9" fill="rgb(0 0 0/.6)"/>
  <text x="96" y="275" fill="#36e0c6" font-size="12.5" font-weight="800">${T?'TRANSVERSE':'LONGITUDINAL'}</text>
  <text x="${T?186:198}" y="275" fill="#e9f0f1" font-size="13" font-weight="600">${name}</text>
 </g>
 </svg>`;
};
