// ===== i18n Translations =====
const LANG = {
  en: {
    'header.title':       'Midjourney Prompt Helper',
    'header.subtitle':    'Build the perfect Midjourney prompt — select styles, set parameters, and copy in one click.',
    'prompt.label':       '/imagine prompt:',
    'prompt.empty':       'Your prompt will appear here as you build it below...',
    'btn.copy':           'Copy Prompt',
    'btn.clear':          'Clear All',
    'concept.title':      'Your Concept',
    'concept.subtitle':   'Start by describing your image idea',
    'concept.placeholder':'e.g. a majestic dragon flying over a futuristic city at dusk...',
    'enhance.title':      'Enhance Your Prompt',
    'enhance.subtitle':   'Click a category to add descriptors',
    'cat.styles':         'Styles',
    'cat.lighting':       'Lighting',
    'cat.camera':         'Camera',
    'cat.artists':        'Artists',
    'cat.colors':         'Colors',
    'cat.materials':      'Materials',
    'tags.selected':      'Selected',
    'params.title':       'Parameters',
    'params.subtitle':    'Fine-tune your generation settings',
    'params.optionsTitle':'Options',
    'params.slidersTitle':'Sliders',
    'param.ar':           'Aspect Ratio',
    'param.version':      'Version',
    'param.quality':      'Quality',
    'param.tile':         'Tile (Seamless)',
    'param.seed':         'Seed',
    'param.seedPh':       'e.g. 12345',
    'param.exclude':      'Exclude (--no)',
    'param.excludePh':    'e.g. text, blur, watermark',
    'opt.none':           'None',
    'opt.v7':             'v7 — Latest',
    'opt.v6':             'v6',
    'opt.niji':           'Niji',
    'opt.qFast':          '.25 — Fast',
    'opt.qBest':          '1 — Best',
    'opt.off':            'Off',
    'opt.on':             'On',
    'slider.stylize':     'Stylize',
    'slider.chaos':       'Chaos',
    'slider.stop':        'Stop',
    'slider.weird':       'Weird',
    'modal.search':       'Search...',
    'modal.done':         'Done',
    'modal.selected':     '{n} selected',
    'modal.title.styles':    'Styles',
    'modal.title.lighting':  'Lighting',
    'modal.title.camera':    'Camera',
    'modal.title.artists':   'Artists',
    'modal.title.colors':    'Colors',
    'modal.title.materials': 'Materials',
    'toast.copied':       '✓ Copied to clipboard!',
    'footer.text':        'Midjourney Prompt Helper',
    'langToggle':         '中文',
  },
  zh: {
    'header.title':       'Midjourney 提示詞生成器',
    'header.subtitle':    '輕鬆建立完美的 Midjourney 提示詞——選擇風格、調整參數，一鍵複製。',
    'prompt.label':       '/imagine prompt:',
    'prompt.empty':       '在下方建立提示詞後，結果將顯示於此...',
    'btn.copy':           '複製提示詞',
    'btn.clear':          '全部清除',
    'concept.title':      '主題概念',
    'concept.subtitle':   '從描述你的圖像想法開始',
    'concept.placeholder':'例如：一條雄偉的龍在黃昏時飛越未來城市...',
    'enhance.title':      '強化提示詞',
    'enhance.subtitle':   '點擊類別以新增描述詞',
    'cat.styles':         '風格',
    'cat.lighting':       '光線',
    'cat.camera':         '鏡頭',
    'cat.artists':        '藝術家',
    'cat.colors':         '色彩',
    'cat.materials':      '材質',
    'tags.selected':      '已選取',
    'params.title':       '參數設定',
    'params.subtitle':    '精細調整生成設定',
    'params.optionsTitle':'選項',
    'params.slidersTitle':'滑桿',
    'param.ar':           '長寬比',
    'param.version':      '版本',
    'param.quality':      '品質',
    'param.tile':         '無縫貼圖',
    'param.seed':         '種子碼',
    'param.seedPh':       '例如：12345',
    'param.exclude':      '排除 (--no)',
    'param.excludePh':    '例如：文字、模糊、浮水印',
    'opt.none':           '無',
    'opt.v7':             'v7 — 最新版',
    'opt.v6':             'v6',
    'opt.niji':           'Niji（動漫風）',
    'opt.qFast':          '.25 — 快速',
    'opt.qBest':          '1 — 最佳',
    'opt.off':            '關閉',
    'opt.on':             '開啟',
    'slider.stylize':     '風格化',
    'slider.chaos':       '混亂度',
    'slider.stop':        '停止點',
    'slider.weird':       '奇異度',
    'modal.search':       '搜尋...',
    'modal.done':         '完成',
    'modal.selected':     '已選 {n} 項',
    'modal.title.styles':    '風格',
    'modal.title.lighting':  '光線',
    'modal.title.camera':    '鏡頭',
    'modal.title.artists':   '藝術家',
    'modal.title.colors':    '色彩',
    'modal.title.materials': '材質',
    'toast.copied':       '✓ 已複製到剪貼簿！',
    'footer.text':        'Midjourney 提示詞生成器',
    'langToggle':         'English',
  }
};

// ===== State =====
const state = {
  selected: {},
  currentCategory: null,
  lang: localStorage.getItem('pf-lang') || 'en'
};

// ===== i18n helpers =====
function t(key, vars) {
  let str = (LANG[state.lang] && LANG[state.lang][key]) || (LANG.en[key]) || key;
  if (vars) Object.entries(vars).forEach(([k, v]) => { str = str.replace(`{${k}}`, v); });
  return str;
}

function applyLang() {
  // text content
  document.querySelectorAll('[data-i18n]').forEach(el => {
    el.textContent = t(el.getAttribute('data-i18n'));
  });
  // placeholders
  document.querySelectorAll('[data-i18n-placeholder]').forEach(el => {
    el.placeholder = t(el.getAttribute('data-i18n-placeholder'));
  });
  // prompt display empty state
  const display = document.getElementById('promptDisplay');
  if (display && display.classList.contains('empty')) {
    display.textContent = t('prompt.empty');
  }
  // lang toggle button label
  const toggleBtn = document.getElementById('langToggle');
  if (toggleBtn) toggleBtn.textContent = t('langToggle');
  // html lang attr
  document.documentElement.lang = state.lang === 'zh' ? 'zh-TW' : 'en';
  // re-render modal if open
  if (state.currentCategory) {
    document.getElementById('modalTitle').textContent = t('modal.title.' + state.currentCategory);
    const isOpen = document.getElementById('modalOverlay').classList.contains('open');
    if (isOpen) {
      const q = document.getElementById('modalSearch').value.toLowerCase();
      const cat = state.currentCategory;
      const items = q
        ? DATA[cat].filter(i => {
            if (i.toLowerCase().includes(q)) return true;
            const zh = DATA_ZH[cat] && DATA_ZH[cat][i];
            return zh && zh.includes(q);
          })
        : DATA[cat];
      renderModalGrid(items);
    }
  }
  // re-render tags with updated labels
  renderSelectedTags();
  // update modal count label
  updateModalCount();
}

function toggleLang() {
  state.lang = state.lang === 'en' ? 'zh' : 'en';
  localStorage.setItem('pf-lang', state.lang);
  applyLang();
}

// ===== Data =====
const DATA = {
  styles: [
    'Cyberpunk','Oil Painting','Anime','Neon','Fractal','Retro','Surrealism','Glitch Art',
    'Watercolor','Sketch','Digital Art','Concept Art','Photorealism','Low Poly','Vaporwave',
    'Steampunk','Art Deco','Bauhaus','Impressionism','Expressionism','Pop Art','Minimalism',
    'Abstract','Baroque','Gothic','Synthwave','Pixel Art','Isometric','Flat Design','3D Render',
    'Pencil Drawing','Ink Drawing','Charcoal','Pastel','Acrylic','Comic Book','Manga','Grunge',
    'Psychedelic','Fantasy Art','Sci-Fi','Dark Fantasy','Ethereal','Dreamlike','Cinematic',
    'Documentary','Vintage','Polaroid','Film Noir','Double Exposure','Long Exposure','HDR',
    'Infrared','Macro Photography','Street Photography','Portrait','Landscape','Still Life',
    'Architecture Photography','Aerial Photography','Underwater','Black and White','Sepia',
    'Tilt Shift','Bokeh','Motion Blur','Chromatic Aberration','Lens Flare','Vignette',
    'Cybernetic','Biopunk','Solarpunk','Atompunk','Dieselpunk','Clockpunk','Cassette Futurism',
    'Cottagecore','Fairycore','Witchcore','Dark Academia','Light Academia','Goblincore',
    'Kawaii','Chibi','Cel Shading','Vector Art','Sticker Art','Holographic'
  ],
  lighting: [
    'Neon Lamp','Candlelight','Moonlight','Direct Sunlight','Golden Hour','Blue Hour',
    'Spotlight','Ultraviolet Light','Strobe Light','Bioluminescent','Neon Glow','Firelight',
    'Backlit','Rim Lighting','Volumetric Lighting','Cinematic Lighting','Studio Lighting',
    'Soft Box','Ring Light','Ambient Occlusion','Global Illumination','Ray Tracing',
    'Subsurface Scattering','Caustics','God Rays','Fog Lights','Fairy Lights','Christmas Lights',
    'Fluorescent Light','Tungsten Light','LED Light','Natural Light','Diffused Light',
    'Dramatic Lighting','Low Key Lighting','High Key Lighting','Rembrandt Lighting',
    'Split Lighting','Butterfly Lighting','Loop Lighting','Cross Lighting','Chiaroscuro'
  ],
  camera: [
    'DSLR','Macro Lens','Telephoto Lens','Wide Angle Lens','Ultra Wide Angle','Fisheye Lens',
    'Tilt Shift Lens','Anamorphic Lens','Drone Shot','Satellite Imagery','Microscope',
    'Electron Microscope','GoPro','Film Camera','Polaroid Camera','Pinhole Camera',
    '35mm Film','Medium Format','Large Format','8mm Film','Super 8','VHS','Security Camera',
    'Infrared Camera','Thermal Camera','Night Vision','Holographic Camera','360 Camera',
    'Slow Motion','Time Lapse','HDR Camera','Mirrorless Camera','Point and Shoot'
  ],
  artists: [
    'Pablo Picasso','Vincent van Gogh','Salvador Dalí','Andy Warhol','Claude Monet',
    'Leonardo da Vinci','Michelangelo','Rembrandt','Gustav Klimt','Edvard Munch',
    'Jackson Pollock','Frida Kahlo','Georgia O\'Keeffe','René Magritte','Henri Matisse',
    'Paul Cézanne','Edgar Degas','Paul Gauguin','Auguste Renoir','Caravaggio',
    'Hieronymus Bosch','Jan van Eyck','Albrecht Dürer','Francisco Goya','J.M.W. Turner',
    'Caspar David Friedrich','John Constable','Eugène Delacroix','Gustave Courbet',
    'Winslow Homer','Mary Cassatt','Berthe Morisot','Wassily Kandinsky','Paul Klee',
    'Piet Mondrian','Marcel Duchamp','Max Ernst','Joan Miró','Mark Rothko',
    'Franz Kline','Willem de Kooning','Jasper Johns','Roy Lichtenstein','Jeff Koons',
    'Damien Hirst','Banksy','Jean-Michel Basquiat','Keith Haring','Yayoi Kusama',
    'Takashi Murakami','Katsushika Hokusai','Hiroshige','Moebius','H.R. Giger',
    'Boris Vallejo','Frank Frazetta','Norman Rockwell','N.C. Wyeth','Maxfield Parrish'
  ],
  colors: [
    'Neon Blue','Neon Pink','Neon Green','Neon Orange','Neon Purple','Neon Yellow',
    'Grayscale','Monochromatic','Black and White','Sepia Tone','Gold','Silver','Bronze',
    'Hot Pink','Electric Blue','Acid Green','Blood Red','Midnight Blue','Forest Green',
    'Coral','Turquoise','Magenta','Cyan','Amber','Crimson','Indigo','Violet','Teal',
    'Pastel Colors','Muted Colors','Earthy Tones','Cool Tones','Warm Tones','Complementary',
    'Analogous','Triadic','Split Complementary','Tetradic','RGB','CMYK','Duotone',
    'Chromatic','Achromatic','Iridescent','Holographic','Metallic','Neon Rainbow',
    'Sunset Colors','Ocean Colors','Forest Colors','Desert Colors','Arctic Colors',
    'Autumn Colors','Spring Colors','Jewel Tones','Skin Tones','Flesh Tones'
  ],
  materials: [
    'Leather','Gold','Silver','Ceramic','Plastic','Wood','Brick','Metal Foil',
    'Glass','Crystal','Diamond','Marble','Granite','Obsidian','Jade','Pearl',
    'Velvet','Silk','Satin','Lace','Denim','Canvas','Paper','Cardboard',
    'Concrete','Stone','Clay','Terracotta','Porcelain','Bronze','Copper','Iron',
    'Steel','Titanium','Carbon Fiber','Rubber','Resin','Acrylic','Neon Tubes',
    'Holographic Foil','Liquid Metal','Frosted Glass','Stained Glass','Mosaic'
  ]
};

// ===== Chinese Labels (UI only — prompt always uses English keys) =====
const DATA_ZH = {
  styles: {
    'Cyberpunk':'賽博龐克','Oil Painting':'油畫','Anime':'動漫','Neon':'霓虹',
    'Fractal':'碎形','Retro':'復古','Surrealism':'超現實主義','Glitch Art':'故障藝術',
    'Watercolor':'水彩','Sketch':'素描','Digital Art':'數位藝術','Concept Art':'概念藝術',
    'Photorealism':'超寫實','Low Poly':'低多邊形','Vaporwave':'蒸汽波',
    'Steampunk':'蒸汽龐克','Art Deco':'裝飾藝術','Bauhaus':'包浩斯',
    'Impressionism':'印象派','Expressionism':'表現主義','Pop Art':'普普藝術',
    'Minimalism':'極簡主義','Abstract':'抽象','Baroque':'巴洛克','Gothic':'哥德',
    'Synthwave':'合成波','Pixel Art':'像素藝術','Isometric':'等距視角',
    'Flat Design':'扁平設計','3D Render':'3D 渲染','Pencil Drawing':'鉛筆素描',
    'Ink Drawing':'墨水畫','Charcoal':'炭筆畫','Pastel':'粉彩','Acrylic':'壓克力畫',
    'Comic Book':'漫畫風','Manga':'漫畫（日式）','Grunge':'頹廢風','Psychedelic':'迷幻',
    'Fantasy Art':'奇幻藝術','Sci-Fi':'科幻','Dark Fantasy':'黑暗奇幻',
    'Ethereal':'空靈','Dreamlike':'夢幻','Cinematic':'電影感','Documentary':'紀錄片風',
    'Vintage':'年代感','Polaroid':'拍立得','Film Noir':'黑色電影',
    'Double Exposure':'雙重曝光','Long Exposure':'長曝光','HDR':'HDR 高動態',
    'Infrared':'紅外線','Macro Photography':'微距攝影','Street Photography':'街頭攝影',
    'Portrait':'人像','Landscape':'風景','Still Life':'靜物',
    'Architecture Photography':'建築攝影','Aerial Photography':'航拍','Underwater':'水下',
    'Black and White':'黑白','Sepia':'棕褐色調','Tilt Shift':'移軸',
    'Bokeh':'散景','Motion Blur':'動態模糊','Chromatic Aberration':'色差',
    'Lens Flare':'鏡頭光暈','Vignette':'暗角','Cybernetic':'電子機械',
    'Biopunk':'生物龐克','Solarpunk':'太陽龐克','Atompunk':'原子龐克',
    'Dieselpunk':'柴油龐克','Clockpunk':'鐘錶龐克','Cassette Futurism':'卡帶未來主義',
    'Cottagecore':'鄉村核','Fairycore':'仙子核','Witchcore':'女巫核',
    'Dark Academia':'黑暗學院風','Light Academia':'明亮學院風','Goblincore':'哥布林核',
    'Kawaii':'可愛風（卡哇伊）','Chibi':'Q版','Cel Shading':'卡通渲染',
    'Vector Art':'向量藝術','Sticker Art':'貼紙藝術','Holographic':'全息'
  },
  lighting: {
    'Neon Lamp':'霓虹燈','Candlelight':'燭光','Moonlight':'月光',
    'Direct Sunlight':'直射陽光','Golden Hour':'黃金時刻','Blue Hour':'藍調時刻',
    'Spotlight':'聚光燈','Ultraviolet Light':'紫外線光','Strobe Light':'閃光燈',
    'Bioluminescent':'生物發光','Neon Glow':'霓虹發光','Firelight':'火光',
    'Backlit':'逆光','Rim Lighting':'輪廓光','Volumetric Lighting':'體積光',
    'Cinematic Lighting':'電影打光','Studio Lighting':'攝影棚燈光','Soft Box':'柔光箱',
    'Ring Light':'環形燈','Ambient Occlusion':'環境遮蔽','Global Illumination':'全域光照',
    'Ray Tracing':'光線追蹤','Subsurface Scattering':'次表面散射','Caustics':'焦散',
    'God Rays':'耶穌光','Fog Lights':'霧中燈光','Fairy Lights':'串燈',
    'Christmas Lights':'聖誕燈','Fluorescent Light':'螢光燈','Tungsten Light':'鎢絲燈',
    'LED Light':'LED 燈','Natural Light':'自然光','Diffused Light':'散射光',
    'Dramatic Lighting':'戲劇性打光','Low Key Lighting':'低調打光',
    'High Key Lighting':'高調打光','Rembrandt Lighting':'倫勃朗打光',
    'Split Lighting':'分割打光','Butterfly Lighting':'蝴蝶打光',
    'Loop Lighting':'環形打光','Cross Lighting':'交叉打光','Chiaroscuro':'明暗對比法'
  },
  camera: {
    'DSLR':'單眼相機','Macro Lens':'微距鏡頭','Telephoto Lens':'長焦鏡頭',
    'Wide Angle Lens':'廣角鏡頭','Ultra Wide Angle':'超廣角','Fisheye Lens':'魚眼鏡頭',
    'Tilt Shift Lens':'移軸鏡頭','Anamorphic Lens':'變形鏡頭','Drone Shot':'空拍機',
    'Satellite Imagery':'衛星影像','Microscope':'顯微鏡','Electron Microscope':'電子顯微鏡',
    'GoPro':'GoPro 運動相機','Film Camera':'底片相機','Polaroid Camera':'拍立得相機',
    'Pinhole Camera':'針孔相機','35mm Film':'35mm 底片','Medium Format':'中片幅',
    'Large Format':'大片幅','8mm Film':'8mm 底片','Super 8':'超8底片',
    'VHS':'VHS 錄影帶','Security Camera':'監視器','Infrared Camera':'紅外線相機',
    'Thermal Camera':'熱感應相機','Night Vision':'夜視','Holographic Camera':'全息相機',
    '360 Camera':'360度相機','Slow Motion':'慢動作','Time Lapse':'縮時攝影',
    'HDR Camera':'HDR 相機','Mirrorless Camera':'無反光鏡相機','Point and Shoot':'傻瓜相機'
  },
  // Artists are proper nouns — kept in English
  artists: {},
  colors: {
    'Neon Blue':'霓虹藍','Neon Pink':'霓虹粉','Neon Green':'霓虹綠',
    'Neon Orange':'霓虹橙','Neon Purple':'霓虹紫','Neon Yellow':'霓虹黃',
    'Grayscale':'灰階','Monochromatic':'單色調','Black and White':'黑白',
    'Sepia Tone':'棕褐色調','Gold':'金色','Silver':'銀色','Bronze':'銅色',
    'Hot Pink':'亮粉紅','Electric Blue':'電藍','Acid Green':'螢光綠',
    'Blood Red':'血紅','Midnight Blue':'午夜藍','Forest Green':'森林綠',
    'Coral':'珊瑚色','Turquoise':'青綠','Magenta':'洋紅','Cyan':'青色',
    'Amber':'琥珀色','Crimson':'深紅','Indigo':'靛藍','Violet':'紫羅蘭','Teal':'藍綠色',
    'Pastel Colors':'粉彩色系','Muted Colors':'低彩度色系','Earthy Tones':'大地色系',
    'Cool Tones':'冷色調','Warm Tones':'暖色調','Complementary':'互補色',
    'Analogous':'類比色','Triadic':'三角配色','Split Complementary':'分裂互補色',
    'Tetradic':'四角配色','RGB':'RGB','CMYK':'CMYK','Duotone':'雙色調',
    'Chromatic':'有彩色','Achromatic':'無彩色','Iridescent':'彩虹光澤',
    'Holographic':'全息色','Metallic':'金屬色','Neon Rainbow':'霓虹彩虹',
    'Sunset Colors':'夕陽色系','Ocean Colors':'海洋色系','Forest Colors':'森林色系',
    'Desert Colors':'沙漠色系','Arctic Colors':'極地色系','Autumn Colors':'秋天色系',
    'Spring Colors':'春天色系','Jewel Tones':'寶石色系','Skin Tones':'膚色',
    'Flesh Tones':'肉色'
  },
  materials: {
    'Leather':'皮革','Gold':'黃金','Silver':'白銀','Ceramic':'陶瓷','Plastic':'塑料',
    'Wood':'木材','Brick':'磚頭','Metal Foil':'金屬箔','Glass':'玻璃','Crystal':'水晶',
    'Diamond':'鑽石','Marble':'大理石','Granite':'花崗岩','Obsidian':'黑曜石',
    'Jade':'玉石','Pearl':'珍珠','Velvet':'天鵝絨','Silk':'絲綢','Satin':'緞面',
    'Lace':'蕾絲','Denim':'牛仔布','Canvas':'帆布','Paper':'紙','Cardboard':'紙板',
    'Concrete':'混凝土','Stone':'石頭','Clay':'陶土','Terracotta':'赤陶',
    'Porcelain':'瓷器','Bronze':'青銅','Copper':'銅','Iron':'鐵','Steel':'鋼鐵',
    'Titanium':'鈦','Carbon Fiber':'碳纖維','Rubber':'橡膠','Resin':'樹脂',
    'Acrylic':'壓克力','Neon Tubes':'霓虹燈管','Holographic Foil':'全息箔',
    'Liquid Metal':'液態金屬','Frosted Glass':'毛玻璃','Stained Glass':'彩繪玻璃',
    'Mosaic':'馬賽克'
  }
};

// Helper: get display label for an item (Chinese if lang=zh and translation exists)
function getLabel(cat, item) {
  if (state.lang === 'zh' && DATA_ZH[cat] && DATA_ZH[cat][item]) {
    return DATA_ZH[cat][item];
  }
  return item;
}

// Initialize selected sets
Object.keys(DATA).forEach(cat => { state.selected[cat] = new Set(); });

// ===== Build Prompt =====
function buildPrompt() {
  const parts = [];

  const concept = document.getElementById('mainConcept').value.trim();
  if (concept) parts.push(concept);

  const allSelected = [];
  Object.entries(state.selected).forEach(([, items]) => {
    items.forEach(item => allSelected.push(item));
  });
  if (allSelected.length) parts.push(allSelected.join(', '));

  const ar = document.getElementById('aspectRatio').value;
  if (ar) parts.push(`--ar ${ar}`);

  const ver = document.getElementById('version').value;
  if (ver === 'niji') parts.push('--niji');
  else if (ver) parts.push(`--v ${ver}`);

  const q = document.getElementById('quality').value;
  if (q) parts.push(`--q ${q}`);

  const tile = document.getElementById('tile').value;
  if (tile) parts.push(`--tile`);

  const stylize = parseInt(document.getElementById('stylize').value);
  if (stylize !== 100) parts.push(`--s ${stylize}`);

  const chaos = parseInt(document.getElementById('chaos').value);
  if (chaos !== 0) parts.push(`--c ${chaos}`);

  const stop = parseInt(document.getElementById('stop').value);
  if (stop !== 100) parts.push(`--stop ${stop}`);

  const weird = parseInt(document.getElementById('weird').value);
  if (weird !== 0) parts.push(`--weird ${weird}`);

  const seed = document.getElementById('seed').value.trim();
  if (seed) parts.push(`--seed ${seed}`);

  const exclude = document.getElementById('exclude').value.trim();
  if (exclude) parts.push(`--no ${exclude}`);

  const display = document.getElementById('promptDisplay');
  if (parts.length === 0) {
    display.textContent = t('prompt.empty');
    display.classList.add('empty');
  } else {
    display.textContent = parts.join(' ');
    display.classList.remove('empty');
  }
}

// ===== Sliders =====
function updateSlider(sliderId, valId) {
  document.getElementById(valId).textContent = document.getElementById(sliderId).value;
}

// ===== Copy =====
function copyPrompt() {
  const display = document.getElementById('promptDisplay');
  if (display.classList.contains('empty')) return;
  const text = '/imagine prompt: ' + display.textContent;
  navigator.clipboard.writeText(text).then(() => {
    showToast(t('toast.copied'));
  }).catch(() => {
    const ta = document.createElement('textarea');
    ta.value = text;
    document.body.appendChild(ta);
    ta.select();
    document.execCommand('copy');
    document.body.removeChild(ta);
    showToast(t('toast.copied'));
  });
}

function showToast(msg) {
  const toast = document.getElementById('toast');
  toast.textContent = msg;
  toast.classList.add('show');
  setTimeout(() => toast.classList.remove('show'), 2500);
}

// ===== Clear =====
function clearAll() {
  document.getElementById('mainConcept').value = '';
  document.getElementById('aspectRatio').value = '';
  document.getElementById('version').value = '';
  document.getElementById('quality').value = '';
  document.getElementById('tile').value = '';
  document.getElementById('stylize').value = 100;
  document.getElementById('stylizeVal').textContent = '100';
  document.getElementById('chaos').value = 0;
  document.getElementById('chaosVal').textContent = '0';
  document.getElementById('stop').value = 100;
  document.getElementById('stopVal').textContent = '100';
  document.getElementById('weird').value = 0;
  document.getElementById('weirdVal').textContent = '0';
  document.getElementById('seed').value = '';
  document.getElementById('exclude').value = '';
  Object.keys(state.selected).forEach(cat => state.selected[cat].clear());
  renderSelectedTags();
  updateCatButtons();
  buildPrompt();
}

// ===== Modal =====
function openModal(category) {
  state.currentCategory = category;
  document.getElementById('modalTitle').textContent = t('modal.title.' + category);
  document.getElementById('modalSearch').value = '';
  renderModalGrid(DATA[category]);
  document.getElementById('modalOverlay').classList.add('open');
  document.getElementById('modalSearch').focus();
  updateModalCount();
}

function closeModalBtn() {
  document.getElementById('modalOverlay').classList.remove('open');
  renderSelectedTags();
  updateCatButtons();
  buildPrompt();
}

function updateModalCount() {
  const cat = state.currentCategory;
  const count = cat ? state.selected[cat].size : 0;
  const el = document.getElementById('modalSelectedCount');
  if (el) el.textContent = count > 0 ? t('modal.selected', { n: count }) : '';
}

function closeModal(e) {
  if (e.target === document.getElementById('modalOverlay')) closeModalBtn();
}

document.addEventListener('keydown', e => {
  if (e.key === 'Escape') closeModalBtn();
});

function renderModalGrid(items) {
  const cat = state.currentCategory;
  const grid = document.getElementById('modalGrid');
  grid.innerHTML = '';
  items.forEach(item => {
    const el = document.createElement('div');
    el.className = 'modal-item' + (state.selected[cat].has(item) ? ' selected' : '');
    const label = getLabel(cat, item);
    el.textContent = label;
    if (state.lang === 'zh' && label !== item) {
      el.title = item; // show English on hover as tooltip
    }
    el.onclick = () => toggleItem(cat, item, el);
    grid.appendChild(el);
  });
}

function toggleItem(cat, item, el) {
  if (state.selected[cat].has(item)) {
    state.selected[cat].delete(item);
    el.classList.remove('selected');
  } else {
    state.selected[cat].add(item);
    el.classList.add('selected');
  }
  updateModalCount();
}

function filterModal() {
  const q = document.getElementById('modalSearch').value.toLowerCase();
  const cat = state.currentCategory;
  const items = DATA[cat].filter(i => {
    if (i.toLowerCase().includes(q)) return true;
    // also search Chinese label
    const zh = DATA_ZH[cat] && DATA_ZH[cat][i];
    return zh && zh.includes(q);
  });
  renderModalGrid(items);
}

// ===== Tags Display =====
function renderSelectedTags() {
  const container = document.getElementById('selectedTags');
  const section = document.getElementById('selectedTagsSection');
  const countEl = document.getElementById('tagCount');
  container.innerHTML = '';
  let total = 0;
  Object.entries(state.selected).forEach(([cat, items]) => {
    items.forEach(item => {
      total++;
      const tag = document.createElement('div');
      tag.className = 'tag';
      const label = getLabel(cat, item);
      tag.innerHTML = `${escHtml(label)}<button class="tag-remove" title="Remove">✕</button>`;
      tag.querySelector('.tag-remove').onclick = () => {
        state.selected[cat].delete(item);
        renderSelectedTags();
        updateCatButtons();
        buildPrompt();
      };
      container.appendChild(tag);
    });
  });
  section.style.display = total > 0 ? 'block' : 'none';
  countEl.textContent = total;
}

function updateCatButtons() {
  document.querySelectorAll('.cat-btn').forEach(btn => {
    const cat = btn.getAttribute('data-cat');
    if (!cat) return;
    const count = state.selected[cat] ? state.selected[cat].size : 0;
    const badge = document.getElementById('badge-' + cat);
    btn.classList.toggle('active', count > 0);
    if (badge) {
      badge.textContent = count;
      badge.style.display = count > 0 ? 'inline' : 'none';
    }
  });
}

function escHtml(str) {
  return str.replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;');
}

// ===== Init =====
applyLang();
buildPrompt();
