# SEO log

## 2027-01-01
**Changed (invisible, master):** llms.txt and llms-full.txt: new quick answer on what the dashboard home page shows (sync-error alert, bill and PO status cards, QuickBooks status and last sync, credit balance and plan, capture addresses, shortcuts; verified in (dashboard)/home/page.tsx). Sitemap lastModified bumped to 2027-01-01.
**Visible, waiting on seo/visible (PR #3):** unchanged. No new article (Friday). Visibility check due 2027-01-06.
**Backlog (top):**
1. Owner: verify site in Google Search Console and submit sitemap.
2. Owner: merge PR #3, then add both posts to llms.txt and llms-full.txt.
3. Visible (seo/visible, after PR #3 merges): FAQ on older posts; article on splitting a bill across jobs.

## 2026-12-31
**Changed (invisible, master):** llms.txt and llms-full.txt: new quick answer on vendor auto-publish readiness banner (5+ processed invoices, Enable button) and the vendor Inbox/Archived tabs with hold reasons (verified in vendors/[id]/page.tsx and vendor-general-tab.tsx). Sitemap lastModified bumped to 2026-12-31.
**Visible, waiting on seo/visible (PR #3):** unchanged. No new article (Thursday).
**Backlog (top):**
1. Owner: verify site in Google Search Console and submit sitemap.
2. Owner: merge PR #3, then add both posts to llms.txt and llms-full.txt.
3. Visible (seo/visible, after PR #3 merges): FAQ on older posts; article on splitting a bill across jobs.

## 2026-12-30
**Changed (invisible, master):** llms.txt and llms-full.txt: new quick answer on the notification bell (red unread-error badge, notification list, mark read on click, copy and "Report this problem" email; verified in notification-bell.tsx and dashboard layout). Sitemap lastModified bumped to 2026-12-30.
**Visible, waiting on seo/visible (PR #3):** unchanged. No new article (Wednesday).
**Visibility check (2026-12-30, 2 searches):** purchasomatic.com absent for "automate job costing materials from vendor invoices QuickBooks" (Intuit pages, Buildertrend, Enterprise DNA, ServiceTitan rank) and for "capture vendor bills from email into QuickBooks Online" (Intuit native email capture, DocuClipper, Payable Gmail add-on, Zapier). Gap: our posts are stuck in unmerged PR #3. Next check 2027-01-06.
**Backlog (top):**
1. Owner: verify site in Google Search Console and submit sitemap.
2. Owner: merge PR #3, then add both posts to llms.txt and llms-full.txt.
3. Visible (seo/visible, after PR #3 merges): FAQ on older posts; article on splitting a bill across jobs.

## 2026-12-29
**Changed (invisible, master):** llms.txt and llms-full.txt: new quick answer on bulk actions in the bills inbox (Mark Ready, Publish to QB, Find Job Match, Delete; verified in bills-list.tsx and bulk-actions.ts). Sitemap lastModified bumped to 2026-12-29. tsc and build pass.
**Visible, waiting on seo/visible (PR #3):** unchanged. No new article (Tuesday). Visibility check due 2026-12-30.
**Backlog (top):**
1. Owner: verify site in Google Search Console and submit sitemap.
2. Owner: merge PR #3, then add both posts to llms.txt and llms-full.txt.
3. Visible (seo/visible, after PR #3 merges): FAQ on older posts; article on splitting a bill across jobs.

## 2026-12-28
**Changed (invisible, master):** llms.txt and llms-full.txt: new quick answer on re-running job matching for purchase orders (Recalculate jobs link on Purchase Orders page, shows matched/cleared counts; verified in recalculateAllPOJobs). Sitemap lastModified bumped to 2026-12-28. tsc and build pass.
**Visible, waiting on seo/visible (PR #3):** unchanged. No new Monday article: two drafted articles are still awaiting approval in PR #3. Visibility check due 2026-12-30.
**Backlog (top):**
1. Owner: verify site in Google Search Console and submit sitemap.
2. Owner: merge PR #3, then add both posts to llms.txt and llms-full.txt.
3. Visible (seo/visible, after PR #3 merges): FAQ on older posts; article on splitting a bill across jobs.

## 2026-12-25
**Changed (invisible, master):** llms.txt and llms-full.txt: new quick answer on the bill review screen (PDF beside the form, invoice total vs line-items sum with difference shown, Ready only when vendor, GL accounts and totals are set; verified in bill-review-form.tsx). Sitemap lastModified bumped to 2026-12-25.
**Visible, waiting on seo/visible (PR #3):** unchanged; branch already contains the $0.40 top-up copy fix. No new article (Friday).
**Backlog (top):**
1. Owner: verify site in Google Search Console and submit sitemap.
2. Owner: merge PR #3, then add both posts to llms.txt and llms-full.txt.
3. Visible (seo/visible, after PR #3 merges): FAQ on older posts; article on splitting a bill across jobs.

## 2026-12-24
**Changed (invisible, master):** llms.txt and llms-full.txt: new quick answer on top-ups (50 credits for $20, 100 for $40, about $0.40/credit; credits roll over and do not expire; verified in src/lib/stripe/client.ts and billing page). Sitemap lastModified bumped to 2026-12-24.
**FOUND (visible, needs fix on seo/visible):** src/app/pricing/page.tsx FAQ and src/app/page.tsx line ~598 say top-ups are $0.38/credit, but the billing code sells top-ups at $0.40 (50 for $20, 100 for $40). Pages overstate the discount; owner should decide whether to fix copy or the bundles.
**Visible, waiting on seo/visible (PR #3):** unchanged otherwise. No new article (Thursday).
**Backlog (top):**
1. Owner: verify site in Google Search Console and submit sitemap.
2. Owner: merge PR #3, then add both posts to llms.txt and llms-full.txt.
3. Owner: resolve $0.38 vs $0.40 top-up price mismatch on pricing FAQ and home page.

## 2026-12-23
**Changed (invisible, master):** llms.txt and llms-full.txt: trash quick answer expanded (bills and POs, 30-day recovery, days-left count, Restore / Delete permanently; verified in trash page and actions). Sitemap lastModified bumped to 2026-12-23.
**Visible, waiting on seo/visible (PR #3):** unchanged. No new article (Wednesday).
**Visibility check (2026-12-23, 3 searches):** Brand search "purchasomatic" now returns purchasomatic.com home, /terms and /help (site is indexed). Non-brand "import vendor invoices into QuickBooks Desktop from email PDF" and "match purchase orders to vendor bills QuickBooks flag price mismatch": we are absent (DocuClipper, Lido, InvoicesOCR, EzzyBills, AutoPayables, Intuit support rank). Note: Intuit's own QBD page says Desktop can receive emailed bills with one bill per page; our QBD article should be honest about that. Also noted: the GitHub repo thedillons01-svg/billflow appears in brand search results (appears public).
**Backlog (top):**
1. Owner: verify site in Google Search Console and submit sitemap (still useful now that indexing has started).
2. Owner: merge PR #3, then add both posts to llms.txt and llms-full.txt.
3. Owner: confirm whether the billflow GitHub repo is meant to be public.

## 2026-12-22
**Changed (invisible, master):** llms.txt and llms-full.txt: new quick answer on recording partial deliveries on the receiving screen (per-line quantity, Receive All, line and delivery notes, automatic PO status; verified in receiving-form.tsx and receiving actions.ts). Sitemap lastModified bumped to 2026-12-22.
**Visible, waiting on seo/visible (PR #3):** unchanged. No new article (Tuesday). Visibility check due 2026-12-23.
**Backlog (top):**
1. Owner: verify site in Google Search Console and submit sitemap (main blocker).
2. Owner: merge PR #3, then add both posts to llms.txt and llms-full.txt.
3. Visible (seo/visible): article on assigning bill lines to jobs / splitting one bill across jobs (after PR #3 merges); FAQ on older posts.

## 2026-12-21
**Changed (invisible, master):** llms.txt and llms-full.txt: new quick answer on files flagged as duplicates (Activity > Uploaded Files shows "Duplicate file, same PDF already received"; Process Anyway button for bills, no credit used; verified in activity page and processAnyway action). Sitemap lastModified bumped to 2026-12-21.
**Visible, waiting on seo/visible (PR #3):** unchanged. No new Monday article (two drafted articles still awaiting approval in PR #3). Visibility check (due 2026-12-23).
**Backlog (top):**
1. Owner: verify site in Google Search Console and submit sitemap (main blocker).
2. Owner: merge PR #3, then add both posts to llms.txt and llms-full.txt.
3. Visible (seo/visible): article on assigning bill lines to jobs / splitting one bill across jobs (after PR #3 merges); FAQ on older posts.

## 2026-12-18
**Changed (invisible, master):** llms.txt and llms-full.txt: two new quick answers (custom capture address prefix: lowercase letters/numbers/hyphens, max 30, unique, changing breaks forwarding rules; QBO Sync Now button and 4-hour stale-data warning; both verified in settings page and actions code). Sitemap lastModified bumped to 2026-12-18. tsc and build pass.
**Visible, waiting on seo/visible (PR #3):** unchanged. No new article (Friday). Visibility check next due 2026-12-23.
**Backlog (top):**
1. Owner: verify site in Google Search Console and submit sitemap (main blocker).
2. Owner: merge PR #3, then add both posts to llms.txt and llms-full.txt.
3. Visible (seo/visible): article on assigning bill lines to jobs / splitting one bill across jobs (after PR #3 merges); FAQ on older posts.

## 2026-12-17
**Changed (invisible, master):** llms.txt and llms-full.txt: two new quick answers (new/unrecognized vendor senders and the auto-create vendors setting; auto-close inactive jobs and job tagging level; both verified in settings page code). Sitemap lastModified bumped to 2026-12-17.
**Visible, waiting on seo/visible (PR #3):** unchanged. No new article (Thursday). Visibility check next due 2026-12-23.
**Backlog (top):**
1. Owner: verify site in Google Search Console and submit sitemap (main blocker).
2. Owner: merge PR #3, then add both posts to llms.txt and llms-full.txt.
3. Visible (seo/visible): article on assigning bill lines to jobs / splitting one bill across jobs (after PR #3 merges); FAQ on older posts.

## 2026-12-16
**Changed (invisible, master):** llms.txt and llms-full.txt: new quick answer on vendor credit memos (flagged on first processing by negative total or credit memo/note/vendor credit wording; pushed to QuickBooks Online as a vendor credit; verified in src/lib/ocr/process.ts and src/lib/quickbooks/push.ts; QBD behavior not claimed). Sitemap lastModified bumped to 2026-12-16.
**Visible, waiting on seo/visible (PR #3):** unchanged. No new article (Wednesday).
**Visibility check (2 searches, 2026-12-16):** purchasomatic.com absent for "automatically import vendor bills into QuickBooks from email PDF invoices" (Intuit native AP automation, DocuClipper, Zapier/n8n templates, Payable rank). Brand search "purchasomatic" returns nothing about us (still unindexed; Search Console verification remains the blocker).
**Backlog (top):**
1. Owner: verify site in Google Search Console and submit sitemap (main blocker).
2. Owner: merge PR #3, then add both posts to llms.txt and llms-full.txt.
3. Visible (seo/visible): article on assigning bill lines to jobs / splitting one bill across jobs (after PR #3 merges); FAQ on older posts.

## 2026-12-15
**Changed (invisible, master):** llms.txt and llms-full.txt: new quick answer that QuickBooks does not need to be connected to try Purchasomatic, and what the three setup steps ask for (verified in onboarding form code). Sitemap lastModified bumped to 2026-12-15.
**Visible, waiting on seo/visible (PR #3):** unchanged. No new article (Tuesday). Visibility check next due 2026-12-16.
**Backlog (top):**
1. Owner: verify site in Google Search Console and submit sitemap (main blocker).
2. Owner: merge PR #3, then add both posts to llms.txt and llms-full.txt.
3. Visible (seo/visible): article on assigning bill lines to jobs / splitting one bill across jobs (after PR #3 merges); FAQ on older posts.

## 2026-12-14
**Changed (invisible, master):** llms.txt and llms-full.txt: new quick answer on running out of credits (email not processed, owner notified, no charge; subscribers billed for overages; verified in the email webhook). Sitemap lastModified bumped to 2026-12-14.
**Visible, waiting on seo/visible (PR #3):** unchanged. No new article (two posts already awaiting approval). Visibility check next due 2026-12-16.
**Backlog (top):**
1. Owner: verify site in Google Search Console and submit sitemap (main blocker).
2. Owner: merge PR #3, then add both posts to llms.txt and llms-full.txt.
3. Visible (seo/visible): article on assigning bill lines to jobs / splitting one bill across jobs (after PR #3 merges); FAQ on older posts.

## 2026-12-11
**Changed (invisible, master):** llms.txt and llms-full.txt: new quick answer on the Vendor Default GL Accounts settings page (QB Default vs Purchasomatic Override; expense/COGS accounts, hidden ones excluded; verified in settings/vendor-gl code). Sitemap lastModified bumped to 2026-12-11.
**Visible, waiting on seo/visible (PR #3):** unchanged. No new article (Friday). Visibility check next due 2026-12-16.
**Backlog (top):**
1. Owner: verify site in Google Search Console and submit sitemap (main blocker).
2. Owner: merge PR #3, then add both posts to llms.txt and llms-full.txt.
3. Visible (seo/visible): article on assigning bill lines to jobs / splitting one bill across jobs (after PR #3 merges); FAQ on older posts.

## 2026-12-10
**Changed (invisible, master):** llms.txt and llms-full.txt: new quick answer on emailed attachment types (PDF, JPG/PNG/TIFF/WEBP, XLS/XLSX, TXT/CSV are converted to PDF and read; other types notified, no credit; the in-app upload button is PDF-only). Verified in src/lib/converters/to-pdf.ts and the email webhook. Sitemap lastModified bumped to 2026-12-10.
**Visible, waiting on seo/visible (PR #3):** unchanged. No new article (Thursday). Visibility check next due 2026-12-16.
**Checks:** tsc and next build pass on master.
**Backlog (top):**
1. Owner: verify site in Google Search Console and submit sitemap (main blocker).
2. Owner: merge PR #3, then add both posts to llms.txt and llms-full.txt.
3. Visible (seo/visible): article on assigning bill lines to jobs / splitting one bill across jobs (after PR #3 merges); FAQ on older posts.

## 2026-12-09
**Changed (invisible, master):** llms.txt and llms-full.txt: new quick answer for non-trade businesses and bookkeepers (matches the product positioning; job matching optional). Sitemap lastModified bumped to 2026-12-09.
**Visible, waiting on seo/visible (PR #3):** unchanged. No new article (Wednesday).
**Visibility check (5 searches, 2026-12-09):** purchasomatic.com absent everywhere; brand search "purchasomatic" returns nothing about us (still unindexed; Search Console verification remains the blocker). QBD invoice import: Intuit community threads, IIF-file tools (DocuClipper). Job costing from vendor bills: Intuit pages, Buildertrend, Enterprise DNA trades invoice-entry guide, ServiceTitan; no tool found that fully automates job allocation without review. PO matching: QBO has no automatic invoice-to-PO matching; Matchy Match, ApprovalMax, Tipalti, Bill.com rank. Email invoice OCR with line items: Intuit's own AI bill capture, DocuClipper, n8n/Zapier workflows. Gap: our QBD and PO-matching articles are in PR #3, unmerged, so nothing of ours can rank for these. Next check 2026-12-16.
**Backlog (top):**
1. Owner: verify site in Google Search Console and submit sitemap (main blocker).
2. Owner: merge PR #3, then add both posts to llms.txt and llms-full.txt.
3. Visible (seo/visible): article on assigning bill lines to jobs / splitting one bill across jobs (after PR #3 merges); FAQ on older posts.

## 2026-12-08
**Changed (invisible, master):** llms.txt and llms-full.txt: two new quick answers (Jobs page profitability view: material cost from published bills over 30 days plus QuickBooks revenue/margin, Closed tab; hiding a vendor via "Visible in dropdowns"; both verified in code). Sitemap lastModified bumped to 2026-12-08.
**Visible, waiting on seo/visible (PR #3):** unchanged. No new article (Tuesday).
**Visibility check:** due Wed 2026-12-09.
**Backlog (top):**
1. Owner: verify site in Google Search Console and submit sitemap (main blocker).
2. Owner: merge PR #3, then add both posts to llms.txt and llms-full.txt.
3. Visible (seo/visible): article on assigning bill lines to jobs / splitting one bill across jobs (after PR #3 merges); FAQ on older posts.

## 2026-12-07
**Changed (invisible, master):** llms.txt and llms-full.txt: new quick answer on Technicians (Settings > Technicians; choose a technician to notify on a PO; verified in code; deliberately does not claim automatic notifications are sent, as no sending code exists). Sitemap lastModified bumped to 2026-12-07.
**Visible, waiting on seo/visible (PR #3):** unchanged. No new article (Monday, but two drafted articles are already awaiting approval in PR #3; adding more would pile up).
**Visibility check:** not due (next 2026-12-09).
**Backlog (top):**
1. Owner: verify site in Google Search Console and submit sitemap (main blocker).
2. Owner: merge PR #3, then add both posts to llms.txt and llms-full.txt.
3. Visible (seo/visible): article on assigning bill lines to jobs / splitting one bill across jobs (after PR #3 merges); FAQ on older posts.

## 2026-12-04
**Changed (invisible, master):** llms.txt and llms-full.txt: new quick answer on company-wide GL Account Rules (conditions on description/unit price, all/any, vendor rules take priority; verified in settings/rules code). Sitemap lastModified bumped to 2026-12-04.
**Visible, waiting on seo/visible (PR #3):** unchanged (QBD article, PO-matching article, pricing FAQ additions). No new article (Friday).
**Visibility check:** not due (next 2026-12-09).
**Backlog (top):**
1. Owner: verify site in Google Search Console and submit sitemap (main blocker).
2. Owner: merge PR #3, then add both posts to llms.txt and llms-full.txt.
3. Visible (seo/visible): article on assigning bill lines to jobs / splitting one bill across jobs (after PR #3 merges); FAQ on older posts.

## 2026-12-03
**Changed (invisible, master):** llms.txt and llms-full.txt: new quick answer on class tracking (optional, off by default; Class field per line; assigned by vendor or customer; verified in settings/classes code). Sitemap lastModified bumped to 2026-12-03. tsc and build pass.
**Visible, waiting on seo/visible (PR #3):** unchanged (QBD article, PO-matching article, pricing FAQ additions). No new article (Thursday).
**Visibility check:** not due (next 2026-12-09).
**Backlog (top):**
1. Owner: verify site in Google Search Console and submit sitemap (main blocker).
2. Owner: merge PR #3, then add both posts to llms.txt and llms-full.txt.
3. Visible (seo/visible): article on assigning bill lines to jobs / splitting one bill across jobs (after PR #3 merges); FAQ on older posts.

## 2026-12-02
**Changed (invisible, master):** llms.txt and llms-full.txt: new quick answer on uploading PDFs directly (Upload PDFs button / drag and drop; verified in bills upload-button and API). Sitemap lastModified bumped to 2026-12-02.
**Visible, waiting on seo/visible (PR #3):** unchanged (QBD article, PO-matching article, pricing FAQ additions). No new Monday article (Wednesday).
**Visibility check (4 searches):** purchasomatic.com absent; brand search "purchasomatic" returns nothing about us (unindexed). QBD email import: Intuit's own email-bills feature (clunky, "NO MATCHES FOUND" on vendor-name mismatch), DocuClipper IIF files. Job costing: Intuit Bill Pay inbox drafts, Buildertrend, Enterprise DNA, ServiceTitan; job assignment still needs a review step. PO matching: QBO has no native auto-match (manual link); Matchy Match, Bill.com, Tipalti. Next check 2026-12-09.
**Backlog (top):**
1. Owner: verify site in Google Search Console and submit sitemap (main blocker).
2. Owner: merge PR #3, then add both posts to llms.txt and llms-full.txt.
3. Visible (seo/visible): article on assigning bill lines to jobs / splitting one bill across jobs (after PR #3 merges); FAQ on older posts.

## 2026-12-01
**Changed (invisible, master):** llms.txt and llms-full.txt: new quick answer on copying the vendor PO/reference number to the QuickBooks Ref No field (per-vendor setting, default on; verified in vendor General tab). Sitemap lastModified bumped to 2026-12-01. tsc and build pass.
**Visible, waiting on seo/visible (PR #3):** unchanged (QBD article, PO-matching article, pricing FAQ additions). No new Monday article (not Monday; PR #3 still holds two unreviewed articles).
**Visibility check:** due Wed 2026-12-02.
**Backlog (top):**
1. Owner: verify site in Google Search Console and submit sitemap (main blocker).
2. Owner: merge PR #3, then add both posts to llms.txt and llms-full.txt.
3. Visible (seo/visible): article on assigning bill lines to jobs / splitting one bill across jobs (after PR #3 merges); FAQ on older posts.

## 2026-11-30
**Changed (invisible, master):** llms.txt and llms-full.txt: new quick answer on the "Apply [name] to all [N] lines?" confirmation for job, GL account and class (verified in bill-review-form). Sitemap lastModified bumped to 2026-11-30.
**Visible, waiting on seo/visible (PR #3):** unchanged (QBD article, PO-matching article, pricing FAQ additions). No new Monday article: PR #3 still holds two unreviewed articles.
**Visibility check:** due Wed 2026-12-02.
**Backlog (top):**
1. Owner: verify site in Google Search Console and submit sitemap (main blocker).
2. Owner: merge PR #3, then add both posts to llms.txt and llms-full.txt.
3. Visible (seo/visible): article on assigning bill lines to jobs / splitting one bill across jobs (after PR #3 merges); FAQ on older posts.

## 2026-11-27
**Changed (invisible, master):** llms.txt and llms-full.txt: new quick answer on vendor payment terms and due dates (QB default or override; verified in vendor General tab). Sitemap lastModified bumped to 2026-11-27.
**Visible, waiting on seo/visible (PR #3):** unchanged (QBD article, PO-matching article, pricing FAQ additions). No new article (Friday).
**Visibility check:** not due (next 2026-12-02).
**Backlog (top):**
1. Owner: verify site in Google Search Console and submit sitemap (main blocker).
2. Owner: merge PR #3, then add both posts to llms.txt and llms-full.txt.
3. Visible (seo/visible): article on assigning bill lines to jobs / splitting one bill across jobs (after PR #3 merges); FAQ on older posts.

## 2026-11-26
**Changed (invisible, master):** llms.txt and llms-full.txt: new quick answer on the FSM Materials Export (published bills grouped by job, filter by vendor/job/date, Excel or PDF, export history; verified in exports page code). Sitemap lastModified bumped to 2026-11-26. tsc and build pass.
**Visible, waiting on seo/visible (PR #3):** unchanged (QBD article, PO-matching article, pricing FAQ additions). No new article (Thursday).
**Visibility check:** not due (next 2026-12-02).
**Backlog (top):**
1. Owner: verify site in Google Search Console and submit sitemap (main blocker).
2. Owner: merge PR #3, then add both posts to llms.txt and llms-full.txt.
3. Visible (seo/visible): article on assigning bill lines to jobs / splitting one bill across jobs (after PR #3 merges); FAQ on older posts.

## 2026-11-25
**Changed (invisible, master):** llms.txt and llms-full.txt: new quick answer on mismatched vendor names (extracted name vs mapped QuickBooks name, both editable; verified in vendor page code). Sitemap lastModified bumped to 2026-11-25.
**Visible, waiting on seo/visible (PR #3):** unchanged (QBD article, PO-matching article, pricing FAQ additions). No new article (Wednesday).
**Visibility check (5 searches):** purchasomatic.com still absent; brand search "purchasomatic" returns nothing about us (unindexed). QBO email-to-bill: DocuClipper, Zapier/n8n templates, Gmail add-ons, Intuit forum. Line-item job assignment: Intuit community threads (QBO needs Plus/Advanced for per-line customer; splitting one bill across jobs is a known pain, workaround is separate bills) and Contractors Cloud: good angle for the jobs article. QBD auto import: Intuit says no native auto import; IIF-based tools and email capture failing with "no matches found" when vendor names differ (supports vendor-name quick answer). Trades AP: Enterprise DNA, Rillion, ServiceTitan, Buildertrend. Next check 2026-12-02.
**Backlog (top):**
1. Owner: verify site in Google Search Console and submit sitemap (main blocker).
2. Owner: merge PR #3, then add both posts to llms.txt and llms-full.txt.
3. Visible (seo/visible): article on assigning bill lines to jobs / splitting one bill across jobs (after PR #3 merges); FAQ on older posts.

## 2026-11-24
**Changed (invisible, master):** llms.txt and llms-full.txt: new quick answer on who gets processing emails (multiple recipients, Notify uploader; verified in Settings code). Sitemap lastModified bumped to 2026-11-24. tsc and build pass.
**Visible, waiting on seo/visible (PR #3):** unchanged (QBD article, PO-matching article, pricing FAQ additions). No new article (Tuesday).
**Visibility check:** due Wed 2026-11-25.
**Backlog (top):**
1. Owner: verify site in Google Search Console and submit sitemap (main blocker).
2. Owner: merge PR #3, then add both posts to llms.txt and llms-full.txt.
3. Visible (seo/visible): article on assigning bill lines to jobs (after PR #3 merges); FAQ on older posts.

## 2026-11-23
**Changed (invisible, master):** llms.txt and llms-full.txt: new quick answer on QuickBooks Desktop connection alerts (Web Connector not polled in over an hour; verified in qbd-heartbeat-check cron). Sitemap lastModified bumped to 2026-11-23.
**Visible, waiting on seo/visible (PR #3):** unchanged (QBD article, PO-matching article, pricing FAQ additions). No new Monday article: PR #3 still holds two unreviewed articles.
**Visibility check:** due Wed 2026-11-25. Breadcrumb JSON-LD already on every public page (audited).
**Backlog (top):**
1. Owner: verify site in Google Search Console and submit sitemap (main blocker).
2. Owner: merge PR #3, then add both posts to llms.txt and llms-full.txt.
3. Visible (seo/visible): article on assigning bill lines to jobs (after PR #3 merges); FAQ on older posts.

## 2026-11-20
**Changed (invisible, master):** Home page JSON-LD: SoftwareApplication now lists all four paid plans (Starter, Basic, Professional, Business, matching pricing page) plus the free trial, and an audience; new Service entity for the done-for-you setup. Sitemap lastModified bumped to 2026-11-20. llms files already saturated, so no additions.
**Visible, waiting on seo/visible (PR #3):** unchanged (QBD article, PO-matching article, pricing FAQ additions). No new article (Friday).
**Visibility check:** not due (next 2026-11-25). tsc and build pass.
**Backlog (top):**
1. Owner: verify site in Google Search Console and submit sitemap (main blocker).
2. Owner: merge PR #3, then add both posts to llms.txt and llms-full.txt.
3. Visible (seo/visible): article on assigning bill lines to jobs (Mon only); FAQ on older posts.

## 2026-11-19
**Changed (invisible, master):** SEO log only. llms.txt already has ~45 quick answers covering the product spec, so no further additions today.
**Visible, waiting on seo/visible (PR #3):** added to the pricing FAQ (PDF kept with bill; auto-publish only after 5 invoices, unusual bills held). FAQPage JSON-LD updates automatically from the same list. Branch rebased onto master. Still waiting: QBD bill-entry article, PO-matching article.
**Visibility check:** not due (next 2026-11-25). Build and tsc pass on seo/visible.
**Backlog (top):**
1. Owner: verify site in Google Search Console and submit sitemap (main blocker).
2. Owner: merge PR #3, then add both posts to llms.txt and llms-full.txt.
3. Visible (seo/visible): article on assigning bill lines to jobs (Mon only); FAQ on older posts.

## 2026-11-18
**Changed (invisible, master):** llms.txt and llms-full.txt: new quick answer on creating purchase orders in QuickBooks from the POs capture address (statuses per product spec); sitemap lastModified bumped to 2026-11-18.
**Visible, waiting on seo/visible (PR #3):** QBD bill-entry article (10-05) plus PO-matching article (10-12). Still unmerged (~6 weeks). No new article (Wednesday).
**Visibility check (5 searches):** purchasomatic.com absent; brand search "purchasomatic" returns nothing about us (site unindexed). QBD email-to-bill: Rillion, DocuClipper (IIF export), Intuit community, tailride. QB PO/bill price mismatch: ServiceTitan, ApprovalMax, Matchy Match, Zoho; QuickBooks has no native warning on PO vs bill difference (supports PO article). Contractor job costing: Enterprise DNA, Knowify, Method, Buildertrend. Line-level job assignment by a standalone scanner is undocumented elsewhere: an open angle for the jobs article. Next check 2026-11-25.
**Backlog (top):**
1. Owner: verify site in Google Search Console and submit sitemap (main blocker).
2. Owner: merge PR #3, then add both posts to llms.txt and llms-full.txt.
3. Visible (seo/visible): article on assigning bill lines to jobs; FAQ on older posts; QBD FAQ on home.


## 2026-11-17
**Changed (invisible, master):** llms.txt and llms-full.txt: new quick answer on credit balance and the Activity page Credits tab (verified in code); sitemap lastModified bumped to 2026-11-17.
**Visible, waiting on seo/visible (PR #3):** QBD bill-entry article (10-05) plus PO-matching article (10-12). Still unmerged (~6 weeks). No new Monday article (Tuesday).
**Visibility check:** due Wed 2026-11-18. (Sandbox proxy blocks www.purchasomatic.com, so live URL checks are not possible from here.)
**Backlog (top):**
1. Owner: verify site in Google Search Console and submit sitemap (main blocker; site unindexed).
2. Owner: merge PR #3, then add both posts to llms.txt and llms-full.txt.
3. Visible (seo/visible): article on assigning bill lines to jobs; FAQ on older posts; QBD FAQ on home.

## 2026-11-16
**Changed (invisible, master):** llms.txt and llms-full.txt: two new quick answers (bulk actions in the inbox; multi-invoice PDFs with summary page split, both verified in code); sitemap lastModified bumped to 2026-11-16.
**Visible, waiting on seo/visible (PR #3):** QBD bill-entry article (10-05) plus PO-matching article (10-12). Still unmerged (~6 weeks). No new Monday article: PR #3 has two unreviewed articles.
**Visibility check:** due Wed 2026-11-18.
**Backlog (top):**
1. Owner: verify site in Google Search Console and submit sitemap (main blocker; site unindexed).
2. Owner: merge PR #3, then add both posts to llms.txt and llms-full.txt.
3. Visible (seo/visible): article on assigning bill lines to jobs; FAQ on older posts; QBD FAQ on home.

## 2026-11-13
**Changed (invisible, master):** llms.txt and llms-full.txt: two new quick answers (Products & Services setting; inbox vs Archive, both verified in code); sitemap lastModified bumped to 2026-11-13.
**Visible, waiting on seo/visible (PR #3):** QBD bill-entry article (10-05) plus PO-matching article (10-12). Still unmerged (~6 weeks). No new article (Friday).
**Visibility check:** not due (next 2026-11-18).
**Backlog (top):**
1. Owner: verify site in Google Search Console and submit sitemap (main blocker; site unindexed).
2. Owner: merge PR #3, then add both posts to llms.txt and llms-full.txt.
3. Visible (seo/visible): article on assigning bill lines to jobs; FAQ on older posts; QBD FAQ on home.

## 2026-11-12
**Changed (invisible, master):** llms.txt and llms-full.txt: two new quick answers (error notifications are always on; admins can hide QuickBooks accounts/classes from dropdowns; both verified in Settings code); sitemap lastModified bumped to 2026-11-12.
**Visible, waiting on seo/visible (PR #3):** QBD bill-entry article (10-05) plus PO-matching article (10-12). Still unmerged (~5.5 weeks). No new article (Thursday).
**Visibility check:** not due (next 2026-11-18).
**Backlog (top):**
1. Owner: verify site in Google Search Console and submit sitemap (main blocker; site unindexed).
2. Owner: merge PR #3, then add both posts to llms.txt and llms-full.txt.
3. Visible (seo/visible): article on assigning bill lines to jobs; FAQ on older posts; QBD FAQ on home.

## 2026-11-11
**Changed (invisible, master):** llms.txt and llms-full.txt: three new quick answers (QuickBooks links POs to bills by hand vs automatic matching; PDF kept with bill, QBO attached / QBD stored in app; auto-publish after 5 invoices with holds); sitemap lastModified bumped to 2026-11-11.
**Visible, waiting on seo/visible (PR #3):** QBD bill-entry article (10-05) plus PO-matching article (10-12). Still unmerged (~5 weeks). No new article (Wednesday).
**Visibility check (5 searches):** purchasomatic.com absent everywhere; brand search "purchasomatic" still returns nothing (site unindexed). QBD email-to-bill: DocuClipper (IIF export), Rillion, Payable (QBO only), SaasAnt, n8n, Intuit's own "Upload and Review Bills" email address for QBD. QBO PO-to-bill: ApprovalMax, Stampli, Zapier template; native QBO is manual linking. Bill lines to jobs: Intuit community threads report a split bill shows full amount on each job (real pain; article angle). Trades OCR job costing: ProcureDesk, Knowify, various blogs.
**Backlog (top):**
1. Owner: verify site in Google Search Console and submit sitemap (main blocker).
2. Owner: merge PR #3, then add both posts to llms.txt and llms-full.txt.
3. Visible (seo/visible): article on assigning bill lines to jobs (the full-amount-on-each-job complaint); FAQ on older posts; QBD FAQ on home.
Next visibility check 2026-11-18.

## 2026-11-10
**Changed (invisible, master):** Added Open Graph tags to /login (it already had title, description, canonical; signup had OG, login did not); sitemap lastModified bumped to 2026-11-10. Audit: titles, descriptions, canonicals, JSON-LD (Organization, WebSite, SoftwareApplication, FAQPage, Article, Breadcrumb), robots and llms files all in place; llms.txt already has ~35 quick answers, so further additions have diminishing value.
**Visible, waiting on seo/visible (PR #3):** QBD bill-entry article (10-05) plus PO-matching article (10-12). Still unmerged (~5 weeks). No new Monday article (Tuesday).
**Visibility check:** due tomorrow 2026-11-11.
**Backlog (top):**
1. Owner: verify site in Google Search Console and submit sitemap (site appears unindexed; main blocker).
2. Owner: merge PR #3, then add both new posts to llms.txt and llms-full.txt.
3. Visible (seo/visible): FAQ sections on older posts; QBD FAQ on home; article on assigning bill lines to jobs.

## 2026-11-09
**Changed (invisible, master):** llms.txt and llms-full.txt: three new quick answers (optional daily digest email; per-vendor Hold for job match; unpublish only for Sync Error); sitemap lastModified bumped to 2026-11-09.
**Visible, waiting on seo/visible (PR #3):** QBD bill-entry article (10-05) plus PO-matching article (10-12). Still unmerged (~5 weeks). No new Monday article: PR #3 has two unreviewed articles.
**Visibility check:** not due (next 2026-11-11).
**Backlog (top):**
1. Owner: verify site in Google Search Console and submit sitemap (site appears unindexed).
2. Owner: merge PR #3, then add both new posts to llms.txt and llms-full.txt.
3. Visible (seo/visible): FAQ sections on older posts; QBD FAQ on home; article on assigning bill lines to jobs.

## 2026-11-06
**Changed (invisible, master):** llms.txt and llms-full.txt: three new quick answers (reprocessing/duplicates/rejects cost no credit; per-vendor Rules tab for line coding; never creates QuickBooks jobs); sitemap lastModified bumped to 2026-11-06.
**Visible, waiting on seo/visible (PR #3):** QBD bill-entry article (10-05) plus PO-matching article (10-12). Still unmerged (~4.5 weeks). No new article (Friday).
**Visibility check:** not due (next 2026-11-11).
**Backlog (top):**
1. Owner: verify site in Google Search Console and submit sitemap (site appears unindexed).
2. Owner: merge PR #3, then add both new posts to llms.txt and llms-full.txt.
3. Visible (seo/visible): FAQ sections on older posts; QBD FAQ on home; article on assigning bill lines to jobs.

## 2026-11-05
**Changed (invisible, master):** llms.txt and llms-full.txt: two new quick answers (what happens when QuickBooks rejects a bill / Sync Error recovery; Pending Job Match retry every 2 hours plus Find Match); sitemap lastModified bumped to 2026-11-05.
**Visible, waiting on seo/visible (PR #3):** QBD bill-entry article (10-05) plus PO-matching article (10-12). Still unmerged (~4 weeks). No new article (Thursday).
**Visibility check:** not due (next 2026-11-11).
**Backlog (top):**
1. Owner: verify site in Google Search Console and submit sitemap (site appears unindexed).
2. Owner: merge PR #3, then add both new posts to llms.txt and llms-full.txt.
3. Visible (seo/visible): FAQ sections on older posts; QBD FAQ on home; article on assigning bill lines to jobs.

## 2026-11-04
**Changed (invisible, master):** llms.txt and llms-full.txt: two new quick answers (splitting an invoice across jobs at line level; QuickBooks Desktop has no native PDF invoice capture); sitemap lastModified bumped to 2026-11-04.
**Visible, waiting on seo/visible (PR #3):** QBD bill-entry article (10-05) plus PO-matching article (10-12). Still unmerged (~4 weeks). No new Monday-type article (Wednesday).
**Visibility check (5 searches):** purchasomatic.com absent everywhere; the brand search "purchasomatic" returns nothing relevant (site still unindexed). QBD email-to-bill: Gmail Payable add-on, n8n, Fiverr, CSV/IIF guides; no QBD-specific automation ranks. QBO PO-to-bill matching: ApprovalMax, Intuit help/community, SaasAnt. Job assignment of bill lines: Intuit community threads (manual per-line; no automation). AP automation for HVAC/plumbing: Rillion, Affiniti, ServiceTitan Payables.
**Backlog (top):**
1. Owner: verify site in Google Search Console and submit sitemap (brand search returns nothing: indexing is the main blocker).
2. Owner: merge PR #3, then add both new posts to llms.txt and llms-full.txt.
3. Visible (seo/visible): FAQ sections on older posts; QBD FAQ on home; possible article on assigning bill lines to jobs (Intuit threads show demand). Next visibility check 2026-11-11.
## 2026-11-03
**Changed (invisible, master):** llms.txt and llms-full.txt: two new quick answers from the Help page (automatic forwarding via Gmail/Outlook rules or vendor-direct; why a forwarded invoice may not appear); sitemap lastModified bumped to 2026-11-03.
**Visible, waiting on seo/visible (PR #3):** QBD bill-entry article (10-05) plus PO-matching article (10-12). Still unmerged (~4 weeks). No new Monday article: PR #3 has two unreviewed articles.
**Visibility check:** not due (next 2026-11-04).
**Backlog (top):**
1. Owner: merge PR #3, then add both new posts to llms.txt and llms-full.txt.
2. Owner: verify site in Google Search Console and submit sitemap (site appears unindexed).
3. Visibility check 2026-11-04; FAQ sections on older posts; QBD FAQ on home (visible, seo/visible).

## 2026-11-02
**Changed (invisible, master):** llms.txt and llms-full.txt: three new quick answers (receiving workflow, what QuickBooks Desktop needs open for sync, restoring deleted bills from Trash); sitemap lastModified bumped to 2026-11-02.
**Visible, waiting on seo/visible (PR #3):** QBD bill-entry article (10-05) plus PO-matching article (10-12). Still unmerged (~4 weeks). No new Monday article: PR #3 has two unreviewed articles.
**Visibility check:** not due (next 2026-11-04).
**Backlog (top):**
1. Owner: merge PR #3, then add both new posts to llms.txt and llms-full.txt.
2. Owner: verify site in Google Search Console and submit sitemap (site appears unindexed).
3. Add FAQ sections to the two older posts; QBD FAQ on home (visible, seo/visible).

## 2026-10-30
**Changed (invisible, master):** Added quick answers on tax lines, remembered line coding and wrong-address rejection to llms.txt and llms-full.txt; sitemap lastModified bumped to 2026-10-30.
**Visible, waiting on seo/visible (PR #3):** QBD bill-entry article (10-05) plus PO-matching article (10-12). Still unmerged (~3.5 weeks). No new article (Friday).
**Checks:** tsc and next build pass.
**Visibility check:** not due (next 2026-11-04).
**Backlog (top):**
1. Owner: merge PR #3, then add both new posts to llms.txt and llms-full.txt.
2. Owner: verify site in Google Search Console and submit sitemap.
3. Add FAQ sections to the two older posts; QBD FAQ on home (visible, seo/visible).

## 2026-10-29
**Changed (invisible, master):** Added a Mark as Paid quick answer (per-vendor, linked bill payment, off by default) to llms.txt and llms-full.txt; sitemap lastModified bumped to 2026-10-29.
**Visible, waiting on seo/visible (PR #3):** QBD bill-entry article (10-05) plus PO-matching article (10-12). Still unmerged (~3.5 weeks). No new article (Thursday).
**Checks:** npm ci, tsc and next build pass.
**Visibility check:** not due (last 2026-10-28; next 2026-11-04).
**Backlog (top):**
1. Owner: merge PR #3, then add both new posts to llms.txt and llms-full.txt.
2. Owner: verify site in Google Search Console and submit sitemap (site appears unindexed).
3. Add FAQ sections to the two older posts; QBD FAQ on home (visible, seo/visible).

## 2026-10-28
**Changed (invisible, master):** llms.txt Quick answers: added QuickBooks Desktop automatic entry (no CSV step), PO price/quantity mismatch flagging, and job matching (never creates jobs); sitemap lastModified bumped to 2026-10-28.
**Visible, waiting on seo/visible (PR #3):** QBD bill-entry article (10-05) plus PO-matching article (10-12). Still unmerged (~3 weeks). No new article (Wednesday).
**Visibility check (5 searches):** purchasomatic.com absent everywhere, including the brand search "purchasomatic" (no results at all, site still looks unindexed). "import vendor invoices into QuickBooks Desktop automatically": SaasAnt, Lido, Intuit community, commonsku; results say QBD has no built-in automation (CSV/IIF only), an open angle. "email vendor invoices to QuickBooks automatically bookkeeper": tailride, Gmail Payable add-on, n8n, Fiverr. "match purchase orders to invoices QuickBooks flag price mismatch": getply, Matchy Match, Zoho; QuickBooks has no native 3-way match. "automate job costing materials supplier invoices QuickBooks contractor": handoff, knowify, simpro, milner AP automation for contractors.
**Backlog (top):**
1. Owner: merge PR #3, then add both new posts to llms.txt and llms-full.txt.
2. Owner: verify site in Google Search Console and submit sitemap (brand search returns nothing, so indexing is the main blocker).
3. Add FAQ sections to the two older posts; QBD FAQ on home (visible, seo/visible).
4. Next visibility check 2026-11-04.

## 2026-10-27
**Changed (invisible, master):** BlogPosting JSON-LD on all 4 posts now has inLanguage (en-US) and isPartOf (Blog entity linking to /blog).
**Visible, waiting on seo/visible (PR #3):** QBD bill-entry article (10-05) plus PO-matching article (10-12). Still unmerged (~3 weeks). No new Monday article.
**Checks:** npm ci, tsc and next build pass.
**Visibility check:** not due (next 2026-10-28).
**Backlog (top):**
1. Owner: merge PR #3, then add both new posts to llms.txt and llms-full.txt.
2. Owner: verify site in Google Search Console and submit sitemap.
3. Add FAQ sections to the two older posts (visible, seo/visible); QBD FAQ on home.
4. Visibility check 2026-10-28.

## 2026-10-26
**Changed (invisible, master):** New public/llms-full.txt (workflow in four steps, features, pricing, quick answers, page list) for AI assistants; linked from llms.txt; '/llms-full.txt' added to publicMarketingPaths in src/proxy.ts (the one allowed line).
**Visible, waiting on seo/visible (PR #3):** QBD bill-entry article (10-05) plus PO-matching article (10-12). Still unmerged (~3 weeks). No new Monday article: PR #3 still has two unreviewed articles.
**Visibility check:** not due (last 2026-10-21; next 2026-10-28).
**Backlog (top):**
1. Owner: merge PR #3, then add both new posts to llms.txt and llms-full.txt.
2. Owner: verify site in Google Search Console and submit sitemap.
3. Add QBD FAQ to home (visible, seo/visible); FAQ sections on the two older posts.
4. Fix 9 pre-existing eslint errors in public pages.
5. Visibility check 2026-10-28.

## 2026-10-23
**Changed (invisible, master):** robots.txt now has explicit allow rules for AI/search crawlers (GPTBot, OAI-SearchBot, ChatGPT-User, PerplexityBot, ClaudeBot, Claude-SearchBot, Google-Extended) with the same app-route disallows as everyone else.
**Visible, waiting on seo/visible (PR #3):** QBD bill-entry article (10-05) plus PO-matching article (10-12). Still unmerged (~3 weeks).
**Visibility check:** not due (last 2026-10-21; next 2026-10-28).
**Backlog (top):**
1. Owner: merge PR #3, then add both new posts to llms.txt.
2. Owner: verify site in Google Search Console and submit sitemap.
3. Add QBD FAQ to home (visible, seo/visible); FAQ sections on the two older posts.
4. Fix 9 pre-existing eslint errors in public pages.

## 2026-10-22
**Changed (invisible, master):** llms.txt now lists all four monthly plans (Starter $20/50, Basic $40/100, Professional $76/200, Business $180/500 credits, with per-transaction rates, from the pricing source data); sitemap lastModified bumped to 2026-10-22.
**Visible, waiting on seo/visible (PR #3):** QBD bill-entry article (10-05) plus PO-matching article (10-12). Still unmerged (~3 weeks). No new article (Thursday).
**Visibility check:** not due (last 2026-10-21; next 2026-10-28).
**Backlog (top):**
1. Owner: merge PR #3, then add both new posts to llms.txt.
2. Owner: verify site in Google Search Console and submit sitemap.
3. Add QBD FAQ to home (visible, seo/visible); FAQ sections on the two older posts.
4. Fix 9 pre-existing eslint errors in public pages.

## 2026-10-21
**Changed (invisible, master):** Per-page Twitter card tags (title, description, image) on home, pricing, help, blog index and all 4 posts (previously only a site-wide image, no per-page title/description).
**Visible, waiting on seo/visible (PR #3):** QBD bill-entry article (10-05) plus PO-matching article (10-12). Still unmerged (~3 weeks). No new Monday article.
**Checks:** npm ci, tsc and next build pass.
**Visibility check (3 searches):** purchasomatic.com absent for "automatically create QuickBooks bills from emailed vendor invoices with job costing" (a Gmail-sidebar add-on listing appeared), "match purchase order to vendor bill QuickBooks Online discrepancies automatically" (ApprovalMax, Intuit community, Quartzy; sources say QBO has no native auto PO-to-bill match, which is an open angle for the PO article), and brand search "purchasomatic" (nothing; site still appears unindexed). Next check 2026-10-28.
**Backlog (top):**
1. Owner: merge PR #3, then add both new posts to llms.txt.
2. Owner: verify site in Google Search Console and submit sitemap (brand search still returns nothing).
3. Add QBD FAQ to home (visible, seo/visible); FAQ sections on the two older posts.
4. Fix 9 pre-existing eslint errors in public pages.

## 2026-10-20
**Changed (invisible, master):** llms.txt Quick answers expanded (who it is for, QuickBooks Online, auto-publish safeguards, free trial); sitemap lastModified for marketing pages bumped to 2026-10-20.
**Visible, waiting on seo/visible (PR #3):** QBD bill-entry article (10-05) plus PO-matching article (10-12). Still unmerged (about 2 weeks). No new Monday article.
**Checks:** npm ci, tsc and next build pass.
**Visibility check:** not due (last 2026-10-14; next 2026-10-21).
**Backlog (top):**
1. Owner: merge PR #3, then add both new posts to llms.txt.
2. Owner: verify site in Google Search Console and submit sitemap.
3. Add QBD FAQ to home (visible, seo/visible); FAQ sections on the two older posts.
4. Fix 9 pre-existing eslint errors in public pages.
5. Visibility check 2026-10-21.

## 2026-10-19
**Changed (invisible, master):** Home and site-default <title> shortened to ~66 chars ("Vendor Invoice & Purchase Order Capture for QuickBooks", was ~90 and truncating); home/default meta description rewritten to ~150 chars and now mentions QuickBooks Online and Desktop (was 190 chars, truncating).
**Visible, waiting on seo/visible (PR #3):** QBD bill-entry article (10-05) plus PO-matching article (10-12). Still unmerged (two weeks). No new Monday article: PR #3 has two unmerged articles, adding more would pile up unreviewed content.
**Checks:** tsc and next build pass.
**Visibility check:** not due (last 2026-10-14; next ~2026-10-21).
**Backlog (top):**
1. Owner: merge PR #3, then add both new posts to llms.txt.
2. Owner: verify site in Google Search Console (a verification tag is already in layout) and submit sitemap.
3. Add QBD FAQ to home (visible, seo/visible); add FAQ sections to the two older posts so FAQPage JSON-LD can be added.
4. Fix 9 pre-existing eslint errors in public pages.
5. Visibility check 2026-10-21.

## 2026-10-16
**Changed (invisible, master):** BreadcrumbList JSON-LD added to /blog, /privacy and /terms; root layout now sets robots metadata with max-snippet/max-image-preview:large/max-video-preview (allows rich snippets and large previews).
**Visible, waiting on seo/visible (PR #3):** QBD bill-entry article (10-05) plus PO-matching article (10-12). Still unmerged. Nothing new added.
**Checks:** tsc and next build pass.
**Visibility check:** not due (last 2026-10-14; next ~2026-10-21).
**Backlog (top):**
1. Owner: merge PR #3, then add both new posts to llms.txt.
2. Owner: verify site in Google Search Console and submit sitemap.
3. Add QBD FAQ to home (visible, seo/visible).
4. Fix 9 pre-existing eslint errors in public pages.
5. Monday 2026-10-19 article only if PR #3 merged or stalled.

## 2026-10-15
**Changed (invisible, master):** HowTo JSON-LD (3 guides: connect QuickBooks, email forwarding, first invoice) on /help, generated from the page's own content so it stays in sync. Image alt audit: all public images/video already fine.
**Visible, waiting on seo/visible (PR #3):** QBD bill-entry article (10-05) plus PO-matching article (10-12). Still unmerged. Nothing new added.
**Checks:** tsc and next build pass.
**Visibility check:** not due (last 2026-10-14; next ~2026-10-21).
**Backlog (top):**
1. Owner: merge PR #3, then add both new posts to llms.txt.
2. Owner: verify site in Google Search Console and submit sitemap.
3. Add QBD FAQ to home (visible, seo/visible).
4. Fix 9 pre-existing eslint errors in public pages.
5. Monday 2026-10-19 article only if PR #3 merged or stalled.

## 2026-10-14
**Changed (invisible, master):** Pricing page now has SoftwareApplication JSON-LD listing the free trial plus all four paid plans (built from the same plan data as the page); sitemap lastModified for marketing pages bumped to 2026-10-14.
**Visible, waiting on seo/visible (PR #3):** QBD bill-entry article (10-05) plus PO-matching article (10-12). Nothing new added; branch is one commit behind master (rebase when next adding to it).
**Checks:** tsc and next build pass.
**Visibility check (3 searches):** purchasomatic.com absent for "import vendor invoices into QuickBooks Desktop automatically" (SaasAnt, Lido, Intuit community, invoicedataextraction dominate; answers say QBD has no native automatic option, so a clear "automatic" angle is open), "automate job costing materials invoices QuickBooks contractor" (Udemy, coefficient, handoff, knowify, levelset), and brand search "purchasomatic" (no site pages at all; site appears still unindexed).
**Backlog (top):**
1. Owner: merge PR #3, then add both new posts to llms.txt.
2. Owner: verify site in Google Search Console and submit sitemap (brand search returns nothing).
3. Add QBD FAQ to home (visible, seo/visible).
4. Fix 9 pre-existing eslint errors in public pages.
5. Next Monday (2026-10-19) article only if PR #3 is merged or stalled; consider topic: inventory/job material costing workaround alternatives.

## 2026-10-13
**Changed (invisible, master):** Blog index title now keyword-specific ("QuickBooks Invoice, Bill and Purchase Order Guides"); VideoObject JSON-LD added to home for the demo video.
**Visible, waiting on seo/visible (PR #3):** QBD bill-entry article (10-05) plus PO-matching article (10-12). Nothing new added.
**Checks:** tsc and next build pass.
**Visibility check:** not due (next ~2026-10-14).
**Backlog (top):**
1. After PR #3 merges: add both new posts to llms.txt.
2. Visibility check ~2026-10-14.
3. Add QBD FAQ to home (visible, seo/visible).
4. Owner: submit sitemap in Google Search Console.
5. Fix 9 pre-existing eslint errors in public pages.

## 2026-10-12
**Changed (invisible, master):** mainEntityOfPage added to Article JSON-LD on the 2 posts missing it; Open Graph article publishedTime + author added on all 4 posts.
**Visible, waiting on seo/visible (PR #3):** QBD bill-entry article (10-05) plus new Monday article "How to match vendor invoices to purchase orders in QuickBooks" with FAQ.
**Checks:** tsc and next build pass.
**Visibility check:** not due (next ~2026-10-14).
**Backlog (top):**
1. After PR #3 merges: add both new posts to llms.txt.
2. Add QBD FAQ to home (visible, seo/visible).
3. Owner: submit sitemap in Google Search Console.
4. Fix 9 pre-existing eslint errors in public pages.
5. Visibility check ~2026-10-14.

## 2026-10-09
**Changed (invisible, master):** Signup now has its own title/description/canonical/OG ("Sign up free: 25 trial credits, no card"); Login has title/description/canonical; forgot/reset-password pages set noindex; robots.txt now also disallows /admin and /forgot-password (new layout.tsx files in src/app/(auth)/{signup,login,forgot-password,reset-password}).
**Visible, waiting on seo/visible (PR #3):** QBD bill-entry article, still unmerged. Nothing new added.
**Checks:** tsc and next build pass.
**Visibility check:** not due (next ~2026-10-14).
**Backlog (top):**
1. After PR #3 merges: add new post to llms.txt.
2. Add QBD FAQ to home (visible, seo/visible).
3. Article on matching POs to bills in QuickBooks (Monday 2026-10-12).
4. Owner: submit sitemap in Google Search Console.
5. Fix 9 pre-existing eslint errors in public pages.

## 2026-10-08
**Changed (invisible, master):** Organization JSON-LD on home now has a ContactPoint (support email); Open Graph tags added to /privacy and /terms; llms.txt quick answers expanded (scanned PDFs, duplicates, PO matching, done-for-you setup).
**Visible, waiting on seo/visible (PR #3):** QBD bill-entry article, still unmerged. Nothing new added.
**Checks:** tsc and next build pass.
**Visibility check:** not due (last 2026-10-07; next ~2026-10-14).
**Backlog (top):**
1. After PR #3 merges: add new post to llms.txt.
2. Add QBD FAQ to home (visible, seo/visible).
3. Article on matching POs to bills in QuickBooks (Monday 2026-10-12).
4. Owner: submit sitemap in Google Search Console.
5. Fix 9 pre-existing eslint errors in public pages.

## 2026-10-07
**Changed (invisible, master):** Help and Pricing page titles/descriptions rewritten to be keyword-specific (were "Help & Support" / "Pricing"); BreadcrumbList JSON-LD added to /help and /pricing (new PageBreadcrumbJsonLd in blog/breadcrumb-jsonld.tsx).
**Visible, waiting on seo/visible (PR #3):** QBD bill-entry article, still unmerged. Nothing new added.
**Checks:** tsc and next build pass.
**Visibility check (3 searches):** purchasomatic.com absent for "email vendor invoices to QuickBooks automatically coded to job" (Tailride, Payable, n8n, Intuit forwarding dominate), "enter vendor bills in QuickBooks Desktop from PDF" (Intuit help, Lido, invoicedataextraction), and brand search "purchasomatic" (no site pages; engine suggests it's unknown). Site still appears unindexed: owner should verify in Search Console and submit sitemap.
**Backlog (top):**
1. After PR #3 merges: add new post to llms.txt.
2. Add QBD FAQ to home (visible, seo/visible).
3. Article on matching POs to bills in QuickBooks (Monday 2026-10-12).
4. Owner: submit sitemap in Google Search Console.
5. Fix 9 pre-existing eslint errors in public pages.
Next visibility check ~2026-10-14.

## 2026-10-06
**Changed (invisible, master):** WebSite JSON-LD on home; Blog + BlogPosting list JSON-LD on blog index; "Quick answers" section (what/how/cost/QBD/job costing) in public/llms.txt for AI search.
**Visible, waiting on seo/visible (PR #3):** QBD bill-entry article, still unmerged. Nothing new added.
**Checks:** tsc and next build pass.
**Visibility check (4 searches):** purchasomatic.com still absent for QBD email-PDF import, PO-to-invoice matching, and contractor job-coded bill entry; brand search "purchasomatic" shows no site pages at all (worse than 09-30, when /help appeared) - likely not indexed yet; suggest owner submit sitemap in Google Search Console. SERPs dominated by Intuit docs, n8n/automation workflow pages, third-party AP vendors.
**Backlog (top):**
1. After PR #3 merges: add new post to llms.txt.
2. Add QBD FAQ to home (visible, seo/visible).
3. Article on matching POs to bills in QuickBooks (Monday 2026-10-12).
4. Owner: verify site in Google Search Console and submit sitemap.
5. Fix 9 pre-existing eslint errors in public pages.
Next visibility check ~2026-10-13.

## 2026-10-05
**Changed (invisible, master):** Article JSON-LD on all 4 posts now has publisher url + logo ImageObject and an image (Google Article rich-result fields).
**Visible, waiting on seo/visible (PR #3):** new post "How to Enter Vendor Bills in QuickBooks Desktop" with FAQ/JSON-LD, registered in posts.ts. After merge: add it to public/llms.txt key pages (invisible, do not link before it's live) and add its link to sitemap (automatic).
**Checks:** tsc and next build pass on master and seo/visible. Visibility check due ~2026-10-07.
**Backlog (top):**
1. After PR #3 merges: add new post to llms.txt.
2. Add QBD FAQ to home (visible, seo/visible).
3. Article on matching POs to bills in QuickBooks (next Monday 2026-10-12).
4. Visibility check 2026-10-07.
5. Fix 9 pre-existing eslint errors in public pages.

## 2026-10-02
**Changed (invisible, master):**
- Page-level Open Graph on home, pricing, help, blog index and all 4 posts now includes siteName and the logo image (previously overridden to none).
- Home SoftwareApplication JSON-LD: added featureList and a separate free-trial Offer (25 credits, $0) alongside the $20 starting plan.
**Checks:** tsc and next build pass. Visibility check not due until ~2026-10-07.
**Visible changes waiting on seo/visible:** none (branch not created yet).
**Backlog (top):**
1. Monday 2026-10-05 article (visible, seo/visible): QuickBooks Desktop vendor bill / PDF invoice import + FAQ.
2. Add QBD FAQ to home (visible).
3. Article on matching POs to bills in QuickBooks.
4. Fix 9 pre-existing eslint errors in public pages.
5. Weekly visibility check on 2026-10-07.

## 2026-10-01
**Changed (invisible, master):**
- BreadcrumbList JSON-LD on all 4 blog posts (new src/app/blog/breadcrumb-jsonld.tsx).
- Site-wide default Open Graph (siteName, locale, logo image) and Twitter card in root layout. Note: pages that define their own openGraph override these defaults.
- sitemap.ts: replaced `new Date()` lastModified with fixed dates so the value only changes when content does.
**Checks:** tsc and next build pass. Visibility check skipped (done 2026-09-30; next due ~2026-10-07).
**Visible changes waiting on seo/visible:** none (branch not created yet).
**Backlog (top):**
1. Monday 2026-10-05 article (visible, seo/visible): QuickBooks Desktop vendor bill / PDF invoice import + FAQ.
2. Add QBD FAQ to home (visible) now that Pricing/Help say Desktop is supported.
3. Add og:image to page-level openGraph on home/pricing/blog posts (invisible).
4. Article on matching POs to bills in QuickBooks.
5. Fix 9 pre-existing eslint errors in public pages (visible-neutral but touches code).

## 2026-09-30 (first run)
**Checked:** metadata on all public pages, robots, sitemap, structured data, llms.txt (absent).
**Changed:**
- Fixed doubled title suffix ("Pricing — Purchasomatic | Purchasomatic") on pricing, help, privacy, terms.
- Added canonical URLs + Open Graph on home, pricing, help, blog index; canonical on privacy/terms; added meta descriptions to privacy/terms.
- Added canonical + OG to the two older posts (vendor-invoices, purchase-orders) that lacked them.
- Added Organization JSON-LD on home; FAQPage JSON-LD on pricing.
- Added public/llms.txt.
**Visibility check (4 searches):** purchasomatic.com did NOT appear for "import vendor invoices into QuickBooks Desktop automatically", "match purchase orders to vendor invoices QuickBooks automatically", or "automate job costing materials invoices QuickBooks contractor". Results were dominated by Intuit community/support threads, third-party AP-automation vendor blogs, and contractor-software blogs. Brand search "purchasomatic" shows only /help (and Samuel Purchas noise); home/pricing not shown.
**Open issue:** pricing FAQ and help page say QuickBooks Desktop is "in development", but code has a Web Connector implementation and blog/llms.txt say Desktop is supported. Owner should confirm and align copy.
**Lint:** 9 pre-existing eslint errors (react/no-unescaped-entities etc.) in public pages; not from this work. `next lint` isn't configured (script is `eslint`).
**Queued ideas:**
- Monday article: "Enter a vendor bill in QuickBooks Desktop" / QBD PDF invoice import (gap seen in search).
- Article on matching POs to bills in QuickBooks (manual steps + flags mismatches).
- BreadcrumbList on posts; add FAQ + canonical-style JSON-LD parity to the two older posts; image alt audit on home.
- Resolve the QBD copy conflict above, then add QBD FAQ to home.
- Re-run brand search next week to see whether home gets indexed.
