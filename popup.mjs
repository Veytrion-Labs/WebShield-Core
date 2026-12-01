// SPDX-License-Identifier: MPL-2.0
import { analyze } from './src/analyze.mjs';
const result = document.getElementById('result');
try {
 const [tab] = await chrome.tabs.query({active:true,currentWindow:true});
 const report = analyze(tab?.url);
 result.textContent = report.status === 'checked' ? `${report.findings.length} URL signal(s) detected.` : 'URL unavailable or unsupported.';
 for (const finding of report.findings) {
  const li = document.createElement('li'); li.textContent = finding.message; document.getElementById('findings').append(li);
 }
} catch { result.textContent = 'Unable to inspect the current tab.'; }
