// LUMA store demo. Everything runs in the browser, no backend.

const SHIPPING_FREE_AT = 1500;

const products = [
  {
    id: 'tee',
    cat: 'clothing',
    img: 'assets/img/p-tee.jpg',
    price: 480,
    was: 560,
    badge: 'sale',
    sizes: ['S', 'M', 'L', 'XL'],
    name: { en: 'Heavy cotton tee', ar: 'تي شيرت قطن تقيل' },
    desc: {
      en: 'A 240 gram cotton tee that keeps its shape after a wash. Slightly boxy, slightly cropped.',
      ar: 'تي شيرت قطن ٢٤٠ جرام بيحافظ على شكله بعد الغسيل. واسع شوية وقصير شوية.'
    }
  },
  {
    id: 'linen',
    cat: 'clothing',
    img: 'assets/img/p-linen.jpg',
    price: 890,
    badge: 'new',
    sizes: ['S', 'M', 'L', 'XL'],
    name: { en: 'Linen band shirt', ar: 'قميص كتان' },
    desc: {
      en: 'Washed linen with a soft collar and a hidden button placket. Made for the end of summer.',
      ar: 'كتان مغسول بقبة طرية وزرار مخفي. معمول لآخر الصيف.'
    }
  },
  {
    id: 'hoodie',
    cat: 'clothing',
    img: 'assets/img/p-hoodie.jpg',
    price: 1150,
    sizes: ['S', 'M', 'L', 'XL'],
    name: { en: 'Boxy fleece hoodie', ar: 'هودي فليس واسع' },
    desc: {
      en: 'Brushed fleece inside, plain outside. Wide shoulders, ribbed cuffs, one pocket.',
      ar: 'فليس ناعم من جوه وسادة من بره. كتاف واسعة وأساور مضلعة وجيب واحد.'
    }
  },
  {
    id: 'knit',
    cat: 'clothing',
    img: 'assets/img/p-knit.jpg',
    price: 1290,
    badge: 'new',
    sizes: ['S', 'M', 'L'],
    name: { en: 'Chunky knit sweater', ar: 'بلوفر تريكو تقيل' },
    desc: {
      en: 'Hand feel without the hand wash. Wool blend, drop shoulder, loose at the body.',
      ar: 'شكل التريكو اليدوي من غير غسيل بالإيد. مخلوط صوف، كتف مسدول وواسع في الجسم.'
    }
  },
  {
    id: 'tote',
    cat: 'bags',
    img: 'assets/img/p-tote.jpg',
    price: 2400,
    sizes: [],
    name: { en: 'Leather shopper tote', ar: 'شنطة جلد كبيرة' },
    desc: {
      en: 'Vegetable tanned leather, unlined, with a zip pocket inside. It takes a laptop and a water bottle.',
      ar: 'جلد مدبوغ نباتي، من غير بطانة، وجيب بسحاب من جوه. شايلة لابتوب وزجاجة مية.'
    }
  },
  {
    id: 'cross',
    cat: 'bags',
    img: 'assets/img/p-cross.jpg',
    price: 1650,
    badge: 'new',
    sizes: [],
    name: { en: 'Mini crossbody', ar: 'كروس صغيرة' },
    desc: {
      en: 'Phone, keys, cardholder, done. Adjustable strap, brass hardware.',
      ar: 'موبايل ومفاتيح وكروت وبس. حزام بيتظبط والإكسسوار نحاس.'
    }
  },
  {
    id: 'weekend',
    cat: 'bags',
    img: 'assets/img/p-weekend.jpg',
    price: 3200,
    sizes: [],
    name: { en: 'Weekender bag', ar: 'شنطة ويكند' },
    desc: {
      en: 'Full grain leather with a cotton lining. Holds two days of clothes, a laptop and a pair of shoes.',
      ar: 'جلد طبيعي ببطانة قطن. شايلة هدوم يومين ولابتوب وجزمة.'
    }
  },
  {
    id: 'cap',
    cat: 'accessories',
    img: 'assets/img/p-cap.jpg',
    price: 350,
    was: 420,
    badge: 'sale',
    sizes: [],
    name: { en: 'Washed cotton cap', ar: 'كاب قطن مغسول' },
    desc: {
      en: 'Six panels, soft brim, metal buckle at the back. Washed so it looks a year old already.',
      ar: 'ستة أجزاء وطرف طري وإبزيم معدني ورا. مغسول عشان يبان مستعمل سنة.'
    }
  },
  {
    id: 'glasses',
    cat: 'accessories',
    img: 'assets/img/p-glasses.jpg',
    price: 780,
    sizes: [],
    name: { en: 'Aviator sunglasses', ar: 'نظارة أفياتور' },
    desc: {
      en: 'Metal frame, warm tinted lens, UV400. Comes with a soft pouch.',
      ar: 'إطار معدني وعدسة دافية وحماية UV400. معاها جراب قماش.'
    }
  },
  {
    id: 'scarf',
    cat: 'accessories',
    img: 'assets/img/p-scarf.jpg',
    price: 950,
    badge: 'low',
    sizes: [],
    name: { en: 'Silk scarf', ar: 'إيشارب حرير' },
    desc: {
      en: 'Mulberry silk, 90 by 90, hand rolled edges. Two colourways in stock.',
      ar: 'حرير طبيعي ٩٠ في ٩٠ وحواف مشغولة بالإيد. متوفر لونين.'
    }
  },
  {
    id: 'mug',
    cat: 'home',
    img: 'assets/img/p-mug.jpg',
    price: 240,
    badge: 'new',
    sizes: [],
    name: { en: 'Stoneware mug', ar: 'مج حجر' },
    desc: {
      en: 'Thrown in a small pottery, glazed inside and out. Holds 300 ml and keeps heat well.',
      ar: 'مصنوع في ورشة فخار صغيرة ومزجج من جوه وبره. ٣٠٠ مل وبيحفظ الحرارة.'
    }
  },
  {
    id: 'candle',
    cat: 'home',
    img: 'assets/img/p-candle.jpg',
    price: 320,
    was: 380,
    badge: 'sale',
    sizes: [],
    name: { en: 'Soy candle, fig', ar: 'شمعة صويا تين' },
    desc: {
      en: 'Soy wax, cotton wick, fig and cedar. About 35 hours of burn time.',
      ar: 'شمع صويا وفتيل قطن وريحة تين وخشب الأرز. حوالي ٣٥ ساعة حرق.'
    }
  }
];

const copy = {
  en: {
    title: 'LUMA, everyday pieces store demo',
    skip: 'Skip to the products',
    announce: 'Free delivery on orders over 1,500 EGP',
    menuOpen: 'Open the menu',
    search: 'Search',
    saved: 'Saved items',
    bag: 'Your bag',
    searchPlaceholder: 'Search pieces',
    close: 'Close',
    heroEyebrow: 'Autumn winter 26',
    heroTitle: 'Pieces you reach for every day.',
    heroText: 'Simple shapes, warm colours, honest fabrics. We make small runs and keep the price fair, so the things you wear most are the things you spent least on.',
    heroCta: 'Shop new in',
    heroAlt: 'The lookbook',
    heroNote1: 'Free delivery over 1,500 EGP',
    heroNote2: '14 days to change your mind',
    heroCaption: 'The winter coat, in wool and camel',
    catTitle: 'Shop by category',
    catClothing: 'Clothing',
    catClothingCount: 'Four pieces',
    catBags: 'Bags',
    catBagsCount: 'Three pieces',
    catAccessories: 'Accessories',
    catAccessoriesCount: 'Three pieces',
    catHome: 'Home',
    catHomeCount: 'Two pieces',
    navNew: 'New in',
    navClothing: 'Clothing',
    navBags: 'Bags',
    navAccessories: 'Accessories',
    navHome: 'Home',
    navLookbook: 'Lookbook',
    navStory: 'Our story',
    shopEyebrow: 'Just landed',
    shopTitle: 'New in',
    sortLabel: 'Sort by',
    sortNew: 'Newest first',
    sortLow: 'Price, low to high',
    sortHigh: 'Price, high to low',
    filterAll: 'All',
    filterClothing: 'Clothing',
    filterBags: 'Bags',
    filterAccessories: 'Accessories',
    filterHome: 'Home',
    emptyText: 'Nothing matched that. Try a shorter word, or clear the filters.',
    emptyReset: 'Clear filters',
    editEyebrow: 'The lookbook',
    editTitle: 'Warm tones, one wardrobe.',
    editText: 'Camel over cream, olive over sand. Everything in this edit is meant to sit next to everything else, so getting dressed in the morning takes a minute.',
    editCta: 'Shop the edit',
    storyEyebrow: 'Our studio',
    storyTitle: 'Cut and sewn in Alexandria.',
    storyText: 'LUMA started in 2019 with twelve shirts and a rail. We work with two small workshops in Alexandria, order fabric in short runs, and only keep the shapes that sell out twice.',
    statDelivery: '2 to 4 days',
    statDeliveryLabel: 'Delivery inside Egypt',
    statReturns: '14 days',
    statReturnsLabel: 'Free returns',
    statSupport: '10 to 8',
    statSupportLabel: 'Support hours',
    newsTitle: 'First look, once a month.',
    newsText: 'New pieces, restocks and the odd discount. No more than one email a month.',
    newsPlaceholder: 'Your email',
    newsCta: 'Subscribe',
    footerBlurb: 'Everyday clothing, bags and home pieces, made in small runs in Alexandria.',
    footerShop: 'Shop',
    footerHelp: 'Help',
    footerDelivery: 'Delivery',
    footerReturns: 'Returns',
    footerSizes: 'Size guide',
    footerContact: 'Contact',
    footerAbout: 'About',
    footerStory: 'Our story',
    footerStockists: 'Stockists',
    footerInstagram: 'Instagram',
    footerDemo: 'LUMA is a demo store. Names, prices and photos are placeholders.',
    cartTitle: 'Your bag',
    cartEmpty: 'Your bag is empty.',
    cartEmptyCta: 'Keep shopping',
    shipNote: 'Free delivery over 1,500 EGP',
    subtotal: 'Subtotal',
    cartNote: 'Shipping is calculated at checkout.',
    checkout: 'Checkout',
    wishTitle: 'Saved items',
    wishEmpty: 'Nothing saved yet. Tap the heart on a piece to keep it here.',
    wishEmptyCta: 'Browse the shop',
    sizeLabel: 'Size',
    qtyLabel: 'Quantity',
    addToBag: 'Add to bag',
    qvNote: 'Free delivery over 1,500 EGP. Returns within 14 days.',
    quickAdd: 'Quick add',
    less: 'One less',
    more: 'One more',
    chooseSize: 'Choose a size',
    remove: 'Remove',
    oneSize: 'One size',
    badgeNew: 'New',
    badgeSale: 'Sale',
    badgeLow: 'Last pieces',
    added: 'Added to your bag.',
    removed: 'Removed from your bag.',
    savedItem: 'Saved for later.',
    unsavedItem: 'Removed from saved items.',
    checkoutDemo: 'This is a demo store. Checkout is turned off.',
    newsOk: 'Thanks. You are on the list.',
    newsBad: 'That email does not look right.',
    freeShip: 'Free delivery unlocked.',
    shipLeft: 'left for free delivery',
    bagCount: 'items in the bag',
    viewItem: 'View'
  },
  ar: {
    title: 'لوما، ستور قطع كل يوم',
    skip: 'روحي للمنتجات',
    announce: 'توصيل مجاني للطلبات فوق 1,500 جنيه',
    menuOpen: 'افتحي القائمة',
    search: 'بحث',
    saved: 'المحفوظات',
    bag: 'شنطتك',
    searchPlaceholder: 'دوري على قطعة',
    close: 'إغلاق',
    heroEyebrow: 'خريف وشتاء 26',
    heroTitle: 'قطع بترجعيلها كل يوم.',
    heroText: 'قصّات بسيطة وألوان دافية وخامات محترمة. بنعمل كميات صغيرة وبنسيب السعر معقول، عشان اللي بتلبسيه أكتر يبقى اللي دفعتيه أقل.',
    heroCta: 'اتفرجي على الجديد',
    heroAlt: 'اللوك بوك',
    heroNote1: 'توصيل مجاني فوق 1,500 جنيه',
    heroNote2: '14 يوم تغيير',
    heroCaption: 'بالطو الشتا، صوف وكاميل',
    catTitle: 'تسوقي بالقسم',
    catClothing: 'ملابس',
    catClothingCount: 'أربع قطع',
    catBags: 'شنط',
    catBagsCount: 'تلات قطع',
    catAccessories: 'إكسسوارات',
    catAccessoriesCount: 'تلات قطع',
    catHome: 'هوم',
    catHomeCount: 'قطعتين',
    navNew: 'وصل حديثًا',
    navClothing: 'ملابس',
    navBags: 'شنط',
    navAccessories: 'إكسسوارات',
    navHome: 'هوم',
    navLookbook: 'لوك بوك',
    navStory: 'قصتنا',
    shopEyebrow: 'نازل دلوقتي',
    shopTitle: 'وصل حديثًا',
    sortLabel: 'ترتيب حسب',
    sortNew: 'الأحدث الأول',
    sortLow: 'السعر من الأقل',
    sortHigh: 'السعر من الأعلى',
    filterAll: 'الكل',
    filterClothing: 'ملابس',
    filterBags: 'شنط',
    filterAccessories: 'إكسسوارات',
    filterHome: 'هوم',
    emptyText: 'مفيش نتائج. جربي كلمة أقصر أو امسحي الفلاتر.',
    emptyReset: 'امسحي الفلاتر',
    editEyebrow: 'اللوك بوك',
    editTitle: 'ألوان دافية، دولاب واحد.',
    editText: 'كاميل فوق الكريمي وأوليف فوق الساند. كل قطعة في التشكيلة بتلبس مع اللي جنبها، عشان تلبيسة الصبح تاخد دقيقة.',
    editCta: 'تسوقي التشكيلة',
    storyEyebrow: 'الورشة',
    storyTitle: 'مقصوص ومخيط في الإسكندرية.',
    storyText: 'لوما بدأت سنة 2019 بـ 12 قميص وستاند. بنشتغل مع ورشتين صغيرين في الإسكندرية، بنجيب القماش بكميات صغيرة، وبنحتفظ بالقصّات اللي بتخلص مرتين بس.',
    statDelivery: '2 لـ 4 أيام',
    statDeliveryLabel: 'توصيل جوه مصر',
    statReturns: '14 يوم',
    statReturnsLabel: 'استرجاع مجاني',
    statSupport: '10 لـ 8',
    statSupportLabel: 'مواعيد الدعم',
    newsTitle: 'أول ما ينزل، مرة في الشهر.',
    newsText: 'قطع جديدة ورجوع مقاسات وخصم على الآخر. مش أكتر من إيميل في الشهر.',
    newsPlaceholder: 'إيميلك',
    newsCta: 'اشتركي',
    footerBlurb: 'ملابس وشنط وقطع هوم لكل يوم، بكميات صغيرة في الإسكندرية.',
    footerShop: 'تسوق',
    footerHelp: 'مساعدة',
    footerDelivery: 'التوصيل',
    footerReturns: 'الاسترجاع',
    footerSizes: 'دليل المقاسات',
    footerContact: 'اتصلي بينا',
    footerAbout: 'عننا',
    footerStory: 'قصتنا',
    footerStockists: 'نقاط البيع',
    footerInstagram: 'إنستجرام',
    footerDemo: 'لوما ستور تجريبي. الأسماء والأسعار والصور للعرض بس.',
    cartTitle: 'شنطتك',
    cartEmpty: 'شنطتك فاضية.',
    cartEmptyCta: 'كملي تسوق',
    shipNote: 'توصيل مجاني فوق 1,500 جنيه',
    subtotal: 'الإجمالي',
    cartNote: 'الشحن بيتحسب عند الدفع.',
    checkout: 'إتمام الشراء',
    wishTitle: 'المحفوظات',
    wishEmpty: 'مفيش حاجة محفوظة. دوسي على القلب عشان تتحفظ هنا.',
    wishEmptyCta: 'اتفرجي على الستور',
    sizeLabel: 'المقاس',
    qtyLabel: 'الكمية',
    addToBag: 'ضيفي للشنطة',
    qvNote: 'توصيل مجاني فوق 1,500 جنيه. استرجاع خلال 14 يوم.',
    quickAdd: 'ضيفي بسرعة',
    less: 'أقل واحدة',
    more: 'أكتر واحدة',
    chooseSize: 'اختاري مقاس',
    remove: 'شيل',
    oneSize: 'مقاس واحد',
    badgeNew: 'جديد',
    badgeSale: 'خصم',
    badgeLow: 'آخر قطع',
    added: 'اتضافت للشنطة.',
    removed: 'اتشالت من الشنطة.',
    savedItem: 'اتحفظت.',
    unsavedItem: 'اتشالت من المحفوظات.',
    checkoutDemo: 'ده ستور تجريبي، الدفع متقفل.',
    newsOk: 'شكرًا. سجلناك في القائمة.',
    newsBad: 'الإيميل ده شكله مش مظبوط.',
    freeShip: 'التوصيل المجاني اتفعّل.',
    shipLeft: 'فاضل للتوصيل المجاني',
    bagCount: 'قطعة في الشنطة',
    viewItem: 'اعرضي'
  }
};

const state = {
  lang: 'en',
  cart: [],
  wish: [],
  filter: 'all',
  sort: 'new',
  query: ''
};

const $ = (sel, root = document) => root.querySelector(sel);
const $$ = (sel, root = document) => Array.from(root.querySelectorAll(sel));

const t = (key) => copy[state.lang][key] ?? key;
const money = (n) => state.lang === 'ar'
  ? n.toLocaleString('en-US') + ' ج.م'
  : n.toLocaleString('en-US') + ' EGP';
const catName = (cat) => t('cat' + cat.charAt(0).toUpperCase() + cat.slice(1));

const findProduct = (id) => products.find((p) => p.id === id);

// the bag and the saved list survive a reload
function loadState() {
  try {
    const cart = JSON.parse(localStorage.getItem('luma.cart') || '[]');
    const wish = JSON.parse(localStorage.getItem('luma.wish') || '[]');
    if (Array.isArray(cart)) state.cart = cart.filter((l) => findProduct(l.id));
    if (Array.isArray(wish)) state.wish = wish.filter((id) => findProduct(id));
  } catch (err) {
    state.cart = [];
    state.wish = [];
  }
  const saved = localStorage.getItem('luma.lang');
  if (saved === 'ar' || saved === 'en') state.lang = saved;
}

function saveState() {
  try {
    localStorage.setItem('luma.cart', JSON.stringify(state.cart));
    localStorage.setItem('luma.wish', JSON.stringify(state.wish));
    localStorage.setItem('luma.lang', state.lang);
  } catch (err) {
    // private mode, nothing to save
  }
}

function badgeMarkup(product) {
  if (!product.badge) return '';
  const label = { new: t('badgeNew'), sale: t('badgeSale'), low: t('badgeLow') }[product.badge];
  return `<span class="badge badge-${product.badge}">${label}</span>`;
}

function priceMarkup(product) {
  const now = `<span>${money(product.price)}</span>`;
  const was = product.was ? `<s>${money(product.was)}</s>` : '';
  return now + was;
}

function visibleProducts() {
  const q = state.query.trim().toLowerCase();
  let list = products.filter((p) => {
    const inCat = state.filter === 'all' || p.cat === state.filter;
    if (!inCat) return false;
    if (!q) return true;
    return p.name.en.toLowerCase().includes(q)
      || p.name.ar.includes(q)
      || catName(p.cat).toLowerCase().includes(q);
  });

  if (state.sort === 'price-asc') list.sort((a, b) => a.price - b.price);
  if (state.sort === 'price-desc') list.sort((a, b) => b.price - a.price);
  return list;
}

function renderProducts() {
  const grid = $('#productGrid');
  const list = visibleProducts();
  const saved = state.wish;

  grid.innerHTML = list.map((p) => `
    <article class="card" data-id="${p.id}">
      <div class="card-media">
        <img src="${p.img}" alt="${p.name[state.lang]}" width="900" height="1125" loading="lazy">
        ${badgeMarkup(p)}
        <button class="wish-btn" data-wish="${p.id}" aria-pressed="${saved.includes(p.id)}"
          aria-label="${t('saved')}: ${p.name[state.lang]}">
          <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 20s-7-4.4-7-9.3A3.9 3.9 0 0 1 12 8a3.9 3.9 0 0 1 7 2.7C19 15.6 12 20 12 20z"/></svg>
        </button>
        <button class="quick-add" data-quick="${p.id}">${t('quickAdd')}</button>
      </div>
      <div class="card-info">
        <p class="card-cat">${catName(p.cat)}</p>
        <h3 class="card-name"><a href="#" data-quick="${p.id}">${p.name[state.lang]}</a></h3>
        <p class="card-price">${priceMarkup(p)}</p>
      </div>
    </article>
  `).join('');

  $('#emptyState').hidden = list.length > 0;
}

function cartCount() {
  return state.cart.reduce((sum, line) => sum + line.qty, 0);
}

function cartTotal() {
  return state.cart.reduce((sum, line) => {
    const p = findProduct(line.id);
    return p ? sum + p.price * line.qty : sum;
  }, 0);
}

function renderCounts() {
  const bag = cartCount();
  const wish = state.wish.length;
  const cartBadge = $('#cartCount');
  const wishBadge = $('#wishCount');

  cartBadge.textContent = bag;
  cartBadge.hidden = bag === 0;
  wishBadge.textContent = wish;
  wishBadge.hidden = wish === 0;
}

function renderCart() {
  const list = $('#cartItems');
  const empty = $('#cartEmpty');
  const foot = $('#cartFoot');

  list.innerHTML = state.cart.map((line) => {
    const p = findProduct(line.id);
    if (!p) return '';
    const meta = [line.size ? t('sizeLabel') + ' ' + line.size : t('oneSize')].join(', ');
    return `
      <li class="line" data-key="${line.id}|${line.size || ''}">
        <img src="${p.img}" alt="${p.name[state.lang]}" width="76" height="95" loading="lazy">
        <div>
          <p class="line-name">${p.name[state.lang]}</p>
          <p class="line-meta">${meta}</p>
          <div class="line-foot">
            <div class="stepper">
              <button type="button" data-step="-1" aria-label="${t('less')}">-</button>
              <output>${line.qty}</output>
              <button type="button" data-step="1" aria-label="${t('more')}">+</button>
            </div>
            <span class="line-price">${money(p.price * line.qty)}</span>
          </div>
          <button class="link-remove" data-remove>${t('remove')}</button>
        </div>
      </li>
    `;
  }).join('');

  empty.hidden = state.cart.length > 0;
  foot.hidden = state.cart.length === 0;

  const total = cartTotal();
  $('#cartTotal').textContent = money(total);

  const left = Math.max(0, SHIPPING_FREE_AT - total);
  const fill = Math.min(100, Math.round((total / SHIPPING_FREE_AT) * 100));
  $('#shipFill').style.width = fill + '%';
  $('#shipNote').textContent = left === 0
    ? t('freeShip')
    : money(left) + ' ' + t('shipLeft');

  renderCounts();
}

function renderWish() {
  const list = $('#wishItems');
  const empty = $('#wishEmpty');

  list.innerHTML = state.wish.map((id) => {
    const p = findProduct(id);
    if (!p) return '';
    return `
      <li class="line" data-wish-line="${p.id}">
        <img src="${p.img}" alt="${p.name[state.lang]}" width="76" height="95" loading="lazy">
        <div>
          <p class="line-name">${p.name[state.lang]}</p>
          <p class="line-meta">${money(p.price)}</p>
          <div class="line-foot">
            <button class="btn btn-quiet btn-sm" data-wish-add="${p.id}">${t('addToBag')}</button>
            <button class="link-remove" data-wish-remove="${p.id}">${t('remove')}</button>
          </div>
        </div>
      </li>
    `;
  }).join('');

  empty.hidden = state.wish.length > 0;
  renderCounts();
}

function addToCart(id, size = '', qty = 1) {
  const line = state.cart.find((l) => l.id === id && (l.size || '') === (size || ''));
  if (line) line.qty += qty;
  else state.cart.push({ id, size, qty });
  saveState();
  renderCart();
  toast(t('added'));
}

function changeQty(key, delta) {
  const [id, size] = key.split('|');
  const line = state.cart.find((l) => l.id === id && (l.size || '') === size);
  if (!line) return;
  line.qty += delta;
  if (line.qty <= 0) state.cart = state.cart.filter((l) => l !== line);
  saveState();
  renderCart();
}

function removeLine(key) {
  const [id, size] = key.split('|');
  state.cart = state.cart.filter((l) => !(l.id === id && (l.size || '') === size));
  saveState();
  renderCart();
  toast(t('removed'));
}

function toggleWish(id) {
  if (state.wish.includes(id)) {
    state.wish = state.wish.filter((w) => w !== id);
    toast(t('unsavedItem'));
  } else {
    state.wish.push(id);
    toast(t('savedItem'));
  }
  saveState();
  renderWish();
  renderProducts();
}

let qvProduct = null;
let qvSize = '';
let qvQtyValue = 1;

function openQuickView(id) {
  const p = findProduct(id);
  if (!p) return;
  qvProduct = p;
  qvSize = p.sizes[0] || '';
  qvQtyValue = 1;

  $('#qvImage').src = p.img;
  $('#qvImage').alt = p.name[state.lang];
  $('#qvCat').textContent = catName(p.cat);
  $('#qvTitle').textContent = p.name[state.lang];
  $('#qvPrice').innerHTML = priceMarkup(p);
  $('#qvText').textContent = p.desc[state.lang];

  const sizeBox = $('#qvSizes');
  sizeBox.hidden = p.sizes.length === 0;
  $('#sizeList').innerHTML = p.sizes.map((s, i) => `
    <button type="button" class="size-btn${i === 0 ? ' is-active' : ''}" data-size="${s}">${s}</button>
  `).join('');

  $('#qvQty').textContent = qvQtyValue;
  openOverlay($('#quickView'));
}

function openOverlay(el) {
  lastFocus = document.activeElement;
  el.classList.add('is-open');
  el.setAttribute('aria-hidden', 'false');
  $('#scrim').hidden = false;
  requestAnimationFrame(() => $('#scrim').classList.add('is-open'));
  document.body.classList.add('is-locked');
  const focusable = el.querySelector('button, a, input, select');
  if (focusable) focusable.focus({ preventScroll: true });
}

let lastFocus = null;

function closeAll() {
  $$('.drawer, .modal, .mobile-nav').forEach((el) => {
    el.classList.remove('is-open');
    el.setAttribute('aria-hidden', 'true');
  });
  $('#mobileNav').classList.remove('is-open');
  $('#menuBtn').setAttribute('aria-expanded', 'false');
  const scrim = $('#scrim');
  scrim.classList.remove('is-open');
  setTimeout(() => { if (!scrim.classList.contains('is-open')) scrim.hidden = true; }, 300);
  document.body.classList.remove('is-locked');
  if (lastFocus && typeof lastFocus.focus === 'function') lastFocus.focus({ preventScroll: true });
}

function toast(message) {
  const box = document.createElement('div');
  box.className = 'toast';
  box.textContent = message;
  $('#toasts').append(box);
  setTimeout(() => {
    box.classList.add('is-out');
    setTimeout(() => box.remove(), 320);
  }, 2600);
}

function applyLang() {
  const ar = state.lang === 'ar';
  document.documentElement.lang = state.lang;
  document.documentElement.dir = ar ? 'rtl' : 'ltr';
  document.title = t('title');

  $$('[data-i18n]').forEach((el) => { el.textContent = t(el.dataset.i18n); });
  $$('[data-i18n-placeholder]').forEach((el) => { el.placeholder = t(el.dataset.i18nPlaceholder); });
  $$('[data-i18n-aria]').forEach((el) => { el.setAttribute('aria-label', t(el.dataset.i18nAria)); });

  $$('[data-price]').forEach((el) => { el.textContent = money(Number(el.dataset.price)); });
  $('#langBtn').textContent = ar ? 'EN' : 'AR';
  $('#langBtn').setAttribute('aria-label', ar ? 'Switch to English' : 'التبديل للعربي');

  renderProducts();
  renderCart();
  renderWish();
  saveState();
}

function setFilter(cat) {
  state.filter = cat;
  $$('#filterChips .chip').forEach((chip) => {
    const on = chip.dataset.filter === cat;
    chip.classList.toggle('is-active', on);
    chip.setAttribute('aria-pressed', String(on));
  });
  renderProducts();
}

function scrollToShop() {
  const shop = $('#shop');
  shop.scrollIntoView({ behavior: 'smooth', block: 'start' });
}

function initEvents() {
  $('#langBtn').addEventListener('click', () => {
    state.lang = state.lang === 'en' ? 'ar' : 'en';
    applyLang();
  });

    const header = $('#siteHeader');
  window.addEventListener('scroll', () => {
    header.classList.toggle('is-stuck', window.scrollY > 8);
  }, { passive: true });

    const searchBar = $('#searchBar');
  const searchInput = $('#searchInput');
  $('#searchToggle').addEventListener('click', () => {
    const open = searchBar.hidden;
    searchBar.hidden = !open;
    $('#searchToggle').setAttribute('aria-expanded', String(open));
    if (open) searchInput.focus();
  });
  $('#searchClose').addEventListener('click', () => {
    searchBar.hidden = true;
    searchInput.value = '';
    state.query = '';
    $('#searchToggle').setAttribute('aria-expanded', 'false');
    renderProducts();
  });
  let jumped = false;
  searchInput.addEventListener('input', () => {
    state.query = searchInput.value;
    renderProducts();
    if (!jumped && state.query.length > 0) {
      jumped = true;
      scrollToShop();
    }
    if (state.query.length === 0) jumped = false;
  });

    $('#filterChips').addEventListener('click', (e) => {
    const chip = e.target.closest('[data-filter]');
    if (chip) setFilter(chip.dataset.filter);
  });
  $('#sortSelect').addEventListener('change', (e) => {
    state.sort = e.target.value;
    renderProducts();
  });
  $('#clearFilters').addEventListener('click', () => {
    setFilter('all');
    state.query = '';
    searchInput.value = '';
    $('#emptyState').hidden = true;
  });

  $$('[data-cat-link]').forEach((link) => {
    link.addEventListener('click', (e) => {
      e.preventDefault();
      setFilter(link.dataset.catLink);
      closeAll();
      scrollToShop();
    });
  });

    $('#productGrid').addEventListener('click', (e) => {
    const wish = e.target.closest('[data-wish]');
    if (wish) {
      e.preventDefault();
      toggleWish(wish.dataset.wish);
      return;
    }
    const quick = e.target.closest('[data-quick]');
    if (quick) {
      e.preventDefault();
      const p = findProduct(quick.dataset.quick);
      if (p && p.sizes.length === 0) addToCart(p.id);
      else openQuickView(quick.dataset.quick);
    }
  });

    $('#sizeList').addEventListener('click', (e) => {
    const btn = e.target.closest('[data-size]');
    if (!btn) return;
    qvSize = btn.dataset.size;
    $$('#sizeList .size-btn').forEach((b) => b.classList.toggle('is-active', b === btn));
  });
  $('#qvMinus').addEventListener('click', () => {
    qvQtyValue = Math.max(1, qvQtyValue - 1);
    $('#qvQty').textContent = qvQtyValue;
  });
  $('#qvPlus').addEventListener('click', () => {
    qvQtyValue = Math.min(9, qvQtyValue + 1);
    $('#qvQty').textContent = qvQtyValue;
  });
  $('#qvAdd').addEventListener('click', () => {
    if (!qvProduct) return;
    addToCart(qvProduct.id, qvSize, qvQtyValue);
    closeAll();
  });

    $('#cartBtn').addEventListener('click', () => {
    renderCart();
    openDrawer($('#cartDrawer'));
  });
  $('#cartItems').addEventListener('click', (e) => {
    const line = e.target.closest('.line');
    if (!line) return;
    const key = line.dataset.key;
    if (e.target.closest('[data-remove]')) return removeLine(key);
    const step = e.target.closest('[data-step]');
    if (step) changeQty(key, Number(step.dataset.step));
  });
  $('#checkoutBtn').addEventListener('click', () => toast(t('checkoutDemo')));

    $('#wishBtn').addEventListener('click', () => {
    renderWish();
    openDrawer($('#wishDrawer'));
  });
  $('#wishItems').addEventListener('click', (e) => {
    const add = e.target.closest('[data-wish-add]');
    if (add) {
      const p = findProduct(add.dataset.wishAdd);
      if (p && p.sizes.length > 0) {
        closeAll();
        openQuickView(p.id);
      } else if (p) {
        addToCart(p.id);
      }
      return;
    }
    const remove = e.target.closest('[data-wish-remove]');
    if (remove) {
      state.wish = state.wish.filter((w) => w !== remove.dataset.wishRemove);
      saveState();
      renderWish();
      renderProducts();
      toast(t('unsavedItem'));
    }
  });

    $('#menuBtn').addEventListener('click', () => {
    $('#menuBtn').setAttribute('aria-expanded', 'true');
    openOverlay($('#mobileNav'));
  });
  $('#menuClose').addEventListener('click', closeAll);
  $$('#mobileNav a').forEach((a) => a.addEventListener('click', closeAll));

    $$('[data-close]').forEach((btn) => btn.addEventListener('click', closeAll));
  $('#scrim').addEventListener('click', closeAll);
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') closeAll();
  });

    $('#newsForm').addEventListener('submit', (e) => {
    e.preventDefault();
    const value = $('#newsEmail').value.trim();
    const ok = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(value);
    toast(ok ? t('newsOk') : t('newsBad'));
    if (ok) $('#newsEmail').value = '';
  });

  $('#year').textContent = new Date().getFullYear();
}

function openDrawer(el) {
  openOverlay(el);
}

function revealOnScroll() {
  const targets = $$('.hero-copy, .hero-media, .section-head, .cat-grid, .shop-head, .product-grid, .edit-copy, .story-copy, .story-media, .newsletter-inner');
  if (!('IntersectionObserver' in window)) return;
  const io = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add('is-in');
        io.unobserve(entry.target);
      }
    });
  }, { rootMargin: '0px 0px -8% 0px', threshold: 0.05 });

  targets.forEach((el) => {
    el.classList.add('reveal');
    io.observe(el);
  });

  // the observer can miss things in odd layouts, so show them anyway after a moment
  setTimeout(() => {
    $$('.reveal:not(.is-in)').forEach((el) => el.classList.add('is-in'));
  }, 1200);
}

loadState();
applyLang();
initEvents();
revealOnScroll();
