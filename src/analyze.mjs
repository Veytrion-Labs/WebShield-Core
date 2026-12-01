// SPDX-License-Identifier: MPL-2.0
export function analyze(raw) {
  if (typeof raw !== 'string' || raw.length > 8192) return {status:'unavailable', findings:[]};
  let url;
  try { url = new URL(raw); } catch { return {status:'unavailable', findings:[]}; }
  if (!['http:', 'https:'].includes(url.protocol)) return {status:'unsupported', findings:[{id:'non-web',message:'This address is not an HTTP(S) page.'}]};
  const findings = [];
  if (url.protocol === 'http:') findings.push({id:'cleartext',message:'HTTP does not provide HTTPS transport encryption.'});
  if (url.username || url.password) findings.push({id:'userinfo',message:'The URL contains embedded user information.'});
  return {status:'checked', findings};
}
