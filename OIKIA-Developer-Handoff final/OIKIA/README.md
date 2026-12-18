# OIKIA website handoff

17 December 2026 • Revision 1f4d0b49b0d9341bd284c17992f1991ad33e25ed

[Private reference site](https://oikia.taribor-ajue-9659.chatgpt.site)

## Choose a starting point

- Edit the Next.js project in `source/`. The original assets used by the site are in `source/public/`. The inventory lists every file and its size.
- Deploy the contents of `static-site/` at the web root for the prebuilt version. Keep `_next`, all route text files, assets and the 404 page. The host must serve extensionless paths such as /about from /about.html. On Nginx use `try_files $uri $uri.html $uri/ =404;` inside the root location. Avoid routing every path to index.html.
- For a Git-based host, set the project root to `source`, use `npm ci` to install, `npm run build` to build and publish `out`. The exported site needs no application server. Use a separate staging URL until approvals are complete. Review dependency updates before public launch.

## Local development

Built with Node.js 24, npm, Next.js 15.5.29 and React 19.1.8. From the extracted OIKIA directory run

```sh
cd source
npm ci
npm run dev
```

Open http://localhost:3000. Stop the development server before running `npm run build`. Each build generates a fresh `source/out/`. Deploy that output after changes. The supplied static-site folder is a snapshot. The default Next start command does not serve a static export.

## Editing guide

| URL | Component under source/components |
| --- | --- |
| / | HomePage.jsx |
| /about | AboutPage.jsx |
| /services-work | ServicesPage.jsx and ServiceExplorer.jsx |
| /pod-creators-africa | CommunityPage.jsx |
| /blog | BlogPage.jsx, labelled Newsletters |

The route files and metadata are in app/. Global styling lives in app/globals.css. SiteHeader.jsx and SiteFooter.jsx control navigation and credits. content.jsx contains service descriptions, stories and draft legal copy. ModalProvider.jsx controls dialogs. RequestForm.jsx handles form fields and email drafts. Homepage section numbers were removed in this revision.

## Before launch

1. Enquiries, discovery calls and community membership requests open a mailto draft addressed to oikiaproduction@gmail.com. Visitors must send it themselves. There is no server submission, stored signup or automatic booking. Confirm the public contact address. For direct enquiries connect a server-side mail service, validate inputs, add spam protection and show success only after acceptance.
2. Obtain Damilola Oyeleke’s Calendly event URL for free 20-minute discovery calls. Keep the one-hour consultation separate. Connect the approved PodCreators Africa mailing list endpoint and verify consent.
3. Newsletters use podcastscwt.substack.com. The browser tries the public /feed and falls back to the chronological archive. Test cross-origin access on the production domain. Validate subscriptions and article links.
4. Obtain approved privacy, terms and cookie text. Check client permissions before naming projects and confirm rights for testimonials, photography, workshop artwork, video and fonts. Check domain and DNS with the owner. No accounts, credentials, private Git history or hosting access are included.
5. Test direct loads and refreshes on all five paths, mobile navigation, the work anchor, service accordions, dialog close and keyboard controls, required fields, reduced motion, email handoff and external links. Confirm HTTPS before switching DNS.
