# KK Cyberpunk 2077 Presentation Website

## 🌟 บรรยายทั่วไป
เว็บไซต์นำเสนอตัวเอง (Personal Portfolio) ของ **KK** ในธีม **Cyberpunk 2077** ที่ล้ำสมัยและน่าติดตามใจ

---

## 📁 โครงสร้างไฟล์

```
kk-cyberpunk/
├── index.html          # ไฟล์ HTML หลัก
├── styles.css          # ไฟล์ CSS ตกแต่งธีม Cyberpunk
├── script.js           # ไฟล์ JavaScript สำหรับเอฟเฟกต์อินเตอร์แอคทีฟ
├── README.md           # ไฟล์อธิบายนี้
└── preview.html        # ไฟล์ preview สำหรับดูเว็บไซต์
```

---

## 🎨 ธีมและการออกแบบ

### 🎭 สีพื้นฐาน (Color Palette)
- **สีเหลือง Cyberpunk**: `#FCEE0A` (สีหลัก)
- **สีไซแอน**: `#00F0FF` (สีรองที่ 1)
- **สีแม่เจนตา**: `#FF006E` (สีรองที่ 2)
- **พื้นหลัง**: `#0A0E27` (ดำลึก)

### 🔤 ฟอนต์
- **Orbitron** (Display Font) - สำหรับหัวข้อและเมนู
- **Roboto** (Body Font) - สำหรับเนื้อหา

### ✨ เอฟเฟกต์พิเศษ
- ✅ Glitch Animation บนหัวข้อ
- ✅ Neon Glow Effect สำหรับทุกปุ่มและข้อความ
- ✅ Hover Effects ที่สมจริง
- ✅ Smooth Scroll Navigation
- ✅ Parallax Scroll Effect
- ✅ Ripple Animation บนปุ่ม
- ✅ Cursor Glow Effect

---

## 📱 หน้าและส่วนต่างๆ

### 1. **Navigation Bar**
- Logo ที่มีเอฟเฟกต์ Glow
- เมนูสองรายการ:
  - "ผู้ชาย" (Profile)
  - "ติดต่อฝ่ายบริการ" (Contact)
- เส้นสีไซแอนเรืองแสง

### 2. **Hero Section**
- หัวข้อหลัก "INITIALIZE NEURAL PROFILE"
- Glitch Animation ที่เปลี่ยนแปลงตามสุ่ม
- Grid Pattern ที่มีเอฟเฟกต์ Pulse
- Subtitle ที่ดูเข้มมีชีวิตชีวา

### 3. **Profile Section**
- **4 Profile Cards** ที่แสดงข้อมูล:
  - ชื่อ (KK)
  - ที่อยู่ (Thailand)
  - อาชีพ (Student)
  - สถานะ (Ready 4 Action)
- ปุ่มกด DOWNLOAD PROFILE และ CONNECT NETWORK

### 4. **About Section**
- เนื้อหาเกี่ยวกับตัวตนและความสนใจ
- 3 Stat Boxes แสดง:
  - PASSION (100%)
  - LEARNING (∞)
  - ONLINE (24/7)

### 5. **Contact Section**
- ข้อมูลการติดต่อ (Email, Mobile, Location)
- **Contact Form** สำหรับส่งข้อความ
- Validation และ Success Message

### 6. **Footer**
- ข้อมูลลิขสิทธิ์
- สถานะระบบ (ONLINE)

---

## 🚀 วิธีการใช้งาน

### ขั้นที่ 1: ดาวน์โหลดและแตกไฟล์
```bash
# แตกไฟล์ zip
unzip kk-cyberpunk.zip

# เข้าไปในโฟลเดอร์
cd kk-cyberpunk
```

### ขั้นที่ 2: เปิดเว็บไซต์
**วิธีที่ 1: เปิดไฟล์ HTML โดยตรง**
- คลิกสองครั้งบน `index.html`
- หรือคลิกขวา > Open with Browser

**วิธีที่ 2: ใช้ Local Server (แนะนำ)**
```bash
# ถ้ามี Python 3
python -m http.server 8000

# ถ้ามี Python 2
python -m SimpleHTTPServer 8000

# ถ้ามี Node.js
npx http-server
```

แล้วเปิด `http://localhost:8000`

---

## 🎮 คุณสมบัติเอฟเฟกต์

### ⚙️ JavaScript Effects
1. **Glitch Effect** - เอฟเฟกต์กระพริบของหัวข้อ
2. **Smooth Scroll** - การเลื่อนหน้าที่ลื่นไหล
3. **Navbar Glow** - เส้นเรืองแสงของแถบนำทาง
4. **Scroll Animation** - ปรากฏการณ์เมื่อเลื่อนมาถึงส่วนต่างๆ
5. **Ripple Effect** - คลื่นเมื่อคลิกปุ่ม
6. **Parallax** - ปรากฏการณ์ Grid ที่เคลื่อนไหว
7. **Cursor Glow** - วงกลมเรืองแสงตามเคอร์เซอร์

---

## 🔧 การแก้ไขและปรับแต่ง

### เปลี่ยนข้อมูลของ KK
```html
<!-- ไฟล์ index.html -->

<!-- เปลี่ยนชื่อ -->
<h3>KK</h3>  <!-- เปลี่ยนเป็นชื่อที่ต้องการ -->

<!-- เปลี่ยนประเทศ -->
<h3>Thailand</h3>  <!-- เปลี่ยนเป็นประเทศที่ต้องการ -->

<!-- เปลี่ยนอาชีพ -->
<h3>Student</h3>  <!-- เปลี่ยนเป็นอาชีพที่ต้องการ -->
```

### เปลี่ยนสี
```css
/* ไฟล์ styles.css */

:root {
    --cyber-yellow: #FCEE0A;  /* เปลี่ยนสีเหลือง */
    --cyber-cyan: #00F0FF;    /* เปลี่ยนสีไซแอน */
    --cyber-magenta: #FF006E; /* เปลี่ยนสีแม่เจนตา */
}
```

### เพิ่มเนื้อหา
```html
<!-- เพิ่ม Profile Card ใหม่ -->
<div class="profile-card">
    <div class="card-header">
        <span class="card-label">NEW_FIELD</span>
        <div class="card-dot"></div>
    </div>
    <div class="card-content">
        <h3>Your Content</h3>
        <p>Your description</p>
    </div>
</div>
```

---

## 💻 ความเข้ากันได้

### Browsers
- ✅ Chrome 90+
- ✅ Firefox 88+
- ✅ Safari 14+
- ✅ Edge 90+
- ✅ Opera 76+

### Devices
- ✅ Desktop (1920px+)
- ✅ Tablet (768px - 1024px)
- ✅ Mobile (320px - 768px)

---

## 🎬 Preview

### หน้าจอ
1. **Hero** - ชั้นยินดีต้อนรับพร้อมเอฟเฟกต์ Glitch
2. **Profile Cards** - 4 การ์ด Neon ที่เรืองแสง
3. **About Stats** - 3 ช่อง statistics ที่สวยงาม
4. **Contact Form** - แบบฟอร์มส่งข้อความดูเป็นอนาคต
5. **Animations** - เอฟเฟกต์เคลื่อนไหวทั้งหน้า

---

## 📝 เทคนิค CSS ที่ใช้

- ✅ CSS Grid & Flexbox
- ✅ Gradient Backgrounds
- ✅ Box-shadow Effects
- ✅ Animations & Keyframes
- ✅ Text-shadow Glow
- ✅ Backdrop Filters
- ✅ Clip-path Animations
- ✅ Linear Gradients

---

## 🎵 Sound & UX

### ประสบการณ์ผู้ใช้
- 🎧 Smooth transitions
- 🎮 Interactive hover states
- 📲 Mobile-friendly design
- ♿ Accessibility considerations

---

## 🐛 Troubleshooting

### เว็บไซต์ไม่ปรากฏขึ้นมา
- ✓ ตรวจสอบว่า index.html อยู่ในที่เดียวกับ styles.css และ script.js
- ✓ ลองเปิดผ่าน http://localhost แทน file://

### เอฟเฟกต์ไม่ทำงาน
- ✓ ตรวจสอบ Browser Console (F12) สำหรับ errors
- ✓ ลองใช้ incognito mode เพื่อล้าง cache
- ✓ ลองกับ browser เวอร์ชั่นใหม่

### ฟอนต์ไม่แสดงมา
- ✓ ตรวจสอบการเชื่อมต่อ internet (ใช้ Google Fonts)
- ✓ เพิ่มฟอนต์ fallback ใน CSS

---

## 🎓 สิ่งที่ศึกษาได้

### ปัญหาการเขียนโค้ด
- HTML Semantic Structure
- Advanced CSS Animation
- Vanilla JavaScript (No Framework)
- Responsive Web Design
- UI/UX Principles
- Performance Optimization

---

## 📞 ติดต่อและสนับสนุน

หากมีปัญหาหรือข้อเสนอแนะ:
- ✉️ อีเมล: kk@neural.sys
- 📱 โทรศัพท์: +66 XXX-XXX-XXXX
- 🌐 ที่อยู่: Thailand

---

## 📜 ลิขสิทธิ์

© 2026 KK Neural Systems. All rights reserved.

---

## 🚀 มีความสุขกับการใช้งาน!

Welcome to the future, choom! 💛💙

---

**Version**: 1.0  
**Last Updated**: August 2026  
**Created with**: ❤️ and Cyberpunk Spirit
