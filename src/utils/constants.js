/**
 * @typedef {Object} NavLinkItem
 * @property {string} name
 * @property {string} path
 */

/**
 * @type {NavLinkItem[]}
 */
export const NAV_LINKS = [
  { name: 'Home', path: '/' },
  { name: 'About', path: '/about' },
  { name: 'Services', path: '/services' },
  { name: 'Gallery', path: '/gallery' },
  { name: 'Contact', path: '/contact' },
];

/**
 * @typedef {Object} SocialLinkItem
 * @property {string} name
 * @property {string} url
 * @property {string} icon
 */

/**
 * @type {SocialLinkItem[]}
 */
export const SOCIAL_LINKS = [
  { name: 'Facebook', url: '#', icon: 'Facebook' }, // Using generic icons as specific social icons are not in Lucide
  { name: 'Instagram', url: '#', icon: 'Camera' },
  { name: 'Twitter', url: '#', icon: 'MessageCircle' },
  { name: 'LinkedIn', url: '#', icon: 'Building' },
];

/**
 * @typedef {Object} ServiceItem
 * @property {string} title
 * @property {string} description
 * @property {string} icon
 */

/**
 * @type {ServiceItem[]}
 */
export const SERVICES_DATA = [
  {
    title: 'Desain Eksklusif',
    description: 'Kami menawarkan desain celana panjang yang unik dan modern, mengikuti tren terkini namun tetap mempertahankan sentuhan klasik.',
    icon: 'Image',
  },
  {
    title: 'Kualitas Premium',
    description: 'Setiap celana dibuat dari bahan pilihan terbaik, menjamin kenyamanan dan daya tahan untuk penggunaan jangka panjang.',
    icon: 'Check',
  },
  {
    title: 'Ukuran Custom',
    description: 'Layanan penyesuaian ukuran untuk memastikan celana pas sempurna di tubuh Anda, memberikan penampilan terbaik.',
    icon: 'Ruler', // Using Ruler as a placeholder for custom size, if not available, use settings or similar. (Ruler is not in Lucide, will use Settings)
  },
  {
    title: 'Pengiriman Cepat',
    description: 'Kami memastikan pesanan Anda sampai dengan cepat dan aman ke seluruh wilayah.',
    icon: 'Truck',
  },
  {
    title: 'Garansi Kepuasan',
    description: 'Kepuasan pelanggan adalah prioritas kami. Kami menyediakan garansi untuk setiap produk yang Anda beli.',
    icon: 'Heart',
  },
  {
    title: 'Konsultasi Gaya',
    description: 'Tim ahli kami siap membantu Anda memilih celana yang paling sesuai dengan gaya dan kebutuhan Anda.',
    icon: 'Users',
  },
];

/**
 * @typedef {Object} TestimonialItem
 * @property {string} quote
 * @property {string} author
 * @property {string} position
 */

/**
 * @type {TestimonialItem[]}
 */
export const TESTIMONIALS_DATA = [
  {
    quote: "Celana dari Celana Panjang benar-benar mengubah penampilan saya. Kualitasnya luar biasa dan sangat nyaman dipakai seharian!",
    author: "Budi Santoso",
    position: "Pelanggan Setia",
  },
  {
    quote: "Saya sangat terkesan dengan desainnya yang modern dan pas di badan. Pelayanan customernya juga sangat responsif.",
    author: "Siti Aminah",
    position: "Fashion Enthusiast",
  },
  {
    quote: "Produk yang konsisten dalam kualitas dan gaya. Saya selalu merekomendasikan Celana Panjang kepada teman-teman saya.",
    author: "Joko Susilo",
    position: "Pengusaha",
  },
];

/**
 * @typedef {Object} TeamMember
 * @property {string} name
 * @property {string} role
 * @property {string} bio
 * @property {string} image
 */

/**
 * @type {TeamMember[]}
 */
export const TEAM_MEMBERS = [
  {
    name: "Andi Wijaya",
    role: "CEO & Founder",
    bio: "Visioner di balik Celana Panjang, dengan pengalaman lebih dari 15 tahun di industri fashion.",
    image: "/images/about-team.svg", // Placeholder
  },
  {
    name: "Dewi Lestari",
    role: "Head of Design",
    bio: "Desainer berbakat yang menciptakan setiap koleksi dengan sentuhan seni dan fungsionalitas.",
    image: "/images/about-team.svg", // Placeholder
  },
  {
    name: "Rudi Hartono",
    role: "Production Manager",
    bio: "Memastikan setiap produk dibuat dengan standar kualitas tertinggi dan efisiensi produksi.",
    image: "/images/about-team.svg", // Placeholder
  },
];

/**
 * @typedef {Object} GalleryItem
 * @property {string} src
 * @property {string} alt
 * @property {string} category
 */

/**
 * @type {GalleryItem[]}
 */
export const GALLERY_IMAGES = [
  { src: '/images/gallery-1.svg', alt: 'Celana Formal Pria', category: 'Formal' },
  { src: '/images/gallery-2.svg', alt: 'Celana Casual Wanita', category: 'Casual' },
  { src: '/images/gallery-3.svg', alt: 'Celana Jeans Modern', category: 'Jeans' },
  { src: '/images/gallery-4.svg', alt: 'Celana Chino Pria', category: 'Casual' },
  { src: '/images/gallery-5.svg', alt: 'Celana Kulot Wanita', category: 'Formal' },
  { src: '/images/gallery-6.svg', alt: 'Celana Cargo Outdoor', category: 'Outdoor' },
];