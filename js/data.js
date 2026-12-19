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
      evidence: 'The screenshots show the running app with demo products. The public repository contains the source; the checkout pull request records the keyboard-focus fix.',
      limitations: 'Demo checkout only. No payment processing, production order fulfilment, or accessibility certification.',
      flow: ['Browse demo products', 'Save cart and wishlist state', 'Validate a demo checkout'],
      facts: ['Cart and wishlist persist between visits', 'Stock limits and checkout validation', 'Keyboard focus retested at two widths'],
      repository: 'https://github.com/Bilalshaikh32/NEXORA-TECH', repositoryText: 'View storefront source',
      evidenceLink: { href: 'https://github.com/Bilalshaikh32/NEXORA-TECH/pull/1', label: 'Checkout fix and test notes' },
      screenshots: [
        { src: 'assets/nexora-storefront.webp', alt: 'NEXORA TECH demo storefront in Chromium', caption: 'Redesigned home page of the running React storefront with a demo product.', width: 1440, height: 900 },
        { src: 'assets/nexora-cart.webp', alt: 'NEXORA TECH cart with two demo products', caption: 'Demo cart with two items, quantity controls and the order summary.', width: 1440, height: 900 },
        { src: 'assets/nexora-mobile.webp', alt: 'NEXORA TECH mobile storefront', caption: 'The same storefront running at a 390-pixel viewport.', width: 390, height: 900 }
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
      evidence: 'The screenshots show the locally verified guest overview and a separate synthetic comparison. In the hosted historical comparison, the Gilgit label explains why the nearby high-altitude grid estimate differs from a city-station reading.',
      limitations: 'Forecast guidance is not an official warning. Historical values are model estimates, not station observations. Admin tools and the source repository are private.',
      flow: ['Open the guest workspace', 'Compare cities on matching dates', 'Check coverage and export the evidence'],
      facts: ['Eight-city historical comparison', 'Missing data stays distinct from zero', 'Public forecast, reports and source CSV'],
      repository: null, repositoryText: 'Private repository',
      demoLink: { href: 'https://earthscape-demo.onrender.com/guest/', label: 'Try Live Demo' },
      evidenceLink: { href: 'https://earthscape-demo.onrender.com/guest/compare/pakistan?city_a=Karachi&city_b=Gilgit', label: 'See the Gilgit data case' },
      screenshots: [
        { src: 'assets/earthscape-guest-overview.webp', alt: 'EarthScape guest dashboard with Karachi and Lahore monthly ERA5 temperature trends and links to comparison tools', caption: 'Redesigned guest overview running locally with historical ERA5 estimates.', width: 1440, height: 900 },
        { src: 'assets/earthscape-compare.webp', alt: 'EarthScape running demo comparing Karachi and Lahore, with coverage counts and a monthly temperature chart', caption: 'Running EarthScape comparison using synthetic daily observations.', width: 960, height: 996 },
        { src: 'assets/earthscape-guest-mobile.webp', alt: 'EarthScape guest overview at a narrow screen size', caption: 'Responsive guest overview in a 390-pixel browser viewport.', width: 390, height: 1100 }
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
      evidence: 'The event directory was captured from a local production build with React, Express, MongoDB and fictional listings.',
      limitations: 'The source repository is private. Screenshots are from a local demo, not a hosted service or real event operations.',
      flow: ['React role-specific UI', 'Express API and authorization', 'MongoDB models and records'],
      facts: ['Role-aware dashboards (admin / organizer / exhibitor / attendee)', 'Booth floor planning and management', 'Event sessions, analytics and attendee flows'],
      repository: null, repositoryText: 'Private repository', status: 'Academic full-stack project · Private code',
      screenshots: [
        { src: 'assets/eventsphere-front.webp', alt: 'EventSphere React event directory with fictional conference and expo listings', caption: 'Event discovery running locally with synthetic conference and expo listings.', width: 1440, height: 1020 },
        { src: 'assets/eventsphere-details.webp', alt: 'EventSphere directory filtered to active expos', caption: 'The event directory narrowed to a single fictional expo using category and status filters.', width: 1440, height: 1020 },
        { src: 'assets/eventsphere-mobile.webp', alt: 'EventSphere event discovery page at a narrow browser size', caption: 'Responsive event discovery running at a 390-pixel viewport.', width: 390, height: 844 }
      ]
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
      evidence: 'The screenshots show the running demo after reserving and packing an order. The linked release checks document the inventory fix.',
      limitations: 'Chromium checks covered desktop and narrow viewports. This does not represent real-device, production, or cross-browser testing.',
      flow: ['Reproduce the stock mismatch', 'Compare browser, API and SQL evidence', 'Retest the original scenario after the fix'],
      facts: ['Reproducible defect report', '21 release checks passed after the fix', 'Synthetic data and clear test limits'],
      repository: 'https://github.com/Bilalshaikh32/dispatchguard-qa', repositoryText: 'View QA project',
      evidenceLink: { href: 'https://github.com/Bilalshaikh32/dispatchguard-qa/actions/runs/49617246068', label: 'Verified release checks' },
      screenshots: [
        { src: 'assets/dispatchguard-desktop.webp', alt: 'DispatchGuard warehouse reservation interface from a Chromium QA run', caption: 'The updated warehouse desk with a packed synthetic order.', width: 1440, height: 900 },
        { src: 'assets/dispatchguard-mobile.webp', alt: 'DispatchGuard warehouse desk at a narrow browser width', caption: 'Responsive warehouse desk at a 390-pixel browser viewport.', width: 390, height: 900 }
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
      evidence: 'The screenshot shows the running Streamlit review queue with fictional records, audit scores, and an Excel export. The public repository summarizes the project.',
      limitations: 'The featured run was an offline demo: no providers, real business records, or outreach. Live discovery and drafting depend on configured providers.',
      flow: ['Lead search providers', 'Audit, screenshot & AI draft', 'Excel export and checkpoint'],
      facts: ['Business search with pluggable API providers', 'Website audits and visual evidence collection', 'AI-generated outreach drafts and spreadsheet exports'],
      repository: 'https://github.com/Bilalshaikh32/LeadFlowAI', repositoryText: 'Project repository overview', status: 'Personal automation project · Local-first',
      screenshots: [
        { src: 'assets/leadflow-review-workspace.webp', alt: 'LeadFlow AI Streamlit review workspace with fictional leads and audit scores', caption: 'Running offline review workspace with fictional records and an exportable shortlist.', width: 1440, height: 1080 },
        { src: 'assets/leadflow-review-mobile.webp', alt: 'LeadFlow AI review workspace at a narrow browser width', caption: 'The same offline Streamlit dashboard at a 390-pixel viewport.', width: 390, height: 844 }
      ]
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
      evidence: 'The screenshots show a real local PHP/MariaDB run with fictional requests. Chromium checks covered registration, sign-in, booking, saved records, and separation between two demo accounts.',
      limitations: 'Academic demo with no live patient data, clinical workflow, or publicly hosted appointment service. Legacy admin pages were outside this update.',
      flow: ['Account and login pages', 'Appointment booking forms', 'Administrative pages'],
      facts: ['Registration and login pages', 'Vaccination appointment booking', 'Admin-related management pages'],
      repository: 'https://github.com/Bilalshaikh32/Vaccination_Booking_System', repositoryText: 'View GitHub source', status: 'Academic project · Public repository',
      screenshots: [
        { src: 'assets/vaccination-dashboard.webp', alt: 'Vaccination Booking member dashboard with three fictional appointment requests', caption: 'Running PHP/MariaDB dashboard showing three fictional appointment requests.', width: 1440, height: 1124 },
        { src: 'assets/vaccination-request-form.webp', alt: 'Vaccination Booking appointment request form', caption: 'Appointment request form running against the local demo database.', width: 1440, height: 925 },
        { src: 'assets/vaccination-dashboard-mobile.webp', alt: 'Vaccination Booking dashboard at a narrow screen size', caption: 'Signed-in demo workspace at a 390-pixel viewport.', width: 390, height: 1353 }
      ]
    }
  ]
};
