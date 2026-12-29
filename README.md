# ✒️ رابطة الكتّاب — اكتب في وورد.. وشارك أصحابك الترتيب

موقع تحدي كتابة احترافي بين أصحاب (3–4 أشخاص)، كل واحد بحسابه الخاص:

- **حساب وباسورد** لكل شخص (اسم مستخدم + كلمة مرور).
- **زرارين رئيسيين:** ✍️ بدء كتابة جديدة (فورم حاجتين: نوع العمل + اسم العمل) أو 📚 أكمّل اللي بدأته (صفحة «أعمالي» فيها كل الأعمال).
- **📄 الكتابة في وورد:** الموقع بينزّل لك ملف عملك الحقيقي **`.docx`**، تكتب فيه في Microsoft Word براحتك، والموقع بيعدّ الكلمات والوقت من الملف أول ما تحفظ (`Ctrl+S`) — من غير ما تكتب جوه الموقع نفسه. (يوجد وضع بديل للكتابة داخل الموقع للي مش على كمبيوتر.)
- **👥 صفحة الأشخاص:** اسم كل شخص وهو في أنهي عمل دلوقتي (🟢 بيكتب دلوقتي)، وعمل كام عمل قبل كده.
- **🏆 صفحة الترتيب:** النهارده + الشهر ده + السنة دي — بالكلمات، والوقت والسرعة جنب كل اسم.
- **🟢 عدّاد «بيكتبوا دلوقتي»** ظاهر دايمًا فوق وبيعرض عدد اللي بيكتبوا في اللحظة دي (حضور مباشر بين الأجهزة).

## طريقة الكتابة في وورد (مهم)

1. من «بدء كتابة جديدة» اختار النوع واكتب اسم العمل.
2. دوّس **«نزّل ملف الوورد»** وافتح الملف في Microsoft Word واكتب فيه.
3. ارجع للموقع ودوّس **«اختر ملف الوورد وابدأ العدّ»** واختار نفس الملف مرة واحدة.
4. سيب تبويب الموقع مفتوح ورا نافذة الوورد، واحفظ في وورد بـ `Ctrl+S` كل شوية — الكلمات والوقت بيتحدّثوا لوحدهم، وأصحابك بيشوفوك «بتكتب دلوقتي» في صفحة الأشخاص.
5. وضع الوورد محتاج **Chrome أو Edge على الكمبيوتر** (الموبايل يقدر يستخدم وضع الكتابة داخل الموقع).

> أول مرة تختار فيها الملف، النص اللي فيه بيبقى خط الأساس (مش بيتحسب ككتابة جديدة) — بيتحسب بس اللي هتكتبه بعد كده.

## التشغيل السريع (تجربة محلية على جهاز واحد)

دبل كليك على `index.html` → اعمل حساب واكتب فورًا.
في الوضع المحلي البيانات بتتحفظ على المتصفح نفسه — لكنها **مش بتتزامن بين الأجهزة** (للتّجربة فقط).

## التشغيل الحقيقي بين الأجهزة (Firebase مجاني + GitHub Pages)

لأن «مين بيكتب دلوقتي» والترتيب المشترك محتاجين قاعدة بيانات سحابية، الموقع شغال على **Firebase (خطة Spark المجانية)** + استضافة **GitHub Pages**:

### أولًا: فعّل Firebase

1. ادخل [console.firebase.google.com](https://console.firebase.google.com) واعمل مشروع جديد — مثلًا اسمه `writers-league`.
2. من المشروع: **Authentication ← Sign-in method ← Email/Password ← فعّله**.
3. من **Firestore Database ← Create database** اختار *Production mode*، وبعدين من تبويب **Rules** الصق **قواعد الأمان** اللي تحت في القسم المخصص ليها هنا، ودوّس **Publish**. (لو نشرت قواعد قبل كده، حدّثها بنفس القواعد دي عشان دخول اسم المستخدم وحفظ نصوص الأعمال بالطريقة السريعة يشتغلوا.)
4. من **Project settings ← Your apps ← Web (</>)** سجّل تطبيق ويب وانسخ الـ `firebaseConfig`.
5. الصق القيم دي في ملف **`firebase-config.js`** وارفعه على الريبو على GitHub (Add file ← Upload files ← Commit) — الريبو ده أصلًا شغال بالمفاتيح دي.

من اللحظة دي: أي حد يعمل حساب هيظهر عند الباقيين في «الأشخاص»، والحضور المباشر والترتيب بيتزامنوا لحظيًا بين الأجهزة كلها.

### ثانيًا: النشر على GitHub Pages

الموقع منشور أصلًا على: `https://kyrillos-remon.github.io/writing-league/`
(من الريبو: **Settings ← Pages** ← Branch: `main` / (root). أي تعديل بيتعمل له Upload جديد على الريبو وGitHub Pages بيحدّثه لوحده في دقيقة تقريبًا.)

### قواعد أمان Firestore

```
rules_version = '2';

service cloud.firestore {
  match /databases/{database}/documents {

    match /users/{uid} {
      allow read: if request.auth != null;
      allow create, update: if request.auth != null && request.auth.uid == uid;
      allow delete: if false;
    }

    match /usernames/{name} {
      // قراءة عامة لازمة لتسجيل الدخول باسم المستخدم (الإيميل هو الأساس للدخول والاستعادة)
      allow read: if true;
      allow create: if request.auth != null && request.resource.data.uid == request.auth.uid;
      allow update: if request.auth != null && resource.data.uid == request.auth.uid;
      allow delete: if false;
    }

    match /worksContent/{workId} {
      allow read: if request.auth != null;
      allow create, update, delete: if request.auth != null
        && get(/databases/$(database)/documents/works/$(workId)).data.ownerId == request.auth.uid;
    }

    match /works/{workId} {
      allow read: if request.auth != null;
      allow create: if request.auth != null
        && request.resource.data.ownerId == request.auth.uid;
      allow update, delete: if request.auth != null
        && resource.data.ownerId == request.auth.uid;
    }

    match /daily/{id} {
      allow read: if request.auth != null;
      allow write: if request.auth != null
        && id.matches(request.auth.uid + '_[0-9][0-9][0-9][0-9]-[0-9][0-9]-[0-9][0-9]');
    }

    match /presence/{uid} {
      allow read: if request.auth != null;
      allow write: if request.auth != null && request.auth.uid == uid;
    }
  }
}
```

## تفاصيل صغيرة

- حذف كلمة أثناء التعديل مش بيخصم من «الكلمات المكتوبة» في الترتيب، لأنها اتكتبت فعلًا.
- «بيكتب دلوقتي» بيتحدّث كل 12 ثانية أثناء الكتابة، وبيختفي بعد 45 ثانية من آخر حفظ من وورد.
- من «أعمالي» تقدر تنزّل نص أي عمل كملف نصي `.txt`، وملف الوورد المحدّث `.docx` بيتولّد من زر التنزيل في صفحة الكتابة.

صُنع بحب لكل اللي بيحبوا يكتبوا ✒️
