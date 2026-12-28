# Serve Ease Corporate & International Desk — Phase 2

## New pages
- corporate-services.html
- international-desk.html
- enterprise-solutions.html
- corporate-packages.html
- corporate-enquiry.html

## Shared design
- corporate-premium.css, corporate-premium.js
- Existing homepage and other website pages are retained.

## CRM integration (NOT LIVE until configured)
1. Select the correct Supabase project and run CORPORATE-CRM-SETUP.sql.
2. Add Vercel environment variables: SUPABASE_URL, SUPABASE_SERVICE_ROLE_KEY, RESEND_API_KEY, CORPORATE_NOTIFY_EMAIL, VERIFIED_FROM_EMAIL. Never put secrets in GitHub or HTML.
3. Verify a sending domain with Resend and test mailbox receipt.
4. Add real rate limiting, bot protection, privacy retention policy and access-controlled CRM dashboard before public use. The honeypot alone is insufficient.
5. Test valid/invalid submissions, lead persistence, email receipt, mobile layout and data access.
6. Only after all tests, set data-live="true" on form id="corporateLeadForm" in corporate-enquiry.html and remove disabled button state through corporate-enquiry.js.
7. Do not merge to main before verification.

## Existing businesses
Serve Ease Main, Serve Ease Branch, Cool Land and Al Rifana remain separate records. No migration of existing customer records.

## Caveat
This package includes a server endpoint and database schema but no connected live account or deployed credentials. Email acknowledgement to the visitor is not yet implemented.
