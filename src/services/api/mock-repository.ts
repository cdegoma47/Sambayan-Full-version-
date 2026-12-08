import type { BarangayId, BarangaySummary } from '@/types/domain';

import type { SambayanRepository } from './repository';

const MOCK_BARANGAYS: BarangaySummary[] = [
  {
    id: 'brgy-sample-01',
    name: 'Barangay Sample',
    municipality: 'Sample Municipality',
    province: 'Sample Province',
  },
];

export const mockRepository: SambayanRepository = {
  async listBarangays(): Promise<BarangaySummary[]> {
    return MOCK_BARANGAYS;
  },

  async getBarangayById(barangayId: BarangayId): Promise<BarangaySummary | null> {
    return MOCK_BARANGAYS.find((item) => item.id === barangayId) ?? null;
  },
};
