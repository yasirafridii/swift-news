# Swift News website

A responsive Next.js news homepage with cached RSS headlines, category pages, Supabase newsletter signups, and a protected editorial dashboard.

## 1. Upload to GitHub from iPhone
1. Download and extract `swift-news-website.zip` using the iPhone Files app.
2. Open https://github.com/yasirafridii/swift-news
3. Choose **Add file → Upload files**.
4. Upload the *contents* of the extracted `swift-news-website` folder (not the outer folder and not the ZIP).
5. Commit to the `main` branch. Keep `.gitignore`; do not upload `.env.local`.

## 2. Vercel
The existing Vercel project should deploy automatically after the GitHub commit. Wait for the deployment to show **Ready**, then open the production domain.

## 3. Supabase environment variables
The Vercel project already had these variables added in the previous setup. Confirm they exist for Production, Preview and Development:
- `NEXT_PUBLIC_SUPABASE_URL`
- `NEXT_PUBLIC_SUPABASE_ANON_KEY` (use the Supabase publishable/anon key)

If you change variables, redeploy the project.

## 4. Admin account
1. In Supabase → Authentication → Users, create your own user with your own password, or use the sign-up flow you control.
2. Copy that user's UUID.
3. In Supabase → SQL Editor, run the SQL below after replacing `YOUR_AUTH_USER_UUID` with the UUID:
```sql
insert into public.user_roles (user_id, role)
values ('YOUR_AUTH_USER_UUID', 'admin')
on conflict (user_id) do update set role = 'admin';
```
4. Open `/admin` on the website and sign in with that account.

Never share your password or service-role key. Do not put a service-role key in a `NEXT_PUBLIC_` variable.

## 5. Database tables expected
This project expects the existing tables:
- `public.news_articles`
- `public.newsletter_subscribers`
- `public.user_roles`

The public newsletter form requires an INSERT policy for anonymous users. The admin dashboard requires the configured admin/editor policies for article management and role lookup.

## Notes
- RSS content and images belong to their publishers. Swift News displays headlines/excerpts and links readers to the original article.
- RSS feeds are cached for 10 minutes. Third-party feeds may occasionally be unavailable or change format.
- The Audio, Video, Live, Weather and other navigation sections are currently starter category pages; they are not yet dedicated live media/weather products.
- No paid domain is included. The configured canonical URL is the current Vercel URL; update metadata/sitemap when a custom domain is purchased.


Published articles created in `/admin` are shown on the homepage and category pages and open on their own `/article/[slug]` page. RSS headlines link to their original publishers.
