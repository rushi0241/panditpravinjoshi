# Contact Form Email Setup Guide (EmailJS)

## ✅ Contact Form Email Integration Complete!

Contact form आता email send करू शकते. EmailJS service वापरून setup केले आहे.

---

## 🔧 Configuration Steps

### Step 1: EmailJS Account तयार करा

1. **EmailJS Website** वर जा: https://www.emailjs.com
2. **Sign Up** करा (Free account available)
3. **Dashboard** वर जा

### Step 2: Email Service Setup करा

1. **Email Services** → **Add New Service** click करा
2. **Gmail** किंवा **Outlook** select करा
3. **Connect Account** करा
   - ⚠️ **Important**: Gmail connect करताना सर्व permissions allow करा
   - "Send email on your behalf" permission आवश्यक आहे
   - जर "insufficient authentication scopes" error येत असेल, तर service delete करून पुन्हा connect करा
4. **Service ID** note करा (उदा: `service_xxxxx`)

#### ⚠️ Gmail API Scope Error Fix:

जर "Gmail_API: Request had insufficient authentication scopes" error येत असेल:

1. **EmailJS Dashboard** → **Email Services** वर जा
2. Existing Gmail service **Delete** करा
3. **Add New Service** → **Gmail** select करा
4. **Connect Account** करा
5. **सर्व permissions allow करा** (especially "Send email" permission)
6. Service **Save** करा
7. Website refresh करा आणि form test करा

### Step 3: Email Template तयार करा

1. **Email Templates** → **Create New Template** click करा
2. Template settings:
   - **Template Name**: Contact Form
   - **Subject**: New Contact Form Message from {{from_name}}
   - **Content**:
   ```
   Name: {{from_name}}
   Email: {{from_email}}
   Phone: {{phone}}
   
   Message:
   {{message}}
   
   ---
   This message was sent from {{company_name}} website.
   ```
3. **Template ID** note करा (उदा: `template_xxxxx`)

### Step 4: Public Key Get करा

1. **Account** → **General** → **API Keys**
2. **Public Key** copy करा (उदा: `xxxxxxxxxxxxx`)

### Step 5: Configuration Update करा

`script.js` file मध्ये line 6-20 वर update करा:

```javascript
// Email Configuration (EmailJS)
const EMAIL_CONFIG = {
    enabled: true,
    service: "emailjs",
    emailjs: {
        serviceId: "service_xxxxx", // तुमचा Service ID येथे टाका
        templateId: "template_xxxxx", // तुमचा Template ID येथे टाका
        publicKey: "xxxxxxxxxxxxx" // तुमचा Public Key येथे टाका
    },
    recipientEmail: "info@panditpravinjoshi.com", // तुमचा email येथे टाका
    companyName: "Pandit Pravin Joshi"
};
```

---

## 📋 Features

✅ **Email Sending**:
- Form validation
- EmailJS integration
- Success/error messages
- WhatsApp fallback (जर email configure नसेल)

✅ **User Experience**:
- Real-time form validation
- Loading state (Sending...)
- Success/error notifications
- Multi-language support

✅ **Fallback Options**:
- WhatsApp redirect (जर email fail होत असेल)
- Form data console log (testing साठी)

---

## 🎯 How It Works

1. **User fills form** → Name, Email, Phone, Message
2. **Form Validation**:
   - Required fields check
   - Email format validation
3. **Email Sending**:
   - जर EmailJS configured असेल → Email send होते
   - जर configured नसेल → WhatsApp fallback
4. **Success/Error**:
   - Success → Green message, form reset
   - Error → Red message, WhatsApp option

---

## ⚙️ Configuration Options

### Enable/Disable Email:

```javascript
const EMAIL_CONFIG = {
    enabled: true, // true = Email active
                   // false = WhatsApp fallback only
    // ...
};
```

### Change Recipient Email:

```javascript
recipientEmail: "your-email@example.com", // तुमचा email
```

### Change Company Name:

```javascript
companyName: "Pandit Pravin Joshi", // तुमचे business name
```

---

## 🔒 Security Notes

1. **Public Key**: EmailJS Public Key safe आहे client-side use करण्यासाठी
2. **Rate Limiting**: EmailJS free plan मध्ये 200 emails/month limit आहे
3. **Spam Protection**: EmailJS built-in spam protection आहे

---

## 📞 Support

- **EmailJS Documentation**: https://www.emailjs.com/docs/
- **EmailJS Dashboard**: https://dashboard.emailjs.com
- **Support**: support@emailjs.com

---

## ✅ Checklist

- [ ] EmailJS account created
- [ ] Email service connected (Gmail/Outlook)
- [ ] Email template created
- [ ] Service ID, Template ID, Public Key obtained
- [ ] `script.js` मध्ये configuration update केले
- [ ] Test email sent successfully
- [ ] Form validation working
- [ ] Success/error messages showing

---

## 🧪 Testing

1. **Test Form Submission**:
   - Form fill करा
   - Submit click करा
   - Email check करा

2. **Test Validation**:
   - Empty fields → Error message
   - Invalid email → Error message
   - Valid form → Email sent

3. **Test Fallback**:
   - EmailJS configure न करता test करा
   - WhatsApp fallback check करा

---

**Contact Form Email Ready! 🎉**

आता customers तुमच्याला direct email send करू शकतात!

