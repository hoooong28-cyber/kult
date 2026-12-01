import test from 'node:test';
import assert from 'node:assert/strict';
import {
  NAVER_IMPORT_FAILURE,
  NAVER_IMPORT_TIMEOUT,
  readNaverImportResponse,
} from '../lib/naverImportResponse.ts';

test('shows a timeout message instead of exposing the hosting error page', async () => {
  for (const status of [408, 504]) {
    await assert.rejects(readNaverImportResponse(new Response('<html>Timeout</html>', { status })),
      { message: NAVER_IMPORT_TIMEOUT });
  }
});

test('keeps actionable errors from the importer', async () => {
  const error = '공유 범위를 확인해주세요.';
  await assert.rejects(readNaverImportResponse(Response.json({ error }, { status: 400 })), { message: error });
});

test('unexpected or malformed responses never become a list preview', async () => {
  for (const response of [
    new Response('<html>Gateway error</html>', { status: 502 }),
    new Response('<html>Unexpected page</html>'),
    Response.json({ list: { places: [] } }),
  ]) await assert.rejects(readNaverImportResponse(response), { message: NAVER_IMPORT_FAILURE });
});

test('returns a successful list, including a valid empty list', async () => {
  const list = { name: 'Test', shareId: 'test', sourceUrl: 'https://naver.me/test', importedAt: '2026-11-30', places: [] };
  assert.deepEqual(await readNaverImportResponse(Response.json({ list })), list);
});

test('an importer JSON 504 uses the same notice as a hosting timeout', async () => {
 const response = Response.json({ code: 'NAVER_IMPORT_TIMEOUT', error: 'upstream detail' }, { status: 504 });
 await assert.rejects(readNaverImportResponse(response), { message: NAVER_IMPORT_TIMEOUT });
});
