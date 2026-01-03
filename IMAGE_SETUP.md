# Product Images Setup Guide

## ✅ Image Zoom Functionality Complete!

Product images आता click करून zoom करू शकता. Lightbox modal मध्ये image display होते.

---

## 📸 How to Add Product Images

### Step 1: Images तयार करा

1. **Product Photos** click करा
2. **Recommended Size**: 400x400px किंवा 600x600px
3. **Format**: JPG, PNG, WebP
4. **File Size**: Optimize करा (under 200KB recommended)

### Step 2: Images Upload करा

**Option 1: Local Folder (Development)**
- `images/` folder तयार करा
- Images add करा (उदा: `images/pooja-thali.jpg`)
- Image path: `images/pooja-thali.jpg`

**Option 2: Online Hosting (Production)**
- Images upload करा:
  - **Imgur**: https://imgur.com
  - **Cloudinary**: https://cloudinary.com
  - **AWS S3**: https://aws.amazon.com/s3
  - **GitHub**: Repository मध्ये images folder
- Image URL copy करा

### Step 3: `script.js` मध्ये Images Add करा

`script.js` file मध्ये products array मध्ये `image` property add करा:

```javascript
{
    id: 1,
    name: "Brass Pooja Thali Set",
    description: "Beautiful brass pooja thali with all essential items",
    price: 899,
    emoji: "🪔",
    image: "images/pooja-thali.jpg", // Local path
    // OR
    image: "https://yourdomain.com/images/pooja-thali.jpg", // Online URL
    collection: "pooja-items"
}
```

---

## 🎯 Image Features

✅ **Image Display**:
- Products मध्ये images show होतात
- जर image नसेल, तर emoji show होते
- Hover effect (slight zoom)

✅ **Zoom Functionality**:
- Image click करा → Full screen zoom modal
- Dark background
- Close button (X button)
- Escape key press करून close करा
- Click outside करून close करा

✅ **Responsive**:
- Mobile मध्ये properly display होते
- Touch-friendly

---

## 📋 Current Image Setup

सर्व products मध्ये placeholder images add केले आहेत. तुम्ही replace करा:

1. **Product 1**: Brass Pooja Thali Set
2. **Product 2**: Copper Kalash
3. **Product 3**: Rudraksha Mala
4. **Product 4**: Ganesh Idol
5. **Product 5**: Pooja Samagri Kit
6. **Product 6**: Brass Diya Set
7. **Product 7**: Sandalwood Incense
8. **Product 8**: Lakshmi Idol
9. **Product 9**: Pooja Bell
10. **Product 10**: Tulsi Plant
11. **Product 11**: Coconut for Pooja
12. **Product 12**: Pooja Book Set
13. **Product 13**: Bhagavad Gita
14. **Product 14**: Hanuman Chalisa Book

---

## 🔧 Image URL Update करण्यासाठी

`script.js` file मध्ये line 117-284 वर products array मध्ये:

```javascript
image: "YOUR_IMAGE_URL_HERE", // Replace with your image URL
```

**Examples:**

**Local Image:**
```javascript
image: "images/ganesh-idol.jpg"
```

**Online URL:**
```javascript
image: "https://example.com/images/ganesh-idol.jpg"
```

**Imgur:**
```javascript
image: "https://i.imgur.com/xxxxx.jpg"
```

---

## 💡 Tips

1. **Image Optimization**:
   - Use WebP format (better compression)
   - Compress images before uploading
   - Use CDN for faster loading

2. **Image Naming**:
   - Use descriptive names: `brass-pooja-thali.jpg`
   - Avoid spaces in filenames

3. **Multiple Images** (Future Enhancement):
   - Currently single image per product
   - Can add image gallery later

4. **Lazy Loading**:
   - Images automatically lazy load होतात
   - Faster page loading

---

## ✅ Checklist

- [ ] Product photos ready
- [ ] Images optimized (size < 200KB)
- [ ] Images uploaded (local or online)
- [ ] Image URLs added to `script.js`
- [ ] All products have images
- [ ] Zoom functionality tested
- [ ] Mobile view tested

---

**Image Zoom Ready! 🎉**

आता products मध्ये images add करा आणि click करून zoom करा!

