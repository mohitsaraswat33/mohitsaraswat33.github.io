/* =====================================================================
   THIS IS THE ONLY FILE YOU NEED TO EDIT FOR NORMAL UPDATES.

   - Text that starts with "TODO" is unfinished. It shows in the preview on
     your computer and is hidden on the live website.
   - To add a job, project or certificate, copy one { ... } block.
   - Keep the quotes "..." and the commas.
   ===================================================================== */
const SITE = {
  name: "Mohit Saraswat",
  role: "Urban policy and street design",
  intro: "I am a first-year master’s student in Urban Policy and Governance at TISS Mumbai. I turn maps and data into clear, practical ideas for better cities. I am looking for an internship in urban planning or ESG.",
  location: "Mumbai",

  photo: "files/mohit-saraswat.jpg",                      // To change it, replace this file.
  resume: "resume.pdf",           // To update it, replace resume.pdf in this folder.
  email: "mohitds.sarswat@gmail.com",
  links: [
    { label: "LinkedIn", url: "https://www.linkedin.com/in/mohit-saraswat-5792751a7" },
  ],

  about: [
    "I am studying for an M.Sc. in Urban Policy and Governance at the Tata Institute of Social Sciences (TISS), Mumbai. Before that I completed a B.Tech in Information Technology.",
    "In my most recent project I redesigned a Mumbai junction using the IRC:103-2022 guidelines. On plan, the longest unprotected crossing drops from 30 m to 13 m.",
    "I am interested in ESG because my projects deal with the same questions: air quality, public safety and how fairly a city serves its people.",
  ],

  strengths: {
    title: "What I bring to the table",
    heading: "An engineer’s mindset for city problems",
    intro: "Engineering taught me to break a big problem into parts, measure it, test a solution and improve it. Urban planning taught me to ask who the solution is for. I bring both: ideas that are backed by data and designed around people.",
    items: [
      { title: "I measure before I suggest", text: "At Shivaji Chowk, I measured six crossings before drawing anything. My concept then cut the longest unprotected crossing from 30 m to 13 m on plan." },
      { title: "I see the city as a system", text: "Roads, air, land use and people affect each other. I combined crowding, slum area, industrial land and air station data across 24 wards to show where Mumbai should look first." },
      { title: "I test my own answers", text: "I checked my ward ranking with 10,000 variations. The top ward stayed in the top six in 87% of them." },
      { title: "I connect technical and policy teams", text: "With a B.Tech in IT and a master’s in urban policy under way, I can work with data, read regulations and explain both in plain language." },
      { title: "I make ideas easy to see", text: "I turn analysis into maps, 3D visuals and short reports that help people decide." },
    ],
    closing: "The same approach fits ESG work: collect reliable data, measure the impact on people and the environment, and report it honestly.",
  },

  // Newest first.
  projects: [
    {
      title: "Safer Shivaji Chowk",
      when: "Dec 2026",
      summary: "An independent desk study that redesigns a Mumbai junction for people on foot. I chose the junction from the Mumbai Road Safety Report 2020.",
      role: "Measured six crossings in QGIS, then proposed refuge islands, raised crossings and bulb-outs using IRC:103-2022. Designed one 2.5 m refuge island in detail, with a step-free path, warning tiles, posts and a stop line. Prepared the AutoCAD plans and Blender graphics with AI support.",
      result: "On plan, the longest unprotected crossing falls from 30 m to 13 m, and about 2,090 sq m of road goes to footpaths and islands. Presented as a two-page A3 concept design.",
      skills: ["Street design", "IRC guidelines", "QGIS", "AutoCAD", "Blender"],
      // Each scene is one stop in the 3D animation.
      scenes: [
        { view: "today", title: "Today: 30 m with nowhere safe to stop", text: "The red lines are the six crossings I measured. The longest is 30 m of open traffic without a safe stop." },
        { view: "island", title: "A safe place to wait", text: "A 2.5 m refuge island splits one long crossing into two walks of about 10 m, with a step-free path and warning tiles." },
        { view: "proposed", title: "Proposed: 13 m at most", text: "Orange shows about 2,090 sq m of road given to footpaths and islands. Every measured crossing gets shorter." },
      ],
      images: [
        { src: "files/shivaji-chowk-before.jpg", alt: "3D aerial view of the junction today, with wide open road and no marked crossings", caption: "Today" },
        { src: "files/shivaji-chowk-after.jpg", alt: "The same view with new crossings, refuge islands and wider footpaths in orange", caption: "Proposed, with new footpaths and islands in orange" },
      ],
      note: "Concept only, not for construction. Traffic, trees, windows and some building heights in the 3D scene are illustrative. No site visit or traffic counts yet. Road edges traced from Esri World Imagery; building outlines © OpenStreetMap contributors.",
      links: [{ label: "View the full design (PDF, 2 pages)", url: "files/safer-shivaji-chowk.pdf" }],
    },
    {
      title: "Can Mumbai’s Air Monitors See Its Waste Smoke?",
      when: "Dec 2026",
      summary: "An independent GIS study of whether Mumbai’s air stations are placed where waste is likely to be burned.",
      role: "Mapped likely waste burning and 25 air stations across 24 wards in QGIS and Python, with AI support. Wrote a five-page report.",
      result: "Found 10 wards, home to about 43 lakh people, without a working station. The report sets out actions for three priority wards.",
      skills: ["Spatial analysis", "QGIS", "Python", "Report writing"],
      scenes: [
        { view: "burning", title: "Where is waste burning likely?", text: "Taller, brighter wards score higher on crowding, slum area and industrial land. Kurla scores highest, at 61 out of 100." },
        { view: "stations", title: "Where are the monitors?", text: "The blue beams are the 25 working air stations. Ten wards, home to about 43 lakh people in 2011, have none." },
        { view: "priority", title: "Where should the city look first?", text: "Now height combines both: burning is likely and stations are far. G/N ward (Dharavi, Dadar, Mahim) comes first, at 54." },
      ],
      images: [
        { src: "files/mumbai-burning-map.jpg", alt: "Map of Mumbai wards by likely waste burning. Ward L, Kurla, scores highest at 61", caption: "Where waste burning is likely" },
        { src: "files/mumbai-priority-map.jpg", alt: "Map of Mumbai wards by priority score, with working air stations. Ward G/N scores highest at 54", caption: "Where burning is likely and stations are far" },
      ],
      note: "Desk study. It estimates where burning is likely; no fires were observed. Sources: DataMeet, Census 2011 (BMC), OpenStreetMap contributors, CPCB and OpenAQ.",
      links: [{ label: "Read the report (PDF, 5 pages)", url: "files/mumbai-waste-smoke-report.pdf" }],
    },
    {
      title: "Urban heat and infrastructure fieldwork",
      when: "Nov 2026",
      summary: "TISS group fieldwork on urban heat and infrastructure in the MIDC industrial zones of Pimpri Chinchwad.",
      role: "Worked with the group through 10 days of fieldwork.",
      result: "Met the Mayor and presented the group’s MIDC infrastructure report to the Municipal Commissioner.",
      skills: ["Fieldwork", "Teamwork", "Presenting"],
      links: [],
    },
  ],

  // Newest first.
  experience: [
    {
      title: "UPSC Civil Services Examination preparation",
      place: "Career break",
      when: "2023 to 2026",
      points: ["Studied Indian polity, governance, economy, geography, environment and current affairs for three years."],
    },
    {
      title: "Full Stack Development Intern",
      place: "REGex Software Services",
      when: "Jan 2021 to Mar 2021",
      points: ["Built full-stack web applications using Python and the Django framework."],
    },
  ],

  skills: [
    { group: "Road safety and design", items: ["Street design", "Urban planning", "IRC guidelines", "Graphic communication", "Layout design"] },
    { group: "Data analysis", items: ["Data cleaning and processing", "Exploratory analysis", "Spatial analysis", "Maps and diagrams"] },
    { group: "Policy and governance", items: ["Policy and regulatory research", "Legislation", "Indian polity", "Analytical and report writing"] },
    { group: "Tools", items: ["QGIS", "AutoCAD (basic 2D plans)", "Word, Excel and PowerPoint", "Canva"] },
    { group: "Programming", items: ["Python", "C and C++", "Data structures and algorithms"] },
    { group: "Additional skills", items: ["Video editing", "English, Hindi and Marathi"] },
  ],

  education: [
    { title: "M.Sc. in Urban Policy and Governance", place: "Tata Institute of Social Sciences (TISS), Mumbai", when: "Jul 2026 to present" },
    { title: "B.Tech in Information Technology", place: "Government College of Engineering, Aurangabad", when: "2018 to 2022" },
  ],
  certifications: [
    { title: "Oracle Cloud Infrastructure 2025 Certified Data Science Professional", place: "Oracle" },
    { title: "Oracle Cloud Infrastructure 2025 Certified Generative AI Professional", place: "Oracle" },
    { title: "Python for Everybody", place: "University of Michigan, via Coursera" },
    { title: "HRM Strategy Execution", place: "IIM Ahmedabad, via SWAYAM" },
  ],
};
