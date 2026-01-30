# เลิศรสโรตี (Roti Shop) — Frontend + Firebase

เว็บตัวอย่างสำหรับร้านเลิศรสโรตี — รองรับ:
- สมัครสมาชิก / เข้าสู่ระบบ (Firebase Auth)
- เมนูที่เก็บใน Firestore (รูปภาพเก็บใน Firebase Storage)
- ตะกร้า (localStorage) → สร้างคำสั่งซื้อใน Firestore
- หน้าชำระเงิน (แสดง QR และยอด) พร้อมปุ่มยืนยันชำระเงิน
- หน้าผู้ใช้ดูคำสั่งซื้อ และหน้าแอดมินจัดการคำสั่งซื้อ/เมนู

ไฟล์สำคัญ:
- index.html, menu.html, cart.html, checkout.html, orders.html, admin.html
- firebase.js (config + helper)
- firebase.json (hosting)
- qr.jpg, no-image.png (assets)

Prerequisites
- Node.js + npm (สำหรับรัน local server หรือ Firebase CLI)
- Firebase account และโปรเจกต์

การตั้งค่า (local)
1. เปิดโปรเจกต์ในเครื่อง:
   - ดาวน์โหลดหรือ clone repo นี้

2. ตรวจสอบไฟล์ `firebase.js`
   - ถ้าใช้โปรเจกต์ Firebase ของตัวเอง ให้แทนที่ `firebaseConfig` ด้วยค่าจาก Firebase Console
   - ตั้ง `adminEmail` เป็นอีเมลของแอดมินที่ต้องการ

3. เปิดใช้งานใน Firebase Console:
   - Authentication → เปิด Email/Password
   - Firestore → สร้างฐานข้อมูล (โหมดทดสอบสำหรับ dev)
   - Storage → เปิดใช้งาน

รันแบบ local (เรียกไฟล์ผ่าน HTTP server)
- แนะนำใช้ HTTP server ไม่เปิดไฟล์ด้วย file:// (ES modules ต้องทำงานผ่าน HTTP)
- ตัวอย่าง (ถ้ามี Python):
  - python3 -m http.server 8000
  - เปิด: http://localhost:8000/index.html
- หรือใช้ http-server:
  - npx http-server -c-1 . 8080
  - http://localhost:8080/index.html

Deploy ขึ้น Firebase Hosting
1. ติดตั้ง Firebase CLI (ถ้ายังไม่มี):
   - npm i -g firebase-tools
2. ลงชื่อเข้าใช้:
   - firebase login
3. เชื่อม/ตั้งค่าโปรเจกต์ (ครั้งแรก):
   - firebase init hosting
     - public directory: . (หรือโฟลเดอร์ที่ต้องการ)
     - single-page app? → No
4. Deploy:
   - firebase deploy --only hosting

คำสั่ง Git พื้นฐาน
- git add .
- git commit -m "Initial commit"
- git push origin main

Notes / ข้อแนะนำ
- อย่าคอมมิตไฟล์ credential หรือ service account ลง repo สาธารณะ เช่น `serviceAccountKey.json`
- ตั้งค่า Firestore / Storage Rules ให้ป��อดภัยก่อนใช้งานจริง
- สำหรับ admin ควรพัฒนาการใช้ custom claims (Firebase Admin SDK) แทนการเช็คอีเมลฝั่ง client

ต้องการให้ผมเพิ่ม:
- ตัวอย่างไฟล์ `firebase.rules` ที่เหมาะสำหรับ dev/production
- สคริปต์ deploy อัตโนมัติด้วย GitHub Actions
