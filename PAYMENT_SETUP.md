# Payment Gateway Setup Guide (Razorpay)

## ✅ Payment Gateway Successfully Integrated!

Razorpay payment gateway integration complete आहे. आता customers direct payment करू शकतात.

---

## 🔧 Configuration Steps

### Step 1: Razorpay Account तयार करा

1. **Razorpay Dashboard** वर जा: https://razorpay.com
2. **Sign Up** करा (जर account नसेल)
3. **Dashboard** → **Settings** → **API Keys** वर जा
4. **Key ID** copy करा:
   - **Test Mode**: `rzp_test_XXXXXXXXXXXXX`
   - **Live Mode**: `rzp_live_XXXXXXXXXXXXX`

### Step 2: Payment Configuration Update करा

`script.js` file मध्ये line 6-20 वर configuration update करा:

```javascript
// Payment Gateway Configuration (Razorpay)
const PAYMENT_CONFIG = {
    enabled: true, // Set to false to disable payment gateway
    gateway: "razorpay", // Options: "razorpay", "payu", "cashfree"
    razorpay: {
        key: "rzp_test_XXXXXXXXXXXXX", // येथे तुमचा Razorpay Key ID टाका
        // For production, use rzp_live_ key
        // Get your keys from: https://dashboard.razorpay.com/app/keys
    },
    currency: "INR",
    companyName: "Pandit Pravin Joshi",
    companyLogo: "", // Optional: तुमच्या logo ची URL
};
```

### Step 3: Test करा

1. **Test Mode** साठी:
   - Key ID: `rzp_test_XXXXXXXXXXXXX` use करा
   - Test cards use करा (Razorpay dashboard मध्ये available)

2. **Live Mode** साठी:
   - Key ID: `rzp_live_XXXXXXXXXXXXX` use करा
   - Real payments accept होतील

---

## 📋 Test Cards (Test Mode साठी)

Razorpay test cards:

| Card Number | CVV | Expiry | Result |
|-------------|-----|--------|--------|
| 4111 1111 1111 1111 | 123 | Any future date | Success |
| 5555 5555 5555 4444 | 123 | Any future date | Success |
| 4000 0000 0000 0002 | 123 | Any future date | Failure |

---

## 🔒 Security Notes

### Important:
1. **Client-Side Integration**: ही client-side integration आहे (demo purposes साठी)
2. **Production**: Production मध्ये payment verification server-side करावी
3. **Key Security**: Razorpay Key ID public आहे, पण Secret Key कधीही client-side expose करू नका

### Server-Side Verification (Recommended):

Production मध्ये payment verify करण्यासाठी server-side code add करा:

```javascript
// Example: Server-side verification (Node.js)
const razorpay = require('razorpay');

const razorpayInstance = new razorpay({
    key_id: 'YOUR_KEY_ID',
    key_secret: 'YOUR_SECRET_KEY'
});

// Verify payment
razorpayInstance.payments.fetch(payment_id)
    .then((payment) => {
        if (payment.status === 'captured') {
            // Payment successful - process order
        }
    });
```

---

## 🎯 Features

✅ **Payment Integration**:
- Razorpay checkout modal
- Multiple payment methods (Cards, UPI, Netbanking, Wallets)
- Payment success/failure handling
- Automatic cart clearing after successful payment

✅ **User Experience**:
- Smooth payment flow
- Error handling
- WhatsApp fallback (जर payment gateway configure नसेल)
- Multi-language support

✅ **Configuration**:
- Easy to enable/disable
- Customizable company name and logo
- Theme color matching website

---

## 🚀 How It Works

1. **Customer clicks "Checkout"** → Cart modal मध्ये
2. **Payment Gateway Check**:
   - जर `PAYMENT_CONFIG.enabled = true` → Razorpay modal open होते
   - जर `enabled = false` → Direct order confirmation
3. **Payment Process**:
   - Customer payment complete करतो
   - Success → Cart clear होते, order confirmed
   - Failure → Error message show होते
4. **Order Processing**:
   - Payment details log होतात (console मध्ये)
   - Production मध्ये server-side verify करा

---

## ⚙️ Configuration Options

### Enable/Disable Payment Gateway:

```javascript
const PAYMENT_CONFIG = {
    enabled: true, // true = Payment gateway active
                   // false = Direct order confirmation
    // ...
};
```

### Change Company Details:

```javascript
companyName: "Pandit Pravin Joshi", // तुमचे business name
companyLogo: "https://yoursite.com/logo.png", // Optional logo URL
```

### Theme Color:

```javascript
theme: {
    color: '#d97706' // Saffron color (website theme)
}
```

---

## 📞 Support

- **Razorpay Documentation**: https://razorpay.com/docs/
- **Razorpay Dashboard**: https://dashboard.razorpay.com
- **Support**: support@razorpay.com

---

## ✅ Checklist

- [ ] Razorpay account created
- [ ] API Key ID obtained
- [ ] `script.js` मध्ये key ID update केले
- [ ] Test payment successful
- [ ] Live mode key configured (production साठी)
- [ ] Server-side verification setup (optional, recommended)

---

**Payment Gateway Ready! 🎉**

Customers आता direct payment करू शकतात!

