# Appointment Letter Setup Guide

## 📄 Current Status

**File Found:** `Reporting Officer Appointment Letter - Suhail_copy.pdf`
- **Location:** `D:\Suhail\Portfolio\public\` (Wrong location)
- **Format:** PDF (440 KB)
- **Issue:** Website displays images (JPG/PNG), not PDFs

---

## ⚠️ Problem

The appointment letter is currently:
1. ❌ In PDF format (website needs JPG/PNG)
2. ❌ In wrong location (should be in `public/images/certificates/`)
3. ❌ Wrong filename (should be `appointment-letter-ylp2.jpg`)

---

## ✅ Solution: Convert PDF to Image

### Method 1: Using Windows (Recommended)

1. **Open the PDF:**
   - Double-click: `Reporting Officer Appointment Letter - Suhail_copy.pdf`
   - Opens in Edge/Adobe Reader

2. **Take Screenshot:**
   - Press `Windows + Shift + S` (Snipping Tool)
   - Select the entire appointment letter
   - Copy to clipboard

3. **Save as JPG:**
   - Open Paint (`Win + R`, type `mspaint`)
   - Paste (Ctrl + V)
   - File → Save As → JPEG
   - Filename: `appointment-letter-ylp2.jpg`
   - Save to: `D:\Suhail\Portfolio\public\images\certificates\`

### Method 2: Online Converter

1. Visit: https://www.ilovepdf.com/pdf_to_jpg
2. Upload: `Reporting Officer Appointment Letter - Suhail_copy.pdf`
3. Convert to JPG
4. Download and rename to: `appointment-letter-ylp2.jpg`
5. Save to: `D:\Suhail\Portfolio\public\images\certificates\`

### Method 3: Using Print Screen

1. Open PDF full screen
2. Press `Print Screen` key
3. Open Paint, paste
4. Crop to show only the letter
5. Save as `appointment-letter-ylp2.jpg`
6. Move to: `D:\Suhail\Portfolio\public\images\certificates\`

---

## 📂 Correct Location & Filename

**Save to:** `D:\Suhail\Portfolio\public\images\certificates\appointment-letter-ylp2.jpg`

This exact path is already configured in:
- `src/data/content.ts` - Certificate data
- `src/app/api/download-cv/route.ts` - CV generator

---

## ✅ After Conversion

Once you save `appointment-letter-ylp2.jpg` to the correct location:

1. **Website will automatically show it** in the Credentials section
2. **CV download** will include it in the certifications list
3. **No code changes needed** - everything is already configured

---

## 📊 Current Certificates Status

### ✅ Available (5 certificates):
1. experience-letter-ylp1.jpg ✓
2. recommendation-letter-cf.jpg ✓
3. webinar-organizer.jpg ✓
4. pitp-phase2.jpg ✓
5. digiskills-dstp3.jpg ✓

### ❌ Missing (1 certificate):
1. **appointment-letter-ylp2.jpg** - Convert PDF to JPG and add

### ✅ Removed:
- AI Seekho 2026 Certificate (removed from content.ts and CV as requested)

---

## 🎯 Final Stats

After adding appointment letter:
- **Total Certificates:** 6
- **Website Stats Updated:** "Certificates & Awards: 6" ✓
- **CV Updated:** 6 certificates listed ✓
- **AI Seekho Removed:** ✓

---

## 📝 Quick Steps Summary

1. Convert PDF to JPG (use any method above)
2. Rename to: `appointment-letter-ylp2.jpg`
3. Save to: `public/images/certificates/`
4. Refresh website - done! ✅

---

**Current PDF Location:**
```
D:\Suhail\Portfolio\public\Reporting Officer Appointment Letter - Suhail_copy.pdf
```

**Target Image Location:**
```
D:\Suhail\Portfolio\public\images\certificates\appointment-letter-ylp2.jpg
```

---

Generated: ${new Date().toLocaleString()}
