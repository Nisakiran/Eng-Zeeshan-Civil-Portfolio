// All content comes from the uploaded portfolio PDF.
const files = import.meta.glob('./assets/images/*.jpg', { eager: true, import: 'default' })
export const img = (name) => files[`./assets/images/${name}.jpg`]

export const person = {
  name: 'Engr. M. Zeeshan Shoukat',
  title: 'Civil Engineer',
  focus: ['Site Supervision', 'QC / QA', 'Quantity Surveying', 'BOQ'],
  location: 'Lahore, Pakistan',
  email: 'engineerzeeshanshoukat@gmail.com',
  phone: '+92 315 1613737',
  phone2: '+92 333 6324860',
  whatsapp: '923151613737',
}

export const nav = [
  ['about', 'About'], ['education', 'Education'], ['skills', 'Skills'], ['experience', 'Experience'],
  ['projects', 'Projects'], ['gallery', 'Gallery'], ['scope', 'Scope'], ['company', 'Company'], ['contact', 'Contact'],
]

export const profile = [
  'Motivated, detail-oriented Civil Engineer (BSc Civil Engineering, UET Lahore) with hands-on experience across residential, commercial, institutional, hospital, renovation and infrastructure projects.',
  'Skilled in site supervision, QC/QA, quantity surveying, BOQ and BBS preparation, material management and contractor coordination, from foundation to finishing.',
]
export const highlights = ['BSc Civil Engineering, UET Lahore', 'Site supervision', 'QC/QA', 'Quantity surveying', 'BOQ and BBS preparation', 'Material management', 'Contractor coordination']
export const stats = [
  { value: 'PKR 3.5 Cr', label: 'Gulberg III, Lahore residence, delivered independently in 4 months' },
  { value: 'PKR 50M+', label: 'Combined value of projects contributed to' },
]

export const education = [
  { years: 'Ongoing', title: "Master's in Construction Management", place: '' },
  { years: '2021–2025', title: 'BSc Civil Engineering', place: 'University of Engineering and Technology (UET), Lahore' },
  { years: '2019–2021', title: 'Intermediate (Pre-Engineering)', place: 'Punjab College, Dunyapur' },
  { years: '2017–2019', title: 'Matriculation (Science)', place: 'DPS Dunyapur' },
]
export const certifications = [
  { year: '2025', title: 'Open Door Russian Scholarship Diploma', icon: 'award' },
  { year: '2026', title: 'Captain, All Pakistan Inter-University Tape Ball Championship', icon: 'trophy' },
  { year: '2025', title: 'UOL Olympiad Lahore Brand Ambassador, winning team captain', icon: 'trophy' },
]

export const skills = [
  { icon: 'monitor', title: 'Software', items: ['AutoCAD', 'Civil 3D', 'ETABS', 'Autodesk Revit', 'Microsoft Excel'] },
  { icon: 'hardhat', title: 'Site Engineering', items: ['Site supervision', 'QC / QA', 'Quantity surveying', 'BOQ', 'Tender documentation', 'BBS', 'Material management', 'Cost monitoring', 'Structural drawing reading'] },
  { icon: 'users', title: 'Professional', items: ['Project coordination', 'Technical report writing', 'Leadership', 'Communication', 'Teamwork', 'Problem solving', 'Time management'] },
  { icon: 'pen', title: 'Design', items: ['Graphic design', 'UI/UX design'] },
]

export const experience = [
  { when: '2026 – Present', title: 'DHA Phase 7 Residence, Lahore', badge: 'Ongoing', text: 'Ongoing residential project: interior spaces, facade and terraces shown in the Lahore works pages.' },
  { when: '2026', title: 'Gulberg III Residence, Lahore', badge: 'Delivered independently', text: 'PKR 3.5 Crore residence delivered independently in 4 months, grey structure to finishing: supervision, QC, materials, BOQ, BBS and budget.' },
  { when: 'Nov 2025 – Jun 2026', title: 'Site Engineer · Ch. Shoukat Ali Construction', badge: 'Employment', text: 'QC/QA, quantity surveying, BOQ, BBS, contractor coordination and verification of work against drawings.' },
  { when: 'Jun – Aug 2025', title: 'Internships · NESPAK and EPDC', badge: 'Internship', text: 'Surveying and quantity estimation at NESPAK; transportation and structural engineering, BOQ and planning at EPDC.' },
]

export const categories = ['All', 'Institutional', 'Sports', 'Healthcare & Judicial', 'Heritage & Religious', 'Water Infrastructure']
export const firmProjects = [
  { n: 1, name: 'Nawab Sadiq Khan Museum', place: 'Bahawalpur', cat: 'Heritage & Religious', image: 'museum' },
  { n: 2, name: 'Main Auditorium, Cholistan University', place: 'Bahawalpur', cat: 'Institutional', image: 'cholistan' },
  { n: 3, name: 'Girls Hostel, Cholistan University', place: 'Bahawalpur', cat: 'Institutional', image: 'cholistan' },
  { n: 4, name: 'Qila Kehna Qasim Bagh Main Gate', place: 'Renovation', cat: 'Heritage & Religious', image: 'qila-kehna' },
  { n: 5, name: 'Al Muzaffar Mosque', place: 'Multan', cat: 'Heritage & Religious', image: 'mosque' },
  { n: 6, name: 'IUB Cricket Stadium, Baghdad Campus', place: 'Bahawalpur', cat: 'Sports' },
  { n: 7, name: 'MCC Cricket Ground', place: 'Multan · Renovation', cat: 'Sports' },
  { n: 8, name: 'Civil Hospital', place: 'Bahawalpur · Renovation', cat: 'Healthcare & Judicial' },
  { n: 9, name: 'Heart & Surgery Unit', place: 'Mailsi · Construction', cat: 'Healthcare & Judicial' },
  { n: 10, name: 'Judicial Bars, Judges Houses & Courts', place: 'Hasilpur & Yazman Mandi · Construction', cat: 'Healthcare & Judicial' },
  { n: 11, name: 'Storage Tanks, Cholistan University', place: 'Bahawalpur · 3 septic water tanks, 1 lakh gal.', cat: 'Water Infrastructure' },
  { n: 12, name: 'Storage Tank, IUB Bahawalnagar Campus', place: '1 septic water tank · 1 lakh gallon storage', cat: 'Water Infrastructure' },
]

export const showcases = [
  {
    id: 'stair', title: 'Gulberg III Stair Lobby', place: 'Plot 67-B2, Lahore',
    text: 'Feature wall and stair railing drawings issued by MAWA Design & Consultancy for the residence I delivered independently.',
    specsTitle: 'Finishes',
    specs: ['Travertine sheet / tile cladding', 'Marble cladding strips', 'Stair railing with MDF sheet in approved texture paint', 'SS strip and marble cladding'],
    credit: 'Drawings: MAWA Design & Consultancy', layout: 'masonry',
    images: [
      { src: 'stair-drawing-1', caption: 'Feature wall and stair railing drawings', contain: true },
      { src: 'stair-lobby-render', caption: 'Stair lobby reference' },
      { src: 'stair-railing-detail', caption: 'Stair railing detail' },
      { src: 'stair-material-sample', caption: 'Travertine and marble finish samples' },
      { src: 'stair-drawing-2', caption: 'Reference sheet: railing, stair and material samples', contain: true },
    ],
  },
  {
    id: 'ceiling', title: 'Hall Ceiling with Skylights', place: '67-B2 Gulberg, Lahore',
    text: 'Reference: oval skylight with ornamental plaster moldings, followed by the working plan.',
    specsTitle: 'Working plan', specs: ['47\'-1" hall', 'Two glass skylights', 'Three molding details', '26 blade lights', '24 COB lights'],
    credit: 'Drawings: MAWA Design & Consultancy', layout: 'feature', cols: 2,
    images: [
      { src: 'skylight-working-plan', caption: 'Working plan: hall, skylights, moldings and lighting', contain: true },
      { src: 'skylight-oval', caption: 'Reference: oval skylight with ornamental plaster moldings' },
      { src: 'skylight-reference-sheet', caption: 'Reference sheet', contain: true },
    ],
  },
  {
    id: 'interiors', title: 'DHA Phase 7 Interiors', place: 'DHA Phase 7, Lahore · Ongoing',
    text: 'Ongoing residential project in DHA Phase 7, Lahore: lobby, drawing room, lounge and master bedroom renders used as the finishing reference.',
    credit: 'Design and renders © WH Design Studio.', layout: 'masonry',
    images: [
      { src: 'dha-lobby', caption: 'Lobby' }, { src: 'dha-drawing-room', caption: 'Drawing room' },
      { src: 'dha-lounge', caption: 'Lounge' }, { src: 'dha-master-bedroom', caption: 'Master bedroom' },
    ],
  },
  {
    id: 'exterior', title: 'DHA Residence: Exterior & Terraces', place: 'DHA, Lahore · Ongoing',
    text: 'Ongoing residential project, DHA Lahore: stone and timber-clad facade, gate and landscaped frontage.',
    credit: 'Terrace renders © WH Design Studio.', layout: 'feature', cols: 3,
    images: [
      { src: 'dha-facade', caption: 'Stone and timber-clad facade, gate and landscaped frontage' },
      { src: 'dha-terrace-wall-1', caption: 'Terrace wall 1' }, { src: 'dha-terrace-wall-2', caption: 'Terrace wall 2' }, { src: 'dha-small-terrace', caption: 'Small terrace' },
    ],
  },
]

export const scope = [
  { icon: 'landmark', title: 'Institutional', text: 'Main auditorium and girls hostel at UVAS Bahawalpur: supervision, quality inspection, finishing and progress monitoring. Three water tanks of 100,000 gallons each.' },
  { icon: 'trophy', title: 'Sports', text: 'IUB Cricket Stadium, Bahawalpur and MCC Ground, Multan: civil execution, site measurements, material usage and contractor coordination.' },
  { icon: 'stethoscope', title: 'Healthcare & Judicial', text: "Cardiac surgery renovation at Queen Victoria Hospital, Bahawalpur, and judges' courts renovation in Bahawalnagar and Hasilpur: quantities verified, quality checked." },
  { icon: 'calc', title: 'Design & Estimating', text: 'Residential, commercial (ETABS) and hospital designs; BOQs, BBS and cost estimates in Excel; final-year hydraulic jump study for Chashma Barrage.' },
]

export const company = {
  name: 'Ch. Shoukat Ali Construction',
  text: 'Ch. Shoukat Ali Construction is a Punjab-based contracting firm registered with the Pakistan Engineering Council (PEC) in Category C3. It has been in operation for 32 years, delivering institutional, healthcare, heritage, sports and judicial civil works in Bahawalpur, Multan and surrounding areas.',
  stats: [['32', 'Years in operation'], ['C3', 'PEC contractor category'], ['12', 'Featured projects']],
}
