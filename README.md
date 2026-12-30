# The MINDS Foundation website

The finished site is in `public/`. There is nothing to build: Netlify reads `netlify.toml` and publishes that folder.

## 1. Put it on GitHub
Use GitHub Desktop (desktop.github.com). The site has more than 100 files, and GitHub's website takes at most 100 per upload.

1. Unzip `minds-website.zip`. You get a folder called `minds-website`.
2. In GitHub Desktop, sign in, then choose File > New repository. Name it `minds-website`.
3. Choose Repository > Show in Finder. Copy `public`, `netlify.toml` and this README into that folder, replacing the README if asked.
4. Back in GitHub Desktop, type "First version" in the Summary box and click Commit.
5. Click Publish repository. Keep it under **your own account**. Netlify needs its paid Pro plan to use a private repository owned by a GitHub organization.

**Prefer the GitHub website?** Upload in two rounds to stay under the limit:
1. On your computer, move the `img` folder out of `public` and onto your desktop.
2. Create the repository on github.com, choose Add file > Upload files, and drag in `public`, `netlify.toml` and `README.md`. Commit.
3. On GitHub, open the `public` folder, choose Add file > Upload files, and drag in the `img` folder. Commit.

## 2. Connect Netlify
1. Sign up at netlify.com with your GitHub account.
2. Choose Add new project > Import an existing project > GitHub. When GitHub asks, give Netlify access to `minds-website` only.
3. Leave the build command empty. The publish directory should say `public`. Deploy.
4. Open the address ending in `netlify.app` and look around. If it asks visitors to log in, change the project's visibility to public.

After this, every change you push to GitHub goes live by itself.

## 3. Turn on the forms
1. In Netlify, open Forms and choose Enable form detection.
2. Forms are only picked up on the next deploy, so go to Deploys and trigger a new one. You should then see three forms: `contact`, `get-involved` and `newsletter`.
3. Under Forms > Submission notifications, add an email notification. An address outside your Netlify team may have to confirm by email first.
4. Send yourself a test from the Contact page.

## 4. Test before moving the domain
- On the Donate page, check that the Pledge form appears, then make a small real gift.
- Click the Give, Facebook, podcast and Amazon links once.
- Open the site on your phone.

## 5. Point mindsfoundation.org at Netlify, without touching email
Your email depends on MX and TXT records. Leave those alone. You only change the web records.

1. Take a screenshot of all your current DNS records first.
2. In Netlify, open Domain management and add `www.mindsfoundation.org`. Netlify adds `mindsfoundation.org` as well. Keep `www` as the primary domain.
3. If Netlify offers to take over your nameservers (Netlify DNS), say no and keep your current DNS. Moving nameservers without copying the MX records would stop your email.
4. Where your domain is managed, set these two records. Use the exact values Netlify shows you if they differ.

| Type | Name | Value |
|---|---|---|
| CNAME | `www` | your address ending in `.netlify.app` |
| A | `@` | `75.2.60.5` |

   If the domain is managed in Squarespace: Domains > your domain > DNS > DNS settings. Delete only the "Squarespace Defaults" group, then add the two records under Custom Records.
5. Do not delete or edit any MX, SPF, DKIM, DMARC or other TXT record.
6. Changes can take up to 48 hours. Netlify adds the security certificate (https) once it sees the records.
7. Send an email to and from an @mindsfoundation.org address to confirm that email still works.

To undo the move, put the old web records back from your screenshot.

## 6. Afterwards
- Keep the Squarespace site for a few weeks as a fallback. If you cancel its website plan later, Squarespace says a domain and Google Workspace bought there stay active and are billed separately.
- Before cancelling, download the self-care PDF, orders and anything else you want. The self-care link still opens the copy stored on Squarespace.
- Add the site in Google Search Console and submit `https://www.mindsfoundation.org/sitemap.xml`.

## Costs
Netlify's Free plan has 300 credits a month. Each published change uses 15 and each GB of traffic uses 20. If the credits run out, **the whole site goes offline** until the next month. Because this site lists crisis numbers, consider the Personal plan ($9 a month, 1,000 credits, with automatic top-up). Group small edits into one push to save credits. Form submissions are free.

## What is in here
- 11 new pages, plus 8 condition pages, 3 policy pages and 26 articles brought over from the current site, with their addresses unchanged
- `public/_redirects`: sends the old site's other addresses to the closest new page
- Donation search: a donate page written around "donate to mental health in India", with sourced facts, a donation FAQ, donation structured data, and a donate link on every article and condition page
- `sitemap.xml`, `robots.txt`, `llms.txt`, and metadata and structured data on every page

## Left out on purpose
- **Two patient stories** (`/blog/prataps-journey` and the Bahadarpur village visit). Both name a patient and their diagnosis, and one is a 9-year-old.
- **The shop.** This package has no shop, so its links go to Get involved. If you still sell merchandise, sort this out before moving the domain.
- **Staff bios, past events and old job posts.** Their links go to About, Learn or Get involved.

## Still to confirm
1. Impact numbers. The home page says 250,000 schoolchildren and teachers. The Impact page says 122,000 and 32,750, which add up to about 155,000.
2. Your legal name. The site uses "MINDS Mental Illness & Neurological Disorders Foundation, Inc.", taken from public listings for EIN 27-3235419. The newest tax filing I found there was for 2022, so confirm your 501(c)(3) status is current.
3. New US address and phone number.
4. The bipolar and depression caregiver manuals, which are broken links on the current site.
5. Policies were copied word for word. Have someone check them, because the site now uses Netlify and Pledge.

## Links
Every internal link and redirect was tested. Outside links:
- Eight dead or private links in the old articles were removed (the text stays). One link in the Terms pointed to another company's refund policy; it now points to yours.
- These could not be checked automatically, so click each once: Instagram, Facebook (page and fundraiser), LinkedIn, the Amazon manual, the Quarantined Minds podcast, the annual report (in a private window), and the YouTube videos on the condition pages.
- A few older news and health links in articles block automated checks and were left as they were.
