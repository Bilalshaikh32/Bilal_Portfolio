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
        { src: 'assets/nexora-storefront.webp', alt: 'NEXORA TECH demo storefront in Chromium', caption: 'Running React storefront with demo products.' },
        { src: 'assets/nexora-cart.webp', alt: 'NEXORA TECH cart with two demo products', caption: 'Demo cart with two items, quantity controls and the order summary.' }
      ],
      status: 'Personal frontend project · Public source'
    },
    {
      id: 'eventsphere', number: '02', title: 'EventSphere', descriptor: 'EVENT MANAGEMENT PLATFORM',
      summary: 'A multi-role event and expo management application with dashboards for different participants, event administration and booth workflows.',
      category: 'Full Stack', featured: true, tags: ['React', 'Express.js', 'MongoDB', 'Redux Toolkit'],
      contribution: 'I worked on React dashboards and connected them to REST APIs for the event-management project.',
      challenge: 'Events involve administrators, organizers, exhibitors and attendees, each needing different permissions and information in one place.',
      implementation: 'The supplied project has a React frontend and Express/MongoDB backend. Its source includes role-based dashboards, event routes and models, interactive booth floor planning, session scheduling and analytics components.',
      technical: 'A shared login leads to role-specific areas. Data is organized across API routes, controllers and Mongoose models. FloorPlanView supports a visual booth layout, while analytics components present summary charts.',
      evidence: 'Reviewed the uploaded eventsphere-complete-v4.zip: frontend/pages and components, backend routes/models/controllers, package files and setup README. This is source-level evidence, not a confirmed public live deployment.',
      limitations: 'Repository is private. Screenshots and an independently verified hosted demo are not available yet. This portfolio does not claim tested production uptime or usage statistics.',
      flow: ['React role-specific UI', 'Express API and authorization', 'MongoDB models and records'],
      facts: ['Role-aware dashboards (admin / organizer / exhibitor / attendee)', 'Booth floor planning and management', 'Event sessions, analytics and attendee flows'],
      repository: null, repositoryText: 'Private repository', status: 'Academic full-stack project · Private code', art: 'event'
    },
    {
      id: 'dispatchguard', number: '03', title: 'DispatchGuard QA', descriptor: 'BROWSER, API AND DATA TESTING', category: 'QA', featured: true,
      summary: 'An AI-assisted QA case study that found a stock discrepancy after a cancellation and verified the fix.',
      tags: ['Playwright', 'TypeScript', 'REST API', 'SQLite'],
      challenge: 'A cancellation returned HTTP 200 even though inventory stayed at five units instead of returning to eight.',
      contributionLabel: 'How this sample was built',
      contribution: 'This is an AI-assisted portfolio project with synthetic warehouse data, not a client deployment or a claim of solo authorship.',
      implementation: 'The defect report records steps, expected and actual results, screenshots, and a SQL cross-check. The fix returns inventory in the same transaction as cancellation.',
      technical: 'The same suite was run before and after the fix. The failing candidate had 16 passes and 5 failures. The corrected build passed all 21 checks.',
      evidence: 'The screenshot is from a test run. The linked GitHub Actions run contains the automated release checks.',
      limitations: 'Chromium checks covered desktop and narrow viewports. This does not represent real-device, production, or cross-browser testing.',
      flow: ['Reproduce the stock mismatch', 'Compare browser, API and SQL evidence', 'Retest the original scenario after the fix'],
      facts: ['Reproducible defect report', '21 release checks passed after the fix', 'Synthetic data and clear test limits'],
      repository: 'https://github.com/Bilalshaikh32/dispatchguard-qa', repositoryText: 'View QA project',
      evidenceLink: { href: 'https://github.com/Bilalshaikh32/dispatchguard-qa/actions/runs/49617246068', label: 'Verified release checks' },
      screenshots: [
        { src: 'assets/dispatchguard-desktop.webp', alt: 'DispatchGuard warehouse reservation interface from a Chromium QA run', caption: 'Browser test capture from the synthetic warehouse app.' }
      ],
      status: 'AI-assisted QA project · Public source'
    },
    {
      id: 'leadflow', number: '04', title: 'LeadFlow AI', descriptor: 'BUSINESS WORKFLOW AUTOMATION',
      summary: 'A local-first Python dashboard that connects business discovery, website auditing, personalized outreach drafts and Excel reporting.',
      category: 'Automation', featured: false, tags: ['Python', 'Streamlit', 'Playwright', 'APIs'],
      contributionLabel: 'Project scope',
      contribution: 'This case study presents a workflow from my portfolio. The public repository documents the approach without exposing the full local implementation or business records.',
      challenge: 'Prospecting requires repeatedly researching businesses, checking websites, preparing outreach messages and organizing information for follow-up.',
      implementation: 'The uploaded code organizes search providers, site inspection, screenshot capture, AI-assisted draft creation and Excel export into separate modules managed from a Streamlit interface.',
      technical: 'The pipeline records progress in checkpoints so interrupted sessions can resume. External business-search and AI APIs require user-provided keys. The workflow prepares drafts but does not send messages.',
      evidence: 'The reviewed source includes the Streamlit entry point, workflow modules, setup documentation and tests. The public GitHub link is an overview; it may not expose this full local implementation.',
      limitations: 'Requires external provider credentials and Playwright setup. Screenshots of the running dashboard have not yet been provided. Do not mistake illustrative cover art for UI evidence.',
      flow: ['Lead search providers', 'Audit, screenshot & AI draft', 'Excel export and checkpoint'],
      facts: ['Business search with pluggable API providers', 'Website audits and visual evidence collection', 'AI-generated outreach drafts and spreadsheet exports'],
      repository: 'https://github.com/Bilalshaikh32/LeadFlowAI', repositoryText: 'Project repository overview', status: 'Personal automation project · Local-first', art: 'leadflow'
    },
    {
      id: 'vaccination', number: '05', title: 'Vaccination Booking', descriptor: 'APPOINTMENT MANAGEMENT',
      summary: 'An academic PHP web project exploring registration, sign-in, vaccination appointments and administration.',
      category: 'Full Stack', featured: false, tags: ['PHP', 'HTML', 'CSS', 'Web Forms'],
      contributionLabel: 'Project scope',
      contribution: 'This academic sample demonstrates PHP booking forms and a database-backed workflow. It does not represent a service used by patients.',
      challenge: 'A booking system needs a straightforward path from registration through appointment requests while keeping administrative tasks separate.',
      implementation: 'The public project structure includes registration, login, booking and admin-related pages. The work demonstrates form-oriented server-side PHP development.',
      technical: 'The application follows a page-based PHP workflow rather than a separate JavaScript SPA/API architecture. Specific security controls, database schema and deployment status require further inspection.',
      evidence: 'Public GitHub repository supplied by the author; portfolio details stay within the previously checked file/page structure and do not claim a successful end-to-end production test.',
      limitations: 'No confirmed hosted demo or real app screenshots. Authentication security and full runtime behavior have not been independently audited.',
      flow: ['Account and login pages', 'Appointment booking forms', 'Administrative pages'],
      facts: ['Registration and login pages', 'Vaccination appointment booking', 'Admin-related management pages'],
      repository: 'https://github.com/Bilalshaikh32/Vaccination_Booking_System', repositoryText: 'View GitHub source', status: 'Academic project · Public repository', art: 'vaccination'
    },
    {
      id: 'earthscape', number: '06', title: 'EarthScape', descriptor: 'CLIMATE DATA PROJECT',
      summary: 'An academic project exploring climate and environmental information through a digital application concept.',
      category: 'Data', featured: false, tags: ['Climate', 'Data', 'Academic Project'],
      contributionLabel: 'My role',
      contribution: 'I coordinated the Aptech team by sharing the project brief and inviting feedback. The walkthrough represents the team’s work.',
      challenge: 'Climate information often needs a clear interface before people can understand or compare environmental data.',
      implementation: 'A project walkthrough was provided. The uploaded Earth scape.zip contains a video but no code, so detailed claims about the implementation stack are deliberately left unconfirmed.',
      technical: 'The creator’s resume references a web application and authentication/data storage, but the supplied archive alone does not independently confirm the runtime stack or application behavior.',
      evidence: 'Earth scape.zip includes Earth scape.mp4. This is an author-provided walkthrough, not a code archive or independently tested deployment.',
      limitations: 'Source, full stack and live features need confirmation. A public code link and running-app captures are not available.',
      flow: ['Environmental data focus', 'App walkthrough supplied', 'Source verification pending'],
      facts: ['Climate and environmental information focus', 'Author-provided walkthrough video', 'Technical claims pending source review'],
      repository: null, repositoryText: 'Private repository', status: 'Academic project · Walkthrough only', art: 'earthscape'
    }
  ]
};
