export const siteName = "VKR Group of Institutions";
export const tagline = "Quality technical education with a holistic approach";
export const footerTagline =
  "Empowering future leaders through excellence in engineering and polytechnic education since 2008.";

/** Image paths (under /images in public). Use with next/image. */
export const images = {
  logo: "/images/long-logo.png",
  logoShort: "/images/LogoVKRENGG2025.png",
  autonomousBanner: "/images/Autonomous.jpg",
  engineeringLogo: "/images/LogoVKRENGG2025.png",
  polytechnicLogo: "/images/college-polytechnic-logo.jfif",
  campus: "/images/college-building.jpg",
  construction: "/images/constrction.jpg",
  naacBadge: "/images/naac-a-logo.png",
  isoBadge: "/images/iso.webp",
  excellenceBadge: "/images/15-years-badge.png",
  founder: "/images/team/late_venkateswar_rao.jpg",
  secretary: "/images/team/ramaiah.jpg",
};

/** Hero video for home page (Loyola-style). Place file in public/videos/ or use stock. */
export const heroVideo = {
  src: "/videos/campus-hero.mp4",
  fallbackImage: "/images/college-building.jpg",
  poster: "/images/college-building.jpg",
};

/** Hero carousel images - cycles when video unavailable. From assets/herosection. */
export const heroCarouselImages = Array.from(
  { length: 22 },
  (_, i) => `/images/herosection/${i + 1}.jpg`,
);

/** Featured video block (VKR Ready style). Optional. */
export const featuredVideo = {
  src: "/videos/featured.mp4",
  thumbnail: "/images/college-building.jpg",
  title: "VKR Ready",
  subtitle: "Ready to learn, lead, and serve in our diverse and changing world",
};

/** Home page hero content (semantic HTML). */
export const heroContent = {
  collegeName: "V.K.R, V.N.B & A.G.K. College of Engineering",
  autonomous: "(Autonomous)",
  affiliation: "Affiliated to JNTUK, Kakinada & Approved by AICTE, New Delhi",
  certification:
    "An ISO 9001:2015 Certified Institution, Accredited by NAAC with 'A' Grade",
  address: "Eluru Road, Gudivada, Krishna Dist., Andhra Pradesh – 521301",
};

/** Placement statistics for engineering page. */
export const placementStats = {
  placements2025: 470,
  highestPackageLPA: 10,
  averageLPA: 4.7,
  placements2024: 628,
};

/** Placement partner logos (under /images/placements). Used in engineering page marquee. */
export const placementLogos = [
  "/images/placements/amazon-vector-logo.png",
  "/images/placements/Infosys_logo.png",
  "/images/placements/cognizant-logo.webp",
  "/images/placements/Tata_Consultancy_Services_old_logo.svg.png",
  "/images/placements/Virtusa_Logo.svg.png",
  "/images/placements/Bajaj_Finserv_Logo.png",
  "/images/placements/deltax-logo.webp",
  "/images/placements/Foxconn-Logo.png",
  "/images/placements/Garuda-Aerospace-Logo-RGB-22112023-01.png",
  "/images/placements/KIA_logo3.svg.png",
  "/images/placements/TVS_Motor_logo.svg.png",
];

export const navLinks = [
  { href: "/", label: "Home" },
  { href: "/about", label: "About" },
  { href: "/engineering", label: "Engineering" },
  { href: "/polytechnic", label: "Polytechnic" },
  { href: "/contact", label: "Contact" },
];

export const engineeringCourses = [
  { name: "Civil Engineering", slug: "civil", short: "B.Tech in Civil" },
  {
    name: "Computer Science and Engineering",
    slug: "cse",
    short: "B.Tech in CSE",
  },
  {
    name: "Electronics and Communication",
    slug: "ece",
    short: "B.Tech in ECE",
  },
  { name: "Electrical and Electronics", slug: "eee", short: "B.Tech in EEE" },
  {
    name: "Mechanical Engineering",
    slug: "mech",
    short: "B.Tech in Mechanical",
  },
  { name: "Basic Sciences and Humanities", slug: "bsh", short: "BS&H" },
  { name: "Master of Business Administration", slug: "mba", short: "MBA" },
];

export const polytechnicDepartments = [
  { name: "Automobile Engineering", slug: "automobile" },
  { name: "Civil Engineering", slug: "civil" },
  { name: "Computer Engineering", slug: "computer" },
  { name: "Electrical and Electronics", slug: "eee" },
  { name: "Electronics and Communication", slug: "ece" },
  { name: "Mechanical Engineering", slug: "mechanical" },
];

export const facilities = [
  {
    name: "Library",
    description: "Well-stocked library for students and staff.",
    href: "#",
    icon: "BookOpen",
  },
  {
    name: "Sports",
    description: "Extensive facilities for sports and games.",
    href: "#",
    icon: "Trophy",
  },
  {
    name: "Transport",
    description: "Bus connectivity from surrounding areas.",
    href: "#",
    icon: "Bus",
  },
  {
    name: "Hostel",
    description: "Separate hostel facilities for boys and girls.",
    href: "#",
    icon: "Building2",
  },
  {
    name: "NSS",
    description: "National Service Scheme and social activities.",
    href: "#",
    icon: "Heart",
  },
  {
    name: "Cultural",
    description: "Cultural activities and programmes.",
    href: "#",
    icon: "Music",
  },
];

export const team = [
  {
    name: "Dr. S.H.V Prasada Rao",
    role: "Principal",
    degrees: "M.Tech., Ph.D.",
    image: "/images/team/prasadrao.jpg",
    email: "principalnh2008@gmail.com",
    phone: "+91 92465 42188",
  },
  {
    name: "Mr. B. Kalyan Kumar",
    role: "Director",
    degrees: "B.Tech(MECH), M.S.(I.T)-Australia",
    image: "/images/team/kalyankumar.jpg",
    email: "kalyankumarbolla@gmail.com",
    phone: "+91 91546 05555",
  },
  {
    name: "Mr. S Naveen Kumar",
    role: "Training & Placement Officer",
    degrees: "MBA(HR, Finance)",
    image: "/images/team/naveenkumar.jpg",
    email: "tpo@vkrvnbcoe.org",
    phone: "+91 95533 33450",
  },
  {
    name: "Mr. Durga Prasad Kollipara",
    role: "Admissions Incharge",
    degrees: "M.Tech(Thermal), M.Tech(C.S.E)",
    image: "/images/team/durgaprasad.jpg",
    email: "dpkollipara@gmail.com",
    phone: "+91 94915 85714",
  },
];

export const highlights = [
  { title: "NAAC Accredited", icon: "Award", description: "Quality assurance" },
  { title: "Placements", icon: "Briefcase", description: "Leading recruiters" },
  {
    title: "AICTE Approved",
    icon: "CheckCircle",
    description: "Recognized programs",
  },
  { title: "Gudivada", icon: "MapPin", description: "Campus location" },
];

export const vision =
  "To be a centre for excellence imparting quality technical education to young engineers by embedding global skills with holistic approach.";

export const missionPoints = [
  "To provide an environment most conducive to learning.",
  "To achieve Academic Excellence.",
  "To make positive contribution to meet societal needs.",
  "To spread technical education to rural areas.",
];

export const contactInfo = {
  address: "VKR Group of Institutions, Gudivada, Andhra Pradesh",
  phone: "9246542188, 9440938301",
  email: "principalnh2008@gmail.com",
};

/** Footer campuses for the footer layout. */
export const footerCampuses = [
  {
    name: "VKR VNB & AGK College of Engineering",
    address: "Gudivada, Andhra Pradesh, India",
  },
  { name: "VKR & VNB Polytechnic", address: "Gudivada, Andhra Pradesh, India" },
];

/** Footer quick links (reference layout: About Us, Programs, Placements, Contact). */
export const footerQuickLinks = [
  { href: "/about", label: "About Us" },
  { href: "/engineering", label: "Programs" },
  { href: "/engineering", label: "Placements" },
  { href: "/contact", label: "Contact" },
];

/** Design credit text for footer bottom bar. */
export const footerDesignCredit = "Designed & Developed by Web Team";

/** Badge images for footer (NAAC, ISO, etc.). */
export const footerBadges = [
  images.naacBadge,
  images.isoBadge,
  images.excellenceBadge,
];

/**
 * Google Maps embed URL.
 * To get yours: Google Maps → search for your location → Share → Embed a map → copy the iframe src.
 * Or use: https://www.google.com/maps?q=YOUR_ADDRESS&output=embed
 */
export const mapEmbedUrl =
  "https://www.google.com/maps?q=VKR+Group+of+Institutions+Eluru+Road+Gudivada+Andhra+Pradesh+521301&output=embed";

export const admissionInfo = {
  collegeCode: "VVGV",
  eamcetLabel: "EAMCET College Code",
};

export const noticeBar = {
  text: "Admissions 2025 - Apply Now",
  href: "/contact",
};

/** Latest news and announcements for the home page ticker. */
export const latestNews = [
  {
    title: "Admissions 2025 - Apply Now",
    href: "/contact",
    subtitle: "EAMCET College Code: VVGV",
  },
  { title: "B.Tech Semester Results Declared", href: "#" },
  { title: "College Reopens on June 15", href: "#" },
  { title: "Placement Drive - Registrations Open", href: "/engineering" },
  { title: "NAAC A Grade Accreditation Renewed", href: "/about" },
];

export const principalMessage =
  "We are committed to providing quality technical education with a holistic approach. Our institution strives to nurture young minds and prepare them for the challenges of the modern world.";

/** Secretary's message for About page. */
export const secretaryContent = {
  name: "Sri Vemulapalli Venkateswara Kodanda Ramaiah",
  degrees: "MBA",
  title: "Secretary & Correspondent, V.K.R, V.N.B. & A.G.K. College of Engineering",
  message:
    "As Secretary of the institution, I am dedicated to ensuring that our management and governance support the vision of quality technical education. We work closely with our faculty and staff to create an environment where every student can excel and contribute meaningfully to society.",
};
