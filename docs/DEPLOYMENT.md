# 🚀 Quick Deployment Guide

Follow these steps to deploy your IoT Sound Monitoring System to production.

---

## Step 1: Set Up Supabase Database (5 minutes)

### 1.1 Create Account & Project
1. Go to [https://supabase.com](https://supabase.com)
2. Sign up or log in
3. Click **"New Project"**
4. Fill in:
   - **Name:** sound-monitor
   - **Database Password:** (choose a strong password - save it!)
   - **Region:** Select closest to you
5. Click **"Create new project"**
6. Wait ~2 minutes for provisioning

### 1.2 Create Database Table
1. In Supabase dashboard, click **"SQL Editor"** (left sidebar)
2. Click **"New Query"**
3. Copy the entire contents of `docs/supabase-setup.sql`
4. Paste into the SQL editor
5. Click **"Run"** (or press Ctrl+Enter)
6. ✅ You should see "Success. No rows returned"

### 1.3 Get API Credentials
1. Click **"Settings"** (gear icon, left sidebar)
2. Click **"API"** under Project Settings
3. Copy these two values:
   - **URL:** `https://xxxxx.supabase.co`
   - **anon public key:** `eyJhbGc...` (long key)

**Keep these handy!** You'll need them in the next steps.

---

## Step 2: Deploy Backend to Vercel (5 minutes)

### 2.1 Install Vercel CLI (if not installed)
```bash
npm install -g vercel
```

### 2.2 Deploy Backend
```bash
cd backend
npm install
vercel login
vercel
```

When prompted:
- **Set up and deploy?** → `Y`
- **Which scope?** → Choose your account
- **Link to existing project?** → `N`
- **Project name?** → `sound-monitor-backend` (or your choice)
- **Directory?** → `.` (just press Enter)
- **Override settings?** → `N`

### 2.3 Add Environment Variables
```bash
vercel env add SUPABASE_URL
# Paste your Supabase URL

vercel env add SUPABASE_ANON_KEY
# Paste your Supabase anon key
```

Select **Production, Preview, Development** for both.

### 2.4 Deploy to Production
```bash
vercel --prod
```

**Save the deployment URL!** It will look like:
`https://sound-monitor-backend-xxxxx.vercel.app`

---

## Step 3: Deploy Dashboard to Vercel (5 minutes)

### 3.1 Create Environment File
In the `dashboard` folder, create `.env.local`:
```bash
cd ../dashboard
echo NEXT_PUBLIC_API_URL=https://your-backend-url.vercel.app/api > .env.local
```

Replace `your-backend-url.vercel.app` with your actual backend URL from Step 2.4.

### 3.2 Deploy Dashboard
```bash
npm install
vercel
```

When prompted:
- **Set up and deploy?** → `Y`
- **Which scope?** → Choose your account
- **Link to existing project?** → `N`
- **Project name?** → `sound-monitor-dashboard`
- **Directory?** → `.` (just press Enter)
- **Override settings?** → `N`

### 3.3 Add Environment Variable
```bash
vercel env add NEXT_PUBLIC_API_URL
# Paste: https://your-backend-url.vercel.app/api
```

Select **Production, Preview, Development**.

### 3.4 Deploy to Production
```bash
vercel --prod
```

**Save the dashboard URL!** It will look like:
`https://sound-monitor-dashboard-xxxxx.vercel.app`

---

## Step 4: Update ESP32 Configuration (2 minutes)

### 4.1 Update config.h
Open `esp32-firmware/include/config.h` and update:

```cpp
// WiFi Configuration
#define WIFI_SSID "Your-WiFi-Name"
#define WIFI_PASSWORD "Your-WiFi-Password"

// Server Configuration - UPDATE THIS!
#define API_ENDPOINT "https://your-backend-url.vercel.app/api/sound-data"
```

Replace the URL with your actual backend URL from Step 2.4.

### 4.2 Re-upload Firmware
1. In VS Code with PlatformIO
2. Click the **Upload** button (➡️)
3. Wait for upload to complete

---

## Step 5: Watch Live Data! 🎉

1. **Open your dashboard** in a browser:
   - `https://your-dashboard-url.vercel.app`

2. **Power on ESP32** (if not already on)

3. **Open Serial Monitor** in VS Code to see:
   ```
   WiFi connected!
   Sound Level: 52.3 dB | Category: Moderate
   Data sent successfully. Response code: 201
   ```

4. **Watch the dashboard update in real-time!**
   - You should see data appearing within 5 seconds
   - Charts will populate
   - Metrics will update
   - Auto-refresh is ON by default

---

## ✅ Verification Checklist

- [ ] Supabase database created and sample data inserted
- [ ] Backend deployed to Vercel with environment variables
- [ ] Dashboard deployed to Vercel
- [ ] ESP32 config.h updated with correct API endpoint
- [ ] ESP32 firmware uploaded successfully
- [ ] Serial monitor shows "Data sent successfully. Response code: 201"
- [ ] Dashboard shows live data and charts

---

## 🐛 Troubleshooting

### ESP32 says "Error sending data. Error code: -1"
- **Check:** Is the API_ENDPOINT correct in config.h?
- **Check:** Is the backend deployed and accessible?
- **Try:** Open the API endpoint in a browser to verify it's live

### Dashboard shows "No data available"
- **Check:** Is the ESP32 sending data? (check serial monitor)
- **Check:** Is NEXT_PUBLIC_API_URL correct in dashboard .env.local?
- **Try:** Refresh the page, toggle auto-refresh off/on

### Backend returns 500 errors
- **Check:** Are Supabase environment variables set correctly?
- **Try:** Run `vercel env ls` to verify environment variables
- **Try:** Check Vercel logs: `vercel logs`

---

## 🎓 You're Live!

Once everything is working, you'll have:
- ✅ Real-time sound monitoring
- ✅ Cloud-based data storage
- ✅ Live dashboard with charts
- ✅ Automatic data classification
- ✅ CSV export capability

**Next:** Present your project, or continue to Phase 7 (Future Enhancements) in the TODO.md!

---

**Estimated Total Time:** 15-20 minutes
