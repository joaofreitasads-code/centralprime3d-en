export interface CarouselItem {
  name: string;
  img: string;
  tag: string;
  spriteIndex?: number;
  spriteCount?: number;
}

export interface BonusItem {
  id: number;
  title: string;
  desc: string;
  img: string;
  imgClass?: string;
}

export interface FaqItem {
  id: number;
  question: string;
  answer: string;
}

export const CHECKOUT_URLS = {
  premium: 'https://appdigitalhub.com.br/c/79F4D72A', // $37 (placeholder BRL checkout link — replace with USD)
  specialOfferDiscount: 'https://appdigitalhub.com.br/c/0B7910C6', // $14.90 (placeholder BRL checkout link — replace with USD)
  basicCheckout: 'https://appdigitalhub.com.br/c/A938F3E0', // $9.90 (placeholder BRL checkout link — replace with USD)
};

export const SELECTED_MODELS: CarouselItem[] = [
  { name: "GOGETA SUPER SAIYAN 4 • DIORAMA", img: '/assets/models/new_gogeta.webp', tag: '🆕 NEW • STL DIORAMA' },
  { name: "GOKU SSJ3 + GOLDEN DRAGON • DIORAMA", img: '/assets/models/new_goku3.webp', tag: '🆕 NEW • STL DIORAMA' },
  { name: "EZIO AUDITORE • ASSASSIN'S CREED", img: '/assets/models/new_ezio.webp', tag: '🆕 NEW • STL DIORAMA' },
  { name: "NARUTO UZUMAKI • SHADOW CLONE JUTSU", img: '/assets/models/new_naruto.webp', tag: '🆕 NEW • STL ANIME' },
  { name: "MEWTWO • POKÉMON", img: '/assets/models/new_mewtwo.webp', tag: '🆕 NEW • POKÉMON STL' },
  { name: "FREEZA • 3MF NO AMS", img: '/assets/models/new_freeza.webp', tag: '🆕 NEW • 3MF NO AMS' },
  { name: "BEERUS • 3MF MULTICOLOR", img: '/assets/models/new_beerus.webp', tag: '🆕 NEW • 3MF MULTICOLOR' },
  { name: "MAJIN BOO • DRAGON BALL Z", img: '/assets/models/new_boo.webp', tag: '🆕 NEW • STL / DIORAMA' },
  { name: 'GOTENKS KID', img: '/assets/models/gotenks.webp', tag: '📈 MARKETPLACE' },
  { name: 'MOON KNIGHT', img: '/assets/models/moon_knight.webp', tag: '📈 MARKETPLACE' },
  { name: 'FLASH KNUCKLES', img: '/assets/models/flash_knuckles.webp', tag: '📈 MARKETPLACE' },
  { name: 'SPAWN', img: '/assets/models/spawn.webp', tag: '📈 MARKETPLACE' },
  { name: 'SHADOW', img: '/assets/models/shadow.webp', tag: '📈 MARKETPLACE' },
  { name: 'VEGETA KID', img: '/assets/models/vegeta_kid.webp', tag: '📈 MARKETPLACE' },
  { name: 'MARIO CAPTAIN AMERICA', img: '/assets/models/mario_captain.webp', tag: '📈 MARKETPLACE' },
  { name: 'SUPER SONIC GOKU', img: '/assets/models/super_sonic_goku.webp', tag: '📈 MARKETPLACE' },
  { name: 'SUB-ZERO', img: '/assets/models/sub_zero.webp', tag: '📈 MARKETPLACE' },
];

export const SELECTED_MODELS_ROW2: CarouselItem[] = [
  { name: 'VULTURE FLAMENGO 3D', img: '/assets/models/row2_collection.webp', tag: '⚽ SOCCER', spriteIndex: 0, spriteCount: 9 },
  { name: 'HAWK CORINTHIANS 3D', img: '/assets/models/row2_collection.webp', tag: '⚽ SOCCER', spriteIndex: 1, spriteCount: 9 },
  { name: 'PIG PALMEIRAS 3D', img: '/assets/models/row2_collection.webp', tag: '⚽ SOCCER', spriteIndex: 2, spriteCount: 9 },
  { name: 'FOX CRUZEIRO 3D', img: '/assets/models/row2_collection.webp', tag: '⚽ SOCCER', spriteIndex: 3, spriteCount: 9 },
  { name: 'DOG BOTAFOGO 3D', img: '/assets/models/row2_collection.webp', tag: '⚽ SOCCER', spriteIndex: 4, spriteCount: 9 },
  { name: 'SANTO PAULO SPFC 3D', img: '/assets/models/row2_collection.webp', tag: '⚽ SOCCER', spriteIndex: 5, spriteCount: 9 },
  { name: 'ROOSTER ATLÉTICO MG 3D', img: '/assets/models/row2_collection.webp', tag: '⚽ SOCCER', spriteIndex: 6, spriteCount: 9 },
  { name: 'TIGER VILA NOVA 3D', img: '/assets/models/row2_collection.webp', tag: '⚽ SOCCER', spriteIndex: 7, spriteCount: 9 },
  { name: 'MUSKETEER GRÊMIO 3D', img: '/assets/models/row2_collection.webp', tag: '⚽ SOCCER', spriteIndex: 8, spriteCount: 9 },
];

export const SELECTED_MODELS_ROW3: CarouselItem[] = [
  { name: 'PLAYSTATION 3D MUG', img: '/assets/row3/model_1.webp', tag: '🎮 PLAYSTATION' },
  { name: 'COD MODERN WARFARE MUG', img: '/assets/row3/model_2.webp', tag: '💥 CALL OF DUTY' },
  { name: 'GTA VI 3D MUG', img: '/assets/row3/model_3.webp', tag: '🌴 GTA VI TREND' },
  { name: 'MINECRAFT TNT 3D MUG', img: '/assets/row3/model_4.webp', tag: '⛏️ MINECRAFT' },
  { name: 'MORTAL KOMBAT 3D MUG', img: '/assets/row3/model_5.webp', tag: '🐉 MORTAL KOMBAT' },
  { name: 'CORINTHIANS 3D MUG', img: '/assets/row3/team_cor_a.webp', tag: '⚽ TEAM MUGS' },
  { name: 'PALMEIRAS 3D MUG', img: '/assets/row3/team_palmeiras.webp', tag: '⚽ TEAM MUGS' },
  { name: 'SÃO PAULO 3D MUG', img: '/assets/row3/team_saopaulo_a.webp', tag: '⚽ TEAM MUGS' },
  { name: 'SANTOS 3D MUG', img: '/assets/row3/team_santos_a.webp', tag: '⚽ TEAM MUGS' },
  { name: 'VASCO 3D MUG', img: '/assets/row3/team_vasco_a.webp', tag: '⚽ TEAM MUGS' },
  { name: 'CORINTHIANS 2 3D MUG', img: '/assets/row3/team_cor_b.webp', tag: '⚽ TEAM MUGS' },
  { name: 'CORITIBA 3D MUG', img: '/assets/row3/team_coritiba.webp', tag: '⚽ TEAM MUGS' },
  { name: 'CRUZEIRO 3D MUG', img: '/assets/row3/team_cruzeiro.webp', tag: '⚽ TEAM MUGS' },
  { name: 'FLAMENGO 3D MUG', img: '/assets/row3/team_flamengo.webp', tag: '⚽ TEAM MUGS' },
  { name: 'FLUMINENSE 3D MUG', img: '/assets/row3/team_fluminense.webp', tag: '⚽ TEAM MUGS' },
  { name: 'GRÊMIO 3D MUG', img: '/assets/row3/team_gremio.webp', tag: '⚽ TEAM MUGS' },
  { name: 'INTERNACIONAL 3D MUG', img: '/assets/row3/team_internacional.webp', tag: '⚽ TEAM MUGS' },
  { name: 'MIRASSOL 3D MUG', img: '/assets/row3/team_mirassol.webp', tag: '⚽ TEAM MUGS' },
  { name: 'BRAGANTINO 3D MUG', img: '/assets/row3/team_bragantino.webp', tag: '⚽ TEAM MUGS' },
  { name: 'REMO 3D MUG', img: '/assets/row3/team_remo.webp', tag: '⚽ TEAM MUGS' },
  { name: 'SANTOS 2 3D MUG', img: '/assets/row3/team_santos_b.webp', tag: '⚽ TEAM MUGS' },
  { name: 'SÃO PAULO 2 3D MUG', img: '/assets/row3/team_saopaulo_b.webp', tag: '⚽ TEAM MUGS' },
  { name: 'VASCO 2 3D MUG', img: '/assets/row3/team_vasco_b.webp', tag: '⚽ TEAM MUGS' },
  { name: 'VITÓRIA 3D MUG', img: '/assets/row3/team_vitoria.webp', tag: '⚽ TEAM MUGS' },
];

export const SELECTED_MODELS_ROW4: CarouselItem[] = [
  { name: 'HULK AMIGURUMI 3D', img: '/assets/models/row4_collection.webp', tag: '🧶 AMIGURUMI', spriteIndex: 0, spriteCount: 12 },
  { name: 'GOKU NIMBUS CLOUD AMIGURUMI 3D', img: '/assets/models/row4_collection.webp', tag: '🐉 DRAGON BALL', spriteIndex: 1, spriteCount: 12 },
  { name: 'ITACHI AKATSUKI AMIGURUMI', img: '/assets/models/row4_collection.webp', tag: '🍥 NARUTO', spriteIndex: 2, spriteCount: 12 },
  { name: 'MEWTWO POKÉMON 3D', img: '/assets/models/row4_collection.webp', tag: '⚡ POKÉMON', spriteIndex: 3, spriteCount: 12 },
  { name: 'SCYTHER POKÉMON 3D', img: '/assets/models/row4_collection.webp', tag: '🍃 POKÉMON', spriteIndex: 4, spriteCount: 12 },
  { name: 'PIKACHU STREETWEAR 3D', img: '/assets/models/row4_collection.webp', tag: '🔥 POPULAR', spriteIndex: 5, spriteCount: 12 },
  { name: 'LUFFY GEAR 5 ONE PIECE', img: '/assets/models/row4_collection.webp', tag: '🏴‍☠️ ONE PIECE', spriteIndex: 6, spriteCount: 12 },
  { name: 'NARUTO CHIBI 3D', img: '/assets/models/row4_collection.webp', tag: '🍥 ANIME', spriteIndex: 7, spriteCount: 12 },
  { name: 'LOONEY TUNES MOBSTER 3D', img: '/assets/models/row4_collection.webp', tag: '🎩 COLLECTION', spriteIndex: 8, spriteCount: 12 },
  { name: 'JAMES TEAM ROCKET', img: '/assets/models/row4_collection.webp', tag: '⚡ POKÉMON', spriteIndex: 9, spriteCount: 12 },
  { name: 'JESSIE TEAM ROCKET', img: '/assets/models/row4_collection.webp', tag: '⚡ POKÉMON', spriteIndex: 10, spriteCount: 12 },
  { name: 'GOGETA SSJ4 DRAGON BALL', img: '/assets/models/row4_collection.webp', tag: '🔥 DRAGON BALL', spriteIndex: 11, spriteCount: 12 },
];

export const NICHES: CarouselItem[] = [
  { name: 'DECORATIVE LAMPS', img: '/assets/niches/luminarias.webp', tag: '📈 MARKETPLACE' },
  { name: '3D VEHICLES', img: '/assets/niches/veiculos.webp', tag: '📈 MARKETPLACE' },
  { name: 'MARVEL HEROES', img: '/assets/niches/herois.webp', tag: '📈 MARKETPLACE' },
  { name: 'KEYCHAINS', img: '/assets/niches/chaveiros.webp', tag: '📈 MARKETPLACE' },
  { name: 'ARTICULATED', img: '/assets/niches/articulados.webp', tag: '📈 MARKETPLACE' },
  { name: 'POKÉMON 3D', img: '/assets/niches/pokemon.webp', tag: '📈 MARKETPLACE' },
  { name: 'COSPLAY / MASKS', img: '/assets/niches/cosplay.webp', tag: '📈 MARKETPLACE' },
  { name: 'WORLD CUP', img: '/assets/niches/copa.webp', tag: '📈 MARKETPLACE' },
  { name: 'SPORTS MASCOTS', img: '/assets/niches/mascotes.webp', tag: '📈 MARKETPLACE' },
  { name: 'CLASSIC CARTOONS', img: '/assets/niches/desenhos.webp', tag: '📈 MARKETPLACE' },
  { name: 'AMIGURUMI 3D', img: '/assets/niches/amigurumi.webp', tag: '📈 MARKETPLACE' },
];

export const PROOF_IMAGES = [
  '/assets/proofs/proof_1.webp',
  '/assets/proofs/proof_2.webp',
  '/assets/proofs/proof_3_moletom.webp',
  '/assets/proofs/proof_4_new.webp',
];

export const GALLERY_ROW1 = [
  '/assets/gallery/g_popeye.webp',
  '/assets/gallery/g_rick.webp',
  '/assets/gallery/g_lucy.webp',
  '/assets/gallery/g_itachi.webp',
  '/assets/gallery/g_pennywise.webp',
  '/assets/gallery/g_nezuko.webp',
  '/assets/gallery/g_daffy.webp',
  '/assets/gallery/g_yamcha.webp',
  '/assets/gallery/g_broly.webp',
  '/assets/gallery/g_capamerica.webp',
  '/assets/gallery/g_vader.webp',
  '/assets/gallery/g_gatinha.webp',
  '/assets/gallery/g_cooler.webp',
  '/assets/gallery/g_piccolo_bust.webp',
  '/assets/gallery/g_goku_ui.webp',
  '/assets/gallery/g_goku_instinto.webp',
];

export const GALLERY_ROW2 = [
  '/assets/gallery/g_spiderman.webp',
  '/assets/gallery/g_batman.webp',
  '/assets/gallery/g_deadpool.webp',
  '/assets/gallery/g_venom.webp',
  '/assets/gallery/g_luffy.webp',
  '/assets/gallery/g_funko.webp',
  '/assets/gallery/g_bugs.webp',
  '/assets/gallery/g_roshi.webp',
  '/assets/gallery/g_goku5.webp',
  '/assets/gallery/g_batman_azul.webp',
  '/assets/gallery/g_hunk.webp',
  '/assets/gallery/g_scooby.webp',
  '/assets/gallery/g_spiderman2.webp',
  '/assets/gallery/g_trunks.webp',
  '/assets/gallery/g_suporte_vegeta.webp',
  '/assets/gallery/g_vegeta_fp.webp',
];

export const GALLERY_ROW3 = [
  '/assets/gallery/g_wolverine.webp',
  '/assets/gallery/g_chibi_roxo.webp',
  '/assets/gallery/g_pain.webp',
  '/assets/gallery/g_saintseiya.webp',
  '/assets/gallery/g_jujutsu.webp',
  '/assets/gallery/g_woody.webp',
  '/assets/gallery/g_crash.webp',
  '/assets/gallery/g_kuririn.webp',
  '/assets/gallery/g_loki.webp',
  '/assets/gallery/g_harley.webp',
  '/assets/gallery/g_tubarao.webp',
  '/assets/gallery/g_leon.webp',
  '/assets/gallery/g_jin.webp',
  '/assets/gallery/g_kidgoku.webp',
  '/assets/gallery/g_suporte_piccolo.webp',
  '/assets/gallery/g_mickey.webp',
];

export const BONUSES: BonusItem[] = [
  {
    id: 1,
    title: 'PROFESSIONAL 3D VEHICLES PACK',
    desc: 'Miniature cars (from the Beetle to the Mustang, 172+ vehicles). A great pick if you want to test collectibles with adult buyers and car enthusiasts.',
    img: '/assets/niches/veiculos.webp',
  },
  {
    id: 2,
    title: 'MARVEL HEROES COLLECTION',
    desc: 'Action figures of heroes from movies and cartoons (150+ items). A category with strong visual appeal for the geek crowd and plenty of product possibilities.',
    img: '/assets/niches/herois.webp',
  },
  {
    id: 3,
    title: 'QUICK KEYCHAINS PACK',
    desc: '500+ keychains: teams, geek, animals and heroes. Small pieces that print fast, a way to test low cost-per-unit items.',
    img: '/assets/niches/chaveiros.webp',
  },
  {
    id: 4,
    title: 'FLEXI & ARTICULATED MODELS',
    desc: '1,300+ articulated models of heroes, characters and animals. A category with an instant visual wow, useful for in-person and online testing.',
    img: '/assets/niches/articulados.webp',
  },
  {
    id: 5,
    title: 'CLASSIC CARTOONS COLLECTION',
    desc: 'A nostalgic selection of classic characters. A way to expand your catalog and test the kids and collector markets.',
    img: '/assets/niches/desenhos.webp',
  },
  {
    id: 6,
    title: '3D COSPLAY',
    desc: '200+ detailed pieces and masks for cosplay or decoration. Lets you test larger products with a higher ticket.',
    img: '/assets/niches/cosplay.webp',
  },
  {
    id: 7,
    title: '3D POKÉMON COLLECTION',
    desc: '450+ classic models from the franchise. A well-known category, great for tapping into collectors and fans.',
    img: '/assets/niches/pokemon.webp',
  },
  {
    id: 8,
    title: '3D CHRISTMAS COLLECTION',
    desc: 'Themed holiday decorations. A way to test seasonal products without depending on a single product line all year.',
    img: '/assets/bonuses/natal.webp',
  },
  {
    id: 9,
    title: 'WORLD CUP COLLECTION',
    desc: 'Models tied to sporting events. A category for capitalizing on dates and themes that get extra attention from buyers.',
    img: '/assets/niches/copa.webp',
  },
  {
    id: 10,
    title: 'EXCLUSIVE SPORTS MASCOTS',
    desc: 'Team mascots like Cruzeiro, Palmeiras, Santos and São Paulo. A way to test a well-defined local and regional audience.',
    img: '/assets/niches/mascotes.webp',
  },
  {
    id: 11,
    title: '250+ STL LAMPS',
    desc: 'Decorative pieces with light. A decor category for those who want to test products with a more elaborate presentation.',
    img: '/assets/bonuses/luminarias_bonus.webp',
    imgClass: 'object-contain object-center p-1',
  },
  {
    id: 12,
    title: '3D PRINTED AMIGURUMI CRITTERS',
    desc: '200+ crochet-style 3D items: keychains, decor, heroes and Pokémon. A category with cute visual appeal and many product possibilities.',
    img: '/assets/niches/amigurumi.webp',
  },
  {
    id: 13,
    title: '3D LEGO COLLECTION',
    desc: 'Articulated minifigures, giant blocks, desk organizers, trinket holders and custom Lego-style pieces. A niche with high demand among kids and collectors.',
    img: '/assets/bonuses/lego_bonus.webp',
  },
  {
    id: 14,
    title: '3D MINECRAFT UNIVERSE',
    desc: 'Pixelated characters, swords, tools, collectible blocks and Minecraft-themed lamps. One of the most profitable universes for quick sales on marketplaces.',
    img: '/assets/bonuses/minecraft_bonus.webp',
  },
  {
    id: 15,
    title: '3D GAMER MUGS',
    desc: 'Exclusive STL models of mugs, themed cups and collectible stands inspired by the gamer and geek universe. One of the most profitable and sought-after categories for creative gifts.',
    img: '/assets/bonuses/canecas_gamer.webp',
  },
  {
    id: 16,
    title: '3D SOCCER TEAM MUGS',
    desc: 'Exclusive collection of mugs, stands and themed cups featuring the biggest soccer clubs. A passionate niche with sky-high demand for gifts and fans.',
    img: '/assets/bonuses/canecas_times.webp',
  },
  {
    id: 17,
    title: '3D HOODIE-STYLE MUG',
    desc: 'An innovative, creative 3D mug design wearing a mini hoodie with sculpted fabric details. A huge hit for gift buyers.',
    img: '/assets/bonuses/caneca_moletom.webp',
    imgClass: 'object-contain object-center p-1',
  },
  {
    id: 18,
    title: '3D SOCCER STADIUM REPLICAS',
    desc: 'A special collection of scale models and replicas of famous soccer stadiums and arenas, designed for 3D printing, rich in detail for decoration and collectors.',
    img: '/assets/bonuses/estadios_3d.webp',
    imgClass: 'object-contain object-center p-1',
  },
  {
    id: 19,
    title: '3D MONSTER COASTERS',
    desc: 'Add an exclusive collection of Monster-themed 3D coasters to your catalog, with a striking look, detailed relief and high sales potential.',
    img: '/assets/bonuses/porta_copos_monster.webp',
    imgClass: 'object-contain object-center p-1',
  },
  {
    id: 20,
    title: '3D GTA 6 & VICE CITY MODELS',
    desc: 'Add an incredible collection of 3D models inspired by GTA 6 and Vice City to your catalog, with characters, dioramas, gamer stands and exclusive pieces, rich in detail and with great potential to attract collectors and drive sales.',
    img: '/assets/bonuses/gta6_vice_city.webp',
    imgClass: 'object-contain object-center p-1',
  },
];

export const TESTIMONIALS = [
  '/assets/testimonials/depoimento_1.webp',
  '/assets/testimonials/depoimento_2.webp',
  '/assets/testimonials/depoimento_3.webp',
  '/assets/testimonials/depoimento_4.webp',
  '/assets/testimonials/depoimento_5.webp',
  '/assets/testimonials/depoimento_6.webp',
];

export const FAQS: FaqItem[] = [
  {
    id: 1,
    question: 'Q1. Can I sell the printed pieces?',
    answer: 'Yes! Every model can be printed and sold freely on marketplaces like Etsy, Amazon, eBay, Instagram, local fairs and your own store.',
  },
  {
    id: 2,
    question: 'Q2. Does it work for online marketplaces?',
    answer: 'Yes, the models were mined from products that already have proven demand on these platforms.',
  },
  {
    id: 3,
    question: 'Q3. Do I need to know 3D modeling?',
    answer: 'No. Every STL file is already print-ready, no modeling required.',
  },
  {
    id: 4,
    question: 'Q4. How does Central Prime 3D™ work?',
    answer: 'You get access to an online library organized by categories, with direct download and lifetime access.',
  },
  {
    id: 5,
    question: 'Q5. Do I get instant access to the library?',
    answer: 'Yes, access is released immediately after payment confirmation.',
  },
];

declare global {
  interface Window {
    fbq?: (...args: any[]) => void;
  }
}

export const trackPixelEvent = (
  eventName: string,
  parameters?: Record<string, any>
) => {
  if (typeof window !== 'undefined' && typeof window.fbq === 'function') {
    window.fbq('track', eventName, parameters);
  }
};

export const trackInitiateCheckout = (
  contentName: string,
  value: number,
  currency: string = 'USD'
) => {
  trackPixelEvent('InitiateCheckout', {
    content_name: contentName,
    value,
    currency,
  });
};

const ALL_PAGE_IMAGE_URLS: string[] = Array.from(
  new Set([
    '/assets/models/card_bg.webp',
    ...SELECTED_MODELS.map((m) => m.img),
    ...SELECTED_MODELS_ROW2.map((m) => m.img),
    ...SELECTED_MODELS_ROW3.map((m) => m.img),
    '/assets/models/row4_collection.webp',
    ...NICHES.map((n) => n.img),
    ...PROOF_IMAGES,
    ...BONUSES.map((b) => b.img),
    '/assets/area_membros_new_poster.webp',
    ...TESTIMONIALS,
    '/assets/plan_premium_bf.webp',
    '/assets/garantia-14-dias.webp',
  ])
);

let imagesPrewarmed = false;

export const warmAllPageImages = () => {
  if (imagesPrewarmed || typeof window === 'undefined') return;
  const conn = (navigator as Navigator & { connection?: { saveData?: boolean } }).connection;
  if (conn?.saveData) return;
  imagesPrewarmed = true;

  const queue = ALL_PAGE_IMAGE_URLS.slice();
  const CONCURRENCY = 4;

  const pump = () => {
    const next = queue.shift();
    if (!next) return;
    const img = new Image();
    img.decoding = 'async';
    img.onload = () => {
      pump();
      if (typeof img.decode === 'function') {
        img.decode().catch(() => {});
      }
    };
    img.onerror = pump;
    img.src = next;
  };

  for (let i = 0; i < Math.min(CONCURRENCY, queue.length); i++) {
    pump();
  }
};

