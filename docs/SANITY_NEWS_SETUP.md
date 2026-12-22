# Sanity news: setup and client handoff

The website now supports new news articles from Sanity. One published document supplies both the homepage news card and `/news/<slug>` (plus `/ja/news/<slug>`). English and Japanese use the current website layout. English is the fallback for untranslated Japanese content.

The existing articles remain in the repository with their original layouts and URLs. They are not imported into Sanity. The Studio prevents reusing those URLs. This integration is for adding and managing new articles; migrating the bespoke historical articles would be a separate change.

## 1. Create the client's Sanity project

1. Sign in at <https://www.sanity.io/manage> using an account owned by the client.
2. Create a project named **RoboFounders News**.
3. Use the **Free** plan. The temporary Growth trial is optional; this integration does not require Growth features.
4. Create or confirm a dataset named **production** with **Public** visibility. Public here means published content is readable; signing in is still required to edit or publish.
5. Copy the **Project ID** from the project settings. It is a public identifier, not an API token.

Do not store confidential material in the public dataset. No API token is needed for the website.

## 2. Configure allowed website origins

In the Sanity project, open **API → CORS origins** and add these exact origins, without paths:

| Origin | Allow credentials |
| --- | --- |
| `https://www.robofounders.ai` | Off |
| `https://robofounders.ai` | Off |
| `http://localhost:3000` | Off (local website testing) |

If the real production domain differs, add that origin too. Add a specific Vercel preview origin only when you need to test that deployment; a new preview hostname needs its own entry.

For Studio editing, ensure `http://localhost:3333` and the eventual `https://<studio-name>.sanity.studio` origin are allowed **with credentials enabled**. Sanity's dev/deploy prompts may offer to add these for you. Website origins do not need credentials.

## 3. Configure and run the Studio

From the repository root in PowerShell:

```powershell
cd studio
Copy-Item .env.example .env.local
```

Edit `studio/.env.local`:

```dotenv
SANITY_STUDIO_PROJECT_ID=YOUR_REAL_PROJECT_ID
SANITY_STUDIO_DATASET=production
```

Then run (Node.js 22.12 or later is required by the pinned Studio version):

```powershell
npm ci
npm run check:schema
npx sanity login
npm run dev
```

Open `http://localhost:3333`, sign in, and check that **News articles** is visible. Use the Studio supplied in this repository rather than creating another Studio with a different schema.

To publish the editor dashboard to Sanity's hosting:

```powershell
npm run deploy
```

Choose an available Studio hostname, such as `robofounders-news` if available. Give the client the actual URL returned by the command. The client can use this dashboard without running anything locally. Recheck the Studio CORS entry if sign-in fails.

The Studio is a separate application. It is not included in the main website bundle, and there is no website `/admin` route. Deploy the Studio again only after changing its schema or configuration.

## 4. Connect the website locally

In a second terminal, from the repository root:

```powershell
cd frontend
Copy-Item .env.example .env.local
```

Edit `frontend/.env.local`:

```dotenv
REACT_APP_SANITY_PROJECT_ID=YOUR_REAL_PROJECT_ID
REACT_APP_SANITY_DATASET=production
```

Run `npm start`. Restart the development server after changing environment variables.

If these variables are absent, the website continues to serve its existing news. The website reads published documents through Sanity's public CDN API; it never writes to Sanity or exposes an API token.

## 5. Connect production in Vercel

In the existing website's **Vercel project → Settings → Environment Variables**, set:

| Name | Value |
| --- | --- |
| `REACT_APP_SANITY_PROJECT_ID` | The same real project ID used by Studio |
| `REACT_APP_SANITY_DATASET` | `production` |

Apply to **Production**, and to **Preview** if testing there. Commit/deploy the code changes, then redeploy the website after setting the variables because React embeds them during the build. Keep the current website build command and output directory.

Do not add `SANITY_AUTH_TOKEN`, write tokens, or read tokens to any `REACT_APP_*` variable. Do not commit `.env.local` files.

After this one-time website deployment, ordinary news publishing needs **no Git commit, developer action, Vercel webhook, or website rebuild**. Visitors fetch published content when the app opens. Allow for Sanity CDN cache propagation, then refresh to see edits. An already open page does not subscribe to live changes; refresh it to fetch again.

## 6. Invite the client

Use **Sanity Manage → project → Members** to invite the client's own account. The Free plan offers Administrator and Viewer roles; someone who writes and publishes on Free needs **Administrator** access. This also gives them project management powers. Restricted Editor permissions require a paid plan. When the Growth trial ends, verify the publishing account still has the required role.

## Client publishing instructions

1. Open the deployed Studio and sign in.
2. Under **News articles**, create a new article.
3. Fill in English title, summary and cover image description; add Japanese if available.
4. Click **Generate** beside **Article URL**. Leave this URL unchanged after publishing.
5. Set the publication date to now or a past date.
6. Upload a cover image. Choose **Fill image area** for photos or **Show entire image** for posters/logos.
7. Add one or more article sections. Each section supports text, an image with a description/caption, a quote and bullet points. Drag sections to reorder them. Use blank lines between paragraphs and `**bold**`, `*italic*`, or `[link text](https://example.com)` within body text.
8. Optionally upload a compressed MP4/WebM video and add an HTTPS original-source link.
9. Click **Publish**. Refresh the website after cache propagation: the article appears before the historical news, with new Sanity articles ordered newest first.

Saving a draft does not publish it. Click **Publish** again after editing to update the website. Unpublish to remove a Sanity article from the homepage and make its article URL unavailable after cache propagation and a refresh. Future-dated published articles are hidden until a visit after their date; this is a website date filter, not Sanity's paid scheduled-publishing workflow.

## Verify before handing over

- Create a draft with a unique title: it must not appear on the public website.
- Publish it: confirm its homepage card and direct article URL, including opening the URL in a fresh tab.
- Switch to Japanese and check translated text or English fallback.
- Change the summary and publish: confirm both the card and article update on refresh.
- Unpublish: confirm the card disappears and the article shows the not-found page on refresh.
- Open an older article: its original layout should still work.

If no new article appears, check the dataset is public, the IDs match, the date is not in the future, the document is published, and the website origin is allowed by CORS. Check the browser Network panel for a failed Sanity query. A query failure preserves historical news and gives direct new-article visitors a retry button.

The existing site's metadata is rendered by React in the browser, and its checked-in sitemap remains static. This change does not add server rendering, automatic social preview generation, or automatic sitemap updates for CMS articles. Those can be added separately if required.

Monitor document, asset, API and bandwidth usage in Sanity Manage. Large videos and high traffic can exceed the Free plan quotas.

References: [Sanity Studio deployment](https://www.sanity.io/docs/studio/deployment), [environment variables](https://www.sanity.io/docs/studio/environment-variables), [Query API](https://www.sanity.io/docs/http-reference/query), [pricing and roles](https://www.sanity.io/pricing).
