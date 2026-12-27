# IE RCA, 4W1H Fishbone & CAPA System (v2)

เว็บแอปพลิเคชันวิเคราะห์สาเหตุและพัฒนาสายการผลิต (Precision CNC Turning Line: `MC-01` ถึง `MC-05`) สำหรับใช้งานจริงในโรงงาน ทั้งแบบ Offline และ Deploy ออนไลน์

## โครงสร้างไฟล์หลัก
1. `index.html` — หน้าเว็บหลัก (เชื่อมกับ `style.css`, `app.js` และไลบรารีใน `vendor/`) เหมาะสำหรับพัฒนาต่อและ Deploy บน Vercel / Railway
2. `style.css` — สไตล์ชีตทั้งหมดของระบบ (Self-contained ทำงานได้แม้ไม่มีอินเทอร์เน็ต)
3. `app.js` — สคริปต์ประมวลผลทั้งหมด (Login, SheetJS Excel Import + Join `03_Defect_Log`, Data Validation Gate, AI Auto-Analysis + Approval, 4W1H, 6M SVG Fishbone, Gemba Triage 4 ขั้น, CAPA Tracker, Post-Improvement Before/After และ JSON Backup)
4. `IE_RCA_4W1H_Fishbone_WI_Audit_CAPA_v2.html` — เวอร์ชันไฟล์เดียวจบ (Single-file Offline App) ดับเบิลคลิกเปิดใช้งานได้ทันที
5. `server.js` / `package.json` / `vercel.json` — ไฟล์สำหรับรันบน Node.js, Railway และ Vercel

## ขั้นตอนการใช้งาน (3 โมดูลหลัก)
1. **1. นำเข้าข้อมูล & ภาพรวม:** อัปโหลดไฟล์ `.xlsx` / `.csv` (ตรวจสอบความถูกต้องผ่าน Data Validation Gate) ดู KPI, กราฟรายเครื่อง และ Pareto ของเสีย
2. **2. วิเคราะห์สาเหตุ (RCA):** ตรวจสอบและอนุมัติผลวิเคราะห์ของเสียอันดับ 1 จากเอกสาร, ดู 4W1H, ก้างปลา 6M, ลำดับลงหน้างานตรวจ 4 ขั้น และบันทึกสาเหตุส่งเข้า CAPA
3. **3. CAPA & วัดผลหลังแก้:** ติดตามงานแก้ไข, กด `วัดผล / ปิดงาน` เพื่อกรอกยอดผลิตหลังปรับปรุง, ดูกราฟ Before vs After และปิดงานอัตโนมัติเมื่อผ่านเป้า (`Scrap ≤ 1.20%`)

## การรันและ Deploy
- **ใช้งานในเครื่อง:** รัน `npm start` (หรือ `node server.js`) แล้วเปิด `http://localhost:8080/index.html`
- **สำรองข้อมูล:** กดปุ่ม **สำรอง JSON** เพื่อบันทึกงาน RCA/CAPA และ **นำเข้า JSON** เพื่อกู้คืนข้ามเครื่องได้
- **บัญชีทดลองเข้าสู่ระบบ:** `ie_engineer` / `1234`
