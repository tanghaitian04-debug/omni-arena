import type { FactionId, FactionInfo, CharacterInfo } from './types';

// Five Factions & 10 High-Detail Neo-Guochao Cyber-Ink Fighters
export const FACTIONS: Record<FactionId, FactionInfo> = {
  poetry: {
    id: 'poetry', name: '诗词阁', seal: '诗', color: '#F59E0B', glow: '#FDE047',
    archetype: '暴击流', passive: '连击伤害额外 +20%', short: '古诗词 · 暴击流'
  },
  history: {
    id: 'history', name: '历史殿', seal: '史', color: '#EF4444', glow: '#FB7185',
    archetype: '坦克流', passive: '基础血量 +15%，答错反伤减半', short: '中外历史 · 坦克流'
  },
  cinema: {
    id: 'cinema', name: '影视坊', seal: '影', color: '#A855F7', glow: '#E879F9',
    archetype: '速度流', passive: '答对附带护盾并提升抢答势能', short: '经典影视 · 速度流'
  },
  starlight: {
    id: 'starlight', name: '星光社', seal: '星', color: '#06B6D4', glow: '#67E8F9',
    archetype: '爆发流', passive: '2 连击即可触发额外 EX 充能', short: '娱乐音乐 · 爆发流'
  },
  omni: {
    id: 'omni', name: '万象楼', seal: '象', color: '#10B981', glow: '#6EE7B7',
    archetype: '续航流', passive: '每累计答对 3 题回复 10% 最大生命', short: '百科常识 · 续航流'
  }
};

export const CHARACTERS: CharacterInfo[] = [
  {
    id: 'libai', faction: 'poetry', name: '李墨白', title: '青莲剑仙',
    weapon: '流光青莲剑', ultName: '飞花破晓', ultEn: 'PETAL DAWNBREAKER',
    baseHp: 1000, baseAtk: 145, primary: '#F59E0B', secondary: '#FEF08A', dark: '#451A03',
    style: 'sword', hair: 'long-flow', visor: false, halo: 'lotus'
  },
  {
    id: 'yian', faction: 'poetry', name: '易安', title: '清照词魂',
    weapon: '鎏金玉笛 · 朱墨卷', ultName: '醉花斩月', ultEn: 'CRIMSON VERSE SLASH',
    baseHp: 980, baseAtk: 148, primary: '#F97316', secondary: '#FDE68A', dark: '#431407',
    style: 'flute', hair: 'bun-ribbon', visor: false, halo: 'scroll'
  },
  {
    id: 'xiangyu', faction: 'history', name: '项天穹', title: '玄甲霸王',
    weapon: '龙纹霸王戟', ultName: '史海镇魂', ultEn: 'CHRONICLE OBLITERATION',
    baseHp: 1150, baseAtk: 140, primary: '#EF4444', secondary: '#FDE047', dark: '#450A0A',
    style: 'halberd', hair: 'crown-plume', visor: true, halo: 'dragon'
  },
  {
    id: 'zhuge', faction: 'history', name: '诸葛玄', title: '赤壁谋圣',
    weapon: '赛博八卦羽扇', ultName: '东风破阵', ultEn: 'BAGUA TEMPEST PROTOCOL',
    baseHp: 1150, baseAtk: 136, primary: '#DC2626', secondary: '#FCA5A5', dark: '#3B0712',
    style: 'fan', hair: 'taoist-crown', visor: true, halo: 'bagua'
  },
  {
    id: 'lujing', faction: 'cinema', name: '陆镜川', title: '霓虹导影',
    weapon: '量子胶片刃', ultName: '影幕终章', ultEn: 'FINAL CUT OVERDRIVE',
    baseHp: 1000, baseAtk: 142, primary: '#A855F7', secondary: '#E879F9', dark: '#2E1065',
    style: 'filmblade', hair: 'cyber-spike', visor: true, halo: 'reel'
  },
  {
    id: 'sunishang', faction: 'cinema', name: '苏霓裳', title: '千面影后',
    weapon: '幻光棱镜双刃', ultName: '黄金帧杀', ultEn: 'PRISM FRAME EXECUTION',
    baseHp: 980, baseAtk: 146, primary: '#C026D3', secondary: '#38BDF8', dark: '#3B0764',
    style: 'daggers', hair: 'wave-bob', visor: false, halo: 'prism'
  },
  {
    id: 'zerostar', faction: 'starlight', name: '零式星', title: '电音舞魁',
    weapon: '霓虹声波电吉他', ultName: '星河绝杀', ultEn: 'SUPERNOVA RESONANCE',
    baseHp: 1000, baseAtk: 144, primary: '#06B6D4', secondary: '#EC4899', dark: '#083344',
    style: 'guitar', hair: 'cyber-spike', visor: true, halo: 'soundwave'
  },
  {
    id: 'feiyin', faction: 'starlight', name: '绯音', title: '国潮歌姬',
    weapon: '浮游霓虹琵琶', ultName: '天籁爆裂', ultEn: 'CYBER PIPA CRESCENDO',
    baseHp: 990, baseAtk: 145, primary: '#0EA5E9', secondary: '#F472B6', dark: '#0C4A6E',
    style: 'pipa', hair: 'twin-tails', visor: false, halo: 'soundwave'
  },
  {
    id: 'luban', faction: 'omni', name: '鲁班零', title: '天工巧匠',
    weapon: '机关浮游星轨仪', ultName: '万象归元', ultEn: 'OMNI MECHANISM SINGULARITY',
    baseHp: 1040, baseAtk: 140, primary: '#10B981', secondary: '#FACC15', dark: '#022C22',
    style: 'astrolabe', hair: 'goggles', visor: true, halo: 'gear'
  },
  {
    id: 'qihuang', faction: 'omni', name: '岐黄', title: '百草医仙',
    weapon: '翡翠灵葫 · 银针光轮', ultName: '太初生机', ultEn: 'EMERALD GENESIS PULSE',
    baseHp: 1060, baseAtk: 138, primary: '#059669', secondary: '#6EE7B7', dark: '#064E3B',
    style: 'gourd', hair: 'bun-ribbon', visor: false, halo: 'lotus'
  }
];

let _svgUid = 0;

export function renderFighterSVG(char: CharacterInfo): string {
  const u = 'u' + (++_svgUid);
  const p = char.primary;
  const s = char.secondary;
  const d = char.dark;

  // Aura Halo Layer
  let haloSVG = '';
  if (char.halo === 'bagua' || char.halo === 'gear') {
    haloSVG = `
      <g opacity="0.82">
        <circle cx="128" cy="122" r="82" fill="none" stroke="${p}" stroke-width="2.2" stroke-dasharray="16 6"/>
        <circle cx="128" cy="122" r="66" fill="none" stroke="${s}" stroke-width="1.6" stroke-dasharray="5 9"/>
        <polygon points="128,42 196,122 128,202 60,122" fill="none" stroke="${p}" stroke-width="1.5" opacity="0.65"/>
        <polygon points="80,74 176,74 176,170 80,170" fill="none" stroke="${s}" stroke-width="1.2" opacity="0.5"/>
      </g>`;
  } else if (char.halo === 'soundwave' || char.halo === 'reel') {
    haloSVG = `
      <g opacity="0.85">
        <circle cx="128" cy="122" r="82" fill="none" stroke="${p}" stroke-width="2.6" stroke-dasharray="30 10 8 10"/>
        <circle cx="128" cy="122" r="60" fill="none" stroke="${s}" stroke-width="2" stroke-dasharray="6 10"/>
        <path d="M44,122 Q86,66 128,122 T212,122" fill="none" stroke="${s}" stroke-width="2.4" opacity="0.8"/>
      </g>`;
  } else {
    haloSVG = `
      <g opacity="0.88">
        <circle cx="128" cy="122" r="78" fill="none" stroke="${p}" stroke-width="2.4" stroke-dasharray="40 10"/>
        <path d="M52,156 C30,92 78,40 128,40 C178,40 224,86 202,154" fill="none" stroke="${s}" stroke-width="2.6" stroke-linecap="round"/>
        <circle cx="128" cy="122" r="58" fill="url(#aura_${u})" opacity="0.5"/>
      </g>`;
  }

  // Back Hair (behind face) & Front Bangs/Crown (above eyes)
  let backHairSVG = '';
  let frontHairSVG = '';
  if (char.hair === 'long-flow') {
    backHairSVG = `
      <path d="M104,52 C74,78 52,118 36,154 C68,148 92,126 108,100 Z" fill="#111827" stroke="${p}" stroke-width="1.5"/>
      <path d="M102,44 C112,26 146,26 156,48 L154,96 L102,96 Z" fill="#111827"/>`;
    frontHairSVG = `
      <path d="M102,58 C108,38 148,38 154,58 C144,50 136,52 128,60 C120,52 112,50 102,58 Z" fill="#0F172A" stroke="${p}" stroke-width="1.2"/>
      <polygon points="118,36 128,14 138,36 128,44" fill="${s}" stroke="${p}" stroke-width="1.4"/>`;
  } else if (char.hair === 'crown-plume') {
    backHairSVG = `
      <path d="M128,26 C104,4 68,12 46,38 C78,30 102,34 122,46 Z" fill="${p}" stroke="${s}" stroke-width="1.2"/>
      <path d="M128,26 C152,4 186,10 208,36 C178,28 154,34 134,46 Z" fill="${s}" stroke="${p}" stroke-width="1.2"/>
      <path d="M102,56 C106,32 150,32 154,56 L152,88 L104,88 Z" fill="#0F172A"/>`;
    frontHairSVG = `
      <polygon points="102,56 116,32 128,44 140,32 154,56 142,62 114,62" fill="${p}" stroke="${s}" stroke-width="1.8"/>`;
  } else if (char.hair === 'taoist-crown') {
    backHairSVG = `<path d="M102,56 C106,34 150,34 154,56 L150,90 L106,90 Z" fill="#1E293B"/>`;
    frontHairSVG = `
      <path d="M102,58 Q128,42 154,58 L148,48 Q128,36 108,48 Z" fill="#0F172A"/>
      <rect x="114" y="24" width="28" height="24" rx="4" fill="${d}" stroke="${s}" stroke-width="1.8"/>
      <circle cx="128" cy="36" r="6" fill="${p}" stroke="${s}" stroke-width="1.5"/>`;
  } else if (char.hair === 'bun-ribbon' || char.hair === 'twin-tails') {
    backHairSVG = `
      <path d="M92,60 C66,94 52,128 38,164 C64,148 82,118 98,88 Z" fill="${p}" opacity="0.9"/>
      <path d="M164,60 C186,94 200,126 212,160 C188,144 172,116 158,86 Z" fill="${s}" opacity="0.85"/>
      <circle cx="96" cy="50" r="14" fill="#111827" stroke="${p}" stroke-width="2"/>
      <circle cx="160" cy="50" r="14" fill="#111827" stroke="${p}" stroke-width="2"/>
      <path d="M102,56 C106,34 150,34 154,56 L150,90 L106,90 Z" fill="#111827"/>`;
    frontHairSVG = `
      <path d="M102,60 C110,44 122,46 128,58 C134,46 146,44 154,60 C148,40 108,40 102,60 Z" fill="#0F172A"/>
      <polygon points="116,42 128,28 140,42 128,48" fill="${s}" stroke="${p}" stroke-width="1.2"/>`;
  } else if (char.hair === 'wave-bob') {
    backHairSVG = `<path d="M96,60 C96,30 160,30 162,66 C166,96 154,116 142,118 L106,114 C94,104 92,82 96,60 Z" fill="#1E1B4B" stroke="${p}" stroke-width="1.5"/>`;
    frontHairSVG = `<path d="M102,58 C114,42 138,40 154,58 C144,48 124,48 102,58 Z" fill="#312E81" stroke="${s}" stroke-width="1.3"/>`;
  } else {
    backHairSVG = `<path d="M96,64 L82,44 L108,42 L116,20 L134,38 L152,22 L154,44 L174,50 L158,72 L148,90 L106,90 Z" fill="#0F172A" stroke="${p}" stroke-width="1.6"/>`;
    frontHairSVG = `<path d="M102,58 L118,44 L128,54 L138,44 L154,58 L146,44 L128,36 L110,44 Z" fill="#1E293B" stroke="${s}" stroke-width="1.6"/>`;
  }

  // Expressive Eyes / Cyber Visor (drawn ON TOP of skin face!)
  const faceSVG = char.visor ? `
    <path d="M106,66 L150,66 L145,80 L111,80 Z" fill="url(#visor_${u})" stroke="#FFFFFF" stroke-width="1.4"/>
    <line x1="112" y1="73" x2="144" y2="73" stroke="#FFFFFF" stroke-width="2.2" opacity="0.95"/>
    <path d="M122,88 Q128,91 134,88" fill="none" stroke="#9A6B52" stroke-width="1.8" stroke-linecap="round"/>
  ` : `
    <path d="M110,70 L123,72 L119,76 L112,75 Z" fill="#0F172A"/>
    <circle cx="117" cy="73" r="2.2" fill="${p}"/>
    <path d="M146,70 L133,72 L137,76 L144,75 Z" fill="#0F172A"/>
    <circle cx="139" cy="73" r="2.2" fill="${p}"/>
    <path d="M109,65 L124,67" stroke="#0F172A" stroke-width="2.2" stroke-linecap="round"/>
    <path d="M147,65 L132,67" stroke="#0F172A" stroke-width="2.2" stroke-linecap="round"/>
    <path d="M123,86 Q128,89 133,86" fill="none" stroke="#9A6B52" stroke-width="1.8" stroke-linecap="round"/>
  `;

  // Signature Weapon Layer
  let weaponSVG = '';
  switch (char.style) {
    case 'sword':
      weaponSVG = `
        <g transform="rotate(-24 195 155)">
          <polygon points="194,18 203,42 200,192 188,192 185,42" fill="url(#weap_${u})" stroke="#FFF" stroke-width="1.3"/>
          <line x1="194" y1="28" x2="194" y2="188" stroke="#FFF" stroke-width="2" opacity="0.9"/>
          <polygon points="172,192 216,192 205,204 183,204" fill="${p}" stroke="${s}" stroke-width="1.6"/>
          <rect x="190" y="204" width="8" height="32" rx="2" fill="${d}" stroke="${s}" stroke-width="1.2"/>
          <circle cx="194" cy="240" r="6" fill="${s}"/>
        </g>`;
      break;
    case 'flute':
      weaponSVG = `
        <g>
          <path d="M152,162 L238,108" stroke="url(#weap_${u})" stroke-width="8" stroke-linecap="round"/>
          <circle cx="176" cy="147" r="2.2" fill="#0B0D17"/><circle cx="192" cy="137" r="2.2" fill="#0B0D17"/><circle cx="208" cy="127" r="2.2" fill="#0B0D17"/>
          <path d="M160,164 C188,186 218,178 238,148" fill="none" stroke="${s}" stroke-width="2.6" stroke-dasharray="6 4"/>
          <rect x="42" y="136" width="24" height="74" rx="4" fill="${d}" stroke="${s}" stroke-width="2" transform="rotate(-12 54 172)"/>
          <line x1="48" y1="148" x2="60" y2="148" stroke="${s}" stroke-width="2"/>
          <line x1="48" y1="164" x2="60" y2="164" stroke="${p}" stroke-width="2"/>
        </g>`;
      break;
    case 'halberd':
      weaponSVG = `
        <g transform="rotate(14 202 150)">
          <line x1="200" y1="22" x2="200" y2="278" stroke="#E2E8F0" stroke-width="6" stroke-linecap="round"/>
          <polygon points="200,12 213,56 200,84 187,56" fill="url(#weap_${u})" stroke="#FFF" stroke-width="1.4"/>
          <path d="M200,48 C238,52 248,86 220,110 C224,84 214,72 200,74 Z" fill="${p}" stroke="${s}" stroke-width="1.8"/>
          <path d="M200,52 C172,62 168,86 184,104" fill="none" stroke="${s}" stroke-width="3"/>
        </g>`;
      break;
    case 'fan':
      weaponSVG = `
        <g transform="translate(154, 126)">
          <path d="M0,48 L48,-18 A66,66 0 0,1 86,38 Z" fill="url(#weap_${u})" stroke="${s}" stroke-width="2.2"/>
          <line x1="0" y1="48" x2="58" y2="2" stroke="#FFF" stroke-width="1.3" opacity="0.75"/>
          <line x1="0" y1="48" x2="72" y2="18" stroke="#FFF" stroke-width="1.3" opacity="0.75"/>
          <circle cx="48" cy="24" r="10" fill="${d}" stroke="${s}" stroke-width="1.8"/>
        </g>`;
      break;
    case 'filmblade':
      weaponSVG = `
        <g transform="rotate(-18 198 150)">
          <polygon points="186,26 216,20 206,204 184,204" fill="url(#weap_${u})" stroke="${s}" stroke-width="1.8"/>
          <rect x="190" y="42" width="10" height="12" fill="#0B0D17"/><rect x="190" y="68" width="10" height="12" fill="#0B0D17"/>
          <rect x="189" y="94" width="10" height="12" fill="#0B0D17"/><rect x="188" y="120" width="10" height="12" fill="#0B0D17"/>
          <rect x="187" y="146" width="10" height="12" fill="#0B0D17"/>
          <rect x="182" y="204" width="26" height="10" fill="${s}"/>
          <rect x="190" y="214" width="10" height="28" fill="${d}" stroke="${s}" stroke-width="1.2"/>
        </g>`;
      break;
    case 'daggers':
      weaponSVG = `
        <g>
          <polygon points="170,158 240,106 216,154 182,174" fill="url(#weap_${u})" stroke="#FFF" stroke-width="1.6"/>
          <polygon points="86,162 20,118 44,162 76,176" fill="url(#weap_${u})" stroke="#FFF" stroke-width="1.6"/>
          <circle cx="204" cy="142" r="5" fill="#FFF" opacity="0.85"/>
          <circle cx="52" cy="148" r="5" fill="#FFF" opacity="0.85"/>
        </g>`;
      break;
    case 'guitar':
      weaponSVG = `
        <g transform="rotate(-28 175 168)">
          <polygon points="154,142 198,128 214,174 188,208 144,194" fill="url(#weap_${u})" stroke="${s}" stroke-width="2.2"/>
          <rect x="172" y="34" width="10" height="104" fill="#1E293B" stroke="${s}" stroke-width="1.4"/>
          <polygon points="166,22 188,28 182,42 170,40" fill="${s}"/>
          <line x1="175" y1="38" x2="175" y2="188" stroke="#FFF" stroke-width="1" opacity="0.8"/>
          <line x1="179" y1="38" x2="179" y2="188" stroke="#FFF" stroke-width="1" opacity="0.8"/>
        </g>`;
      break;
    case 'pipa':
      weaponSVG = `
        <g transform="rotate(18 190 156)">
          <ellipse cx="192" cy="172" rx="26" ry="38" fill="url(#weap_${u})" stroke="${s}" stroke-width="2.2"/>
          <rect x="187" y="74" width="10" height="62" fill="${d}" stroke="${s}" stroke-width="1.5"/>
          <circle cx="192" cy="172" r="10" fill="${d}" stroke="#FFF" stroke-width="1.5"/>
          <line x1="190" y1="80" x2="190" y2="202" stroke="#FFF" stroke-width="1"/>
          <line x1="194" y1="80" x2="194" y2="202" stroke="#FFF" stroke-width="1"/>
        </g>`;
      break;
    case 'astrolabe':
      weaponSVG = `
        <g transform="translate(198, 146)">
          <circle cx="0" cy="0" r="35" fill="none" stroke="${p}" stroke-width="3.2"/>
          <ellipse cx="0" cy="0" rx="35" ry="13" fill="none" stroke="${s}" stroke-width="2" transform="rotate(32)"/>
          <ellipse cx="0" cy="0" rx="35" ry="13" fill="none" stroke="${s}" stroke-width="2" transform="rotate(-32)"/>
          <circle cx="0" cy="0" r="11" fill="url(#weap_${u})" stroke="#FFF" stroke-width="1.6"/>
        </g>`;
      break;
    default:
      weaponSVG = `
        <g transform="translate(184, 134)">
          <circle cx="12" cy="14" r="14" fill="url(#weap_${u})" stroke="${s}" stroke-width="2"/>
          <circle cx="12" cy="44" r="22" fill="url(#weap_${u})" stroke="${s}" stroke-width="2"/>
          <rect x="7" y="-4" width="10" height="8" rx="2" fill="${s}"/>
          <path d="M12,26 Q34,26 42,4" fill="none" stroke="#6EE7B7" stroke-width="2.6" stroke-dasharray="4 3"/>
        </g>`;
  }

  return `
  <svg viewBox="0 0 260 300" xmlns="http://www.w3.org/2000/svg">
    <defs>
      <radialGradient id="aura_${u}" cx="50%" cy="50%" r="50%">
        <stop offset="0%" stop-color="${s}" stop-opacity="0.9"/>
        <stop offset="65%" stop-color="${p}" stop-opacity="0.35"/>
        <stop offset="100%" stop-color="${p}" stop-opacity="0"/>
      </radialGradient>
      <linearGradient id="cloak_${u}" x1="0%" y1="0%" x2="100%" y2="100%">
        <stop offset="0%" stop-color="${p}"/>
        <stop offset="55%" stop-color="${d}"/>
        <stop offset="100%" stop-color="#090D1A"/>
      </linearGradient>
      <linearGradient id="armor_${u}" x1="0%" y1="0%" x2="0%" y2="100%">
        <stop offset="0%" stop-color="#1E293B"/>
        <stop offset="55%" stop-color="${d}"/>
        <stop offset="100%" stop-color="#0B0D17"/>
      </linearGradient>
      <linearGradient id="weap_${u}" x1="0%" y1="0%" x2="100%" y2="100%">
        <stop offset="0%" stop-color="#FFFFFF"/>
        <stop offset="35%" stop-color="${s}"/>
        <stop offset="100%" stop-color="${p}"/>
      </linearGradient>
      <linearGradient id="visor_${u}" x1="0%" y1="0%" x2="100%" y2="0%">
        <stop offset="0%" stop-color="${p}"/>
        <stop offset="50%" stop-color="${s}"/>
        <stop offset="100%" stop-color="${p}"/>
      </linearGradient>
    </defs>

    <!-- Ground Shadow & Neon Platform Ring -->
    <ellipse cx="128" cy="282" rx="74" ry="12" fill="rgba(0,0,0,0.72)"/>
    <ellipse cx="128" cy="282" rx="62" ry="8" fill="none" stroke="${p}" stroke-width="2.2" opacity="0.85"/>

    <!-- Background Halo & Ink Aura -->
    ${haloSVG}
    <path d="M36,210 C56,158 84,122 128,114 C172,106 206,154 218,220 C178,202 86,206 36,210 Z" fill="${p}" opacity="0.14"/>

    <!-- Flowing Neo-Guochao Cloak & Scarf -->
    <path d="M98,108 C60,126 32,178 20,236 C60,228 88,214 108,196 Z" fill="url(#cloak_${u})" stroke="${p}" stroke-width="1.6"/>
    <path d="M158,108 C188,132 206,174 222,226 C190,218 164,206 146,188 Z" fill="url(#cloak_${u})" stroke="${s}" stroke-width="1.3" opacity="0.9"/>

    <!-- Legs & Cyber Greaves -->
    <path d="M104,196 L88,276 L112,276 L124,206 Z" fill="#0F172A" stroke="${p}" stroke-width="1.6"/>
    <path d="M152,196 L168,276 L144,276 L132,206 Z" fill="#0F172A" stroke="${p}" stroke-width="1.6"/>
    <polygon points="88,264 114,264 116,278 84,278" fill="${p}"/>
    <polygon points="142,264 168,264 172,278 140,278" fill="${p}"/>

    <!-- Torso Armor / Robe -->
    <polygon points="94,112 162,112 152,202 104,202" fill="url(#armor_${u})" stroke="${s}" stroke-width="1.8"/>
    <path d="M98,114 L152,186 L140,198 L94,132 Z" fill="${p}" opacity="0.9"/>
    <rect x="98" y="182" width="60" height="13" rx="2" fill="${d}" stroke="${s}" stroke-width="1.6"/>
    <polygon points="122,180 134,180 138,198 128,208 118,198" fill="${s}"/>

    <!-- Combat Arms & Gauntlets -->
    <path d="M92,120 L74,158 L92,166 L104,132 Z" fill="#0F172A" stroke="${p}" stroke-width="1.5"/>
    <path d="M164,120 L186,154 L170,164 L154,132 Z" fill="#0F172A" stroke="${p}" stroke-width="1.5"/>
    <polygon points="78,116 104,104 108,128 84,134" fill="${d}" stroke="${s}" stroke-width="1.8"/>
    <polygon points="178,116 152,104 148,128 172,134" fill="${d}" stroke="${s}" stroke-width="1.8"/>

    <!-- Back Hair -> Neck -> Skin Head -> Front Hair -> Face/Visor -->
    ${backHairSVG}
    <rect x="120" y="92" width="16" height="18" fill="#E5C0A0"/>
    <path d="M106,62 C106,46 150,46 150,62 C150,82 140,96 128,98 C116,96 106,82 106,62 Z" fill="#F8DEC6" stroke="#D9A882" stroke-width="1"/>
    ${frontHairSVG}
    ${faceSVG}

    <!-- Signature Weapon -->
    ${weaponSVG}

    <!-- Geometric Energy Crest (Symmetric, safe when mirrored) -->
    <g transform="translate(34, 34)">
      <polygon points="12,0 24,12 12,24 0,12" fill="${d}" stroke="${s}" stroke-width="1.8"/>
      <polygon points="12,5 19,12 12,19 5,12" fill="${p}"/>
    </g>
  </svg>`;
}
