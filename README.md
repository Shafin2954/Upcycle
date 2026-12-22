# Upcycle Khaddo

A shop website for a food-waste project in Bangladesh: surplus produce, sorted and sold as vegetable packs, snacks and powders. Visitors can browse, fill a cart, order, and see their past orders. An admin page lists users and orders.

**Live:** https://v0-upcycle-23.vercel.app

![The home page](docs/screenshot.webp)

Built with Next.js, Tailwind and Supabase, started in [v0](https://v0.app/chat/c8hkS50ziTq). Changes made in v0 are pushed here, and Vercel deploys from this repo.

## Run it

```bash
pnpm install
```

```bash
pnpm dev
```

Needs a Supabase project and a `.env.local` file:

```env
NEXT_PUBLIC_SUPABASE_URL=...
NEXT_PUBLIC_SUPABASE_ANON_KEY=...
```

## Database

Run the files in `scripts/` in order in the Supabase SQL editor. **Do not skip `004_admin_only_access.sql`:** `003` lets anyone read every order and profile, and `004` closes that.

To make someone an admin, have them sign up on the site, then run:

```sql
INSERT INTO public.admins (user_id)
SELECT id FROM auth.users WHERE email = 'you@example.com';
```

They can then sign in at `/dashboard`.
