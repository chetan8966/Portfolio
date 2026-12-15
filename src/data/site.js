// ---------------------------------------------------------------------------
// EDIT THIS FILE. Everything on the site reads from here.
// Replace the placeholder copy with your own — nothing else needs to change.
// ---------------------------------------------------------------------------

// Set your full name here — the banner wordmark and the preloader both derive
// their text from the FIRST name, so there is one place to change it.
const fullName = "Chetan Rathore";

export const site = {
  name: fullName,
  role: "Front-End Web & Mobile Apps Developer",
  location: "Bhopal, IN",
  timezone: "Asia/Kolkata",
  email: "rathorechetan343@gmail.com",

  // The oversized condensed word bleeding off the bottom of the banner.
  // Derived from your first name; set a string here to override it instead.
  wordmark: fullName.split(" ")[0],

  // Hero headline. Each string is its own line.
  // Each string is its own masked line, so each must FIT the column on one
  // line or it wraps and you get an extra one. Line 1 is the role, line 2 the
  // value — what the role delivers. Availability lives in the statement and
  // footer, never here: the biggest type on the page sells, it never asks.
  // Widths are kept close (~499 / ~531px at the top breakpoint) so the block
  // still stacks evenly. Keep any replacement near that width, under ~780px.
  headline: ["Front-end developer.", "Web & Mobile Apps."],

  // Short paragraph under the headline — the "why hire me" line. No filler
  // adjectives: years, stack, and the cities a recruiter filters on. Keep it
  // near ~106 characters so it holds three lines in the narrow column.
  intro:
    "Turning ideas into beautiful, responsive web and mobile experiences using React and React Native. Based in Bhopal.",

  // Image shown inside the sticky phone. Put a file in /public and point here,
  // e.g. "/hero.jpg". Leave empty for the placeholder.
  heroVisual: "/media/chetan-portrait.jpeg",

  // Floating pills layered over the hero visual.
  // These are the recruiter 3-second scan, not a tech list (the intro and the
  // tech grid already cover the stack). Each one answers "why hire me":
  // seniority, breadth, ownership, craft. Pills 1 and 3 are the only two that
  // survive on phones, so they carry the two strongest signals.
  // Keep each one at or under ~16 characters so the pills stay the same
  // compact size as the reference ("React & Next.js" was the longest before).
  heroTags: [
    "Front-End Developer", // years: the first recruiter filter (survives on phone)
    "Mobile Apps", // craft: the Figma -> production story
    "React Developer", // core stack (survives on phone)
    "Open to Work", // availability: she is job-hunting in Hyderabad
  ],

  // Primary action in the header. Drop your PDF at public/cv.pdf, or point
  // href anywhere. Setting download:true adds the download attribute so the
  // browser saves the file instead of opening it in a tab.
  // `download` is the filename the browser saves it as. The PDF itself is
  // generated from these same facts — regenerate it whenever the copy here
  // changes so the site and the CV never disagree.
  cta: {
    label: "Download CV",
    href: "/media/ChetanRathore_CV.pdf",
    download: "",
  },

  // Big statement block below the hero. First person, creative-developer
  // voice — motion and craft up front, performance as the ground note, closing
  // on the job hunt so it matches the banner. Keep near ~160 characters
  // (td-noise's is 163). The `.statement__text` max-width is a `ch` cap that
  // locks this to FOUR lines on every laptop and the big monitor alike, so the
  // length just needs to stay in that ballpark — much shorter and a line goes
  // thin, much longer and it spills to a fifth line.
  statement:
    "Give me a Figma file and a deadline. You get a pixel-perfect, fast front end, on time, in clean components your team can build on. Ready when you are.",

  // About & Experience — a pinned numeral that rolls as each entry takes the
  // view. Step 01 is about me; 02–04 are previous roles.
  // NOTE: the company names, dates and bullet copy below are placeholders —
  // replace them with your real employers, dates and responsibilities.
  process: {
    label: "About me",
    heading: "Who I am and where I've worked",
    intro:
      "From learning to building, turning ideas into reality with React and React Native. Creating modern web and mobile experiences, one project at a time.",
    steps: [
      {
        title: "About me",
        duration: "Front-End Developer",
        items: [
          {
            label: "Who I am",
            body: "B.Tech in Computer Science, front-end developer since 2024. Web in React and Next.js, mobile in React Native — the same person covering both ends of a product.",
          },
          {
            label: "How I work",
            body: "I build straight from the Figma file, ship components the team reuses, and check performance before anything goes live.",
          },
          {
            label: "Right now",
            body: "Building modern web and mobile applications with React and React Native — and actively looking for my next full-time front-end developer opportunity in Bhopal or beyond.",
          },
        ],
      },
      // {
      //   title: "ABC",
      //   duration: "Jan 2026 — Present · Front-End Developer",
      //   items: [
      //     {
      //       label: "Lead",
      //       body: "Own the front end across web and mobile — the component architecture, the UI standards and the release pace — so the team ships fast without breaking quality.",
      //     },
      //     {
      //       label: "Build",
      //       body: "ChessCurve, a live chess-coaching platform: three portals (coach, student, admin) with real-time boards, video, chat, homework and Stockfish analysis — every screen built in Next.js from Figma.",
      //     },
      //     {
      //       label: "Performance",
      //       body: "Built for speed — Stockfish 18 running in the browser, board moves synced live over Socket.IO, and screens that stay smooth with video and chat open.",
      //     },
      //   ],
      // },
      {
        title: "SM CloudMyle LLP",
        duration: "Jul 2026 — Nov 2026 · Front-End Developer",
        items: [
          {
            label: "Built",
            body: "Delivered customer-facing web apps in React and Next.js — whole pages and new features, owned from design handoff to release.",
          },
          {
            label: "Components",
            body: "Built the shared component library the team worked from — one set of buttons, forms and layouts, so every page looked and behaved the same.",
          },
          {
            label: "Quality",
            body: "Owned the front end from first commit to release — fast loads, layouts that held at every screen size, and problems caught before clients ever saw them.",
          },
        ],
      },
      // {
      //   title: "ABC",
      //   duration: "Sep 2020 — May 2022 · Front-End Developer",
      //   items: [
      //     {
      //       label: "Built",
      //       body: "Turned Figma designs into clean, responsive websites and web apps in React and JavaScript, shipped to production for client businesses on fixed deadlines.",
      //     },
      //     {
      //       label: "WordPress",
      //       body: "Built custom WordPress themes and Bootstrap layouts — including the ActivPower IRx online store — that the content team could run and update on their own, no developer needed for a new page.",
      //     },
      //     {
      //       label: "Growth",
      //       body: "Joined as a fresher and within months was trusted with whole pages unsupervised — from first tickets to owning features end to end.",
      //     },
      //   ],
      // },
    ],
  },

  // Tech grid. `icon` is the filename slug of a real logo in /public/icons/
  // (monochrome brand SVGs), rendered as a 3D sticker tile in components/Brands.jsx.
  // 12 tiles = 6x2. Row 1 is the core front-end language/framework stack a
  // recruiter screens for, row 2 is styling/CMS/design/workflow + AI tools.
  // FRONT-END ONLY — every tile must survive an interview question.
  brandsLabel: "Tech I work with",
  brands: [
    // Row 1 — the core front-end stack a recruiter screens for first.
    { name: "HTML", icon: "html" },
    { name: "CSS", icon: "css" },
    { name: "JavaScript", icon: "javascript" },
    { name: "React", icon: "react" },
    { name: "Tailwind", icon: "tailwind" },
    { name: "Bootstrap", icon: "bootstrap" },
    // Row 2 — design, version control, CMS, then the AI-assisted workflow.
    { name: "Redux", icon: "redux" },
    { name: "Git", icon: "git" },
    { name: "Next.js", icon: "nextjs" },
    { name: "React Native", icon: "react-native" },
    { name: "Claude", icon: "claude" },
    { name: "MCP", icon: "mcp" },
  ],

  // ---------------------------------------------------------------------------
  // Projects. ChessCurve and ActivPower IRx are real (the CV's Key Projects in
  // cv/cv-data.mjs). Fitness Tracking App and E-commerce Storefront are DEMO
  // placeholders with invented stats — the owner is replacing them with real
  // personal projects by ~late Nov 2026 (live URL + public repo + real stats).
  // Add each real one to the CV too when it lands.
  // ---------------------------------------------------------------------------
  // The sticky phone swaps its media as each one scrolls in.
  // Clicking the phone, the cover or "View project" opens the preview modal
  // (components/ProjectModal.jsx): `gallery` screens + a "Visit live site"
  // button for http(s) `href`s. `categories` is the stack you used.
  work: [
    {
      title: "Pulse Vista",
      year: "2026",
      // Shown ONLY in the preview modal (the card keeps `description`), so
      // opening a project adds detail instead of repeating the card. Facts
      // mirror cv/cv-data.mjs Key Projects — keep the two in step.
      highlights: [
        "Modern admin dashboard with revenue, orders, customers and conversion metrics.",
        "Interactive revenue analytics with Year, Month and Week filters.",
        "Visual traffic source analytics with an interactive-style donut chart.",
        "Recent orders table displaying customer, product, amount and payment status.",
        "Monthly goals tracker for sales, new users and customer reviews."
      ],
      description:
        "A modern business analytics dashboard designed to simplify performance tracking. It provides an overview of revenue, orders, customer growth and conversion rates, along with revenue charts, traffic source breakdowns, recent orders and monthly goal progress. The dashboard features a clean UI with responsive layouts and organized data visualization.",
      // 3x captures of the local coach app at iPhone size (390x844 → 1170x2532
      // webp, 2026-10-22), with an iPhone status bar baked in: a real puzzle
      // submission review (hw 390 "Double Check", replay at the last move;
      // scrollbar painted out) and the Board Editor on a dark spotlight.
      image: "/media/pulse1.jpeg",
      // Screens shown in the preview modal (phone-shaped, ~0.46 ratio). First
      // one should match `image`. Add more real screens here as you get them.
      gallery: [
        {
          src: "/media/pulse1.jpeg",
          label: "Dashboard Overview",
          statusBar: true,
        },
        {
          src: "/media/pulse2.jpeg",
          label: "Analytics",
          statusBar: true,
        },
      ],
      href: "https://pulse-dashboard-ui-zeta.vercel.app/",
      tint: "#ededed",
      stats: [
        { value: "Analytics", label: "Business insights" },
        { value: "Visual", label: "Data representation" },
        { value: "Responsive", label: "Multi-device UI" },
        { value: "Interactive", label: "Dashboard experience" },
      ],
      categories: ["HTML", "CSS", "JavaScript"],
    },
    {
      title: "ShopWave",
      year: "2026",
      description:
        "A modern e-commerce storefront designed to provide a smooth online shopping experience. Users can explore products, browse categories, view product details and manage their shopping cart through a clean and responsive interface. Built with reusable UI components and a focus on simple navigation and user-friendly interactions.",
      image: "/media/shopwave2.jpeg",
      // Screens shown in the preview modal (phone-shaped, ~0.46 ratio). First
      // one should match `image`. Add more real screens here as you get them.
      gallery: [
        {
          src: "/media/shopwave2.jpeg",
          label: "Shopping Overview",
          statusBar: true,
        },
        {
          src: "/media/shopwave1.jpeg",
          label: "Items",
          statusBar: true,
        },
      ],
      href: "https://shop-wave-ecom.vercel.app/",
      tint: "#e6e6e6",
      stats: [
        { value: "Dynamic", label: "Product browsing" },
        { value: "Smart", label: "Category filtering" },
        { value: "Interactive", label: "Shopping cart" },
        { value: "Responsive", label: "Storefront UI" },
      ],
      categories: ["React", "JavaScript ES6", "Tailwind"],
    },
    {
      title: "Expense Tracker App",
      year: "2026",
      description:
        "A modern expense tracking mobile application built to help users manage their daily finances efficiently. Users can add and delete expenses, organize transactions by categories, track total spending and visualize their financial activity through interactive charts. Features include dark and light themes, persistent local storage and a clean, user-friendly interface.",
      image: "/media/expense1.jpeg",
      gallery: [
        {
          src: "/media/expense1.jpeg",
          label: "Expense Overview",
          statusBar: true,
        },
        {
          src: "/media/expense2.jpeg",
          label: "Summary",
          statusBar: true,
        },
      ],
      href: "https://expo.dev/accounts/chetan1705/projects/ExpenseTracker/builds/20bf6076-2ed5-4d06-803c-d0902c56442b",
      tint: "#ededed",
      stats: [
        { value: "8+", label: "Expense categories" },
        { value: "Real-time", label: "Expense tracking" },
        { value: "Visual", label: "Spending analytics" },
        { value: "2", label: "Theme modes" },
      ],
      categories: ["React Native", "Expo", "JavaScript"],
    },
    
    // {
    //   title: "XYZ",
    //   // Built at ZAPS Group (Sep 2022 – May 2024).
    //   year: "2024",
    //   highlights: [
    //     "Storefront, product pages and checkout, rebuilt mobile-first.",
    //     "Every cart, pricing and subscription flow kept working.",
    //     "Shipped twice: IRx and its sister brand, Canis. 14 pages.",
    //   ],
    //   description:
    //     "An online supplements store on WordPress. I rebuilt the storefront, product pages and checkout from static designs into the live theme — mobile-first, pixel-perfect, with every cart and subscription flow still working. Shipped for IRx and its sister brand, Canis.",
    //   // Cinematic capture of the live home hero at iPhone size (390x844 @3x →
    //   // 1170x2532 webp, 2026-10-22): iPhone status bar on top (so the device
    //   // notch clears the header), hero stretched to full screen, intro
    //   // paragraph + shipping bar hidden, darker grade.
    //   image: "/media/cinematic.webp",
    //   gallery: [
    //     {
    //       src: "/media/cinematic.webp",
    //       label: "Home",
    //       statusBar: true,
    //     },
    //     // Same cinematic treatment on /shop/human/ (status bar, darker banner,
    //     // shop section on a dark spotlight).
    //     {
    //       src: "/media/gallery/cinematic.webp",
    //       label: "Shop · Human products",
    //       statusBar: true,
    //     },
    //   ],
    //   href: "",
    //   tint: "#ededed",
    //   // Facts only: page count is from the site build; checkout was rebuilt from
    //   // static designs into the live theme (see description). "8 Products" was
    //   // dropped 2026-10-23 — the client's catalogue size is not his work.
    //   stats: [
    //     { value: "Live", label: "Online store" },
    //     { value: "14", label: "Pages built" },
    //     { value: "Checkout", label: "Rebuilt" },
    //     { value: "2", label: "Brand sites" },
    //   ],
    //   categories: ["WordPress", "Bootstrap", "JavaScript"],
    // },
  ],

  // Footer "Get in touch" blurb — the last thing a recruiter reads before the
  // email link. Must agree with the hero: same role (front-end), same
  // availability. Same length as the original so the column wraps the same.
  footerLead:
    "Need a front-end developer in Bhopal or beyond? You've seen the work. Let's connect and make something great.",
  socials: [
    { label: "Email", href: "mailto:rathorechetan343@gmail.com" },
    { label: "GitHub", href: "https://github.com/chetan8966" },
    {
      label: "LinkedIn",
      href: "https://www.linkedin.com/in/chetan-rathore-697065253/",
    },
    // WhatsApp removed 2026-10-21 (no number supplied). To add it back:
    // { label: "WhatsApp", href: "https://wa.me/91XXXXXXXXXX" } — international
    // format, no + or spaces.
  ],

  nav: [
    { label: "Work", href: "#work" },
    { label: "About", href: "#about" },
    { label: "Contact", href: "#contact" },
  ],
};
