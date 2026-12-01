# WebShield Core
An early defensive browser-security prototype for Chromium. It analyzes only the current tab URL on explicit user request, locally, with no network calls or stored browsing history. It flags cleartext HTTP, embedded credentials and non-web schemes. It does not establish whether a page is safe, perform active scans or detect malware.

Test: `node --test`. Load this directory as an unpacked extension through `chrome://extensions` (Developer mode). Click the extension to inspect the active tab. No host permissions or background monitoring. Browser installation has not yet been manually verified.

License: MPL-2.0. No threat-detection accuracy or usage claims.
