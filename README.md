# Naeem Developments – Smart Village Landing (V5 + Northside & Arc)
Next.js 16.5 · React 19.3 · Tailwind 4 · عربي (RTL) + English · ستايل Hava

## الصفحات
| الصفحة | عربي | English |
|---|---|---|
| V5 Business Hub | `/` | `/en` |
| Northside & Arc (استلام فوري) | `/northside-arc` | `/en/northside-arc` |
| Thank you (noindex) | `/thank-you` | `/en/thank-you` |

## قبل الرفع — `lib/site.ts`
- `phone` / `whatsapp` / `hotline` · `url` → الدومين النهائي · `agencyUrl` → موقع One Click · `gtmId` / `adsId` / `conversions`

## الأسعار والمتاح
- V5: `lib/units.ts` — فلتر بالرابط `?type=office` أو `?type=shop`
- Northside & Arc: `lib/ready.ts` — الإجمالي = المساحة × سعر المتر + جراج 350,000 · فلتر `?project=northside` أو `?project=arc`

## النصوص
- V5: `lib/content.ts` · Northside & Arc: `lib/content-ready.ts` · الفورم/الخصوصية/الفوتر: `lib/ui.ts`

## التتبع
dataLayer: `lead_form`, `whatsapp_click`, `call_click` (+ `source`, `project`, `unit`, `page_language`)
- الشركات الموجودة (F4 EG BANK / F3 CIB / B109 SCHOOL KIN / B143 FAWRY): `TENANTS` في `components/Parts.tsx` — حط اللوجو في `public/tenants/` واكتب مساره في `logo`
