# IE RCA, 4W1H Fishbone, WI Audit & CAPA System (v2)

ชุดไฟล์สำหรับรันเว็บแอปพลิเคชันวิเคราะห์สาเหตุและพัฒนาสายการผลิต (Precision CNC Turning Line: MC-01 ถึง MC-05)

## โครงสร้างไฟล์ใน ZIP
1. `IE_RCA_4W1H_Fishbone_WI_Audit_CAPA_v2.html` — ไฟล์เดียวจบ (Single-file App) ดับเบิลคลิกเปิดใช้งานในเบราว์เซอร์ได้ทันที
2. `index.html` — เวอร์ชันแยกโครงสร้างไฟล์ (เชื่อมกับ `style.css` และ `app.js`) เหมาะสำหรับนำไปพัฒนาต่อใน VS Code หรือ AI Studio
3. `style.css` — สไตล์ชีตทั้งหมดของระบบ
4. `app.js` — สคริปต์ JavaScript ทั้งหมด (รวม 5 โมดูล, SheetJS Excel Import, Data Validation Gate, 6-Bone SVG Fishbone, 5-Why Audit Trail, WI Audit, CAPA Tracker, Post-Improvement Before/After และ JSON Backup)

## วิธีใช้งาน
- **ใช้งานทันที:** ดับเบิลคลิก `IE_RCA_4W1H_Fishbone_WI_Audit_CAPA_v2.html` หรือ `index.html` เพื่อเปิดใน Chrome / Edge
- **นำเข้าข้อมูล Excel:** รองรับไฟล์ `.xlsx`, `.xls`, `.csv` โดยระบบมี **Data Validation Gate** ตรวจสอบรหัสเครื่องจักร (`MC-01`–`MC-05`) และ `Actual_Qty` ก่อนอนุมัติเข้าวิเคราะห์
- **สำรองข้อมูล:** กดปุ่ม **"สำรอง JSON"** ในแถบด้านข้างเพื่อบันทึกงาน RCA/WI/CAPA และกด **"นำเข้า JSON"** เพื่อกู้คืนข้ามเครื่องได้
