# V5 Business Hub – القرية الذكية (Naeem Developments) – Landing Page
Next.js 16.5 · React 19.3 · Tailwind 4 · عربي RTL · صفحة واحدة + /thank-you (noindex) — نفس ستايل Hava

## قبل الرفع — عدّل `lib/site.ts`
- `url` → الدومين النهائي (أو env `NEXT_PUBLIC_SITE_URL` على Vercel)
- `agencyUrl` → رابط موقع One Click (كريديت الفوتر)
- `gtmId` / `adsId` / `conversions` → أكواد التتبع

## المتاح والأسعار
`lib/units.ts` — من شيت المتاح. الكروت + الفلتر بتتبني منه أوتوماتيك.
روابط إعلانات بتفتح الفلتر: `/?type=office#units` أو `/?type=shop#units`

## الفورم
زرارين: واتساب (رسالة جاهزة بالاسم والرقم ونوع الوحدة) أو اتصال، وبعدها /thank-you.
كل كارت وحدة فيه "احجزها" بيفتح واتساب برقم الوحدة ومساحتها وسعرها.

## التتبع
dataLayer events: `lead_form`, `whatsapp_click`, `call_click` (+ `source`, `unit`).
