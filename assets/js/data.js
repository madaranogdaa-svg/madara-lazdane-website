/* ==========================================================================
   Content collections — products, services, workshops, testimonials.
   Every text field is { en: "...", lv: "..." }.
   To add a product: copy an entry in `products`, give it a new id, and create
   a page that contains <main data-render="product" data-product="your-id">
   (copy cards.html and change the id). Then add a button for it in index.html.
   ========================================================================== */
window.SITE_DATA = {

  /* ---------------- Products (each renders as a full landing page) ---------------- */
  products: [
    {
      id: "journey",
      showAbout: false,               // hide the "Madara Lazdāne" about block on this page
      url: "journey.html",
      mockup: "workbook",                 // CSS object shown until a real photo is added below
      heroImage: { src: "assets/img/madara-gramata-sols.jpg", position: "50% 45%", alt: { en: "Madara Lazdāne holding the workbook “Viņai vienkārši ir vieglāka dzīve”", lv: "Madara Lazdāne ar rokasgrāmatu “Viņai vienkārši ir vieglāka dzīve”" } },
      gallery: {
        title: { en: "The workbook <em>in everyday life</em>", lv: "Rokasgrāmata <em>tavā ikdienā</em>" },
        images: [
          { src: "assets/img/madara-gramata-lustra.jpg", position: "50% 70%", alt: { en: "Madara smiling at the workbook", lv: "Madara ar smaidu skatās rokasgrāmatā" } },
          { src: "assets/img/madara-gramata-rudens.jpg", position: "45% 50%", alt: { en: "Madara with the workbook in an autumn park", lv: "Madara ar rokasgrāmatu rudens parkā" } },
          { src: "assets/img/madara-gramata-darzs.jpg", position: "50% 50%", alt: { en: "Madara reading the workbook in the garden", lv: "Madara lasa rokasgrāmatu dārzā" } },
          { src: "assets/img/gramata-darba-galds.jpg", alt: { en: "The workbook cover on a desk with coffee", lv: "Rokasgrāmatas vāks uz darba galda ar kafiju" } },
          { src: "assets/img/gramata-rits.jpg", alt: { en: "The workbook open at the introduction, with a morning coffee", lv: "Rokasgrāmata atvērta ievadā, blakus rīta kafija" } },
          { src: "assets/img/gramata-kafejnica.jpg", alt: { en: "The open workbook on a café table", lv: "Atvērta rokasgrāmata uz kafejnīcas galdiņa" } }
        ]
      },
      price: { amount: 30, currency: "EUR" },   // shown for the selected format (see editions)
      priceNote: { en: "+ €3 delivery to a parcel locker", lv: "+ 3 € piegāde uz pakomātu" },
      editionLabel: { en: "Choose the format", lv: "Izvēlies formātu" },
      editions: [
        { code: "print", label: { en: "Printed (matte or glossy) — €30", lv: "Drukātā (matēta vai glancēta) — 30 €" }, price: 30, note: { en: "+ €3 delivery to a parcel locker", lv: "+ 3 € piegāde uz pakomātu" }, checkoutUrl: "https://buy.stripe.com/8x24gB3Fg6R25kF4M0a3u01" },   // Stripe: 30 € + piegāde 3 €, papīra veidu izvēlas maksājot
        { code: "digital", label: { en: "Digital (PDF) — €20", lv: "Digitālā (PDF) — 20 €" }, price: 20, note: { en: "sent to your email", lv: "saņemsi e-pastā" }, checkoutUrl: "https://buy.stripe.com/cNibJ3dfQ2AM3cxdiwa3u02" }   // Stripe: digitālā 20 €
      ],
      // English edition (shown when the site is switched to EN)
      byLang: {
        en: {
          heroImage: { src: "assets/img/en-book/en-book-hand.jpg", position: "50% 45%", alt: { en: "The workbook “Do It For Your Future Self” held in hand" } },
          moreLabel: { en: "More about the workbook" },
          gallery: {
            title: { en: "The workbook <em>in real life</em>" },
            images: [
              { src: "assets/img/en-book/en-book-flowers.jpg", alt: { en: "“Do It For Your Future Self” in front of dried hydrangeas" } },
              { src: "assets/img/en-book/en-book-pillow.jpg", alt: { en: "The workbook resting on a cushion" } },
              { src: "assets/img/en-book/en-book-stool.jpg", alt: { en: "The workbook on a pompom stool" } },
              { src: "assets/img/en-book/en-book-bw.jpg", alt: { en: "The workbook on a chair, in black and white" } },
              { src: "assets/img/en-book/en-book-hand.jpg", alt: { en: "The workbook held in hand in a colourful room" } }
            ]
          },
          clip: {
            eyebrow: { en: "Look inside" },
            title: { en: "See the workbook <em>in motion</em>" },
            text: { en: "A 20-second look at “Do It For Your Future Self”." },
            src: "assets/video/en-book.mp4",
            poster: "assets/video/en-book-poster.jpg"
          },
          preview: null,          // the page scans are in Latvian
          editions: [
            { code: "print", label: { en: "Printed (matte or glossy) — €30" }, price: 30, note: { en: "+ €3 delivery to a parcel locker" }, checkoutUrl: "https://buy.stripe.com/9B69AVgs20sEdRb6U8a3u06" },   // Stripe: EN printed 30 € + piegāde 3 €
            { code: "digital", label: { en: "Digital (PDF) — €20" }, price: 20, note: { en: "sent to your email" }, checkoutUrl: "https://buy.stripe.com/28EfZj6Rsfny28tdiwa3u05" }   // Stripe: EN PDF 20 €
          ]
        }
      },
      // ---- Texts: "lv" = Latvian, "en" = English edition. ----
      // In long texts an empty line (\n\n) starts a new paragraph.
      kicker: { en: "36-day self-coaching journey", lv: "36 dienu paškoučinga ceļojums" },
      name: { en: "Do It For Your <em>Future Self</em>", lv: "Viņai vienkārši <em>ir vieglāka dzīve</em>" },
      tagline: {
        en: "Your companion for 36 days — a practical workbook that helps you move, step by step, towards a braver and more confident version of yourself, so everyday decisions feel simpler, free of inner tension and in harmony with who you are.",
        lv: "Tā būs tava sabiedrotā 36 dienas jeb praktiska rokasgrāmata, kas palīdzēs soli pa solim virzīties uz drosmīgāku un pārliecinātāku sevis versiju, lai ikdienas lēmumu pieņemšana kļūst vienkāršāka, bez iekšējās spriedzes un harmonijā ar Tevi pašu."
      },
      highlights: [
        { en: "A task for every day", lv: "Katrai dienai savs uzdevums" },
        { en: "91 pages", lv: "91 lappuse" },
        { en: "Digital and printed", lv: "Digitālā un fiziskā formātā" },
        { en: "Glossy or matte", lv: "Glancēts vai matēts" }
      ],
      ctaLabel: { en: "Start your 36-day journey", lv: "Sākt savu 36 dienu ceļojumu" },
      moreLabel: { en: "More about “She Just Has an Easier Life”", lv: "Vairāk par “Viņai vienkārši ir vieglāka dzīve”" },
      buyLabel: { en: "Buy the 36-day workbook", lv: "Iegādāties 36 dienu rokasgrāmatu" },
      pains: {
        title: { en: "You can be successful <em>and still feel lost.</em>", lv: "Tu vari būt veiksmīga <em>un vienlaikus būt apjukusi.</em>" },
        items: [],
        text: {
          en: "From the outside, everything seems to be in place. You have a job, ideas and goals. You take responsibility, handle challenges and keep things moving. But does the life you're building truly reflect who you are and what you want? Maybe there's an idea you've been wanting to bring to life for months, but by the time you finish work, there's no energy left. Maybe you've created a vision board, but you're still unsure which goal to focus on first. Maybe you know you want a different relationship with money, time and your career, yet the daily rush keeps pulling you back into the same routine. And sometimes, the hardest part isn't knowing what you want to do next. It's knowing what to let go of, what to say no to, and what to finally give yourself permission to say yes to.",
          lv: "No malas viss jau izskatās labi. Tev ir darbs, idejas un mērķi. Tu uzņemies atbildību un spēj atrisināt sarežģītas situācijas. Bet vai tas ir saskaņā ar tevi pašu? Varbūt tev ir ideja, kuru jau mēnešiem ilgi vēlies īstenot, bet pēc darba vairs nepietiek enerģijas. Varbūt tev ir izveidota mērķu karte, taču nav skaidrs, kuram pievērsties vispirms. Varbūt tu zini, ka vēlies citādu attieksmi pret naudu, laiku un savu karjeru, taču ikdienas steiga jau atkal ņem virsroku. Un reizēm grūtākais ir saprast, ko vairs nevajag darīt, kam teikt nē un kam beidzot pateikt jā."
        }
      },
      outcomesEyebrow: { lv: "" },
      outcomesTitle: { en: "What will <em>you get?</em>", lv: "Ko tu <em>iegūsi?</em>" },
      outcomes: [
        { title: { en: "Clarity about what comes next.", lv: "Skaidrību par savu nākamo dzīves posmu." },
          text: { en: "Understand what you really want, what matters to you and what you'd like to change. Make space for new ideas and a direction that feels right.", lv: "Tu izvērtēsi savu līdzšinējo pieredzi, stiprās puses, talantus un to, kas tev patiešām ir svarīgs. Lai saprastu, ko vēlies saglabāt, ko mainīt un kur vairs nevēlies ieguldīt savu laiku un enerģiju." } },
        { title: { en: "Goals that feel achievable.", lv: "Mērķus, kuriem ir konkrēts virziens." },
          text: { en: "Turn your ideas and ambitions into clear priorities and small, realistic steps. Less overthinking, more doing.", lv: "Tu izvērtēsi prioritātes un iemācīsies pārvērst lielākus mērķus reālos nākamajos soļos. Mazāk domāsi par visu, kas vēl jāizdara, un vairāk fokusēsies tieši uz darbībām." } },
        { title: { en: "Confidence in your choices.", lv: "Lielāku pārliecību par savām izvēlēm." },
          text: { en: "Recognise what's holding you back, learn to set boundaries and feel more confident saying yes to what matters and no to what doesn't.", lv: "Tu pamanīsi, kas tevi kavē, ko joprojām pieļauj savā ikdienā un robežas, ko nepieciešams skaidri noteikt." } },
        { title: { en: "A healthier relationship with money.", lv: "Sakārtosi savas attiecības ar naudu." },
          text: { en: "Understand your spending habits, set financial goals and create a realistic plan for more financial freedom and security.", lv: "Tu strādāsi ar saviem finanšu mērķiem, drošības spilvenu un naudas ieradumiem. Ieviesīsi skaidrību par savu pašreizējo finansiālo situāciju un izvirzīsi finanšu mērķus." } },
        { title: { en: "A plan for your project or career.", lv: "Izveidosi skaidru plānu savam projektam vai karjerai." },
          text: { en: "Turn an idea into a clear direction, whether you're building a product, service or personal brand, or looking for your next career move.", lv: "Ja tev ir ideja, kuru vēlies attīstīt <em>(produkts vai pakalpojums)</em>, tu veidosi savas idejas virzienu, procesus un personīgā zīmola stratēģiju. Savukārt, ja šobrīd vairāk domā par savu karjeru, iegūsi rīkus, lai izvērtētu savas profesionālās prioritātes." } },
        { title: { en: "More time and energy for yourself.", lv: "Tavs enerģijas un laika audits." },
          text: { en: "Understand where your time goes, rethink your daily habits and find simple ways to work smarter, avoid unnecessary tasks and make room for life beyond work.", lv: "Tu izvērtēsi savus ieradumus, darba un atpūtas līdzsvaru, kā arī to, kā tiek izmantots tavs laiks. Iepazīsi praktiskas plānošanas un produktivitātes sistēmas, lai mazāk laika veltītu atkārtotām darbībām un vairāk uzmanības pievērstu darbībām, kas rada vērtību." } }
      ],
      stepsFold: true,                   // each step opens on click
      stepsTitle: false,                 // red "36-day" block shown without a heading
      steps: [
        { label: { en: "Days 1–9", lv: "1.–9. diena" }, title: { en: "Understand where you are now", lv: "Saproti, kur esi šobrīd" },
          text: { en: "You'll start by reviewing your life as it is today — the past period, your wishes and your current balance. You'll see whether the story is really about you, rather than about the outside world's expectations of you.", lv: "Tu sāksi ar savas pašreizējās dzīves izvērtēšanu. Paskatīsies uz aizvadīto periodu, savām vēlmēm un dzīves līdzsvaru šobrīd. Tu sapratīsi, vai tiešām stāsts ir par tevi, nevis par ārējās pasaules ekspektācijām pret tevi." } },
        { label: { en: "Days 10–19", lv: "10.–19. diena" }, title: { en: "Choose your direction", lv: "Izvēlies virzienu" },
          text: { en: "You'll work with goals, priorities, values and habits. If an idea has been living in your head for a long time, this is your chance to test it and start building a real plan.", lv: "Tu strādāsi ar mērķiem, prioritātēm, vērtībām un ieradumiem. Ja galvā jau sen dzīvo kāda iecere, šī ir iespēja to pārbaudīt un sākt veidot reālu plānu." } },
        { label: { en: "Days 20–29", lv: "20.–29. diena" }, title: { en: "Money and the freedom to choose", lv: "Par naudu un iespēju izvēlēties" },
          text: { en: "You'll focus on financial goals, a safety cushion, money habits, career balance and managing your energy. Because quality of life is also about how you feel, what you can afford and how much freedom you have to choose.", lv: "Tu pievērsīsies finanšu mērķiem, drošības spilvenam, naudas ieradumiem, karjeras līdzsvaram un savas enerģijas pārvaldībai. Jo dzīves kvalitāte ir arī tas, kā jūties, ko vari atļauties un cik daudz brīvības tev ir izvēlēties." } },
        { label: { en: "Days 30–36", lv: "30.–36. diena" }, title: { en: "Build a system and set priorities", lv: "Izveido sistēmu un nosaki prioritātes" },
          text: { en: "In the final chapters you'll work on your new identity, time planning, productivity tools and personal brand. Because remember: “If everything is your priority, nothing is.”", lv: "Pēdējās nodaļās tu strādāsi ar savu jauno identitāti, laika plānošanu, produktivitātes rīkiem un personīgo zīmolu. Jo atceries: “Ja viss būs tava prioritāte, tad nekas nav tava prioritāte.”" } }
      ],
      // Table of contents from the workbook: [title, page]
      toc: {
        title: { en: "Contents", lv: "Saturs" },
        dayLabel: { en: "Days", lv: "Dienas" },
        groups: [
          { days: "1–9", items: [
            [{ en: "Year in Review — My Last Year's Design Map", lv: "Gada pārskats — Mana pagājušā gada dizaina karte" }, 1], [{ en: "Good Deeds Bingo", lv: "Labo darbu Bingo" }, 2], [{ en: "Design Map, Part 2", lv: "Dizaina karte 2. daļa" }, 3],
            [{ en: "Wish & Vision Board", lv: "Vēlmju un vīziju karte" }, 5], [{ en: "Wheel of Life", lv: "Dzīves līdzsvara aplis" }, 6], [{ en: "Goal Setting", lv: "Mērķu uzstādīšana" }, 8],
            [{ en: "Focus Check-in", lv: "Fokusa pārbaudes pietura" }, 9], [{ en: "Your Goal Reality Check", lv: "Tava mērķa pārbaudes izmērs" }, 11], [{ en: "Talents & Strengths", lv: "Talanti & Stiprās puses" }, 13] ] },
          { days: "10–19", items: [
            [{ en: "I'm Stuck!", lv: "Esmu sastrēgumā!" }, 14], [{ en: "Idea Fitness", lv: "Ideju Fitness" }, 17], [{ en: "What Are You Still Tolerating?", lv: "Ko tu joprojām tolerē?" }, 18], [{ en: "Goal Coordinates", lv: "Mērķu koordinātu ass" }, 20],
            [{ en: "From Vision to Product", lv: "No vīzijas līdz produktam" }, 23], [{ en: "Organise and Plan Your Processes", lv: "Organizē un plāno procesus" }, 26], [{ en: "Mission, Vision, Values", lv: "Misija, Vīzija, Vērtības" }, 27],
            [{ en: "Core Values", lv: "Pamatvērtības" }, 31], [{ en: "My Next Step (SMART Method)", lv: "Mans nākamais solis (SMART metode)" }, 32], [{ en: "Goal Design", lv: "Mērķu Dizains" }, 34] ] },
          { days: "20–29", items: [
            [{ en: "Financial Goal Design", lv: "Finanšu Mērķu Dizains" }, 35], [{ en: "Calculate Your Net Worth", lv: "Aprēķini savu Neto vērtību" }, 44], [{ en: "Your Financial Safety Cushion", lv: "Tavs Finanšu drošības spilvens" }, 45],
            [{ en: "Building Your Financial Goal Plan", lv: "Finanšu mērķu plāna izveide" }, 47], [{ en: "Money Bingo: Financial Habits", lv: "Naudas Bingo: Finanšu ieradumi" }, 49], [{ en: "Anatomy of Habits", lv: "Ieradumu Anatomija" }, 52],
            [{ en: "Personal Brand", lv: "Personīgais zīmols" }, 55], [{ en: "Career Balance Wheel", lv: "Karjeras balansa aplis" }, 59], [{ en: "Your Reset BLUEPRINT", lv: "Tavs restarta BLUEPRINT" }, 62], [{ en: "Your Energy BLUEPRINT", lv: "Tavas Enerģijas BLUEPRINT" }, 64] ] },
          { days: "30–36", items: [
            [{ en: "SWOT Analysis", lv: "SWOT Analīze" }, 66], [{ en: "Balanced Scorecard", lv: "Līdzsvarotā vadības karte" }, 70], [{ en: "Marketing Mix", lv: "Mārketinga mikss" }, 71], [{ en: "My New Identity", lv: "Mana Jaunā Identitāte" }, 75],
            [{ en: "Plan Your Time Wisely", lv: "Plāno savu Laiku Gudri" }, 77], [{ en: "8 Systems That Free Up 10+ Hours a Week", lv: "8 Sistēmas, kas rada 10+ stundas nedēļā" }, 82], [{ en: "Productivity “CHEAT SHEET”", lv: "Produktivitātes “CHEAT SHEET”" }, 87], [{ en: "A Letter to Yourself", lv: "Vēstule Sev" }, 91] ] }
        ]
      },
      // "Look inside": sample pages from the workbook. Click a page to open it large and flip through.
      preview: {
        title: { en: "Turn a few <em>pages</em>", lv: "Pāršķir dažas <em>lappuses</em>" },
        pages: [
          { src: "assets/img/ieskats/01-vaks.jpg", label: { en: "Cover", lv: "Vāks" } },
          { src: "assets/img/ieskats/02-ievads.jpg", label: { en: "Introduction", lv: "Ievads" } },
          { src: "assets/img/ieskats/03-saturs-1.jpg", label: { en: "Contents, days 1–29", lv: "Saturs, 1.–29. diena" } },
          { src: "assets/img/ieskats/04-saturs-2.jpg", label: { en: "Contents, days 30–36", lv: "Saturs, 30.–36. diena" } },
          { src: "assets/img/ieskats/05-diena-14.jpg", label: { lv: "14. diena · No vīzijas līdz produktam" } },
          { src: "assets/img/ieskats/06-diena-16.jpg", label: { lv: "16. diena · Misija, vīzija, vērtības" } },
          { src: "assets/img/ieskats/07-diena-20.jpg", label: { lv: "20. diena · Aprēķini savu neto vērtību" } },
          { src: "assets/img/ieskats/08-diena-25.jpg", label: { lv: "25. diena · Ieradumu anatomija" } },
          { src: "assets/img/ieskats/09-diena-26.jpg", label: { lv: "26. diena · Personīgais zīmols" } },
          { src: "assets/img/ieskats/10-diena-27.jpg", label: { lv: "27. diena · Karjeras balansa aplis" } },
          { src: "assets/img/ieskats/11-diena-28.jpg", label: { lv: "28. diena · Tavs restarta blueprint" } },
          { src: "assets/img/ieskats/12-vestule-sev.jpg", label: { lv: "Vēstule sev" } }
        ]
      },
      manifesto: {
        title: { en: "You don't have to <em>become someone else.</em>", lv: "Tev nav jākļūst <em>par citu cilvēku.</em>" },
        text: {
          en: "You're already driven, responsible and used to getting things done. But somewhere along the way, you might have got used to putting more on your plate and leaving your own plans and needs for later. This journey is about slowing down enough to understand what you really want, deciding what matters most and finding a way forward that feels right for you. So you no longer start every Sunday promising yourself that next week will be different, only to reach Friday wondering where the time went. Instead, you make clearer choices, take small steps towards your own goals and create more room for the life you want.",
          lv: "Tu jau esi mērķtiecīga, atbildīga un zini, kā sasniegt rezultātus. Varbūt tieši tāpēc esi pieradusi uzņemties arvien vairāk un atlikt savas vajadzības uz vēlāku laiku.\n\nŠis ceļojums ir par to, lai saprastu, ko tu vēlies, izvēlētos sev svarīgo un izveidotu veidu, kā pie tā nonākt, nezaudējot saikni ar sevi.\n\nLai tev nav katru svētdienu jāsāk ar jaunu solījumu sev un katru piektdienu jādomā, kāpēc atkal nepietika laika savām iecerēm. Lai tu spētu pieņemt lēmumus ar lielāku skaidrību un izvēlēties to, kas tev patiešām ir svarīgs."
        }
      },
      includes: [
        { en: "91 pages of practical exercises and tools", lv: "91 lappuse praktisku uzdevumu un rīku" },
        { en: "A 36-day journey in 4 stages", lv: "36 dienu ceļojums 4 posmos" },
        { en: "Tools for goals, money, time and energy", lv: "Rīki mērķiem, finansēm, laikam un enerģijai" },
        { en: "A productivity “CHEAT SHEET” and a letter to yourself", lv: "Produktivitātes “CHEAT SHEET” un vēstule sev" }
      ],
      faq: [
        { q: { en: "Do I need any coaching experience?", lv: "Vai man ir nepieciešama iepriekšēja koučinga pieredze?" },
          a: { en: "No. The workbook is designed for working on your own. The exercises help you assess your situation step by step, ask yourself the important questions and define concrete next steps.", lv: "Nē. Rokasgrāmata ir paredzēta patstāvīgam darbam ar sevi. Uzdevumi palīdzēs tev soli pa solim izvērtēt savu situāciju, uzdot sev svarīgus jautājumus un formulēt konkrētus nākamos soļus." } },
        { q: { en: "Will it work if I already have a job and lots of responsibilities?", lv: "Vai šī rokasgrāmata ir piemērota, ja man jau ir darbs un daudz pienākumu?" },
          a: { en: "Yes. That's exactly why the journey is split into 36 days. You can plan a time that suits you, work through the exercises in order and come back to the most important questions at your own pace.", lv: "Jā. Tieši tāpēc ceļojums ir sadalīts 36 dienās. Tu vari ieplānot sev piemērotu laiku, strādāt ar uzdevumiem secīgi un atgriezties pie svarīgākajiem jautājumiem savā tempā." } },
        { q: { en: "Do I need to own a business?", lv: "Vai man ir jābūt sava biznesa īpašniecei?" },
          a: { en: "No. The workbook is for women who want to grow their own project or personal brand, and equally for those who want to sort out their career direction, financial goals and everyday priorities.", lv: "Nē. Rokasgrāmata ir piemērota gan sievietēm, kuras vēlas attīstīt savu projektu vai personīgo zīmolu, gan tām, kuras vēlas sakārtot karjeras virzienu, finanšu mērķus un ikdienas prioritātes." } },
        { q: { en: "Will my life be completely different after 36 days?", lv: "Vai pēc 36 dienām mana dzīve būs pilnībā mainījusies?" },
          a: { en: "No workbook can make decisions or changes for you. The result depends on what you put in and how you use the clarity you gain. The aim of this journey is to help you build a foundation for thoughtful choices and concrete action.", lv: "Neviena rokasgrāmata nevar tavā vietā pieņemt lēmumus vai ieviest pārmaiņas. Rezultāts būs atkarīgs no tava ieguldījuma un tā, kā izmantosi iegūto skaidrību. Šī ceļojuma mērķis ir palīdzēt tev izveidot pamatu pārdomātām izvēlēm un konkrētai rīcībai." } }
      ],
      closing: false               // no closing band on this page
    },

    {
      id: "cards",
      showAbout: false,               // hide the "Madara Lazdāne" about block on this page
      url: "cards.html",
      mockup: "cards",
      heroImage: { src: "assets/img/karts-galvena.jpg", position: "45% 100%", alt: { en: "“Gentle Self Talk” conversation cards on a table", lv: "Sarunu kartītes “Saruna ar Sevi” uz galda" } },
      price: { amount: 25, currency: "EUR" },
      priceNote: { en: "+ €3 delivery to a parcel locker in Latvia", lv: "+ 3 € piegāde uz pakomātu Latvijā" },
      editions: [
        { code: "lv", label: { en: "Latvian", lv: "Latviešu valodā" }, checkoutUrl: "https://buy.stripe.com/14A9AVejU5MY6oJ3HWa3u00" },   // Stripe: kartītes 25 € + piegāde 3 €
        { code: "en", label: { en: "English", lv: "Angļu valodā" }, checkoutUrl: "https://buy.stripe.com/5kQ9AVfnY3EQ6oJ92ga3u03" }   // Stripe: Gentle Self Talk EN 25 € + piegāde 3 €
      ],
      kicker: { en: "Growth cards", lv: "Izaugsmes spēle" },
      name: { en: "Gentle <em>Self Talk</em>", lv: "Saruna ar <em>Sevi</em>" },
      oneLineTitle: true,
      tagline: {
        en: "Self-discovery and growth cards that help you sort your thoughts, find inner balance and take steps towards change.",
        lv: "Pašizziņas un izaugsmes spēle, kas palīdz sakārtot domas, rast iekšējo līdzsvaru un spert soļus pārmaiņu virzienā."
      },
      highlights: [
        { en: "39 cards · 109 questions · 8 areas of life", lv: "39 kartītes · 109 jautājumi · 8 dzīves jomas" },
        { en: "Also available in English", lv: "Pieejama arī angļu valodā" }
      ],
      ctaLabel: { en: "Place an order", lv: "Veikt pasūtījumu" },
      ctaNote: { en: "Made and delivered within 7 working days", lv: "Izgatavošana un saņemšana līdz 7 darba dienām" },
      sampleQuestions: [
        { en: "What gives you the sense that you are growing and moving forward?", lv: "Kas tev dod sajūtu, ka tu augi un virzies uz priekšu?" },
        { en: "How can you better organise your time and priorities?", lv: "Kā tu vari labāk sakārtot savu laiku un prioritātes?" },
        { en: "Which conversation has stayed with you as truly deep and meaningful?", lv: "Kura saruna tev palikusi atmiņā kā patiesi dziļa un nozīmīga?" }
      ],
      pains: {
        title: { en: "Because sometimes, all you need is <em>a conversation with yourself.</em>", lv: "Jo pārmaiņas sākas <em>ar tevi pašu.</em>" },
        items: [],
        close: {
          en: "Gentle Self-Talk is a set of metaphorical cards designed to help you pause, reflect and see things from a different perspective. Each card invites you to explore your thoughts, feelings, goals and the questions you don't always make time for. Use them on your own, with a friend or during a coaching session. There are no right or wrong answers. Just a little space to get curious about yourself, challenge familiar ways of thinking and find new perspectives on your personal life, career and everything in between. Sometimes, one question is enough to start a different conversation. And sometimes, that conversation is exactly where change begins.",
          lv: "Šī “Saruna ar sevi pašu” palīdzēs ienest vairāk miera, skaidrības un izpratnes gan personīgajā dzīvē, gan karjerā. Tā aicina uzdot sev jautājumus, par kuriem ikdienas steigā pat neaizdomājies. Dažas atbildes var pārsteigt, citas var nebūt ērtas, taču tieši šis ir sākums dziļākai sevis iepazīšanai un apzinātākai lēmumu pieņemšanai."
        }
      },
      // "Kā lietot kartītes?" button under the intro band opens this guide
      howTo: {
        label: { en: "How to use the cards?", lv: "Kā lietot kartītes?" },
        title: { en: "How to use the cards", lv: "Kā lietot kartītes" },
        steps: [
          { title: { en: "Pick a card", lv: "Izvēlies kartīti" }, text: { en: "Every morning or once a week, take one card from the set.", lv: "Katru rītu vai reizi nedēļā paņem vienu kartīti no komplekta." } },
          { title: { en: "Read and reflect", lv: "Izlasi un apdomā" }, text: { en: "Read the question. Take a few minutes to think about what it means to you.", lv: "Izlasi jautājumu. Velti dažas minūtes, lai padomātu, ko tas tev nozīmē." } },
          { title: { en: "Write down your thoughts", lv: "Pieraksti savas domas" }, text: { en: "Answer the question and write down your feelings in a notebook. It builds awareness and brings more clarity.", lv: "Atbildi uz jautājumu un pieraksti sajūtas pierakstu kladē. Tas veicinās apzinātību un radīs vairāk skaidrības." } },
          { title: { en: "Repeat the affirmation during the day", lv: "Atkārto afirmāciju dienas laikā" }, text: { en: "Say it out loud or in your head, so your mind stays focused on it.", lv: "Atkārto to skaļi vai domās, lai tavs prāts ir fokusā uz to." } },
          { title: { en: "Keep the card where you can see it", lv: "Novieto kartīti redzamā vietā" }, text: { en: "On your desk, in your planner or by the mirror — so the affirmation or your own insight is always in front of you.", lv: "Uz galda, plānotājā vai pie spoguļa — lai afirmācija vai tevis pierakstītā atziņa vienmēr ir acu priekšā." } }
        ],
        extrasTitle: { en: "More ideas", lv: "Papildu idejas" },
        extras: [
          { en: "Use them during meditation or mindful pauses.", lv: "Izmanto meditācijas laikā vai apzinātības pauzēs." },
          { en: "Share the cards in conversations with friends, colleagues or in group sessions.", lv: "Dalies ar kartītēm sarunās ar draugiem, kolēģiem vai grupu nodarbībās." },
          { en: "Combine with the “Wheel of Life” technique for a deeper analysis.", lv: "Kombinē ar “Dzīves līdzsvara apļa” tehniku dziļākai analīzei." }
        ]
      },
      // Video: paste the YouTube video ID here (the part after "youtu.be/" or "watch?v="). Empty = section hidden.
      video: {
        youtubeId: "3WCBeL8LOeI",
        inBand: true,                     // show as a "watch the video" button next to "Kā lietot kartītes?"
        buttonLabel: { en: "Watch the cards video", lv: "Ieskaties spēlē video" },
        vertical: true,                   // YouTube Shorts (9:16)
        title: { en: "See the cards <em>in action</em>", lv: "Ieskaties spēlē <em>video</em>" }
      },
      areas: {
        title: { en: "8 areas of life <em>to get to know yourself</em>", lv: "8 dzīves jomas, kurās <em>iepazīt sevi</em>" },
        image: { src: "assets/img/karts-izaugsme.jpg", position: "60% 55%", alt: { en: "Personal Growth & Development cards in hand", lv: "Kartītes “Personal Growth & Development” rokās" } },
        items: [
          { en: "Work and career", lv: "Darbs un karjera" },
          { en: "Finances", lv: "Finanses" },
          { en: "Health", lv: "Veselība" },
          { en: "Relationships", lv: "Attiecības" },
          { en: "Personal growth", lv: "Pašizaugsme" },
          { en: "Hobbies and creativity", lv: "Hobiji un radošums" },
          { en: "Friends and social circle", lv: "Draugi un sociālā vide" },
          { en: "Inner peace and spirituality", lv: "Iekšējais miers un garīgums" }
        ]
      },
      outcomesEyebrow: { en: "", lv: "" },
      outcomesTitle: { en: "What will these cards <em>give you?</em>", lv: "Ko šī spēle tev <em>sniegs?</em>" },
      outcomes: [
        { title: { en: "New perspectives", lv: "Jaunas atziņas" },
          text: { en: "Each card invites you to pause, look within and reconnect with what truly matters to you.", lv: "Katra kartīte aicina apstāties un pievērsties tam, kas patiesi ir svarīgs." } },
        { title: { en: "Understanding your blind spots", lv: "Aklo punktu pamanīšanu" },
          text: { en: "Notice the habits, beliefs and patterns you might overlook in everyday life, and explore how they shape your choices.", lv: "Iespēju ieraudzīt savus ieradumus, pārliecības un uzvedības modeļus, kurus ikdienā ne vienmēr apzinies." } },
        { title: { en: "More balance in your life", lv: "Lielāku līdzsvaru" },
          text: { en: "Reflect on different areas of your life, recognise what needs more attention and find where a little change might make a difference.", lv: "Palīdzēs izvērtēt dažādas dzīves jomas un pamanīt, kurā no tām ir nepieciešamas pārmaiņas." } },
        { title: { en: "More meaningful conversations", lv: "Patiesas sarunas" },
          text: { en: "Thought-provoking questions to help you see things differently, understand yourself and others better, and open the door to change.", lv: "Jautājumi, kas palīdz atklāt jaunas perspektīvas, labāk saprast sevi un citus, lai spertu pirmos soļus pārmaiņu virzienā." } },
        { title: { en: "A fresh look at your surroundings", lv: "Vidi, kurā tu atrodies" },
          text: { en: "Take a closer look at the people and environment around you. Ask yourself honestly: do they inspire you, support your growth and bring out the best in you?", lv: "Iespēju paskatīties uz cilvēkiem un vidi sev apkārt. Godīgi atbildēt — vai tā tevi iedvesmo un motivē, vai tieši pretēji, rada negatīvas sajūtas." } },
        { title: { en: "A more conscious relationship with money", lv: "Apzinātākas attiecības ar naudu" },
          text: { en: "Explore your beliefs about money, recognise your financial habits and understand how your relationship with money shapes your choices.", lv: "Izpētīsi savas attiecības ar naudu un palūkosies uz saviem finanšu ieradumiem." } }
      ],
      audiencesTitle: { en: "Who is <em>“Gentle Self Talk”</em> for?", lv: "Kam piemērota spēle <em>“Saruna ar Sevi”?</em>" },
      audiences: [
        { title: { en: "Personal self-discovery", lv: "Personīgajai pašizziņai" } },
        { title: { en: "Teams and groups", lv: "Komandām un grupām" } },
        { title: { en: "Coaches, psychologists and teachers", lv: "Koučiem, psihologiem un pedagogiem" } },
        { title: { en: "Teenagers and pupils", lv: "Pusaudžiem un skolēniem" } },
        { title: { en: "Family and friends", lv: "Ģimenei un draugiem" } }
      ],
      gallery: {
        title: { en: "A look <em>inside the cards</em>", lv: "Ieskats <em>spēlē</em>" },
        images: [
          { src: "assets/img/karts-lv-1.jpg", alt: { en: "Latvian question cards with a wooden figure", lv: "Latviešu jautājumu kartītes ar koka figūriņu" } },
          { src: "assets/img/karts-lv-2.jpg", alt: { en: "“Karjera & Darbs” and “Pašrefleksija” cards", lv: "Kartītes “Karjera & Darbs” un “Pašrefleksija”" } },
          { src: "assets/img/karts-lv-3.jpg", alt: { en: "“Finanses & Labklājība” card", lv: "Kartīte “Finanses & Labklājība”" } },
          { src: "assets/img/karts-lv-4.jpg", position: "70% 72%", alt: { en: "Linen bag with a “Saruna ar sevi” tag", lv: "Lina maisiņš ar birku “Saruna ar sevi”" } },
          { src: "assets/img/karts-galerija-3.jpg", alt: { en: "Question cards in hand", lv: "Jautājumu kartītes rokās" } },
          { src: "assets/img/karts-galerija-1.jpg", alt: { en: "Card decks on a table", lv: "Kāršu komplekti uz galda" } }
        ]
      },
      includes: [
        { en: "39 conversation cards (95.25 × 119 mm) with 109 reflection questions", lv: "39 sarunu kartītes (95,25 × 119 mm) ar 109 jautājumiem pārdomām" },
        { en: "A natural linen pouch for safekeeping or gifting", lv: "Dabīgs lina maisiņš glabāšanai vai dāvināšanai" }
      ],
      details: [
        { en: "Minimalist, aesthetic design", lv: "Minimālistisks, estētisks dizains" },
        { en: "Thoughtful use of materials, with the environment in mind", lv: "Pārdomāts materiālu patēriņš, domājot par ietekmi uz vidi" },
        { en: "When ordering, note whether you want matte or glossy cards", lv: "Pasūtījuma laikā norādi, vai vēlies saņemt matētas vai glancētas kartītes" },
        { en: "Delivery in Latvia: €3 to your chosen parcel locker", lv: "Piegāde Latvijā: 3 € uz izvēlēto pakomātu" }
      ],
      faq: [
        { q: { en: "How quickly will I receive the cards?", lv: "Cik ātri saņemšu spēli?" },
          a: { en: "Production and delivery take up to 7 working days.", lv: "Izgatavošanas un saņemšanas laiks ir līdz 7 darba dienām." } },
        { q: { en: "How does delivery work?", lv: "Kā notiek piegāde?" },
          a: { en: "Delivery in Latvia costs €3 to your chosen parcel locker. When ordering, enter the parcel locker in the additional information field.", lv: "Piegāde Latvijā — 3 € uz izvēlēto pakomātu. Veicot pasūtījumu, papildu informācijas laukā norādi izvēlēto pakomātu, uz kuru vēlies saņemt savu komplektu." } },
        { q: { en: "Are the cards available in English?", lv: "Vai spēle pieejama angļu valodā?" },
          a: { en: "Yes — choose the language before ordering.", lv: "Jā — izvēlies valodu pirms pasūtīšanas." } },
        { q: { en: "Can I use it with a team or group?", lv: "Vai to var izmantot komandā vai grupā?" },
          a: { en: "Yes. The cards work for teams, groups, families and friends — and as a tool for coaches, psychologists and teachers.", lv: "Jā. Kartītes ir piemērotas komandām, grupām, ģimenēm un draugiem, kā arī kā papildu instruments koučiem, psihologiem un pedagogiem." } }
      ],
      closing: {
        en: "Give yourself the time for a conversation with yourself. <em>Sometimes, one meaningful question is all it takes to begin the change you've been waiting for.</em>",
        lv: "Uzdāvini sev laiku sarunai ar sevi. <em>Dažreiz viens īstais jautājums ir sākums pārmaiņām, kuras jau sen ļoti gaidi.</em>"
      }
    }
  ],

  /* ---------------- Coaching services ---------------- */
  services: [
    { title: { en: "Career Coaching", lv: "Karjeras koučings" },
      text: { en: "Feeling ready for a change but not sure what comes next? Let's look at your strengths, options and find a career direction that feels right for you.", lv: "Kad tev labi padodas savs darbs, bet nav skaidrs, kurp tas ved — un vai tas joprojām ir īstais virziens." } },
    { title: { en: "Personal Brand & LinkedIn", lv: "Personīgais zīmols un LinkedIn" },
      text: { en: "Make sure your online presence reflects who you are and what you bring to the table. From your LinkedIn profile to your personal brand and how you present yourself professionally.", lv: "LinkedIn ir tavs profesionālais portfolio un pirmais avots, ko potenciālais darba devējs vai sadarbības partneris aplūkos." },
      link: { href: "https://cal.com/lazdane-meetup/uzlabo-savu-linkedin-profilu-un-veiksim-tava-profila-auditu-50", label: { en: "Book a LinkedIn profile audit", lv: "Pieteikties LinkedIn profila auditam" } } },
    { title: { en: "Product & Service Development", lv: "Produkta un pakalpojuma attīstība" },
      text: { en: "Have an idea but don't know where to start? Let's turn it into a clear offer, figure out who it's for, how to price it and what you need to bring it to life.", lv: "Idejas pārvēršana skaidrā piedāvājumā: kam tas domāts, cik tas maksā, kāda ir tava unikalitāte un pats galvenais — pamatprocess, kā to nodrošināsi. Būšu tavs atbalsts tā arhitektūrā un dizainā." } },
    { title: { en: "Side Project Strategy", lv: "Blakusprojekta stratēģija" },
      text: { en: "Want to build something of your own alongside your full-time job? We'll create a realistic plan, explore useful tools, contacts and resources, and find ways to use AI to make everyday work easier.", lv: "Reāls plāns, kā veidot kaut ko līdzās pilnas slodzes darbam — un neizdegt. Dalīšos ar noderīgiem kontaktiem un resursiem, kur smelties idejas un meklēt informāciju. Palīdzēšu ar mākslīgā intelekta aģentu izveidi un izpratni, kuri rīki nepieciešami konkrēta uzdevuma veikšanai." } },
    { title: { en: "Time, Energy & Money", lv: "Laika, enerģijas un naudas plānošana" },
      text: { en: "Find a better way to manage your time, money and energy. Build routines that work for your life, so your personal projects don't take over your evenings, weekends or family time.", lv: "Gudri ar laiku, naudu un resursiem. Lai tas nes vairāk prieka un labi padarīta darba sajūtu. Tavai sirdslietai nav jākonfliktē ar tavu privāto un ģimenes laiku." } },
    { title: { en: "A Fresh Pair of Eyes", lv: "Skats no malas" },
      text: { en: "Already have a project but feel stuck or unsure about the next step? I'll bring an outside perspective, give honest feedback and help you clarify your idea, positioning and pitch.", lv: "Stratēģisks skatījums projektam, kas jau pastāv un kam vajag skaidrāku nākamo soli. Šajā fāzē sniegšu atgriezenisko saiti, un trenēsim “pitch” runu jeb to, kā tu sevi pozicionē." } }
  ],

  /* ---------------- Workshop themes ---------------- */
  workshopThemes: [
    { title: { en: "Building extra income alongside your full-time job", lv: "Papildu ienākumu avotu izveide līdzās pamatdarbam" },
      text: { en: "<p>How to turn an idea into something of your own without giving up the security of your main job.</p><ul><li>Am I happy to build something gradually, or am I expecting results too quickly?</li><li>What's the smallest step I can take to see if my idea has potential?</li><li>Why do I want to start something of my own? More money, freedom, flexibility or a sense of purpose?</li><li>What would make someone choose my product or service over what's already out there?</li><li>How much time can I honestly dedicate to this each week without exhausting myself?</li><li>Am I genuinely excited about this idea, or am I looking for a way out of something in my current life?</li></ul>",
        lv: "<p>Ko tas patiesībā prasa un kā sākt, neaizejot no darba.</p><ul><li>Vai esmu gatava augt lēnām, vai man nepieciešams ātrs rezultāts, lai turpinātu ticēt?</li><li>Kāds ir mans minimālais pierādījums, lai zinātu, ka ideja strādā?</li><li>Kāpēc es gribu uzsākt savu biznesu? Ko es no tā vēlos iegūt? Naudu, brīvību, jēgu?</li><li>Kāpēc kāds izvēlēsies mani, nevis jau esošu risinājumu?</li><li>Cik stundas nedēļā es reāli varu veltīt savas idejas attīstībai? Reāli, nevis ceru, ka sanāks.</li><li>Vai šī ideja ir mana kaisle, vai tikai bēgšana no pašreizējā darba vai attiecībām?</li></ul>" } },
    { title: { en: "Personal Brand", lv: "Personīgais zīmols" },
      text: { en: "How to position yourself on social media, and personal experience creating UGC content.", lv: "Kā pozicionēt sevi sociālajos tīklos un personīgā pieredze, veidojot UGC saturu." } },
    { title: { en: "LinkedIn Training", lv: "LinkedIn apmācības" },
      text: { en: "Building a LinkedIn profile step by step. Creating professional content, becoming attractive on the job market and connecting with industry leaders. Experience running LinkedIn Ambassador programmes for companies.", lv: "LinkedIn profila izveide soli pa solim. Profesionāla satura radīšana, kā kļūt pievilcīgam darba tirgū un veidot kontaktus ar nozares līderiem. Pieredze LinkedIn Ambassador programmas vadīšanā uzņēmumiem." } },
    { title: { en: "Time, Energy & Money for Your Next Chapter", lv: "Laiks, enerģija un nauda tavai nākamajai nodaļai" },
      text: { en: "Three resources, one plan that works.", lv: "Trīs resursi, viens plāns, kas strādā." } }
  ],

  /* ---------------- Upcoming public events ----------------
     Example: { date: { en: "14 Nov 2026", lv: "2026. gada 14. nov." },
                title: { en: "...", lv: "..." }, place: { en: "Riga / online", lv: "Rīga / tiešsaistē" },
                url: "https://..." }                                                         */
  events: [],

  /* ---------------- Testimonials ----------------
     Set placeholder: false once real, approved quotes are added.            */
  testimonials: [
    { name: "Rēzija Kalēja", photo: "assets/img/atsauksmes/rezija-kaleja.jpg", photoPos: "50% 30%",
      quote: { lv: "Esmu pāris drosmīgus soļus spērusi pēc ilgstošas sadarbības ar Madaru koučinga sesijās. Saņēmos un pieteicos koučinga kursiem un tai pat laikā viena drosmīgi došos uz Austrāliju, lai piedalītos latviešu nometnē. Koučinga sesijas ar Madaru bija patiesi vērtīgas un iedvesmojošas. Tās sniedza man daudz jaunu atklāsmju par sevi un palīdzēja paskatīties uz dažādām situācijām no cita skatu punkta. Ļoti patika, kā tika strukturētas sesijas ar pārdomātiem uzdevumiem, kas bija gan interesanti, gan jēgpilni. Madara prot radīt drošu, atbalstošu vidi, kurā bija viegli atvērties un strādāt ar sevi. Noteikti iesaku šo pieredzi ikvienam, kurš vēlas dziļāk izprast sevi un attīstīties." } },
    { name: "Skaidrīte Krastiņa", photo: "assets/img/atsauksmes/skaidrite-krastina.jpg", photoPos: "58% 28%",
      quote: { lv: "Paldies par sesiju, kurā novērtēju to, ka spēji no visa manis stāstītā apkopot galveno domu un saredzēji galvenās pieturas — fokusa punktus. Pateici skaļi un kompakti, lai es pati vēlreiz sadzirdu. Mani raisīja pārdomas tehnika, kurā vajadzēja paskaidrot manis izteiktos vārdus: “Ko es ar to saprotu?” Tas lika parakties dziļāk sevī, savās sajūtās un domās. Patika, ka vadīji manu apziņu un liki saprast, kad un kas tālāk jādara, lai atrisinātu savu konkrēto situāciju. Varu ar drošu sirdi teikt, ka palika vieglāk. Pēc sesijas savam izvirzītajam mērķim, ko vēlos sasniegt, dodu nevis 5, bet 7 no 10. Vērtīgi pavadīts laiks un saruna, kurā jutos brīvi. Sirdī jūtu, ka kritikai manā atsauksmē nav vietas, jo viss bija ļoti labi un nekas nekaitināja." } },
    { name: "Sandra Katargina", photo: "assets/img/atsauksmes/sandra-katargina.jpg", photoPos: "72% 45%",
      quote: { lv: "Ļoti vērtīga sesija — patika Madaras pieeja, runa, nostāja un jautājumi. Pēc sesijas ir saprotams, ko darīt tālāk, kā plānveidīgi sakārtot savu budžetu. Kopumā tapa skaidrs, kā sākt, un ir arī motivācija to darīt, kad esmu skaidri definējusi arī mērķi, ko vēlos sasniegt finansiāli. Iepriekš visu laiku meklēju atrunas un attaisnojumus, lai nesāktu. Sesijas laikā jau izveidojām mini auditu — uz lapas pierakstīju savus ienākumus, izdevumus, obligātos un nemainīgos maksājumus. Ieviesu tēriņu veidlapu par pēdējiem mēnešiem, lai saprastu, kur un cik daudz aiziet manas finanses. Tēriņi ir kļuvuši lielāki, jo šobrīd produktus pērku es viena, agrāk uz pusēm dalījām, tagad tā vairs nav. Novēroju, ka septembrī un oktobrī vēl tēriņi iekļāvās normas robežās, savukārt novembrī–decembrī sanāca pārtērēties. Turpināšu ar Madaras ieteikto Excel tabulas izveidi un piemēriem, lai spētu turpmāk kontrolēt savu budžetu. Apjomīgs mājas darbs, bet ir beidzot motivācija sākt, kad ir skaidri zināmi nākamie soļi!" } },
    { name: "Jolanta Sauleviča", photo: "assets/img/atsauksmes/jolanta-saulevica.jpg", photoPos: "42% 38%",
      quote: { lv: "Paldies Madarai par pirmo koučinga sesijas pieredzi! Bija patīkami, ka saruna vedās nepiespiesti, tomēr pa punktiem un ar noteiktību. Man kā dvīnim tas palīdzēja koncentrēties un saglabāt fokusu. Man jāsaka, ka šāda saruna liek iedziļināties sevī. Un es labprāt to darītu klātienē, citos apstākļos, nevis mājas vidē! Tad varētu vēl vairāk atklāties pati sev. Nekad iepriekš nebūtu domājusi, ka koučingam ir tāds spēks. Madarai tas izdodas ļoti dabiski!" } },
    { name: "Laura Litvinova", photo: "assets/img/atsauksmes/laura-litvinova.jpg", photoPos: "36% 32%",
      quote: { lv: "<p>Mani galvenie ieguvumi pēc sadarbības ar Madaru:</p><ul><li>īsi un konkrēti uzstādīti mērķi;</li><li>% sadalīts grafiks un noteikti termiņi;</li><li>prioritāšu noteikšana;</li><li>mēģināt dažādus variantus, iet dažādus ceļus, lai mainītu savus limitējošos uzskatus;</li><li>novērtēt to, kas jau ir izdarīts;</li><li>pozitīva attieksme un degsme, kas iedrošina un motivē sasniegt savus mērķus;</li><li>veicināta apziņa uz to, kas patiesi ir svarīgs.</li></ul>" } }
  ]
};
