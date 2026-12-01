import {test} from 'node:test';
import assert from 'node:assert/strict';
import {analyze} from '../src/analyze.mjs';
test('HTTP signal',()=>assert.deepEqual(analyze('http://example.test').findings.map(x=>x.id),['cleartext']));
test('HTTPS limited check',()=>assert.deepEqual(analyze('https://example.test').findings,[]));
test('embedded credentials are flagged without echo',()=>{const report=analyze('https://demo:synthetic@example.test');assert.equal(report.findings[0].id,'userinfo');assert.ok(!JSON.stringify(report).includes('synthetic'));});
test('unsupported scheme',()=>assert.equal(analyze('file:///demo').status,'unsupported'));
test('malformed URL',()=>assert.equal(analyze('no url').status,'unavailable'));
test('oversized input',()=>assert.equal(analyze('a'.repeat(8193)).status,'unavailable'));
