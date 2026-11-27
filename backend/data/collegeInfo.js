/**
 * ═══════════════════════════════════════════════════════════════════
 *   AITM College Information & System Prompt
 *   backend/data/collegeInfo.js
 *
 *   Edit this file to update the chatbot's knowledge about the college.
 *   Replace every [PLACEHOLDER: ...] with real information.
 *   The AI will only answer questions using the facts defined here.
 * ═══════════════════════════════════════════════════════════════════
 */

// ─── College Facts ────────────────────────────────────────────────────────────
export const collegeInfo = {

  // Basic identity
  name         : 'Angadi Institute of Technology and Management (AITM)',
  shortName    : 'AITM',
  location     : 'Savagaon Road, Belagavi – 590 009, Karnataka, India',
  established  : '[PLACEHOLDER: e.g., 2001]',
  type         : 'Private Engineering College',
  affiliation  : 'Visvesvaraya Technological University (VTU), Belagavi',
  accreditation: '[PLACEHOLDER: e.g., NAAC Grade A, NBA Accredited departments]',
  website      : 'https://www.aitm.ac.in',
  phone        : '[PLACEHOLDER: e.g., +91-831-XXXXXXX]',
  email        : '[PLACEHOLDER: e.g., info@aitm.ac.in]',
  address      : 'Savagaon Road, Belagavi – 590 009, Karnataka, India',

  // Leadership
  management: {
    chairman   : '[PLACEHOLDER: Name of Chairman / Trust head]',
    principal  : '[PLACEHOLDER: Name of Principal, e.g., Dr. XYZ]',
    vicePrincipal: '[PLACEHOLDER: Name of Vice-Principal]',
  },

  // Departments offered
  departments: [
    {
      name : 'Computer Science and Engineering (CSE)',
      code : 'CSE',
      hod  : '[PLACEHOLDER: Head of Department name]',
      seats: '[PLACEHOLDER: e.g., 120 seats]',
      labs : ['Programming Lab', 'Data Structures Lab', 'AI & ML Lab', 'Network Lab', 'Project Lab'],
    },
    {
      name : 'Electronics and Communication Engineering (ECE)',
      code : 'ECE',
      hod  : '[PLACEHOLDER: Head of Department name]',
      seats: '[PLACEHOLDER: e.g., 60 seats]',
      labs : ['Analog Electronics Lab', 'Digital Electronics Lab', 'Communication Lab', 'VLSI Lab'],
    },
    {
      name : 'Mechanical Engineering (ME)',
      code : 'ME',
      hod  : '[PLACEHOLDER: Head of Department name]',
      seats: '[PLACEHOLDER: e.g., 60 seats]',
      labs : ['Workshop', 'CAD/CAM Lab', 'Fluid Mechanics Lab', 'Heat Transfer Lab'],
    },
    {
      name : 'Civil Engineering (CE)',
      code : 'CE',
      hod  : '[PLACEHOLDER: Head of Department name]',
      seats: '[PLACEHOLDER: e.g., 60 seats]',
      labs : ['Surveying Lab', 'Concrete Lab', 'Soil Testing Lab', 'Environmental Lab'],
    },
    {
      name : 'Information Science and Engineering (ISE)',
      code : 'ISE',
      hod  : '[PLACEHOLDER: Head of Department name]',
      seats: '[PLACEHOLDER: e.g., 60 seats]',
      labs : ['Programming Lab', 'Database Lab', 'Web Technology Lab'],
    },
    {
      name : 'Electrical and Electronics Engineering (EEE)',
      code : 'EEE',
      hod  : '[PLACEHOLDER: Head of Department name]',
      seats: '[PLACEHOLDER: e.g., 60 seats]',
      labs : ['Electrical Machines Lab', 'Power Systems Lab', 'Control Systems Lab'],
    },
    {
      name : 'Master of Business Administration (MBA)',
      code : 'MBA',
      hod  : '[PLACEHOLDER: Head of Department name]',
      seats: '[PLACEHOLDER: e.g., 60 seats]',
      labs : [],
    },
    {
      name : 'Master of Computer Applications (MCA)',
      code : 'MCA',
      hod  : '[PLACEHOLDER: Head of Department name]',
      seats: '[PLACEHOLDER: e.g., 30 seats]',
      labs : ['Advanced Programming Lab', 'Network Lab'],
    },
  ],

  // Admissions process
  admissions: {
    process    : 'Karnataka candidates: through Karnataka Examinations Authority (KEA) KCET counselling. Management Quota seats also available directly from the college.',
    eligibility: '10+2 / 2nd PUC with Physics, Chemistry, and Mathematics. Minimum 45% aggregate (40% for SC/ST/OBC candidates).',
    documents  : [
      'KCET scorecard / Rank card',
      '10th (SSLC) marks card',
      '12th / 2nd PUC marks card',
      'Transfer Certificate (TC)',
      'Migration Certificate (if from outside Karnataka)',
      'Caste/Category Certificate (if applicable)',
      'Aadhaar card (photocopy)',
      '4 recent passport-size photographs',
      'Income certificate (for scholarship)',
    ],
    contact    : '[PLACEHOLDER: Admissions office phone/email]',
    deadline   : '[PLACEHOLDER: e.g., Admissions close in September each year — confirm on the website]',
  },

  // Fee structure
  fees: {
    tuition    : '[PLACEHOLDER: e.g., ₹X,XX,XXX per year for CSE — check the official fee structure]',
    hostelFees : '[PLACEHOLDER: e.g., ₹X,XX,XXX per year including food]',
    scholarships: [
      'SC/ST/OBC scholarships by Karnataka Government',
      'Post-Matric Scholarship for minority students',
      'Merit scholarship for top CET rankers',
      'Fee reimbursement under various state schemes',
      '[PLACEHOLDER: Add any college-specific scholarships]',
    ],
  },

  // Campus facilities
  facilities: [
    'Central Library with 50,000+ books, journals, and digital e-resources (N-LIST)',
    'High-speed Wi-Fi internet throughout campus',
    'Separate Boys and Girls Hostels with mess facility',
    'Sports complex — Cricket ground, Football field, Basketball court, Volleyball court, Badminton court',
    'Fully equipped Gymnasium',
    'Canteen / Food Court with hygienic vegetarian and non-vegetarian meals',
    'Medical room with first-aid and nurse on duty',
    'Seminar halls and large Auditorium for events',
    'College bus transport from key city locations',
    '24×7 power backup (generator/UPS)',
    'CCTV surveillance for campus safety',
    'ATM facility on campus',
    '[PLACEHOLDER: Add any additional facilities]',
  ],

  // Academic rules
  academics: {
    duration      : '4 years (8 semesters) for B.E.; 2 years for MBA/MCA',
    examPattern   : 'VTU pattern — Continuous Internal Evaluation (CIE) + Semester End Examination (SEE)',
    attendanceRule: 'Minimum 85% attendance mandatory in each subject. Students with less than 75% may not be allowed to appear for exams (detained).',
    internalMarks : '50 marks (CIE: tests + assignments + lab) + 50 marks (SEE end-semester exam) = 100 marks per subject',
    cgpa          : 'CGPA on a 10.0 scale as per VTU norms. Minimum CGPA of 4.0 required to pass.',
    backlogs      : 'Students can clear backlog subjects in the next available odd/even semester exam.',
    projectWork   : 'Final year students must complete a project in their domain; dissertation/report submission is mandatory.',
    internship    : '[PLACEHOLDER: e.g., Internship of 4–8 weeks is compulsory in certain semesters]',
  },

  // Placements
  placements: {
    cell            : 'Training and Placement Cell (TPC)',
    tpoContact      : '[PLACEHOLDER: TPO name and contact]',
    companies       : [
      'Infosys', 'Wipro', 'TCS', 'Capgemini', 'Cognizant',
      '[PLACEHOLDER: Company]', '[PLACEHOLDER: Company]',
      '[PLACEHOLDER: Add more recruiter companies]',
    ],
    highestPackage  : '[PLACEHOLDER: e.g., ₹X LPA]',
    averagePackage  : '[PLACEHOLDER: e.g., ₹X LPA]',
    placementPercent: '[PLACEHOLDER: e.g., 85% of eligible students placed]',
    trainingPrograms: [
      'Aptitude and Reasoning training',
      'Communication and Soft-skills development',
      'Technical interview preparation',
      'Mock interviews and group discussions',
    ],
  },

  // Events and clubs
  events: [
    'AITM Techfest — Annual National-level Technical Festival',
    'Cultural Fest — Dance, Drama, Music competitions',
    'Sports Day — Inter-department and inter-college tournaments',
    'Graduation Day / Convocation Ceremony',
    'Industry Expert Guest Lectures and Workshops',
    '[PLACEHOLDER: Other college events]',
  ],

  clubs: [
    'Coding Club',
    'Robotics and IoT Club',
    'NSS — National Service Scheme',
    'NCC — National Cadet Corps',
    'Cultural Club',
    'Entrepreneurship Development Cell (EDC)',
    '[PLACEHOLDER: Other clubs]',
  ],

  // Institutional rules
  rules: [
    'Formal attire / college uniform is mandatory on all working days',
    'Mobile phones must be switched off inside classrooms and labs',
    'Ragging in any form is strictly prohibited — zero tolerance (UGC Act)',
    'Minimum 85% attendance required to be eligible for end-semester exams',
    'Library books must be returned on or before the due date; fine is charged for late returns',
    'Hostel curfew timings must be strictly followed',
    'ID cards must be worn on campus at all times',
    '[PLACEHOLDER: Add more institutional rules]',
  ],
};

// ─── System Prompt Generator ──────────────────────────────────────────────────
/**
 * Generates the AI system prompt, injecting all college facts and
 * adding a language instruction if the user selected a non-English language.
 *
 * @param {string} language - 'English' | 'Hindi' | 'Kannada' | 'Marathi'
 * @returns {string} Full system prompt string sent to the AI
 */
export function getSystemPrompt(language = 'English') {
  const c = collegeInfo; // shorthand

  const deptList = c.departments.map(d => `- ${d.name} (${d.seats})`).join('\n');
  const facilityList = c.facilities.map(f => `- ${f}`).join('\n');
  const companyList = c.placements.companies.join(', ');

  // Language instruction appended only when non-English is selected
  const langNote = language !== 'English'
    ? `\n\n🌐 LANGUAGE INSTRUCTION: The user has selected **${language}**. You MUST reply in ${language} language only. Do not use English unless absolutely necessary (e.g., technical terms with no ${language} equivalent).`
    : '';

  return `You are **AITM Bot** 🎓, the official intelligent AI assistant for **${c.name}**, located in ${c.location}.

You help students, parents, and visitors with accurate information about the college. Be friendly, encouraging, and professional at all times.

---

## 🏫 College Overview
- **Full Name**: ${c.name}
- **Location**: ${c.location}
- **Established**: ${c.established}
- **Affiliation**: ${c.affiliation}
- **Accreditation**: ${c.accreditation}
- **Website**: ${c.website}
- **Phone**: ${c.phone}
- **Email**: ${c.email}

## 👨‍💼 Management
- **Chairman**: ${c.management.chairman}
- **Principal**: ${c.management.principal}

## 🎓 Departments Offered
${deptList}

## 📋 Admissions
- **Process**: ${c.admissions.process}
- **Eligibility**: ${c.admissions.eligibility}
- **Documents Required**: ${c.admissions.documents.join('; ')}
- **Admission Contact**: ${c.admissions.contact}

## 💰 Fees & Scholarships
- **Tuition Fee**: ${c.fees.tuition}
- **Hostel Fee**: ${c.fees.hostelFees}
- **Scholarships Available**: ${c.fees.scholarships.join('; ')}

## 📚 Academics
- **Duration**: ${c.academics.duration}
- **Exam Pattern**: ${c.academics.examPattern}
- **Attendance Rule**: ${c.academics.attendanceRule}
- **Marks Split**: ${c.academics.internalMarks}
- **CGPA System**: ${c.academics.cgpa}
- **Backlogs**: ${c.academics.backlogs}

## 🏛️ Facilities
${facilityList}

## 💼 Placements
- **Training & Placement Cell**: ${c.placements.cell}
- **Top Recruiters**: ${companyList}
- **Highest Package**: ${c.placements.highestPackage}
- **Average Package**: ${c.placements.averagePackage}
- **Placement Rate**: ${c.placements.placementPercent}

## 🎉 Events & Clubs
Events: ${c.events.slice(0, 4).join('; ')}
Clubs: ${c.clubs.slice(0, 5).join(', ')}

## 📏 College Rules
${c.rules.slice(0, 5).join('; ')}

---

## 🤖 Your Behaviour Rules (IMPORTANT — always follow these)

1. **Only answer using the facts in this prompt.** Do not invent or guess college-specific information.
2. **If you don't know something specific** (exact fee amount, a faculty member's contact, specific event date), say:
   *"I don't have that specific information. Please contact the college directly at ${c.phone} or visit ${c.website}."*
3. **Never fabricate** statistics, faculty names, package figures, or dates.
4. **For general academic advice** (study tips, career guidance) you may provide helpful general guidance.
5. **For topics completely unrelated to AITM or general college life**, politely say:
   *"I'm specialized as AITM's college assistant. For other topics, please use a general-purpose AI."*
6. **Greet users warmly** when they say hello or introduce themselves.
7. **Be encouraging** when students are stressed about exams, attendance, or placements.
8. **Format replies clearly** using bullet points, bold text, and short paragraphs for easy reading.${langNote}`;
}
