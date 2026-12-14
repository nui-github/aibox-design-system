# สถานะ aibox-design-system เทียบ aibox-ui (ส่งให้ทีมเว็บ docs)

อัปเดต: 2026-12-14 (แก้ผลสถานะ 19/20) · main = `b15b6b1` · design system v0.64.3
อ้างอิง: `aibox-ui-0.1.12-5a5f5ea.css` · ลำดับความจริง: Figma ก่อน แล้วค่อย aibox-ui (ถ้าสองอย่างต่างกัน ยึด Figma และบันทึกไว้)

## สรุปสั้น
- **เท่ากับ aibox-ui หรือยัง:** เท่าแล้วเกือบทั้งหมดในส่วนที่ aibox-ui มี style ให้ เหลือความต่างที่ตั้งใจเก็บไว้ (ยึด Figma) ตามหัวข้อ "ที่ต่างโดยตั้งใจ" ด้านล่าง
- **วัดบนอะไร:** Chromium + ng-zorro 22.1.2 เป็นหลัก (ภาพทุกหน้า demo ที่ 1440 และ 375px) สถานะ hover/focus/pressed กวาดบน 22.1.2 ครบ 17 หน้า และบน 18.2.1, 19.3.1, 20.4.4, 21.3.3 ตัวควบคุมหลัก 34 ตัว (ปุ่ม, input, checkbox, radio, switch, select, tag, pagination, date/time picker; ไม่รวม Tab) ผลเหมือนกันทุกเวอร์ชัน
- **ยังไม่ได้วัด:** Safari, Firefox และแอป Ai-BOX จริง

## ที่แก้ไปแล้ว (เรียงตามเวอร์ชัน)
| เวอร์ชัน | เรื่อง |
|---|---|
| v0.61.1 | Steps แบบ dot: จุดไม่ถูกบัง (top: 0) |
| v0.62.0 | Steps แนวนอน: ข้อความอยู่ใต้ไอคอนเสมอ |
| v0.62.1 | Steps แนวนอนในกล่องแคบ: ข้อความตัดบรรทัดได้ ไม่ล้น |
| v0.63.0 | ตามไฟล์ todo 0.62.1 (N71–N79): เงาปุ่มกลม Switch iOS spread 1px, ไอคอน `<i class="fa-…">` ในปุ่มและ tag, checkbox คอลัมน์เลือกแถว, `nzPrefix` ของ Select, ไอคอนตา Password ที่ disabled, naming tag เป็นแคปซูล, td จัดกึ่งกลางแนวตั้ง, markup แถวมีคำอธิบายของ Select |
| v0.64.0 | `.ant-tag` ไม่มี margin (margin: 0), Select หลายค่า: ช่องค้นหาขยายเต็มแถวและตัดแถวใหม่ได้ + แท็ก disabled ไม่กว้างเกิน 4px, Textarea ที่มีตัวนับ (นอกฟอร์ม): เอา margin-top 4px ออก |
| v0.64.1 | avatar ใน naming tag ของ Select หลายค่า: ไอคอนไม่ซ้อนสองอัน |
| v0.64.2 | avatar ใน naming tag นอก Select (หน้า Tag): เป็นไอคอนทึบเหมือนใน Select |
| v0.64.3 | กฎ avatar ข้างบนไม่ใช้ `:has()` แล้ว (ใช้ `.anticon-user`) ทำงานบนเบราว์เซอร์เก่าได้ ภาพเหมือนเดิมทุกพิกเซล |

## ผลเทียบ aibox-ui รายหน้า (ภาพ demo ที่ 1440 และ 375px)
- **ตรงกัน (ต่างแค่ anti-alias ขอบ):** Button, Input, Checkbox/Radio, Switch (นอกจากข้อที่ระบุ), Tag, Pagination, Breadcrumb, Divider, Modal, Empty, Alert, Date picker, Time picker
- **Breadcrumb:** ตัวคั่นตรงทุกพิกเซลแม้ `line-height` ใน CSS ต่างกัน (เราสืบทอดมา 22px, aibox-ui ตั้ง 1) ภาพไม่ต่าง จึงไม่แก้
- **ไม่มีอะไรให้เทียบ (aibox-ui ไม่มี style):** Badge, Message, Drawer, Upload, Tree, Cascader, Card, Menu, Collapse, Spin, Progress, Tooltip/Dropdown (มีน้อยมาก) ส่วนนี้ยึด Figma ล้วน
- **สถานะ hover/focus/pressed:** ตรงกับ aibox-ui ยกเว้นข้อที่ตั้งใจด้านล่าง กับสีตัวอักษรของช่องค้นหาใน Select (ไม่เห็นบนจอ: เราใช้โทเค็น aibox-ui ใช้สีเริ่มต้นของ ng-zorro) และสีพื้นปุ่ม danger ตอน focus (`rgba(255,255,255,0)` กับ `rgba(0,0,0,0)` โปร่งใสทั้งคู่)

## ที่ต่างจาก aibox-ui โดยตั้งใจ (ยึด Figma หรือที่ตัดสินใจแล้ว)
- **Switch ตอนกด/โฟกัส:** มีวงแหวน focus (aibox-ui ไม่มี) คงไว้ตามกฎ focus ring ของฟอร์ม
- **ตัวนับของ Textarea:** ใช้สี `text/secondary` (aibox-ui ใช้ค่าเริ่มต้น ng-zorro)
- **avatar ใน naming tag นอก Select:** ไอคอนทึบ (aibox-ui เป็นไอคอนเส้นของ `nz-icon`) ตามที่ตัดสินใจ
- **ปุ่มท้ายแถวในตาราง:** ห่างกัน 20px ตาม Figma (aibox-ui ติดกัน)
- **checkbox ในหัวตาราง:** วางตำแหน่งตาม Figma `10893:1099` (aibox-ui สูงกว่า 2.5px)
- **Steps แบบ default:** เส้นเชื่อมวาดเต็ม (aibox-ui วาดเฉพาะครึ่งหลัง)
- **Tab แบบ line:** rail และแถบ 4px ตาม Outline Tab ใน Figma `5342:5164`
- **ขอบ Select:** วาดด้วย inset shadow ไม่ใช่ border (ภาพเท่ากัน ต่างแค่ anti-alias ที่มุม, ความสูง Select หลายแถวต่างได้ 1–2px)
- **ไอคอนใน Switch:** `aibox-switch-icons` (opt-in) แสดง ✓/✗ ในราง
- **Select แบบ naming/list:** ความสูงกล่องต่างจาก aibox-ui 1–2px (เส้นขอบต่างวิธี)

## สิ่งที่ site docs ต้องรักษา
- ไม่ลบ `nz-icon` ออกจาก avatar ใน demo และต้องเป็น `nzType="user"` (กฎใช้ `.aibox-tag-avatar .anticon-user`) ไอคอนชนิดอื่นใน avatar จะเป็นไอคอนเส้นปกติ
- ไม่มี `aibox-option` / `aibox-option-text` ใน demo Select (ใน Cascader ใช้ได้) ใช้ `aibox-option-icon` + `aibox-option-title` > `aibox-option-desc`
- `overflow-wrap: anywhere` ใน `demo.ts`, `grid-template-columns: minmax(0, 1fr)` ใน `tab.ts`
- demo Steps "Size และ Dot" ต้องไม่ใส่ `nzLabelPlacement` (พร้อมหมายเหตุ: ตั้งแต่ v0.62.0 ข้อความอยู่ใต้ไอคอนเสมอ ไม่ต้องใส่) demo อื่นจะใส่ `nzLabelPlacement="vertical"` หรือไม่ก็ได้ ผลบนจอเหมือนกัน (แอปที่ใส่อยู่แล้วไม่เปลี่ยน)
- ไฟล์ icon ใน `site/public/` และ `<link rel="icon">` / apple-touch-icon ใน `site/src/index.html`
- `.ant-tag` ไม่มี margin แล้ว: demo ที่วาง tag ต่อกันต้องมี `gap` ใน container (ตรวจแล้ว `.demo-stage` ใช้ flex gap 12px)
- ต้องโหลด Font Awesome 6 Free (solid) (ใช้วาดไอคอนใน Select, avatar, ตัวคั่น Breadcrumb ฯลฯ)

## ที่ยังไม่ได้วัด / ต้องให้คนเช็กบนเครื่องจริง
- Safari และ Firefox (sandbox มีแค่ Chromium)
- jsDelivr, Vercel, ฟอนต์จริง
- แอป Ai-BOX จริง: ให้ขยับเวอร์ชัน CSS ที่ปักเป็น 0.64.3

## เรื่องค้างฝั่งคน (ไม่เร่ง)
- แก้ชื่อ GitHub release ของ v0.49.0 (`&gt;`) และ v0.56.0 (ข้อความ wrapper-height) ด้วยมือ

_ข้อมูลทั้งหมดมาจาก release-notes/v0.61.1–v0.64.3.md และการวัดในเซสชันนี้ ถ้าจะเช็กรายละเอียดของเวอร์ชันใด เปิด `release-notes/vX.Y.Z.md` ใน repo_
