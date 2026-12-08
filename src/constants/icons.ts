import {
  ArrowLeft,
  Bell,
  Building2,
  Camera,
  Check,
  ChevronDown,
  Compass,
  FileCheck2,
  FilePlus2,
  FileText,
  Home,
  Languages,
  Megaphone,
  PhoneCall,
  QrCode,
  ShieldCheck,
  TriangleAlert,
  User,
  X,
} from 'lucide-react-native';

export const SambayanIcons = {
  // Floating Bottom Navigation Dock (6 Primary Tabs)
  navHome: Home,
  navServices: FileText,
  navExplore: Compass,
  navAnnouncements: Megaphone,
  navReports: TriangleAlert,
  navProfile: User,

  // Directory & Facility Markers
  directoryBuilding: Building2,

  // Bento Card Leading Badges
  idCamera: Camera,
  requestDocument: FilePlus2,
  documentVerified: FileCheck2,
  civicAdvisory: Megaphone,
  reportHazard: TriangleAlert,
  emergencyHotline: PhoneCall,
  residentSeal: ShieldCheck,

  // Unlabeled Utility Controls
  back: ArrowLeft,
  check: Check,
  chevronDown: ChevronDown,
  notifications: Bell,
  language: Languages,
  qrPass: QrCode,
  close: X,
} as const;
