# Movie Survey

แบบสำรวจหนังที่ชอบ สร้างด้วย React, Vite และ Tailwind CSS

## การใช้งาน

```bash
npm install
npm run dev
```

คำสั่งอื่น: `npm run build`, `npm run lint`, `npm run preview`

## โครงสร้างโค้ด

| โฟลเดอร์ | หน้าที่ |
|---|---|
| `src/components/` | UI components |
| `src/hooks/` | state และ logic ของฟอร์ม |
| `src/utils/` | การตรวจสอบข้อมูล (ไม่เกี่ยวกับ React) |
| `src/constants/` | รายการหนังและค่าเริ่มต้น |
| `src/styles/` | Tailwind class ที่ใช้ร่วมกันหลาย component |

## การจัดการ Branch

`feature/<name>` → `dev` (ทดสอบ) → `main` (พร้อมใช้งาน)
