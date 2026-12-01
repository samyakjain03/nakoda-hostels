/* ==========================================================================
   Shree Nakoda Accommodation — Interactive Application Logic
   ========================================================================== */

// 1. Verified Room Inventory Data (PG 1 & PG 2)
const roomsData = [
  {
    id: 'pg1-triple',
    property: 'pg1',
    propertyLabel: 'PG 1 • Kumbha Marg',
    occupancy: 'triple',
    title: 'AC Triple Seater Room',
    rent: 7500,
    lockIn: '3 Months Lock-In',
    badge: 'Most Affordable',
    image: 'images/room-ac-double-1.jpg',
    objectPos: 'object-center',
    highlights: ['Pure-Veg Meals Included', 'Individual Bed & Wardrobe', 'High-Speed Wi-Fi & RO Water']
  },
  {
    id: 'pg1-double',
    property: 'pg1',
    propertyLabel: 'PG 1 • Kumbha Marg',
    occupancy: 'double',
    title: 'AC Double Seater Room',
    rent: 8000,
    lockIn: '3 Months Lock-In',
    badge: 'Popular Choice',
    image: 'images/room-study-double.jpg',
    objectPos: 'object-center',
    highlights: ['2 Dedicated Study Desks', 'Pure-Veg Meals Included', 'Attached / Common Washroom']
  },
  {
    id: 'pg1-single',
    property: 'pg1',
    propertyLabel: 'PG 1 • Kumbha Marg',
    occupancy: 'single',
    title: 'AC Single Seater Room',
    rent: 10000,
    lockIn: '3 Months Lock-In',
    badge: 'Private Study Space',
    image: 'images/room-spacious.jpg',
    objectPos: 'object-center',
    highlights: ['Private AC Room', 'Study Table, Chair & Wardrobe', 'Pure-Veg Meals Included']
  },
  {
    id: 'pg2-double',
    property: 'pg2',
    propertyLabel: 'PG 2 • Bhairav Ji Circle',
    occupancy: 'double',
    title: 'AC Double Seater Room',
    rent: 8000,
    lockIn: '2 Months Lock-In',
    badge: '10-Bed Boutique PG',
    image: 'images/room-ac-double-2.jpg',
    objectPos: 'object-center',
    highlights: ['Window AC & Study Desks', 'Pure-Veg Meals Included', '2-Month Short Lock-In']
  },
  {
    id: 'pg2-single',
    property: 'pg2',
    propertyLabel: 'PG 2 • Bhairav Ji Circle',
    occupancy: 'single',
    title: 'AC Single Seater Room',
    rent: 10000,
    lockIn: '2 Months Lock-In',
    badge: 'Private AC Room',
    image: 'images/room-spacious.jpg',
    objectPos: 'object-center',
    highlights: ['Full Privacy & Quiet Vibe', 'Pure-Veg Meals Included', 'Near D-Mart Pratap Nagar']
  }
];

// 2. Sample Weekly Pure-Veg Mess Menu Data
const messMenuData = {
  Mon: { Breakfast: 'Aloo Paratha, Curd & Tea', Lunch: 'Dal Tadka, Aloo Gobhi, Roti, Rice & Salad', Dinner: 'Paneer Butter Masala, Chapati & Jeera Rice' },
  Tue: { Breakfast: 'Poha, Sev & Ginger Tea', Lunch: 'Rajma Masala, Bhindi Fry, Roti & Rice', Dinner: 'Mix Veg, Dal Fry, Chapati & Sweet' },
  Wed: { Breakfast: 'Idli Sambhar & Coconut Chutney', Lunch: 'Kadhi Pakora, Jeera Aloo, Roti & Rice', Dinner: 'Matar Paneer, Tandoori/Tawa Roti & Salad' },
  Thu: { Breakfast: 'Methi Paratha, Pickle & Tea', Lunch: 'Chole Masala, Lauki Sabzi, Roti & Rice', Dinner: 'Dal Makhani, Aloo Matar, Chapati & Rice' },
  Fri: { Breakfast: 'Upma / Sandwich & Tea', Lunch: 'Moong Dal, Seasonal Veg, Roti & Rice', Dinner: 'Shahi Paneer, Chapati, Pulao & Papad' },
  Sat: { Breakfast: 'Paneer Paratha & Curd', Lunch: 'Black Chana, Mix Veg, Roti & Rice', Dinner: 'Aloo Puri / Chole Bhature & Kheer' },
  Sun: { Breakfast: 'Masala Dosa / Stuffed Paratha', Lunch: 'Special Veg Thali, Dal, Paneer, Rice & Sweet', Dinner: 'Light Khichdi / Dal Roti & Sabzi' }
};

// 3. Curated Gallery Data (Exclusively Local Photos)
const galleryItems = [
  { src: 'images/pg1-exterior.jpg', category: 'exterior', caption: 'Shree Nakoda Accommodation PG 1 Exterior — Kumbha Marg, Pratap Nagar' },
  { src: 'images/pg2-exterior.jpg', category: 'exterior', caption: 'Shree Nakoda Accommodation PG 2 Building — Bhairav Ji Circle, Pratap Nagar' },
  { src: 'images/room-study-double.jpg', category: 'rooms', caption: 'Furnished AC Double Room with Dual Study Desks & Chairs' },
  { src: 'images/room-ac-double-2.jpg', category: 'rooms', caption: 'Ventilated AC Room with Window AC, Wardrobes & Study Setup' },
  { src: 'images/room-spacious.jpg', category: 'rooms', caption: 'Spacious Room Interior with Full-Height Storage Wardrobes' },
  { src: 'images/room-ac-double-1.jpg', category: 'rooms', caption: 'Clean Furnished Beds with Bedding & Lockable Almirah' }
];

// 4. Neighborhood & Landmark Switcher Data
const locationData = {
  pg1: {
    name: 'Shree Nakoda Accommodation PG 1',
    address: 'Kumbha Marg, Pratap Nagar, Jaipur, Rajasthan',
    capacity: '14 Beds • 3-Month Lock-In Period',
    landmarks: [
      { place: 'Pratap Nagar Coaching Hub', dist: '5–8 Mins Drive' },
      { place: 'D-Mart Pratap Nagar', dist: '5 Mins Drive' },
      { place: 'JECRC Foundation (Sitapura)', dist: '12–15 Mins Drive' },
      { place: 'Kumbha Marg Main Market & ATMs', dist: '2 Mins Walk' }
    ]
  },
  pg2: {
    name: 'Shree Nakoda Accommodation PG 2',
    address: 'Bhairav Ji Circle, Pratap Nagar, Jaipur, Rajasthan',
    capacity: '10 Beds • 2-Month Lock-In Period',
    landmarks: [
      { place: 'Bhairav Ji Circle Transit Point', dist: '1 Min Walk' },
      { place: 'D-Mart Pratap Nagar', dist: '4 Mins Drive' },
      { place: 'Pratap Nagar Coaching Hub', dist: '6–8 Mins Drive' },
      { place: 'JECRC Foundation (Sitapura)', dist: '12–15 Mins Drive' }
    ]
  }
};

// 5. House Rules & Policy FAQ Data
const faqData = [
  {
    q: 'What is the security deposit and advance rent policy?',
    a: 'Residents pay 1 month advance rent plus 1 month refundable security deposit at the time of move-in. The security deposit is refunded when vacating after serving the mandatory 1-month prior notice.'
  },
  {
    q: 'Are food and electricity included in the monthly rent?',
    a: 'Daily pure-veg meals (breakfast, lunch, and dinner) are included in the room rent. Electricity charges are billed separately based on actual sub-meter usage.'
  },
  {
    q: 'What is the minimum lock-in period for PG 1 and PG 2?',
    a: 'Shree Nakoda PG 1 (Kumbha Marg) has a 3-month lock-in period, while Shree Nakoda PG 2 (Bhairav Ji Circle) offers a shorter 2-month lock-in period.'
  },
  {
    q: 'What are the entry timings and campus rules?',
    a: 'For student safety, entry is permitted until 11:00 PM. Consumption of alcohol, tobacco, or any intoxicating products on the premises is strictly prohibited.'
  },
  {
    q: 'What furniture and facilities are provided inside the room?',
    a: 'Every resident gets a bed with bedding, a dedicated study table and chair, lockable wardrobe storage, AC cooling, high-speed Wi-Fi, RO drinking water, and regular cleaning services.'
  },
  {
    q: 'How can parents or students schedule a visit?',
    a: 'You can generate an instant Free Visit Pass using the form on this page or message the direct WhatsApp-only desk at +91 78792 33348.'
  }
];

// ==========================================================================
// Render & Event Handlers
// ==========================================================================

// Mobile Navigation Toggle
const mobileMenuBtn = document.getElementById('mobileMenuBtn');
const mobileMenu = document.getElementById('mobileMenu');
if (mobileMenuBtn && mobileMenu) {
  mobileMenuBtn.addEventListener('click', () => {
    mobileMenu.classList.toggle('hidden');
  });
  document.querySelectorAll('.mobile-nav-link').forEach(link => {
    link.addEventListener('click', () => mobileMenu.classList.add('hidden'));
  });
}

// Render Rooms Grid
function renderRooms() {
  const propVal = document.getElementById('filterProperty').value;
  const occVal = document.getElementById('filterOccupancy').value;
  const grid = document.getElementById('roomsGrid');

  const filtered = roomsData.filter(room => {
    const matchProp = propVal === 'all' || room.property === propVal;
    const matchOcc = occVal === 'all' || room.occupancy === occVal;
    return matchProp && matchOcc;
  });

  if (filtered.length === 0) {
    grid.innerHTML = `
      <div class="col-span-full text-center py-12 bg-white rounded-3xl border border-slate-200">
        <p class="font-heading font-bold text-lg text-navy">No rooms match this exact combination</p>
        <p class="text-sm text-slate-500 mt-1">Note: Triple Seater AC rooms are available exclusively at PG 1 (Kumbha Marg).</p>
        <button onclick="resetRoomFilters()" class="mt-4 px-5 py-2.5 rounded-xl bg-amberBrand text-white text-xs font-bold">Reset Filters</button>
      </div>
    `;
    return;
  }

  grid.innerHTML = filtered.map(room => `
    <div class="group rounded-3xl bg-white border border-slate-200 overflow-hidden shadow-sm hover:shadow-lg transition-all flex flex-col">
      <div class="relative aspect-[4/3] bg-slate-200 overflow-hidden">
        <img src="${room.image}" alt="${room.title} at ${room.propertyLabel}" class="w-full h-full object-cover ${room.objectPos} photo-polish" />
        <span class="absolute top-3.5 left-3.5 px-3 py-1 rounded-full bg-navy/90 text-white text-[11px] font-semibold">
          ${room.propertyLabel}
        </span>
        <span class="absolute bottom-3.5 right-3.5 px-2.5 py-1 rounded-lg bg-emerald-50 text-emeraldBadge border border-emerald-200 text-[11px] font-bold">
          ${room.badge}
        </span>
      </div>
      <div class="p-6 flex-1 flex flex-col justify-between space-y-5">
        <div>
          <div class="flex items-baseline justify-between gap-2">
            <h3 class="font-heading font-bold text-lg text-navy">${room.title}</h3>
            <p class="font-heading font-extrabold text-xl text-amberBrand">₹${room.rent.toLocaleString('en-IN')}<span class="text-xs font-normal text-slate-500">/mo</span></p>
          </div>
          <p class="text-xs text-slate-500 mt-1">${room.lockIn} • Meals Included</p>
          <ul class="mt-4 space-y-1.5 text-xs text-slate-600">
            ${room.highlights.map(item => `<li>✓ ${item}</li>`).join('')}
          </ul>
        </div>
        <button onclick="selectRoomForBooking('${room.property}', '${room.occupancy}')" class="w-full py-3 rounded-xl bg-warmBg hover:bg-amberBrand text-navy hover:text-white border border-slate-300 hover:border-amberBrand font-heading font-bold text-xs transition-colors">
          Inquire &amp; Book Visit
        </button>
      </div>
    </div>
  `).join('');
}

function filterByProperty(prop) {
  document.getElementById('filterProperty').value = prop;
  document.getElementById('filterOccupancy').value = 'all';
  renderRooms();
  document.getElementById('rooms').scrollIntoView({ behavior: 'smooth' });
}

function resetRoomFilters() {
  document.getElementById('filterProperty').value = 'all';
  document.getElementById('filterOccupancy').value = 'all';
  renderRooms();
}

document.getElementById('filterProperty').addEventListener('change', renderRooms);
document.getElementById('filterOccupancy').addEventListener('change', renderRooms);

// Move-In & Monthly Cost Estimator
const estProperty = document.getElementById('estProperty');
const estRoom = document.getElementById('estRoom');

function updateEstimator() {
  const prop = estProperty.value;
  // PG 2 only has Single and Double Seater options
  const tripleOption = estRoom.querySelector('option[value="triple"]');
  if (prop === 'pg2') {
    tripleOption.hidden = true;
    if (estRoom.value === 'triple') estRoom.value = 'double';
  } else {
    tripleOption.hidden = false;
  }

  const rates = { triple: 7500, double: 8000, single: 10000 };
  const monthly = rates[estRoom.value];
  const deposit = monthly;
  const totalMoveIn = monthly + deposit;

  document.getElementById('estMonthly').textContent = `₹${monthly.toLocaleString('en-IN')}`;
  document.getElementById('estDeposit').textContent = `₹${deposit.toLocaleString('en-IN')}`;
  document.getElementById('estTotal').textContent = `₹${totalMoveIn.toLocaleString('en-IN')}`;
  document.getElementById('estLockIn').textContent = prop === 'pg1' ? '3 Months (PG 1)' : '2 Months (PG 2)';
}

estProperty.addEventListener('change', updateEstimator);
estRoom.addEventListener('change', updateEstimator);

function bookFromEstimator() {
  selectRoomForBooking(estProperty.value, estRoom.value);
}

// Auto-fill Visit Form & Scroll
function selectRoomForBooking(prop, occupancy) {
  const propSelect = document.getElementById('visitProperty');
  const roomSelect = document.getElementById('visitRoomType');

  propSelect.value = prop === 'pg1' ? 'Shree Nakoda PG 1 (Kumbha Marg)' : 'Shree Nakoda PG 2 (Bhairav Ji Circle)';
  if (occupancy === 'single') roomSelect.value = 'AC Single Seater (₹10,000/mo)';
  else if (occupancy === 'triple') roomSelect.value = 'AC Triple Seater (₹7,500/mo - PG 1)';
  else roomSelect.value = 'AC Double Seater (₹8,000/mo)';

  document.getElementById('book-visit').scrollIntoView({ behavior: 'smooth' });
}

// Render Mess Menu Tabs & Content
function renderMessTabs(activeDay = 'Mon') {
  const tabsContainer = document.getElementById('messDayTabs');
  const contentContainer = document.getElementById('messMenuContent');

  tabsContainer.innerHTML = Object.keys(messMenuData).map(day => `
    <button onclick="renderMessTabs('${day}')" class="px-3 py-1.5 rounded-lg text-xs font-bold transition-colors ${day === activeDay ? 'bg-navy text-white' : 'bg-white border border-slate-300 text-slate-700 hover:bg-slate-100'}">
      ${day}
    </button>
  `).join('');

  const meals = messMenuData[activeDay];
  contentContainer.innerHTML = Object.entries(meals).map(([mealType, items]) => `
    <div class="p-4 rounded-2xl bg-white border border-slate-200/80">
      <p class="text-xs font-bold uppercase tracking-wider text-amberBrand">${mealType}</p>
      <p class="font-heading font-semibold text-sm text-navy mt-1.5">${items}</p>
    </div>
  `).join('');
}

// Render Gallery & Lightbox
let currentFilteredGallery = [...galleryItems];
let currentLightboxIndex = 0;

function filterGallery(category) {
  document.querySelectorAll('.gallery-filter-btn').forEach(btn => {
    const isActive = btn.dataset.cat === category;
    btn.className = isActive
      ? 'gallery-filter-btn active px-4 py-2 rounded-xl text-xs font-bold bg-navy text-white'
      : 'gallery-filter-btn px-4 py-2 rounded-xl text-xs font-bold bg-white border border-slate-300 text-slate-700';
  });

  currentFilteredGallery = category === 'all'
    ? [...galleryItems]
    : galleryItems.filter(item => item.category === category);

  const grid = document.getElementById('galleryGrid');
  grid.innerHTML = currentFilteredGallery.map((item, idx) => `
    <button onclick="openLightbox(${idx})" class="group text-left rounded-3xl overflow-hidden bg-white border border-slate-200 shadow-sm hover:shadow-md transition-all">
      <div class="aspect-[4/3] bg-slate-200 overflow-hidden">
        <img src="${item.src}" alt="${item.caption}" class="w-full h-full object-cover object-center photo-polish" />
      </div>
      <div class="p-4">
        <p class="text-xs font-semibold text-navy line-clamp-1">${item.caption}</p>
      </div>
    </button>
  `).join('');
}

function openLightbox(index) {
  currentLightboxIndex = index;
  updateLightboxView();
  document.getElementById('lightboxModal').classList.remove('hidden');
}

function closeLightbox() {
  document.getElementById('lightboxModal').classList.add('hidden');
}

function changeLightbox(step) {
  currentLightboxIndex = (currentLightboxIndex + step + currentFilteredGallery.length) % currentFilteredGallery.length;
  updateLightboxView();
}

function updateLightboxView() {
  const item = currentFilteredGallery[currentLightboxIndex];
  document.getElementById('lightboxImg').src = item.src;
  document.getElementById('lightboxImg').alt = item.caption;
  document.getElementById('lightboxCaption').textContent = `${item.caption} (${currentLightboxIndex + 1} of ${currentFilteredGallery.length})`;
}

document.addEventListener('keydown', e => {
  const modal = document.getElementById('lightboxModal');
  if (!modal.classList.contains('hidden')) {
    if (e.key === 'Escape') closeLightbox();
    if (e.key === 'ArrowRight') changeLightbox(1);
    if (e.key === 'ArrowLeft') changeLightbox(-1);
  }
});

// Location Switcher
function switchLocation(prop) {
  const data = locationData[prop];
  const btn1 = document.getElementById('locBtnPg1');
  const btn2 = document.getElementById('locBtnPg2');

  btn1.className = prop === 'pg1'
    ? 'px-4 py-2.5 rounded-xl text-xs font-bold bg-navy text-white transition-colors'
    : 'px-4 py-2.5 rounded-xl text-xs font-bold bg-warmBg border border-slate-300 text-slate-700 transition-colors';
  btn2.className = prop === 'pg2'
    ? 'px-4 py-2.5 rounded-xl text-xs font-bold bg-navy text-white transition-colors'
    : 'px-4 py-2.5 rounded-xl text-xs font-bold bg-warmBg border border-slate-300 text-slate-700 transition-colors';

  const mapsQuery = encodeURIComponent(`${data.name}, ${data.address}`);
  document.getElementById('locationDetails').innerHTML = `
    <div class="md:col-span-5 space-y-3">
      <span class="inline-block px-3 py-1 rounded-full bg-amber-50 text-amberBrand text-xs font-bold">${data.capacity}</span>
      <h3 class="font-heading font-bold text-xl text-navy">${data.name}</h3>
      <p class="text-sm text-slate-600">${data.address}</p>
      <a href="https://www.google.com/maps/search/?api=1&query=${mapsQuery}" target="_blank" rel="noopener noreferrer" class="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-navy hover:bg-slate-800 text-white text-xs font-bold transition-colors">
        Open in Google Maps ↗
      </a>
    </div>
    <div class="md:col-span-7 grid sm:grid-cols-2 gap-3.5">
      ${data.landmarks.map(item => `
        <div class="p-4 rounded-2xl bg-warmBg border border-slate-200/80 flex items-center justify-between gap-3">
          <span class="text-xs font-semibold text-navy">${item.place}</span>
          <span class="shrink-0 px-2.5 py-1 rounded-lg bg-white border border-slate-200 text-[11px] font-bold text-amberBrand">${item.dist}</span>
        </div>
      `).join('')}
    </div>
  `;
}

// Render FAQ Accordion
function renderFaqs() {
  const container = document.getElementById('faqContainer');
  container.innerHTML = faqData.map((item, idx) => `
    <div class="rounded-2xl bg-warmBg border border-slate-200 overflow-hidden">
      <button onclick="toggleFaq(${idx})" class="w-full px-6 py-4 text-left flex items-center justify-between gap-4 font-heading font-bold text-sm sm:text-base text-navy hover:text-amberBrand transition-colors">
        <span>${item.q}</span>
        <span id="faqIcon-${idx}" class="text-xl font-bold text-amberBrand">+</span>
      </button>
      <div id="faqAnswer-${idx}" class="hidden px-6 pb-5 text-xs sm:text-sm text-slate-600 leading-relaxed border-t border-slate-200/70 pt-3">
        ${item.a}
      </div>
    </div>
  `).join('');
}

function toggleFaq(idx) {
  const ans = document.getElementById(`faqAnswer-${idx}`);
  const icon = document.getElementById(`faqIcon-${idx}`);
  const isHidden = ans.classList.contains('hidden');
  ans.classList.toggle('hidden');
  icon.textContent = isHidden ? '−' : '+';
}

// Visit Pass Form Validation & Modal
let latestPassText = '';

document.getElementById('visitForm').addEventListener('submit', e => {
  e.preventDefault();
  const name = document.getElementById('visitorName').value.trim();
  const phone = document.getElementById('visitorPhone').value.trim();
  const role = document.getElementById('visitorRole').value;
  const date = document.getElementById('visitDate').value;
  const property = document.getElementById('visitProperty').value;
  const roomType = document.getElementById('visitRoomType').value;
  const notes = document.getElementById('visitNotes').value.trim();
  const errorEl = document.getElementById('formError');

  if (!name || !/^\d{10}$/.test(phone) || !date) {
    errorEl.textContent = 'Please enter your full name, a valid 10-digit WhatsApp number, and preferred visit date.';
    errorEl.classList.remove('hidden');
    return;
  }

  errorEl.classList.add('hidden');
  const passId = `NKD-2026-${Math.floor(1000 + Math.random() * 9000)}`;

  document.getElementById('passIdText').textContent = passId;
  document.getElementById('passSummaryBox').innerHTML = `
    <p><strong>Visitor:</strong> ${name} (${role})</p>
    <p><strong>WhatsApp:</strong> +91 ${phone}</p>
    <p><strong>Property:</strong> ${property}</p>
    <p><strong>Room:</strong> ${roomType}</p>
    <p><strong>Visit Date:</strong> ${date}</p>
    ${notes ? `<p><strong>Note:</strong> ${notes}</p>` : ''}
  `;

  latestPassText = `Hello Shree Nakoda Accommodation, I have booked a Free PG Visit.\nPass ID: ${passId}\nName: ${name} (${role})\nProperty: ${property}\nRoom: ${roomType}\nDate: ${date}${notes ? `\nNote: ${notes}` : ''}`;

  document.getElementById('whatsappPassLink').href = `https://wa.me/917879233348?text=${encodeURIComponent(latestPassText)}`;
  document.getElementById('passModal').classList.remove('hidden');
});

function closePassModal() {
  document.getElementById('passModal').classList.add('hidden');
}

function copyPassDetails() {
  navigator.clipboard.writeText(latestPassText).then(() => {
    const btn = document.getElementById('copyPassBtn');
    btn.textContent = 'Copied!';
    setTimeout(() => { btn.textContent = 'Copy Details'; }, 2000);
  });
}

// Initialize All Sections on Load
document.addEventListener('DOMContentLoaded', () => {
  renderRooms();
  updateEstimator();
  renderMessTabs('Mon');
  filterGallery('all');
  switchLocation('pg1');
  renderFaqs();
});
