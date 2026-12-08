/**
 * Canonical domain enums, status codes, category identifiers, and minimal
 * structural contracts derived from the Approved App Organization Plan.
 */

export const DOCUMENT_REQUEST_STATUSES = [
  'pending',
  'under_review',
  'approved',
  'ready_for_release',
  'released',
  'rejected',
] as const;

export type DocumentRequestStatus = (typeof DOCUMENT_REQUEST_STATUSES)[number];

export const DOCUMENT_REQUEST_STATUS_LABELS: Record<DocumentRequestStatus, string> = {
  pending: 'Pending',
  under_review: 'Under Review',
  approved: 'Approved',
  ready_for_release: 'Ready for Release',
  released: 'Released',
  rejected: 'Rejected',
};

export const REPORT_STATUSES = [
  'submitted',
  'under_review',
  'in_progress',
  'resolved',
  'rejected_closed',
] as const;

export type ReportStatus = (typeof REPORT_STATUSES)[number];

export const REPORT_STATUS_LABELS: Record<ReportStatus, string> = {
  submitted: 'Submitted',
  under_review: 'Under Review',
  in_progress: 'In Progress',
  resolved: 'Resolved',
  rejected_closed: 'Rejected / Closed',
};

export const REPORT_CONCERN_CATEGORIES = [
  'damaged_roads',
  'broken_streetlights',
  'improper_garbage_disposal',
  'drainage_issues',
  'other',
] as const;

export type ReportConcernCategory = (typeof REPORT_CONCERN_CATEGORIES)[number];

export const REPORT_CONCERN_CATEGORY_LABELS: Record<ReportConcernCategory, string> = {
  damaged_roads: 'Damaged Roads',
  broken_streetlights: 'Broken Streetlights',
  improper_garbage_disposal: 'Improper Garbage Disposal',
  drainage_issues: 'Drainage Issues',
  other: 'Other Non-Emergency Concerns',
};

export const ANNOUNCEMENT_CATEGORIES = [
  'general',
  'events_activities',
  'public_advisories',
  'health_sanitation',
  'programs_assistance',
  'community_projects',
] as const;

export type AnnouncementCategory = (typeof ANNOUNCEMENT_CATEGORIES)[number];

export const ANNOUNCEMENT_CATEGORY_LABELS: Record<AnnouncementCategory, string> = {
  general: 'General Announcements',
  events_activities: 'Events and Activities',
  public_advisories: 'Public Advisories',
  health_sanitation: 'Health and Sanitation',
  programs_assistance: 'Programs and Assistance',
  community_projects: 'Community Projects and Updates',
};

export const ANNOUNCEMENT_PRIORITIES = ['normal', 'important', 'urgent'] as const;

export type AnnouncementPriority = (typeof ANNOUNCEMENT_PRIORITIES)[number];

export const DIGITAL_ID_STATUSES = [
  'unverified',
  'pending_approval',
  'approved',
  'expired',
  'revoked',
] as const;

export type DigitalIdStatus = (typeof DIGITAL_ID_STATUSES)[number];

export const DIGITAL_ID_STATUS_LABELS: Record<DigitalIdStatus, string> = {
  unverified: 'Unverified',
  pending_approval: 'Pending Approval',
  approved: 'Approved',
  expired: 'Expired',
  revoked: 'Revoked',
};

export const ASSISTANCE_CATEGORIES = [
  'senior_citizen',
  'pwd',
  'government_program',
  'barangay_program',
] as const;

export type AssistanceCategory = (typeof ASSISTANCE_CATEGORIES)[number];

export const ASSISTANCE_CATEGORY_LABELS: Record<AssistanceCategory, string> = {
  senior_citizen: 'Senior Citizen Assistance',
  pwd: 'PWD Assistance',
  government_program: 'Government Programs',
  barangay_program: 'Barangay Programs',
};

export type BarangayId = string;

export interface BarangaySummary {
  id: BarangayId;
  name: string;
  municipality: string;
  province: string;
}
