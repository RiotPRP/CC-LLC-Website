# Resend Email Setup Guide for Contact Form

## What I've Implemented:

✅ **Backend API**: `/api/contact` endpoint that:
- Saves contact form submissions to MongoDB
- Sends email notifications to your Zoho email
- Returns success/error responses

✅ **Frontend**: Updated Contact.jsx to:
- Call the backend API when form is submitted
- Show loading state while sending
- Display success message after submission
- Show error messages if something fails

## What You Need to Do:

### Step 1: Create Free Resend Account

1. Go to **https://resend.com**
2. Click **"Sign Up"** (free tier: 100 emails/day, 3,000/month)
3. Sign up with your email

### Step 2: Get Your API Key

1. After signing in, go to **"API Keys"** in the dashboard
2. Click **"Create API Key"**
3. Give it a name like "Consummate Consulting Contact Form"
4. Copy the API key (starts with `re_...`)

### Step 3: Verify Your Domain (Optional but Recommended)

**Option A - Use Default** (Easiest for testing):
- Keep `SENDER_EMAIL=onboarding@resend.dev` in .env
- Emails will come from Resend's default address
- Works immediately, no setup needed

**Option B - Use Your Domain** (Professional):
1. In Resend dashboard, go to **"Domains"**
2. Click **"Add Domain"**
3. Enter: `consummate-consulting.com`
4. Resend will give you DNS records to add in GoDaddy
5. After verification, use `SENDER_EMAIL=contact@consummate-consulting.com`

### Step 4: Update Environment Variables

**I need you to update `/app/backend/.env` with:**

```bash
RESEND_API_KEY=re_YOUR_ACTUAL_API_KEY_HERE
SENDER_EMAIL=onboarding@resend.dev
RECIPIENT_EMAIL=your_actual_email@zohomail.com
```

Replace:
- `re_YOUR_ACTUAL_API_KEY_HERE` with your actual Resend API key
- `your_actual_email@zohomail.com` with your Zoho email address

### Step 5: Restart Backend

After updating .env:
```bash
sudo supervisorctl restart backend
```

## How It Works:

1. **Customer fills out contact form** on your website
2. **Frontend sends data** to `/api/contact` endpoint
3. **Backend saves** to MongoDB database
4. **Backend sends email** to your Zoho email with all the details
5. **Customer sees success message**
6. **You receive email notification** with:
   - Customer name
   - Company
   - Email (clickable)
   - Phone (clickable)
   - Subject
   - Message
   - Timestamp

## Email Format:

The email will be beautifully formatted with your brand colors (Safety Orange #ff9f00 and Carbon Black #121212).

## Testing:

After setup, test by:
1. Go to your website contact form
2. Fill it out with test data
3. Submit
4. Check your Zoho inbox for the notification email
5. Check MongoDB for the saved submission

## Troubleshooting:

- **Not receiving emails?** Check Resend dashboard for delivery logs
- **Error "Invalid API key"?** Double-check the API key in .env
- **Email going to spam?** Add Resend to your contacts or use domain verification
- **Contact form not submitting?** Check browser console for errors

## Free Tier Limits:

- 100 emails per day
- 3,000 emails per month
- Perfect for contact forms on small business websites

---

**Once you provide me with:**
1. Your Resend API key
2. Your Zoho email address

**I'll update the .env file and restart the service. Then your contact form will be fully functional!**
