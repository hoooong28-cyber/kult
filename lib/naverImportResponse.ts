import type { ImportedList } from './naverImport';

export const NAVER_IMPORT_FAILURE = '목록을 불러오지 못했어요. 잠시 후 다시 시도해주세요.';
export const NAVER_IMPORT_TIMEOUT = '목록을 불러오는 데 시간이 너무 오래 걸렸어요. 기존에 저장한 장소는 그대로예요. 잠시 후 다시 시도해주세요.';

export async function readNaverImportResponse(response: Response): Promise<ImportedList> {
  if (response.status === 504 || response.status === 408) throw new Error(NAVER_IMPORT_TIMEOUT);
  const payload = await response.json().catch(() => null);
  if (!response.ok) {
    const error = payload?.error;
    throw new Error(typeof error === 'string' && error.trim() ? error : NAVER_IMPORT_FAILURE);
  }
  const list = payload?.list;
  if (!list || typeof list.name !== 'string' || typeof list.shareId !== 'string' ||
      typeof list.sourceUrl !== 'string' || typeof list.importedAt !== 'string' ||
      !Array.isArray(list.places)) throw new Error(NAVER_IMPORT_FAILURE);
  return list;
}
