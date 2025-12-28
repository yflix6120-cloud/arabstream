# Netlify Deployment Guide - Arab Stream IPTV

## ✅ Pre-Deployment Checklist

This guide ensures your Arab Stream IPTV platform is fully production-ready on Netlify with Supabase backend.

### Application Status
- ✅ Frontend: React + Vite (SPA)
- ✅ Backend: Supabase (PostgreSQL + Auth)
- ✅ Payment: PayPal Live Mode
- ✅ Messaging: Wasender API (WhatsApp)
- ✅ Styling: Tailwind CSS + Dark Theme
- ✅ Internationalization: Arabic + RTL Support
- ✅ SEO: Complete with meta tags, structured data, sitemap
- ✅ PWA: Progressive Web App manifest

---

## 🚀 Deployment Instructions

### Step 1: Connect Netlify MCP (If Not Already Done)

1. Click the [Open MCP popover](#open-mcp-popover) button
2. Search for "Netlify" and connect your account
3. Select the appropriate team/account

### Step 2: Deploy to Netlify

Once Netlify MCP is connected, the deployment will happen automatically using the deployment tools.

**Note:** Do NOT push to git manually. Use the deployment tool provided by the platform.

---

## 🔐 Required Environment Variables

These environment variables must be set in Netlify's Build & Deploy settings:

### Backend Configuration
```
VITE_SUPABASE_URL=https://yuidavxqxyhgigewgfaa.supabase.co
VITE_SUPABASE_ANON_KEY=eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6Inl1aWRhdnhxeHloZ2lnZXdnZmFhIiwicm9sZSI6ImFub24iLCJpYXQiOjE3NjIxMDA1MDMsImV4cCI6MjA3NzY3NjUwM30.jjUR6dwUE3TXyuIpNeSIHXGQVNSSzY_5fUHiUxa_JK0
```

### Payment Configuration
```
PAYPAL_SECRET_KEY=EMosXMy9TlIgFRm9hHS5NAdo2JJIpLo-66fcj4AaJFqepEt5MA7iNuJ7xd8bGbBYoyeaKm6LngwaD2FQ
```

**Set these in Netlify:**
1. Go to Site settings → Build & Deploy → Environment
2. Add each variable as shown above
3. Trigger a new deploy

---

## 📁 Build Configuration

Your `netlify.toml` is already configured:

```toml
[build]
  command = "npm run build:client"
  functions = "netlify/functions"
  publish = "dist/spa"

[functions]
  external_node_modules = ["express"]
  node_bundler = "esbuild"
  
[[redirects]]
  force = true
  from = "/api/*"
  status = 200
  to = "/.netlify/functions/api/:splat"
```

This configuration:
- Builds your React SPA to `dist/spa`
- Proxies `/api/*` requests to Netlify Functions
- Redirects all unknown routes to `index.html` (SPA routing)

---

## 🗄️ Supabase Backend Configuration

### Database Setup
Your Supabase project is already configured with:
- ✅ User profiles table
- ✅ IPTV credentials pool
- ✅ Trial credentials
- ✅ Subscriptions tracking
- ✅ Payments history

**Credentials:**
- Project ID: `yuidavxqxyhgigewgfaa`
- URL: `https://yuidavxqxyhgigewgfaa.supabase.co`
- Admin Phone: `+201151808631`
- Admin Password: `Yossef123$`

### RLS Policies (Row Level Security)
All tables have proper RLS policies configured:
- Profiles: Public read, authenticated update
- IPTV Credentials: Admin-only access
- Trial Credentials: Public read/write with proper filtering
- Subscriptions: User-isolated access

---

## 💳 PayPal Integration

### Live Mode Configuration
- ✅ Client ID: `AbiUprNzoossJzo_5QGTk_5w2HhET7JLtZgHsW2x3jaMTx7nm1k_WR3Dp_jgPF4jhg4Vag2HKFBQ4shH`
- ✅ Secret Key: Stored in environment variables
- ✅ Currency: EUR
- ✅ Status: Active and tested

### Subscription Plans
1. **3-Month Plan** - €15 (3 months access)
2. **6-Month Plan + 1 Free** - €20 (7 months total)
3. **12-Month Plan + 3 Free** - €30 (15 months total)
4. **24-Month Plan + 3 Free** - €50 (27 months total)

---

## 🤖 WhatsApp Integration

### Wasender API
- ✅ API Key: `2213fa3baf62f35fa647cc644bf4232603793afa618b2e2287291e3c2010ae0c`
- ✅ Status: Active
- Used for sending trial credentials via WhatsApp

---

## 📊 SEO & Domain Configuration

### Domain
- **Primary Domain:** `https://arabstream.store`
- **SSL:** Automatic via Netlify
- **DNS:** Configure your domain registrar to point to Netlify nameservers

### SEO Features Included
- ✅ Meta tags (Title, Description, Keywords)
- ✅ Open Graph tags (Facebook, Twitter, WhatsApp)
- ✅ JSON-LD structured data (Organization, Service, FAQPage)
- ✅ Sitemap: `/sitemap.xml`
- ✅ Robots file: `/robots.txt`
- ✅ PWA manifest: `/manifest.json`
- ✅ Canonical URLs
- ✅ Language tags (Arabic with RTL)

### SEO Setup Checklist
- [ ] Add your Google Analytics ID to `index.html`
- [ ] Verify domain in Google Search Console
- [ ] Submit sitemap to Google Search Console
- [ ] Add your domain to Google My Business
- [ ] Setup DNS CNAME records for Netlify

---

## 🔄 Application Flow

### User Journey
1. **Registration** (`/register`)
   - User enters phone + password
   - Auto-detects country based on geolocation
   - Creates account in Supabase

2. **Plans Selection** (`/plans`)
   - View 4 subscription plans
   - Protected route (auth required)

3. **Payment** (`/checkout/:planId`)
   - PayPal payment processing
   - Auto-assigns IPTV credentials from pool
   - Creates subscription record

4. **Dashboard** (`/dashboard`)
   - View assigned IPTV credentials
   - Device setup guides
   - Copy credentials functionality

### Free Trial Flow
1. **Free Trial Page** (`/free-trial`)
   - User enters phone number
   - System finds available trial credential
   - Sends via WhatsApp using Wasender API
   - Marks credential as used

2. **Admin Trial Management** (`/admin/free-trial`)
   - Admin login: `+201151808631` / `Yossef123$`
   - Add/edit trial credentials
   - View trial usage statistics

---

## 🐛 Critical Pages & Features

### Pages
- `/` - Homepage (public)
- `/register` - User registration (public)
- `/login` - User login (public)
- `/plans` - Subscription plans (protected)
- `/checkout/:planId` - PayPal checkout (protected)
- `/dashboard` - User dashboard with credentials (protected)
- `/free-trial` - Free trial request (public)
- `/admin/free-trial` - Trial admin panel (public)
- `/setup-guide` - Device setup instructions (public)
- `/admin` - Main admin panel (public)

### Features
- ✅ User Authentication (Phone + Password)
- ✅ PayPal Payment Processing
- ✅ Automatic Credential Assignment
- ✅ Subscription Expiration Tracking
- ✅ Trial Credential Management
- ✅ Admin Panel
- ✅ WhatsApp Notifications
- ✅ Device Setup Guides
- ✅ RTL/Arabic Support
- ✅ Dark Theme with Gold Accents

---

## 🧪 Testing Before Deployment

### Frontend
```bash
npm run build:client
npm run build
npm run dev
```

### Test Scenarios
1. ✅ Register with a new phone number
2. ✅ Login with registered credentials
3. ✅ Select a plan and proceed to checkout
4. ✅ Complete PayPal payment
5. ✅ Verify credentials appear on dashboard
6. ✅ Request free trial and verify WhatsApp message
7. ✅ Access admin panels
8. ✅ Verify RTL/Arabic text displays correctly
9. ✅ Test on mobile devices
10. ✅ Verify SEO meta tags in page source

---

## 🔗 Domain Configuration

### Netlify Custom Domain Setup
1. Go to Site settings → Domain management
2. Add custom domain: `arabstream.store`
3. Follow DNS configuration instructions
4. Wait for SSL certificate to generate (usually 5-10 minutes)

### DNS Configuration (Update at your registrar)
Replace default nameservers with Netlify's nameservers provided during setup.

---

## 📝 Monitoring & Maintenance

### Monitor Logs
- Netlify Build logs: Site settings → Build & Deploy → Deploys
- Runtime errors: Site settings → Functions (if using edge functions)
- Database: Supabase Dashboard → Logs

### Regular Checks
- [ ] Monitor Supabase database storage
- [ ] Check PayPal payment reports monthly
- [ ] Review trial credentials usage
- [ ] Monitor WhatsApp message delivery
- [ ] Check website uptime (use external monitoring)
- [ ] Review security advisories

---

## 🆘 Troubleshooting

### Build Issues
If the build fails:
1. Check Netlify build logs for specific errors
2. Verify all environment variables are set
3. Ensure dependencies are installed: `npm install`
4. Clear cache and redeploy

### Supabase Connection Issues
1. Verify `VITE_SUPABASE_URL` and `VITE_SUPABASE_ANON_KEY` in environment
2. Check Supabase project status in dashboard
3. Verify RLS policies allow the operations

### PayPal Issues
1. Verify PayPal Client ID in code matches live environment
2. Check PayPal transaction history
3. Ensure Secret Key is correct in environment

### WhatsApp/Wasender Issues
1. Verify API key is correct
2. Check phone number format (must include country code)
3. Monitor Wasender dashboard for delivery status

---

## 📞 Support & Documentation

- **Netlify Docs:** https://docs.netlify.com/
- **Supabase Docs:** https://supabase.com/docs
- **PayPal Docs:** https://developer.paypal.com/
- **React Documentation:** https://react.dev/
- **Tailwind CSS:** https://tailwindcss.com/docs

---

## ✅ Final Checklist Before Going Live

- [ ] All environment variables set in Netlify
- [ ] Custom domain configured and DNS records updated
- [ ] SSL certificate generated successfully
- [ ] Build completes without errors
- [ ] All pages load and render correctly
- [ ] Registration/Login working
- [ ] PayPal payment flow tested
- [ ] Free trial WhatsApp sending tested
- [ ] Admin panels accessible
- [ ] Mobile responsive design verified
- [ ] SEO meta tags verified
- [ ] Analytics tracking ID added
- [ ] Error monitoring configured (if using Sentry)
- [ ] Backup & recovery plan documented

---

## 🎉 Deployment Complete!

Your Arab Stream IPTV platform is now production-ready on Netlify with Supabase backend.

**Live Site:** https://arabstream.store

For any issues or updates, refer to this guide or contact support.
