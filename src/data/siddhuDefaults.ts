import {
  FinancialRecord,
  ImageKey,
  ProjectCategory,
  ProjectRecord,
  ProjectStatus,
  RegistrationCategory,
  RegistrationRecord,
} from '../types/models';
import heroImg from '../assets/images/hero_highway_interchange_1797070645420.jpg';
import proprietorImg from '../assets/images/proprietor_portrait_1797070644538.jpg';
import roadImg from '../assets/images/service_road_construction_1797070645056.jpg';
import canalImg from '../assets/images/service_canal_irrigation_1797070710910.jpg';
import rccImg from '../assets/images/service_rcc_buildings_1797070645809.jpg';
import interlockingImg from '../assets/images/project_interlocking_pavement_1797070733302.jpg';

export const FIRM_INFO = {
  name: 'Siddhu Enterprises',
  disciplineLine: 'Civil · Road · Irrigation',
  enlistmentTitle: 'Class A Government-Registered Contractor',
  proprietor: 'Shri Hemendra Singh',
  proprietorRole: 'Proprietor',
  address: 'Moh. Sultan Nagar, Near MDA Colony, NH-24, Gajraula, Amroha (U.P.) 244235',
  cityRegion: 'Gajraula, Amroha, Uttar Pradesh',
  phone: '9012126789',
  phoneHref: 'tel:+919012126789',
  email: 'siddhuenterprises.gajraula@gmail.com',
  emailHref: 'mailto:siddhuenterprises.gajraula@gmail.com',
  mapsUrl: 'https://www.google.com/maps/search/?api=1&query=Gajraula+Amroha+Uttar+Pradesh',
  heroTagline: 'We Build the Trust',
  heroSubtitle:
    'Quality civil, road, and irrigation works delivered on schedule for government departments and public-sector agencies across Uttar Pradesh.',
  aboutSummary:
    'Siddhu Enterprises is a Class A government-registered contractor based in Gajraula, Amroha. We construct and maintain highways, cement concrete roads and drains, interlocking tile pavements, canal lining and hydraulic irrigation structures, along with reinforced cement concrete civil buildings for the PWD, the Irrigation Department, and public-sector agencies.',
};

export const IMAGE_ASSETS = {
  hero: heroImg,
  proprietor: proprietorImg,
  [ImageKey.ROAD]: roadImg,
  [ImageKey.CANAL]: canalImg,
  [ImageKey.RCC]: rccImg,
  [ImageKey.INTERLOCKING]: interlockingImg,
  [ImageKey.HIGHWAY]: heroImg,
} as const;

export function getProjectImage(key: ImageKey): string {
  return IMAGE_ASSETS[key] ?? IMAGE_ASSETS[ImageKey.ROAD];
}

export const CORE_SERVICES = [
  {
    index: '01',
    title: 'Road Construction & CC Works',
    scope: 'PWD Provincial & Construction Divisions · Rural & Municipal Corridors',
    description:
      'Cement concrete (CC) roads, stormwater drains, interlocking tile pavements, periodic renewal, and special road repairs executed strictly to IRC and UP PWD standards.',
    image: IMAGE_ASSETS[ImageKey.ROAD],
    highlights: ['CC Roads & Side Drains', 'Interlocking Tile Pavements', 'Special Repair & Renewal'],
  },
  {
    index: '02',
    title: 'Canal Lining & Irrigation',
    scope: 'Irrigation & Water Resources Department · Middle Ganga Canal Project',
    description:
      'Main canal earthwork, concrete lining slabs, seepage-control embankments, and hydraulic irrigation structures engineered for long-term water conveyance durability.',
    image: IMAGE_ASSETS[ImageKey.CANAL],
    highlights: ['Main Canal Concrete Lining', 'Hydraulic Regulator Works', 'Embankment Stabilization'],
  },
  {
    index: '03',
    title: 'RCC, Earthwork & Buildings',
    scope: 'UPSCIDCO · Public-Sector Institutions & Co-operative Federations',
    description:
      'Deep foundation excavation, reinforced cement concrete (RCC) structural frames, boundary works, and public institutional building construction.',
    image: IMAGE_ASSETS[ImageKey.RCC],
    highlights: ['RCC Structural Frameworks', 'Bulk Excavation & Grading', 'Public Institutional Buildings'],
  },
];

export const WHY_US_PILLARS = [
  {
    index: '01',
    title: 'Landmark Works',
    body: 'Major canal lining, road renewal, and public-works contracts delivered reliably for Uttar Pradesh government divisions.',
  },
  {
    index: '02',
    title: 'Quality Control',
    body: 'Every site is executed to departmental technical specifications, verified by official completion certificates from client engineers.',
  },
  {
    index: '03',
    title: 'Management & Delivery',
    body: 'Direct proprietor oversight by Shri Hemendra Singh alongside qualified civil engineers and experienced site teams keeps execution on schedule.',
  },
];

export const GOVERNMENT_CLIENTS = [
  {
    name: 'Public Works Department U.P.',
    division: 'Provincial & Construction Divisions, Amroha & Moradabad Zone',
  },
  {
    name: 'Irrigation & Water Resources Dept. U.P.',
    division: 'Middle Ganga Canal Division-4, Amroha & Meerut Zone',
  },
  {
    name: 'UPSCIDCO',
    division: 'Uttar Pradesh Small Industries & Infrastructure Projects, Amroha',
  },
  {
    name: 'U.P. Engineering & Labour Co-operative Federation',
    division: 'District Civil Works, Amroha',
  },
];

export const DEFAULT_PROJECTS: ProjectRecord[] = [
  {
    id: 'proj_upscidco_cc_roads',
    title: 'CC Roads & Drains',
    department: 'UPSCIDCO, Amroha',
    category: ProjectCategory.ROAD_CC,
    location: 'Amroha, Uttar Pradesh',
    valueDisplay: 'Rs. 3.09 Crore total',
    valueLakhs: 309,
    financialYear: 'FY 2014-15 to 2017-18',
    status: ProjectStatus.CERTIFIED,
    description:
      'Multi-year construction of high-grade cement concrete roads and reinforced roadside drainage networks across designated corridors in Amroha district.',
    imageKey: ImageKey.ROAD,
    displayOrder: 1,
  },
  {
    id: 'proj_upelcf_interlocking',
    title: 'CC Roads & Interlocking Tiles',
    department: 'U.P. Engineering & Labour Co-operative Federation, Amroha',
    category: ProjectCategory.ROAD_CC,
    location: 'Amroha, Uttar Pradesh',
    valueDisplay: 'FY 2016-17 to 2018-19',
    valueLakhs: 145,
    financialYear: 'FY 2016-17 to 2018-19',
    status: ProjectStatus.CERTIFIED,
    description:
      'Execution of cement concrete lanes and heavy-duty interlocking concrete tile pavements with precision camber and kerb-stone edging.',
    imageKey: ImageKey.INTERLOCKING,
    displayOrder: 2,
  },
  {
    id: 'proj_mgc_canal_lining',
    title: 'Main Canal & Lining Work',
    department: 'Middle Ganga Canal Division-4, Amroha',
    category: ProjectCategory.CANAL_IRRIGATION,
    location: 'Amroha, Uttar Pradesh',
    valueDisplay: 'Rs. 19.47 Lakh & Rs. 20.86 Lakh',
    valueLakhs: 40.33,
    financialYear: 'FY 2017-18 to 2019-20',
    status: ProjectStatus.CERTIFIED,
    description:
      'Main canal earthwork shaping, concrete lining panels, and allied irrigation water-control structures for the Middle Ganga Canal Project.',
    imageKey: ImageKey.CANAL,
    displayOrder: 3,
  },
  {
    id: 'proj_pwd_mustafapur',
    title: 'Special Repair, Mustafapur',
    department: 'PWD Provincial Division, Amroha',
    category: ProjectCategory.SPECIAL_REPAIR,
    location: 'Mustafapur, Amroha',
    valueDisplay: 'Rs. 22.58 Lakh',
    valueLakhs: 22.58,
    financialYear: 'FY 2018-19',
    status: ProjectStatus.COMPLETED,
    description:
      'Special structural strengthening, carriageway resurfacing, and shoulder restoration carried out to UP PWD Provincial Division specifications.',
    imageKey: ImageKey.HIGHWAY,
    displayOrder: 4,
  },
  {
    id: 'proj_pwd_simbhaula_sathpur',
    title: 'Simbhaula-Sathpur Road Repair',
    department: 'PWD Construction Division, Amroha',
    category: ProjectCategory.SPECIAL_REPAIR,
    location: 'Simbhaula–Sathpur, Amroha',
    valueDisplay: 'Rs. 22.05 Lakh',
    valueLakhs: 22.05,
    financialYear: 'FY 2018-19',
    status: ProjectStatus.COMPLETED,
    description:
      'Bituminous renewal, pothole rehabilitation, and roadside drainage improvement along the Simbhaula–Sathpur rural connectivity link.',
    imageKey: ImageKey.ROAD,
    displayOrder: 5,
  },
  {
    id: 'proj_pwd_sambhal_adampur',
    title: 'Sambhal-Adampur-Sheetalsatna Road Repair',
    department: 'PWD Construction Division, Amroha',
    category: ProjectCategory.SPECIAL_REPAIR,
    location: 'Sambhal–Adampur Corridor',
    valueDisplay: 'Rs. 19.47 Lakh',
    valueLakhs: 19.47,
    financialYear: 'FY 2019-20',
    status: ProjectStatus.COMPLETED,
    description:
      'Scheduled road repair, wearing-course laying, and edge strengthening executed on schedule for PWD Construction Division, Amroha.',
    imageKey: ImageKey.RCC,
    displayOrder: 6,
  },
];

export const DEFAULT_FINANCIALS: FinancialRecord[] = [
  { id: 'fy_2014_15', year: '2014-15', turnoverLakhs: 27, certifiedBy: 'Chartered Accountants', sortOrder: 1 },
  { id: 'fy_2015_16', year: '2015-16', turnoverLakhs: 101, certifiedBy: 'Chartered Accountants', sortOrder: 2 },
  { id: 'fy_2016_17', year: '2016-17', turnoverLakhs: 433, certifiedBy: 'Chartered Accountants', sortOrder: 3 },
  { id: 'fy_2017_18', year: '2017-18', turnoverLakhs: 228, certifiedBy: 'Chartered Accountants', sortOrder: 4 },
  { id: 'fy_2018_19', year: '2018-19', turnoverLakhs: 329, certifiedBy: 'Chartered Accountants', sortOrder: 5 },
  { id: 'fy_2019_20', year: '2019-20', turnoverLakhs: 312, certifiedBy: 'Chartered Accountants', sortOrder: 6 },
];

export const DEFAULT_REGISTRATIONS: RegistrationRecord[] = [
  {
    id: 'reg_pwd_moradabad',
    authority: 'PWD Moradabad Zone',
    statusLabel: 'Class A Registered',
    category: RegistrationCategory.DEPARTMENTAL,
    registrationNo: 'Class A Enlistment',
    sortOrder: 1,
  },
  {
    id: 'reg_irrigation_meerut',
    authority: 'Irrigation Dept. (Ganga), Meerut',
    statusLabel: 'Class A Registered',
    category: RegistrationCategory.DEPARTMENTAL,
    registrationNo: 'Class A Enlistment',
    sortOrder: 2,
  },
  {
    id: 'reg_upsic',
    authority: 'UPSIC',
    statusLabel: 'Registered',
    category: RegistrationCategory.DEPARTMENTAL,
    registrationNo: 'UP Small Industries Corp.',
    sortOrder: 3,
  },
  {
    id: 'reg_gst',
    authority: 'GST',
    statusLabel: 'Registered since 2017',
    category: RegistrationCategory.STATUTORY,
    registrationNo: 'Active GST Compliance',
    sortOrder: 4,
  },
  {
    id: 'reg_epf',
    authority: 'EPF',
    statusLabel: 'Registered',
    category: RegistrationCategory.STATUTORY,
    registrationNo: 'Employees Provident Fund',
    sortOrder: 5,
  },
  {
    id: 'reg_labour',
    authority: 'Labour Department',
    statusLabel: 'Registered',
    category: RegistrationCategory.STATUTORY,
    registrationNo: 'U.P. Labour Compliance',
    sortOrder: 6,
  },
];
