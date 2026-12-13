# Lostidlink

Replicate my friend's project, using the published site: https://lostid-link-cambodia.lovable.app ("LostID Link – ទំព័រដើម").

Below is what the live site shows, captured from it. The attached sheet has phone-size (393px) screenshots, left to right: home, report (step 1), tracking, request, emergency pass, contact.

## Locked (match the live site)
- Mobile-first Khmer app, `lang="km"`, font Noto Sans Khmer (400–700). App name "LostID Link", with a rounded teal square logo containing "ID".
- Colours: primary oklch(32% .07 252) (dark navy), primary-foreground oklch(98.5% .005 250), teal accent oklch(74% .12 183) with teal-foreground oklch(25% .05 200). Hero gradient: linear-gradient(160deg, oklch(32% .07 252), oklch(45% .09 215)). Radius .625rem. Cards are white, rounded-2xl, with a border and a light shadow.
- Fixed bottom tab bar with 3 tabs: ទំព័រដើម (home, /), តាមដាន (search icon, /tracking), ទំនាក់ទំនង (phone icon, /contact).
- **Home (/):** hero with the gradient, logo + name, h1 "រាយការណ៍អត្តសញ្ញាណប័ណ្ណជាតិបាត់ ដោយសុវត្ថិភាព និងងាយស្រួល", subtext "បញ្ចប់ការរាយការណ៍ក្នុង ៤ ជំហាន ដោយមិនចាំបាច់ធ្វើដំណើរ។", then a teal shield-check icon between two thin lines. Below it, a 2×2 grid of numbered cards: 1 រាយការណ៍ / រាយការណ៍ប័ណ្ណបាត់ ៤ ជំហាន (/report); 2 តាមដាន / មើលស្ថានភាពសំណើ (/tracking); 3 ស្នើសុំប័ណ្ណថ្មី / ប្រើព័ត៌មានដែលមានស្រាប់ (/request); 4 ប័ណ្ណបណ្តោះអាសន្ន / មើលគំរូប័ណ្ណសម្រាប់តម្រូវការបន្ទាន់ (/emergency-pass). Navy footer card: "LostID Link" / "© 2026 រក្សាសិទ្ធិគ្រប់យ៉ាង".
- **Report (/report):** a 4-step wizard with "ជំហានទី X នៃ ៤", plus ថយក្រោយ / បន្ទាប់ buttons.
  1. ព័ត៌មានផ្ទាល់ខ្លួន: ឈ្មោះពេញ * (placeholder ឧ. សុខ ចាន់ធា), ថ្ងៃខែឆ្នាំកំណើត * (date), លេខអត្តសញ្ញាណប័ណ្ណ (បើមាន).
  2. ព័ត៌មានអត្តសញ្ញាណប័ណ្ណបាត់: ទីកន្លែងដែលបាត់ * (ឧ. ផ្សារធំថ្មី ភ្នំពេញ), កាលបរិច្ឆេទដែលបាត់ * (date), មូលហេតុ ឬកាលៈទេសៈ *.
  3. ផ្ទៀងផ្ទាត់លេខទូរស័ព្ទ: លេខទូរស័ព្ទ (tel), button ផ្ញើលេខកូដ OTP / ផ្ញើលេខកូដម្តងទៀត, and the field "លេខកូដ ៦ ខ្ទង់ (សាកល្បង៖ វាយលេខណាមួយ)". This is a demo OTP, so any 6 digits are accepted. Error: សូមបញ្ចូលលេខកូដ ៦ ខ្ទង់.
  4. ផ្ទៀងផ្ទាត់មុខដោយ AI: a simulated face scan with the steps ដាក់មុខរបស់អ្នកក្នុងរង្វង់ → ចាប់ផ្តើមស្កេនមុខ → កំពុងប្រៀបធៀបជាមួយកំណត់ត្រារដ្ឋាភិបាល → បានផ្ទៀងផ្ទាត់អត្តសញ្ញាណ, and then the button ដាក់ស្នើរបាយការណ៍.
  - Missing required fields show "សូមបំពេញព័ត៌មានដែលចាំបាច់".
  - Success screen: "បានដាក់ស្នើរបាយការណ៍ដោយជោគជ័យ" / "យើងនឹងជួយស្វែងរកអត្តសញ្ញាណប័ណ្ណរបស់អ្នក។ សូមតាមដានស្ថានភាពនៅទំព័រតាមដាន។" with the button មើលស្ថានភាពសំណើ.
- **Tracking (/tracking):** title តាមដានដំណើរការ, with staged statuses and a "(សាកល្បង) បន្តទៅជំហានបន្ទាប់" demo button that advances the stage.
  1. កំពុងស្វែងរកអត្តសញ្ញាណប័ណ្ណរបស់អ្នក, with the text "ក្រុមការងាររបស់យើងនឹងស្វែងរកអត្តសញ្ញាណប័ណ្ណរបស់អ្នករយៈពេល ៧ ថ្ងៃធ្វើការ។ ប្រសិនបើក្រោយ ៧ ថ្ងៃធ្វើការ អត្តសញ្ញាណប័ណ្ណនៅតែរកមិនឃើញ អ្នកត្រូវបានណែនាំឱ្យស្នើសុំអត្តសញ្ញាណប័ណ្ណថ្មី។ ព័ត៌មានដែលអ្នកបានបំពេញរួច នឹងត្រូវប្រើដោយស្វ័យប្រវត្តិ ដូច្នេះអ្នកមិនចាំបាច់បំពេញម្តងទៀតទេ។" and the button ស្នើសុំអត្តសញ្ញាណប័ណ្ណថ្មី.
  2. សូមទៅផ្ទៀងផ្ទាត់ខ្លួនដោយផ្ទាល់: "សំណើរបស់អ្នកត្រូវបានអនុម័ត។ សូមអញ្ជើញទៅផ្ទៀងផ្ទាត់អត្តសញ្ញាណនៅទីកន្លែងធ្វើអត្តសញ្ញាណប័ណ្ណដែលនៅជិតអ្នកបំផុត ដោយយកឯកសារខាងក្រោមមកជាមួយ៖", followed by the list សំបុត្រកំណើត (ច្បាប់ដើម), សៀវភៅគ្រួសារ, សៀវភៅស្នាក់នៅ, លិខិតបញ្ជាក់ការបាត់ពីប៉ុស្តិ៍នគរបាល, រូបថត ៤x6 ចំនួន ២សន្លឹក, and "បន្ទាប់ពីផ្ទៀងផ្ទាត់ ការផលិតប័ណ្ណថ្មីនឹងចំណាយពេលពី ២ ទៅ ៤ សប្តាហ៍។".
  3. អត្តសញ្ញាណប័ណ្ណថ្មីរបស់អ្នករួចរាល់ហើយ: "សូមអញ្ជើញមកទទួលអត្តសញ្ញាណប័ណ្ណថ្មីនៅទីកន្លែងដដែល ហើយបង្ហាញលេខកូដផ្ទៀងផ្ទាត់ខាងក្រោម៖" plus a pickup verification code.
- **Request (/request):** title ស្នើសុំអត្តសញ្ញាណប័ណ្ណថ្មី, with the status "អ្នកមិនទាន់បានដាក់សំណើនៅឡើយទេ", the text "តើអ្នកចង់ស្នើសុំអត្តសញ្ញាណប័ណ្ណថ្មីមែនទេ? ព័ត៌មានដែលអ្នកបានបំពេញរួចនឹងត្រូវប្រើសម្រាប់សំណើនេះ។ បន្ទាប់ពីដាក់សំណើ អ្នកអាចតាមដានស្ថានភាព និងព័ត៌មានអំពីការណាត់ជួបដើម្បីផ្ទៀងផ្ទាត់អត្តសញ្ញាណដោយផ្ទាល់។", a badge មិនទាន់ស្នើសុំ, and the button ស្នើសុំឥឡូវនេះ. After submitting: "សំណើត្រូវបានដាក់ជូនដោយជោគជ័យ", ឈ្មោះ៖ (the name from the report), "សូមរង់ចាំការផ្ទៀងផ្ទាត់ជាផ្លូវការពីអាជ្ញាធរមានសមត្ថកិច្ច។ យើងនឹងជូនដំណឹងអ្នកនៅទំព័រតាមដាន នៅពេលមានជំហានបន្ទាប់។", and the button ទៅទំព័រតាមដាន.
- **Emergency pass (/emergency-pass):** back link ត្រឡប់ទៅទំព័រដើម and title ប័ណ្ណបណ្តោះអាសន្ន. Below them is a sample ID card: a navy header reading ប័ណ្ណបណ្តោះអាសន្ន / សម្រាប់តម្រូវការបន្ទាន់ with a teal badge គំរូ; a photo placeholder labelled រូបគំរូ; ឈ្មោះ អ្នកប្រើប្រាស់គំរូ; លេខប័ណ្ណគំរូ ០០០ ០០០ ០០០; the line ព័ត៌មានទាំងអស់គឺជាព័ត៌មានគំរូ; and the footer គំរូសាកល្បង • មិនមែនជាឯកសារផ្លូវការ.
- **Contact (/contact):** title ទំនាក់ទំនង, then 023 123 456, support@lostid.link, ភ្នំពេញ កម្ពុជា. Form fields: ឈ្មោះ, លេខទូរស័ព្ទ, សាររបស់អ្នក, and the button ផ្ញើសារ. On send it shows "បានផ្ញើសាររបស់អ្នកហើយ។ សូមអរគុណ!".
- Page titles follow the pattern "LostID Link – …"; the meta description is "រាយការណ៍អត្តសញ្ញាណប័ណ្ណជាតិបាត់ ដោយសុវត្ថិភាព និងងាយស្រួល".

## Open
- The original seems to keep its state on the device only, with no backend detected. Keep the report data on the device too, and reuse it on the request and tracking pages.
- Layouts for wider screens, accessibility, and small craft fixes.

Build a real working app, not a clickable prototype. The screenshot sheet shows layout, content and look, and is never code to copy. Build and check each screen at phone size 393×764, compare it with its screenshot, and fix differences you didn't choose.

This project was built with [Lovable](https://lovable.dev).

**Live app**: https://lostidlink.lovable.app

## Build with Lovable

Continue developing this project in the [Lovable editor](https://lovable.dev/projects/48ff6bfe-470b-440b-b623-ac284b57320d).

- **Ship faster**: describe what you want to build and Lovable handles the code.
- **Stay in sync**: every change made in Lovable is committed straight to this repository.
- **Full ownership**: this code is yours. Push to `main` on GitHub and your changes sync back into Lovable, ready for your next prompt.

## Development

Prefer working locally? You need Node.js and npm — [install with nvm](https://github.com/nvm-sh/nvm#installing-and-updating).

```sh
git clone <this-repository-url>
cd <repository-name>
npm i
npm run dev
```
