# EmailJS Setup Instructions

Follow these steps so the contact form works and you receive emails at `vitorlatorraca5@gmail.com`.

## 1. Create an EmailJS account

1. Go to https://www.emailjs.com/
2. Create a free account (free plan allows 200 emails/month)

## 2. Configure Email Service

1. In the dashboard, go to **Email Services**
2. Click **Add New Service**
3. Select **Gmail** (or your email provider)
4. Connect your Gmail account (vitorlatorraca5@gmail.com)
5. Note the generated **Service ID**

## 3. Create Email Template

1. Go to **Email Templates**
2. Click **Create New Template**
3. Configure the template like this:

**Subject:**
```
Contact from Portfolio: {{from_name}}
```

**Content:**
```
You received a new message from your portfolio:

Name: {{from_name}}
Email: {{from_email}}

Message:
{{message}}

---
Reply to: {{from_email}}
```

4. In the **To Email** field, set: `vitorlatorraca5@gmail.com`
5. Note the generated **Template ID**

## 4. Get Public Key

1. Go to **Account** > **General**
2. Copy the **Public Key**

## 5. Configure Environment Variables

1. Create a `.env` file in the project root
2. Add the following variables:

```env
REACT_APP_EMAILJS_SERVICE_ID=your_service_id_here
REACT_APP_EMAILJS_TEMPLATE_ID=your_template_id_here
REACT_APP_EMAILJS_PUBLIC_KEY=your_public_key_here
```

3. Restart the development server (`npm start`)

## 6. Test

1. Fill out the contact form on the site
2. Send a test message
3. Confirm you received the email at vitorlatorraca5@gmail.com

## Note

The `.env` file is in `.gitignore` so credentials are not exposed on GitHub. Also set these environment variables on your deploy platform (Vercel, Netlify, etc.) when deploying.

## Production (Vercel)

The contact form reads three variables at build time. Set them in the
Vercel project (Settings > Environment Variables, Production and Preview),
then redeploy:

- `REACT_APP_EMAILJS_SERVICE_ID`
- `REACT_APP_EMAILJS_TEMPLATE_ID`
- `REACT_APP_EMAILJS_PUBLIC_KEY`

These values end up in the public JavaScript, which is expected for EmailJS.
To stop other sites from using them, in the EmailJS dashboard go to
Account > Security, allow only your site's domains, and turn on the
per-sender rate limit or reCAPTCHA.
