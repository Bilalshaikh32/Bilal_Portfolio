/* Portfolio content. Case studies distinguish personal contributions and verified evidence.
 * Some project covers are illustrations; they are never real application screenshots.
 * No private source, API credentials or fabricated live links are included. */
window.PORTFOLIO_DATA = {
  skills: [
    { name: 'Core web stack', icon: 'code', note: 'My primary full-stack toolkit', skills: ['HTML5', 'CSS3', 'JavaScript', 'React', 'Node.js', 'Express.js', 'MongoDB', 'REST APIs', 'Git & GitHub'] },
    { name: 'Project-based experience', icon: 'server', note: 'Technologies used in learning and development projects', skills: ['Python', 'PHP', 'C# / .NET', 'SQL Server', 'MySQL', 'Streamlit', 'Playwright', 'Postman', 'JWT Authentication'] },
    { name: 'UI, design & integrations', icon: 'palette', note: 'From wireframes to connected interfaces', skills: ['Figma', 'UI/UX Fundamentals', 'API Integration', 'Responsive Design', 'Tailwind CSS', 'Bootstrap', 'Wireframing', 'Prototyping'] }
  ],
  additionalSkills: ['TypeScript', 'Angular', 'AngularJS', 'jQuery', 'Laravel', 'AWS', 'Microsoft Azure', 'Cloudflare', 'Firebase', 'R Programming', 'Hadoop', 'HDFS', 'Apache', 'SSMS'],
  services: [
    { number: '01', title: 'Full Stack Web Apps', icon: 'layers', description: 'Responsive applications that connect clean frontend interfaces with APIs, authentication and data.' },
    { number: '02', title: 'Frontend Development', icon: 'code', description: 'Responsive pages and thoughtful React or HTML/CSS/JavaScript interfaces.' },
    { number: '03', title: 'Backend & API Integration', icon: 'server', description: 'REST endpoints, database-connected features and third-party API workflows.' },
    { number: '04', title: 'UI/UX & Figma', icon: 'palette', description: 'Wireframes, interface concepts and designs with a clear focus on usability.' }
  ],
  projects: [
    {
      id: 'nexora', number: '01', title: 'NEXORA TECH', descriptor: 'REACT STOREFRONT', category: 'Web', featured: true,
      summary: 'A responsive React storefront with a saved cart and wishlist, inventory limits, and a demo checkout.',
      tags: ['React', 'JavaScript', 'Context API', 'localStorage'],
      challenge: 'People should be able to browse products, come back to their selections, and understand why an order cannot proceed.',
      contribution: 'I built the storefront and used React Context and localStorage to keep cart and wishlist selections between visits. I worked on cart totals and quantity limits.',
      implementation: 'The store brings product browsing, cart updates, and checkout validation together in one interface.',
      technical: 'The AI-assisted checkout patch makes keyboard focus land on the first invalid field. The regression was checked at desktop and narrow Chromium viewport sizes.',
      evidence: "The screenshots show the live local app. Homepage editorial images are credited real photographs. Fictional catalog items use disclosed studio illustrations; no real purchases occur.",
      limitations: 'Demo checkout only. No payment processing, production order fulfilment, or accessibility certification.',
      flow: ['Browse demo products', 'Save cart and wishlist state', 'Validate a demo checkout'],
      facts: ['Cart and wishlist persist between visits', 'Stock limits and checkout validation', 'Keyboard focus retested at two widths'],
      repository: 'https://github.com/Bilalshaikh32/NEXORA-TECH', repositoryText: 'View storefront source',
      evidenceLink: { href: 'https://github.com/Bilalshaikh32/NEXORA-TECH/pull/1', label: 'Checkout fix and test notes' },
      visualDesign: {"note": "An electronics storefront with the original teal and charcoal composition, a custom circuit-path mark, optional emerald dark mode, and a photo that gently zooms on focus or hover. The still version remains available with reduced motion.", "credits": [{"href": "https://unsplash.com/photos/black-wireless-headphones-on-black-surface-xR4JHzr69Og", "label": "Jason Leung / Unsplash"}, {"href": "https://commons.wikimedia.org/wiki/File:Music_production_on_couch.jpg", "label": "SplitShire / CC0"}]},
      screenshots: [
        {"src": "assets/nexora-identity-1.webp", "alt": "NEXORA TECH storefront with a black headphone photograph", "caption": "Running storefront with a credited editorial photograph, not a catalog listing.", "width": 1440, "height": 900},
        {"src": "assets/nexora-emerald-desktop.webp", "alt": "NEXORA TECH emerald dark-mode storefront on desktop", "caption": "Emerald dark mode on the running desktop storefront.", "width": 1440, "height": 900},
        {"src": "assets/nexora-emerald-mobile.webp", "alt": "NEXORA TECH emerald dark-mode storefront on a phone-width screen", "caption": "The same emerald storefront at a 390-pixel viewport.", "width": 390, "height": 844},
        {"src": "assets/nexora-identity-2.webp", "alt": "NEXORA TECH demo cart with two products", "caption": "Demo cart with two fictional catalog items and quantity controls.", "width": 1440, "height": 900},
        {"src": "assets/nexora-identity-3.webp", "alt": "NEXORA TECH storefront at a narrow viewport", "caption": "The same running storefront at a 390-pixel viewport.", "width": 390, "height": 844},
        {"src": "assets/nexora-identity-4.webp", "alt": "NEXORA TECH studio editorial section", "caption": "A photographed music-production setup in the storefront editorial section.", "width": 1280, "height": 574}
      ],
      status: 'Personal frontend project · Public source'
    },
    {
      id: 'earthscape', number: '02', title: 'EarthScape', descriptor: 'CLIMATE DATA DASHBOARD',
      summary: 'Explore eight Pakistani cities without signing in. Compare historical temperature and rainfall, check forecast conditions, and export the evidence.',
      category: 'Data', featured: true, tags: ['Python', 'Flask', 'MongoDB', 'Data Visualization'],
      contributionLabel: 'My role',
      contribution: 'I led our Aptech team and later flagged an unusually cold Gilgit reading in the demo. I suggested checking whether it came from a high-altitude model grid cell. The original app was a team project; the public demo and QA polish were AI-assisted.',
      challenge: 'Comparisons can mislead when coverage differs or a grid estimate is mistaken for a city observation. The interface separates missing data from zero and makes source limits visible.',
      implementation: 'Compare cities on matching dates, inspect seasonal patterns in the rolling outlier lab, and download reports. The guest workspace also links to a separate forecast.',
      technical: 'The team app uses Flask, Jinja and MongoDB. Guest pages keep ERA5 historical model estimates separate from fictional samples and private uploads.',
      evidence: "The screenshots show the tested atlas with a NASA satellite photograph and the separate historical ERA5 model series. The historical comparison explains the difference between a nearby grid estimate and a city-station reading.",
      limitations: "Historical values are modeled estimates, not station observations. Forecast guidance is not an official warning. Admin and source are private. The walkthrough and screenshots show the guest workspace; the live demo is linked separately.",
      flow: ['Open the guest workspace', 'Compare cities on matching dates', 'Check coverage and export the evidence'],
      facts: ['Eight-city historical comparison', 'Missing data stays distinct from zero', 'Public forecast, reports and source CSV'],
      repository: null, repositoryText: 'Private repository',
      walkthrough: 'assets/earthscape-walkthrough.mp4',
      demoLink: { href: 'https://earthscape-demo.onrender.com/guest/', label: 'Try Live Demo' },
      evidenceLink: { href: 'https://earthscape-demo.onrender.com/guest/compare/pakistan?city_a=Karachi&city_b=Gilgit', label: 'See the Gilgit data case' },
      visualDesign: {"note": "A light climate atlas with an indigo compass mark and an original NASA satellite plate. The temperature chart uses an actual monthly data sequence with Play/Pause and a keyboard month slider.", "credits": [{"href": "https://modis.gsfc.nasa.gov/gallery/individual.php?db_date=2018-10-16", "label": "NASA GSFC / Terra MODIS"}]},
      screenshots: [
        {"src": "assets/earthscape-identity-1.webp", "alt": "EarthScape light and indigo climate atlas with Terra MODIS satellite imagery", "caption": "The running climate atlas. The satellite image and the ERA5 chart are separate sources.", "width": 1440, "height": 1050},
        {"src": "assets/earthscape-identity-2.webp", "alt": "EarthScape monthly ERA5 chart with play and month slider controls", "caption": "Monthly climate playback for Karachi and Lahore, with direct keyboard selection.", "width": 1232, "height": 483},
        {"src": "assets/earthscape-identity-3.webp", "alt": "EarthScape climate atlas on a narrow viewport", "caption": "The same guest atlas at a 390-pixel browser viewport.", "width": 390, "height": 1050}
      ],
      status: 'Academic team project · Public guest demo'
    },
    {
      id: 'eventsphere', number: '03', title: 'EventSphere', descriptor: 'EVENT MANAGEMENT PLATFORM',
      summary: 'A multi-role event and expo management application with dashboards for different participants, event administration and booth workflows.',
      category: 'Full Stack', featured: true, tags: ['React', 'Express.js', 'MongoDB', 'Redux Toolkit'],
      contribution: 'I worked on React dashboards and connected them to REST APIs for the event-management project.',
      challenge: 'Events involve administrators, organizers, exhibitors and attendees, each needing different permissions and information in one place.',
      implementation: 'The supplied project has a React frontend and Express/MongoDB backend. Its source includes role-based dashboards, event routes and models, interactive booth floor planning, session scheduling and analytics components.',
      technical: 'A shared login leads to role-specific areas. Data is organized across API routes, controllers and Mongoose models. FloorPlanView supports a visual booth layout, while analytics components present summary charts.',
      evidence: "The event programme and details were captured from a local production build with React, Express, MongoDB and fictional listings. The credited photographs illustrate event formats, not the fictional events.",
      limitations: 'The source repository is private. Screenshots are from a local demo, not a hosted service or real event operations.',
      flow: ['React role-specific UI', 'Express API and authorization', 'MongoDB models and records'],
      facts: ['Role-aware dashboards (admin / organizer / exhibitor / attendee)', 'Booth floor planning and management', 'Event sessions, analytics and attendee flows'],
      repository: null, repositoryText: 'Private repository', status: 'Academic full-stack project · Private code',
      visualDesign: {"note": "An ochre editorial ticket and a ruled programme replace the generic dashboard landing. The ticket-stub mark and focused poster interactions carry through event discovery and details.", "credits": [{"href": "https://unsplash.com/photos/empty-auditorium-seats-await-an-audience-x02r-2fgddY", "label": "Noppakaow Eiam-suttipanya / Unsplash"}, {"href": "https://unsplash.com/photos/crowd-of-people-in-building-lobby-nOvIa_x_tfo", "label": "Product School / Unsplash"}, {"href": "https://unsplash.com/photos/hands-typing-on-a-laptop-with-code-on-screen-Bn4L8oSTIjc", "label": "Rahul Mishra / Unsplash"}]},
      screenshots: [
        {"src": "assets/eventsphere-identity-1.webp", "alt": "EventSphere cream and ochre editorial event programme with auditorium photography", "caption": "Running event programme with a real credited auditorium photograph and fictional listings.", "width": 1440, "height": 1020},
        {"src": "assets/eventsphere-identity-2.webp", "alt": "EventSphere editorial event detail screen", "caption": "Details for a fictional event in the locally tested app.", "width": 1440, "height": 1020},
        {"src": "assets/eventsphere-identity-3.webp", "alt": "EventSphere event programme at a narrow browser width", "caption": "The same event programme at a 390-pixel browser viewport.", "width": 390, "height": 844}
      ],
    },
    {
      id: 'dispatchguard', number: '04', title: 'DispatchGuard QA', descriptor: 'BROWSER, API AND DATA TESTING', category: 'QA', featured: true,
      summary: 'An AI-assisted QA case study that found a stock discrepancy after a cancellation and verified the fix.',
      tags: ['Playwright', 'TypeScript', 'REST API', 'SQLite'],
      challenge: 'A cancellation returned HTTP 200 even though inventory stayed at five units instead of returning to eight.',
      contributionLabel: 'How this sample was built',
      contribution: 'This is an AI-assisted portfolio project with synthetic warehouse data, not a client deployment or a claim of solo authorship.',
      implementation: 'The defect report records steps, expected and actual results, screenshots, and a SQL cross-check. The fix returns inventory in the same transaction as cancellation.',
      technical: 'The same suite was run before and after the fix. The failing candidate had 16 passes and 5 failures. The corrected build passed all 21 checks.',
      evidence: "The screenshots show a real local run after a synthetic order was packed. All 21 release checks passed again after the interface update.",
      limitations: 'Chromium checks covered desktop and narrow viewports. This does not represent real-device, production, or cross-browser testing.',
      flow: ['Reproduce the stock mismatch', 'Compare browser, API and SQL evidence', 'Retest the original scenario after the fix'],
      facts: ['Reproducible defect report', '21 release checks passed after the fix', 'Synthetic data and clear test limits'],
      repository: 'https://github.com/Bilalshaikh32/dispatchguard-qa', repositoryText: 'View QA project',
      evidenceLink: { href: 'https://github.com/Bilalshaikh32/dispatchguard-qa/actions/runs/49617246068', label: 'Verified release checks' },
      visualDesign: {"note": "Graphite and safety amber distinguish the stock rail, order queue and warehouse reference. The stock meter and changed order row react to actual state transitions, not decorative loops.", "credits": [{"href": "https://commons.wikimedia.org/wiki/File:Warehouse_filled_with_stacked_pallets_showcasing_efficient_space_usage_during_daytime_operations.jpg", "label": "Nenad Stojković / CC BY 2.0"}]},
      screenshots: [
        {"src": "assets/dispatchguard-identity-1.webp", "alt": "DispatchGuard graphite and amber warehouse workbench with order queue and warehouse reference", "caption": "Running local shift desk with a packed synthetic order. Warehouse photograph is illustrative.", "width": 1440, "height": 914},
        {"src": "assets/dispatchguard-identity-2.webp", "alt": "DispatchGuard warehouse desk at a narrow browser width", "caption": "The same workbench and reference on a 390-pixel screen.", "width": 390, "height": 985}
      ],
      status: 'AI-assisted QA project · Public source'
    },
    {
      id: 'leadflow', number: '05', title: 'LeadFlow AI', descriptor: 'BUSINESS WORKFLOW AUTOMATION',
      summary: 'A local-first Python dashboard that connects business discovery, website auditing, personalized outreach drafts and Excel reporting.',
      category: 'Automation', featured: false, tags: ['Python', 'Streamlit', 'Playwright', 'APIs'],
      contributionLabel: 'Project scope',
      contribution: 'This case study presents a workflow from my portfolio. The public repository documents the approach without exposing the full local implementation or business records.',
      challenge: 'Prospecting requires repeatedly researching businesses, checking websites, preparing outreach messages and organizing information for follow-up.',
      implementation: 'The uploaded code organizes search providers, site inspection, screenshot capture, AI-assisted draft creation and Excel export into separate modules managed from a Streamlit interface.',
      technical: 'The pipeline records progress in checkpoints so interrupted sessions can resume. External business-search and AI APIs require user-provided keys. The workflow prepares drafts but does not send messages.',
      evidence: "The capture shows the real offline Streamlit register. Verified filters, record review, empty-state recovery and Excel export with fictional records. No external provider was called.",
      limitations: 'The featured run was an offline demo: no providers, real business records, or outreach. Live discovery and drafting depend on configured providers.',
      flow: ['Lead search providers', 'Audit, screenshot & AI draft', 'Excel export and checkpoint'],
      facts: ['Business search with pluggable API providers', 'Website audits and visual evidence collection', 'AI-generated outreach drafts and spreadsheet exports'],
      repository: 'https://github.com/Bilalshaikh32/LeadFlowAI', repositoryText: 'Project repository overview', status: 'Personal automation project · Local-first',
      visualDesign: {"note": "An audit register on warm paper keeps the table, review notes, and export in sequence. A coral-accented disclosure follows the review workflow and respects reduced-motion settings.", "credits": [{"href": "https://unsplash.com/photos/PtI07qwhQBI", "label": "Kelly Sikkema / Unsplash"}]},
      screenshots: [
        {"src": "assets/leadflow-identity-1.webp", "alt": "LeadFlow AI paper-style audit register with fictional records and a notebook photograph", "caption": "Running Streamlit review register with fictional records and an Excel export.", "width": 1440, "height": 940},
        {"src": "assets/leadflow-identity-2.webp", "alt": "LeadFlow AI audit register at a narrow browser size", "caption": "The same local review flow on a 390-pixel screen.", "width": 390, "height": 844}
      ],
    },
    {
      id: 'vaccination', number: '06', title: 'Vaccination Booking', descriptor: 'APPOINTMENT MANAGEMENT',
      summary: 'An academic PHP web project exploring registration, sign-in, vaccination appointments and administration.',
      category: 'Full Stack', featured: false, tags: ['PHP', 'HTML', 'CSS', 'Web Forms'],
      contributionLabel: 'Project scope',
      contribution: 'This academic sample demonstrates PHP booking forms and a database-backed workflow. It does not represent a service used by patients.',
      challenge: 'A booking system needs a straightforward path from registration through appointment requests while keeping administrative tasks separate.',
      implementation: 'The public project structure includes registration, login, booking and admin-related pages. The work demonstrates form-oriented server-side PHP development.',
      technical: 'The application uses PHP server-rendered pages and a MySQL-compatible database. The member dashboard reads saved appointments for the signed-in account.',
      evidence: "The captures are from a real local PHP/MariaDB run. Registration, booking persistence, account separation, keyboard flow and reduced motion were checked using fictional data.",
      limitations: 'Academic demo with no live patient data, clinical workflow, or publicly hosted appointment service. Legacy admin pages were outside this update.',
      flow: ['Account and login pages', 'Appointment booking forms', 'Administrative pages'],
      facts: ['Registration and login pages', 'Vaccination appointment booking', 'Admin-related management pages'],
      repository: 'https://github.com/Bilalshaikh32/Vaccination_Booking_System', repositoryText: 'View GitHub source', status: 'Academic project · Public repository',
      visualDesign: {"note": "The service offers a light default and an optional solid plum theme without gradients. It uses numbered prompts, a date-led request ledger, and a custom calendar mark. Motion signals the active field step or a saved request without distracting from the form.", "credits": [{"href": "https://www.pexels.com/photo/person-writing-on-white-paper-4865537/", "label": "cottonbro studio / Pexels"}]},
      screenshots: [
        {"src": "assets/vaccination-identity-1.webp", "alt": "Vaccination Booking civic-service registration form with a real desk photograph", "caption": "Registration in the running PHP demo. The credited desk photo is illustrative.", "width": 1440, "height": 1032},
        {"src": "assets/vaccination-identity-2.webp", "alt": "Vaccination Booking signed-in request history led by appointment dates", "caption": "Member workspace with three fictional saved requests.", "width": 1440, "height": 960},
        {"src": "assets/vaccination-solid-plum-desktop.webp", "alt": "Vaccination Booking signed-in dashboard in the solid plum theme (desktop)", "caption": "Gradient-free plum theme on the running appointment dashboard with fictional requests (desktop).", "width": 1440, "height": 960},
        {"src": "assets/vaccination-solid-plum-mobile.webp", "alt": "Vaccination Booking signed-in dashboard in the solid plum theme (mobile)", "caption": "Gradient-free plum theme on the running appointment dashboard with fictional requests (mobile).", "width": 390, "height": 1201},
        {"src": "assets/vaccination-identity-3.webp", "alt": "Vaccination Booking numbered request form at a narrow viewport", "caption": "The same request form at a 390-pixel browser viewport.", "width": 390, "height": 1671}
      ],
    }
  ]
};
