import type { BarangayId, BarangaySummary } from '@/types/domain';

/**
 * Backend-agnostic data access contract for the Resident Mobile App.
 * UI-first phases consume only the mock adapter (`mockRepository`).
 */
export interface SambayanRepository {
  listBarangays(): Promise<BarangaySummary[]>;
  getBarangayById(barangayId: BarangayId): Promise<BarangaySummary | null>;
}
