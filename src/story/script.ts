import { LocalizedText, StoryBeat } from '../types/game';

export const UI_TEXT = {
  gameTitle: {
    en: 'Tulip Promises',
    bn: 'টিউলিপ প্রতিশ্রুতি',
    banglish: 'Tulip Promises',
  },
  subtitle: {
    en: 'One unspoken love story — Itachi quietly loves Adiba. Choose whose eyes you want to live it through.',
    bn: 'একটিই না-বলা ভালোবাসার গল্প — ইতাচি চুপিচুপি আদিবকে ভালোবাসে। কোন চরিত্রের চোখে গল্পটি অনুভব করবেন বেছে নিন।',
    banglish: 'Ekta eka-torfa bhalobashar golpo — Itachi chupchap Adiba-ke bhalobashe. Kar chokh diye golpo-ta dekhte chao choose koro.',
  },
  chooseCharacter: {
    en: 'Choose Your Perspective',
    bn: 'আপনার চরিত্র বেছে নিন',
    banglish: 'Character Choose Koro',
  },
  playAsItachi: {
    en: 'Play as Itachi',
    bn: 'ইতাচি হিসেবে খেলুন',
    banglish: 'Itachi Hoye Khelo',
  },
  itachiDesc: {
    en: 'Feel his quiet Anbu heart, hidden longing & silent care.',
    bn: 'তার নীরব আনবু মন, লুকানো অনুভূতি আর নিঃস্বার্থ যত্ন অনুভব করুন।',
    banglish: 'Or nirob Anbu mon, lukano onuvuti ar chupchap jotno feel koro.',
  },
  playAsAdiba: {
    en: 'Play as Adiba',
    bn: 'আদিবা হিসেবে খেলুন',
    banglish: 'Adiba Hoye Khelo',
  },
  adibaDesc: {
    en: 'Tease him playfully and slowly uncover every hint he hid for you.',
    bn: 'তাকে খুনসুটি করে খেপান আর ধীরে ধীরে তার সব অনুভূতি বুঝে নিন।',
    banglish: 'Oke playful khunshuti koro ar aste aste or shob feelings bujhe nao.',
  },
  startStory: {
    en: 'Start Story',
    bn: 'গল্প শুরু করুন',
    banglish: 'Story Shuru Koro',
  },
  continueStory: {
    en: 'Continue',
    bn: 'আগের জায়গা থেকে',
    banglish: 'Continue Koro',
  },
  continueBtn: {
    en: 'Next',
    bn: 'পরবর্তী',
    banglish: 'Next',
  },
  onuvutiLabel: {
    en: 'Inner Feeling',
    bn: 'অনুভূতি',
    banglish: 'Onuvuti',
  },
  narratorLabel: {
    en: 'Story',
    bn: 'গল্প',
    banglish: 'Story',
  },
  exploreHint: {
    en: 'WASD move · Space jump · L-Shift crouch · Drag orbit · Scroll zoom',
    bn: 'WASD হাঁটা · Space লাফ · L-Shift নিচু · ড্র্যাগ ক্যামেরা · স্ক্রল জুম',
    banglish: 'WASD move · Space jump · L-Shift crouch · Drag camera · Scroll zoom',
  },
  resetCam: {
    en: 'Reset Cam',
    bn: 'ক্যামেরা',
    banglish: 'Reset Cam',
  },
  hideHud: {
    en: 'Hide HUD',
    bn: 'লুকান',
    banglish: 'Hide HUD',
  },
  showHud: {
    en: 'Show HUD',
    bn: 'দেখান',
    banglish: 'Show HUD',
  },
  epilogueTitle: {
    en: 'Happy Ending · Together Under the Stars',
    bn: 'শুভ সমাপ্তি · তারার নিচে একসাথে',
    banglish: 'Happy Ending · Tarar Niche Eksathe',
  },
  epilogueSub: {
    en: 'Adiba finally understood every unspoken feeling Itachi held for her. Roam freely, orbit the camera, or switch time of day!',
    bn: 'ইতাচির না-বলা সব অনুভূতি আদিবা অবশেষে বুঝতে পেরেছে। এখন মুক্তভাবে ঘুরুন, ক্যামেরা ঘোরান বা আলো বদলান!',
    banglish: 'Itachi-r shob onuvuti Adiba shesh porjonto bujhte parse! Ekhon free-te ghuro, camera ghorao ba shomoy change koro!',
  },
  replayFromStart: {
    en: 'Play Again / Switch Character',
    bn: 'আবার খেলুন / চরিত্র বদলান',
    banglish: 'Abar Khelo / Character Change',
  },
  emoteWave: {
    en: 'Wave',
    bn: 'হাত নাড়ুন',
    banglish: 'Wave',
  },
  emoteTulip: {
    en: 'Offer Tulip',
    bn: 'টিউলিপ দিন',
    banglish: 'Offer Tulip',
  },
  emoteNervous: {
    en: 'Shy Blush',
    bn: 'লাজুক হাসি',
    banglish: 'Shy Blush',
  },
  emoteTease: {
    en: 'Tease',
    bn: 'খেপানো',
    banglish: 'Tease',
  },
  timeDay: {
    en: 'Morning',
    bn: 'সকাল',
    banglish: 'Morning',
  },
  timeSunset: {
    en: 'Sunset',
    bn: 'বিকেল',
    banglish: 'Sunset',
  },
  timeStarlight: {
    en: 'Starlight',
    bn: 'রাত',
    banglish: 'Starlight',
  },
  warmthLabel: {
    en: 'Warmth',
    bn: 'উষ্ণতা',
    banglish: 'Warmth',
  },
  feelingsLabel: {
    en: 'Onuvuti',
    bn: 'অনুভূতি',
    banglish: 'Onuvuti',
  },
} satisfies Record<string, LocalizedText>;

export const STORY_BEATS: Record<string, StoryBeat> = {
  // ==========================================================
  // 1. MORNING MEADOW (Same Scene, Dual POV)
  // ==========================================================
  b01_morning: {
    id: 'b01_morning',
    momentTitle: {
      en: 'Morning Sunlight · The Tulip Meadow',
      bn: 'ভোরের রোদ · টিউলিপের মাঠ',
      banglish: 'Morning Sunlight · Tulip Meadow',
    },
    timeLabel: { en: 'Morning', bn: 'সকাল', banglish: 'Morning' },
    timePhase: 0.0,
    camera: 'meadow_wide',
    itachiTarget: [0.95, 0.2],
    adibaTarget: [-0.95, 0.2],
    itachiFace: 'camera',
    adibaFace: 'camera',
    pov: {
      itachi: {
        speaker: 'thought',
        text: {
          en: 'Another morning in our meadow. I logged in twenty minutes early again just so she would never arrive to an empty world. She has no idea how much just standing next to her means to me.',
          bn: 'আমাদের মাঠে আরেকটা ভোর। আজও ২০ মিনিট আগেই এসেছি, যাতে ও এসে কখনো একা না পায়। ও জানেই না, চুপচাপ ওর পাশে দাঁড়িয়ে থাকাটাও আমার কাছে কত বড় ব্যাপার।',
          banglish: 'Amader meadow-te arekta shokal. Ajkeo 20 minute agei log in korsi jate o eshe kokhono eka feel na kore. O janei na pashe dariye thaka-tao amar kache koto boro bepar.',
        },
      },
      adiba: {
        speaker: 'thought',
        text: {
          en: 'Every single time I join, Itachi is already standing right here in his Anbu vest looking all mysterious. Honestly, he looks kind of funny wearing a serious ninja uniform in the middle of bright orange tulips!',
          bn: 'যতবারই আসি, দেখি ইতাচি আগেই ওর আনবু ভেস্ট পরে একদম গম্ভীর হয়ে দাঁড়িয়ে আছে। কমলা টিউলিপের বাগানে পুরো নিনজা সেজে দাঁড়িয়ে থাকাটা দেখে আমার বেশ মজা লাগে!',
          banglish: 'Jotobar-i ashi dekhi Itachi agei Anbu vest pore serious hoye dariye ache. Orange tulip bagane full ninja hoye dariye thakte dekhe amar besh moja lage!',
        },
      },
    },
    nextBeatId: 'b02_anbu_tease',
  },

  b02_anbu_tease: {
    id: 'b02_anbu_tease',
    momentTitle: {
      en: 'Morning Banter · Serious Anbu, Soft Heart',
      bn: 'সকালের খুনসুটি · গম্ভীর আনবু, নরম মন',
      banglish: 'Morning Banter · Serious Anbu, Soft Heart',
    },
    timeLabel: { en: 'Morning', bn: 'সকাল', banglish: 'Morning' },
    timePhase: 0.02,
    camera: 'side_by_side',
    itachiFace: 'adiba',
    adibaFace: 'itachi',
    adibaEmote: 'tease_bonk',
    pov: {
      itachi: {
        speaker: 'adiba',
        text: {
          en: 'Oi Itachi! Anbu Black Ops outfit, katana on your back, and mask on your head—in a flower field?! If you keep staring quietly like a statue, I swear I will beat you with my shoe ("juta diye pitamu")!',
          bn: 'এই ইতাচি! আনবু পোশাক, পিঠে তলোয়ার আর মুখে মাস্ক—তাও আবার ফুলের বাগানে?! এভাবে মূর্তির মতো চুপ করে তাকিয়ে থাকলে কিন্ত সত্যি জুতা দিয়ে পিটামু!',
          banglish: 'Oi Itachi! Anbu skin, pithe katana, mathay mask—tawo fuler bagane?! Ebhabe statue-r moto chup kore takay thakle kintu shotti juta diye pitamu!',
        },
        onuvuti: {
          en: 'She threatens me with "juta diye pitamu" and "thapramu" every single day... and somehow, her teasing laugh is the warmest sound in my whole world.',
          bn: 'ও প্রতিদিন আমাকে জুতা দিয়ে পিটামু আর থাপড়ামু বলে খেপায়... অথচ ওর এই খুনসুটির হাসিটাই আমার পৃথিবীর সবচেয়ে সুন্দর শব্দ।',
          banglish: 'O protidin amake juta diye pitamu ar thapramu bole khepai... kintu or ei hashi-tai amar puro world-er shobcheye sundor sound.',
        },
        choices: [
          {
            id: 'i_ch1_1',
            text: {
              en: '"Someone has to protect you and these tulips from the bees, right?"',
              bn: '"মৌমাছিদের হাত থেকে তোমাকে আর টিউলিপগুলোকে তো কারো বাঁচাতে হবে, তাই না?"',
              banglish: '"Moumachider theke tomake ar ei tulip gula-ke to karor protect korte hobe, tai na?"',
            },
            warmthDelta: 2,
            feelingsDelta: 3,
            itachiEmote: 'blush',
            heartBurst: true,
            nextBeatId: 'b03_tease_reply',
          },
          {
            id: 'i_ch1_2',
            text: {
              en: '(Rub the back of your neck shyly) "Hey, Anbu gear looks cool though..."',
              bn: '(লাজুক হয়ে ঘাড় চুলকে) "আরে, আনবু পোশাকটা কিন্তু বেশ মানায়..."',
              banglish: '(Lajuk bhabe ghaar chulke) "Areh, Anbu skin ta kintu cool lage..."',
            },
            warmthDelta: 2,
            feelingsDelta: 2,
            itachiEmote: 'nervous',
            nextBeatId: 'b03_tease_reply',
          },
        ],
      },
      adiba: {
        speaker: 'adiba',
        text: {
          en: 'Look at him—full Anbu Black Ops gear in the middle of daisies and orange tulips! How should I tease him right now?',
          bn: 'দেখো অবস্থা—ফুলের বাগানে পুরো আনবু ব্ল্যাক অপ্স সেজে দাঁড়িয়ে আছে! আজ ওকে কীভাবে খেপাবো?',
          banglish: 'Dekho obostha—fuler bagane full Anbu gear pore dariye ache! Ekhon oke kibhabe khepabo?',
        },
        onuvuti: {
          en: 'Even though I tease him nonstop, I low-key feel super safe whenever he is standing right next to me.',
          bn: 'যতই খেপাই না কেন, ও পাশে থাকলে মনের ভেতর কেমন যেন ভীষণ নিরাপদ লাগে।',
          banglish: 'Jotoi khepai na keno, o pashe thakle moner moddhe kemon jeno onek safe feel hoy.',
        },
        choices: [
          {
            id: 'a_ch1_1',
            text: {
              en: '"Oi Anbu bhai! Talk to me or I will beat you with my shoe (juta diye pitamu)!"',
              bn: '"এই আনবু ভাই! কথা বলো, নাহলে একদম জুতা দিয়ে পিটামু!"',
              banglish: '"Oi Anbu bhai! Kotha bolo, nahole shotti juta diye pitamu!"',
            },
            warmthDelta: 2,
            feelingsDelta: 3,
            adibaEmote: 'tease_bonk',
            itachiEmote: 'blush',
            heartBurst: true,
            nextBeatId: 'b03_tease_reply',
          },
          {
            id: 'a_ch1_2',
            text: {
              en: '"Guard these tulips well, okay? Otherwise one kick (latthi) into the river!"',
              bn: '"টিউলিপগুলো ঠিকমতো পাহারা দিও, নাহলে একটা লাত্থি মেরে নদীতে ফেলে দেবো!"',
              banglish: '"Tulip gula bhalo moto guard dio, nahole ek latthi mere nodite falay dibo!"',
            },
            warmthDelta: 2,
            feelingsDelta: 2,
            adibaEmote: 'happy_hop',
            itachiEmote: 'nervous',
            nextBeatId: 'b03_tease_reply',
          },
        ],
      },
    },
  },

  b03_tease_reply: {
    id: 'b03_tease_reply',
    momentTitle: {
      en: 'Morning Meadow · Quiet Devotion',
      bn: 'ভোরের মাঠ · নীরব মায়া',
      banglish: 'Morning Meadow · Nirob Maya',
    },
    timeLabel: { en: 'Morning', bn: 'সকাল', banglish: 'Morning' },
    timePhase: 0.05,
    camera: 'itachi_closeup',
    itachiFace: 'adiba',
    adibaFace: 'itachi',
    itachiEmote: 'blush',
    pov: {
      itachi: {
        speaker: 'itachi',
        text: {
          en: 'Haha, okay, okay... no "juta" please! Tell me what you want to do first today—whatever you pick, I am right behind you.',
          bn: 'হাহা, আচ্ছা আচ্ছা... জুতা লাগবে না! বলো আজ কী করতে চাও—তুমি যা বলবে, আমি তাতেই আছি।',
          banglish: 'Haha, accha accha... juta maro na! Bolo ajke ki korte chao—tumi ja bolba ami pashei achi.',
        },
        onuvuti: {
          en: 'Even if she only sees me as her quiet teammate, I would follow her across a hundred worlds just to keep seeing her smile.',
          bn: 'ও আমাকে শুধু সঙ্গী ভাবলেও ক্ষতি নেই—ওর এই হাসিটুকু দেখার জন্য আমি শতবার ওর পাশে হাঁটতে রাজি।',
          banglish: 'O amake shudhu teammate bhabileo kichu na—or ei hashi dekhar jonno ami shoto bar pashe hatte raji.',
        },
      },
      adiba: {
        speaker: 'itachi',
        text: {
          en: 'Haha, okay, okay... no "juta" please! Tell me what you want to do first today—whatever you pick, I am right behind you.',
          bn: 'হাহা, আচ্ছা আচ্ছা... জুতা লাগবে না! বলো আজ কী করতে চাও—তুমি যা বলবে, আমি তাতেই আছি।',
          banglish: 'Haha, accha accha... juta maro na! Bolo ajke ki korte chao—tumi ja bolba ami pashei achi.',
        },
        onuvuti: {
          en: 'Wait... why did his cheeks turn a tiny bit red just now? Probably just the morning sun reflecting off his headband.',
          bn: 'আরে... ওর গালটা কি একটু লাল হয়ে গেলো? হয়তো সকালের রোদের আলো পড়েছে।',
          banglish: 'Wait... or gaal ta ki ektu lal hoye gelo? Hoyto shokaler rod poreche tai.',
        },
      },
    },
    nextBeatId: 'b04_tulip_request',
  },

  // ==========================================================
  // 2. MIDDAY EXPLORATION (Tulip Bouquet + Beehive + Bunny)
  // ==========================================================
  b04_tulip_request: {
    id: 'b04_tulip_request',
    momentTitle: {
      en: 'Midday Bloom · Three Orange Tulips',
      bn: 'দুপুরের ফুল · কমলা টিউলিপের তোড়া',
      banglish: 'Midday Bloom · Orange Tulip Bouquet',
    },
    timeLabel: { en: 'Midday', bn: 'দুপুর', banglish: 'Midday' },
    timePhase: 0.14,
    camera: 'meadow_wide',
    adibaTarget: [4.8, -4.2],
    adibaFace: 'tulip',
    itachiFace: 'adiba',
    pov: {
      itachi: {
        speaker: 'adiba',
        text: {
          en: 'Ooh! Look over there by the birch hillside—that fluffy bunny is hopping again! While I sneak closer to see the rabbit, bring me a bouquet of those bright orange tulips, Anbu-san!',
          bn: 'ওই দেখো বার্চ গাছের ঢালে—ছোট্ট খরগোশটা আবার লাফাচ্ছে! আমি খরগোশটা দেখি, তুমি ওই উজ্জ্বল কমলা টিউলিপের ঝাড় থেকে আমার জন্য একটা তোড়া নিয়ে আসো তো, আনবু-সান!',
          banglish: 'Oi dekho birch paharer kache—fluffy rabbit ta abar lafacche! Ami bunny-ta dekhi, tumi oi glowing orange tulip theke amar jonno ekta bouquet niye asho to, Anbu-san!',
        },
        onuvuti: {
          en: 'She remembers I like helping her, even in little things. Every orange tulip I pick feels like a confession I am too scared to say out loud.',
          bn: 'ও জানে আমি ওর ছোট ছোট আবদার সবসময় রাখি। প্রতিটা ফুল তোলার সময় মনে হয়, মুখে না বলা ভালোবাসাটাই যেন ফুল হয়ে উঠছে।',
          banglish: 'O jane ami or choto choto kotha shobshomoy rakhi. Protita tulip tolar shomoy mone hoy amar lukano onuvuti gulo-i ful hoye uthche.',
        },
      },
      adiba: {
        speaker: 'thought',
        text: {
          en: 'Aha! That little bunny by the birch hill is adorable! Let me ask Itachi to grab those glowing orange tulips near the beehive—or maybe I should walk over and pick them myself while making him follow!',
          bn: 'আহা! বার্চ পাহাড়ের খরগোশটা কী মিষ্টি! ইতাচিকে কমলা টিউলিপ আনতে বললাম, কিন্তু নিজেও গিয়ে দেখি—দেখি বেচারা কীভাবে পাহারা দেয়!',
          banglish: 'Aha! Birch paharer bunny ta koto cute! Itachi-ke orange tulip ante bollam, cholo glowing tulip patch-er dike jai ar dekhi o ki kore!',
        },
      },
    },
    nextBeatId: 'b05_explore_tulips',
  },

  b05_explore_tulips: {
    id: 'b05_explore_tulips',
    momentTitle: {
      en: 'Midday Bloom · Among the Tulips',
      bn: 'দুপুরের ফুল · টিউলিপের মাঝে',
      banglish: 'Midday Bloom · Among the Tulips',
    },
    timeLabel: { en: 'Midday', bn: 'দুপুর', banglish: 'Midday' },
    timePhase: 0.18,
    camera: 'free_follow',
    exploreObjective: {
      id: 'obj_tulips_bouquet',
      x: -4.2,
      z: -3.2,
      radius: 1.6,
      kind: 'tulips',
      label: {
        itachi: {
          en: 'Walk to the glowing Orange Tulips to gather a bouquet for Adiba',
          bn: 'আদিবার জন্য তোড়া বাঁধতে উজ্জ্বল কমলা টিউলিপের কাছে যান',
          banglish: 'Adiba-r jonno bouquet banate glowing Orange Tulip-er kache hato',
        },
        adiba: {
          en: 'Walk to the glowing Orange Tulips near the beehive',
          bn: 'মৌচাকের পাশের উজ্জ্বল কমলা টিউলিপের কাছে যান',
          banglish: 'Beehive-er pasher glowing Orange Tulip-er kache hato',
        },
      },
      nextBeatId: 'b06_bouquet_onuvuti',
    },
    pov: {
      itachi: {
        speaker: 'thought',
        text: {
          en: 'I want to pick only the brightest, freshest orange tulips—no bruised petals, nothing imperfect for her.',
          bn: 'একদম তাজা আর সবচেয়ে উজ্জ্বল কমলা টিউলিপগুলোই বেছে নেব—ওর জন্য কোনো খুঁত রাখবো না।',
          banglish: 'Shobcheye fresh ar bright orange tulip gula-i pick korbo—or jonno kono khut rakhbo na.',
        },
      },
      adiba: {
        speaker: 'thought',
        text: {
          en: 'The bees are buzzing so peacefully near the birch tree! Let us check these glowing orange tulips.',
          bn: 'বার্চ গাছের পাশে মৌমাছিগুলো কেমন গুনগুন করছে! চলো উজ্জ্বল টিউলিপগুলোর কাছে যাই।',
          banglish: 'Birch gacher pashe moumachi gula kemon gun-gun korche! Cholo glowing tulip-er kache jai.',
        },
      },
    },
  },

  b06_bouquet_onuvuti: {
    id: 'b06_bouquet_onuvuti',
    momentTitle: {
      en: 'Midday Bloom · Gentle Hands',
      bn: 'দুপুরের ফুল · নরম যত্ন',
      banglish: 'Midday Bloom · Gentle Hands',
    },
    timeLabel: { en: 'Midday', bn: 'দুপুর', banglish: 'Midday' },
    timePhase: 0.21,
    camera: 'free_follow',
    heldTulip: true,
    heartBurst: true,
    exploreObjective: {
      id: 'obj_meet_partner_hill',
      x: 4.1,
      z: -3.5,
      radius: 1.75,
      kind: 'adiba',
      label: {
        itachi: {
          en: 'Carry the tulip bouquet over to Adiba by the bunny hillside',
          bn: 'খরগোশের ঢালে আদিবার কাছে টিউলিপের তোড়া নিয়ে যান',
          banglish: 'Bunny hill-er pashe Adiba-r kache tulip bouquet ta niye jao',
        },
        adiba: {
          en: 'Walk back toward the bunny hillside with Itachi',
          bn: 'ইতাচির সাথে খরগোশের ঢালের কাছে ফিরে যান',
          banglish: 'Itachi-r sathe bunny hill-er dike jao',
        },
      },
      nextBeatId: 'b07_give_bouquet',
    },
    pov: {
      itachi: {
        speaker: 'thought',
        text: {
          en: 'Three perfect orange tulips tied neatly in my hand. Funny how holding flowers makes my Sharingan heart beat faster than any battle ever could.',
          bn: 'হাতে তিনটি সুন্দর কমলা টিউলিপ। অদ্ভুত লাগে—যুদ্ধের ময়দানেও কখনো এত ভয় লাগেনি, যতটা ওর হাতে এই ফুলগুলো দিতে গিয়ে লাগছে।',
          banglish: 'Haate tinta perfect orange tulip. Obak lage—kono battle-eo amar heart eto jore beat koreni, joto ta or kache ei ful gula niye jete lagche.',
        },
      },
      adiba: {
        speaker: 'thought',
        text: {
          en: 'Wait... Itachi literally carefully checked every single petal so none of them were crooked, and tied them with his Anbu glove! Why is this tough ninja suddenly so gentle?',
          bn: 'দাঁড়াও... ইতাচি একটা একটা করে পাপড়ি দেখে বাছলো যাতে একটাও নষ্ট না হয়! এই কঠোর নিনজার ভেতরে এত নরম মন এলো কোথা থেকে?',
          banglish: 'Wait... Itachi ekta ekta kore petal check kore pick korlo jate ektao kharap na thake! Eto serious ninja-r haat eto gentle keno?',
        },
      },
    },
  },

  b07_give_bouquet: {
    id: 'b07_give_bouquet',
    momentTitle: {
      en: 'Midday Bloom · A Bouquet Without Words',
      bn: 'দুপুরের ফুল · শব্দহীন উপহার',
      banglish: 'Midday Bloom · Shobdohin Upohar',
    },
    timeLabel: { en: 'Midday', bn: 'দুপুর', banglish: 'Midday' },
    timePhase: 0.25,
    camera: 'side_by_side',
    heldTulip: true,
    itachiTarget: [3.5, -3.5],
    adibaTarget: [4.8, -4.1],
    itachiFace: 'adiba',
    adibaFace: 'itachi',
    itachiEmote: 'offer_tulip',
    adibaEmote: 'happy_hop',
    heartBurst: true,
    pov: {
      itachi: {
        speaker: 'adiba',
        text: {
          en: 'Whoa, you picked a whole bouquet?! Wait—did you check every flower so none were wilted? Itachi, why are you holding them out like you are nervous?',
          bn: 'বাহ, তুমি তো পুরো একটা তোড়াই এনেছো?! দাঁড়াও—তুমি কি বেছে বেছে ভালো ফুলগুলোই আনলে? ইতাচি, তুমি এত নার্ভাস হয়ে ফুলগুলো ধরে আছো কেন?',
          banglish: 'Whoa, tumi to puro bouquet baniye anso?! Wait—tumi ki dekhe dekhe shobcheye bhalo ful gulai pick korso? Itachi, eto nervous hoye dhore acho keno?',
        },
        choices: [
          {
            id: 'i_bouq_1',
            text: {
              en: '"You deserve the brightest ones in the whole meadow, Adiba."',
              bn: '"পুরো মাঠের সবচেয়ে সুন্দর ফুলগুলোই তো তোমার প্রাপ্য, আদিবা।"',
              banglish: '"Puro meadow-r shobcheye sundor ful gulai tomar jonno manay, Adiba."',
            },
            warmthDelta: 3,
            feelingsDelta: 4,
            itachiEmote: 'blush',
            adibaEmote: 'wave',
            heartBurst: true,
            nextBeatId: 'b08_picnic_walk',
          },
          {
            id: 'i_bouq_2',
            text: {
              en: '"I just... remembered orange tulips are your favorite."',
              bn: '"আমি শুধু... মনে রেখেছিলাম কমলা টিউলিপ তোমার খুব পছন্দ।"',
              banglish: '"Ami shudhu... mone rekhechilam orange tulip tomar favorite."',
            },
            warmthDelta: 4,
            feelingsDelta: 4,
            itachiEmote: 'offer_tulip',
            heartBurst: true,
            nextBeatId: 'b08_picnic_walk',
          },
        ],
      },
      adiba: {
        speaker: 'itachi',
        text: {
          en: '"Here... I picked the freshest orange ones for you. Careful near the beehive, okay?"',
          bn: '"এই নাও... তোমার জন্য একদম তাজা কমলা টিউলিপগুলো এনেছি। মৌচাকের কাছে সাবধানে থেকো, কেমন?"',
          banglish: '"Ei nao... tomar jonno fresh orange tulip gula enechi. Beehive-er kache shabdhane theko, okay?"',
        },
        onuvuti: {
          en: 'He remembered orange tulips are my favorite... My heart just did a tiny flip. Let me tease him before I turn into a tomato!',
          bn: 'ও মনে রেখেছে কমলা টিউলিপ আমার সবচেয়ে প্রিয়... বুকটা কেমন কেঁপে উঠলো! লজ্জা পাওয়ার আগেই একটু খেপাই ওকে!',
          banglish: 'O mone rekheche orange tulip amar favorite... Amar mon-ta kemon kore uthlo! Blush korar age ektu khepai oke!',
        },
        choices: [
          {
            id: 'a_bouq_1',
            text: {
              en: '"Aww, thank you! Keep acting this sweet or I will give you a playful thapramu!"',
              bn: '"ইশ, ধন্যবাদ! এত মিষ্টি হয়ে যেও না, নাহলে সত্যি আদর করে থাপড়ামু!"',
              banglish: '"Aww, thank you! Eto sweet hoyo na, nahole kintu shotti thapramu!"',
            },
            warmthDelta: 3,
            feelingsDelta: 4,
            adibaEmote: 'happy_hop',
            itachiEmote: 'blush',
            heartBurst: true,
            nextBeatId: 'b08_picnic_walk',
          },
          {
            id: 'a_bouq_2',
            text: {
              en: '"Wait... did you really remember my favorite color? You are too good to me, Itachi."',
              bn: '"সত্যি আমার পছন্দের রঙ মনে রেখেছো? তুমি আমার প্রতি একটু বেশিই ভালো, ইতাচি।"',
              banglish: '"Shotti amar favorite color mone rekhecho? Tumi amar jonno onek bhalo, Itachi."',
            },
            warmthDelta: 4,
            feelingsDelta: 4,
            adibaEmote: 'wave',
            itachiEmote: 'blush',
            heartBurst: true,
            nextBeatId: 'b08_picnic_walk',
          },
        ],
      },
    },
  },

  // ==========================================================
  // 3. AFTERNOON PICNIC BLANKET (Memories & Deep Onuvuti)
  // ==========================================================
  b08_picnic_walk: {
    id: 'b08_picnic_walk',
    momentTitle: {
      en: 'Afternoon Shade · The Picnic Blanket',
      bn: 'বিকেলের ছায়া · পিকনিক মাদুর',
      banglish: 'Afternoon Shade · Picnic Blanket',
    },
    timeLabel: { en: 'Afternoon', bn: 'বিকেল', banglish: 'Afternoon' },
    timePhase: 0.32,
    camera: 'picnic_warm',
    heldTulip: false,
    adibaTarget: [6.2, 2.0],
    itachiTarget: [5.3, 2.0],
    itachiFace: 'adiba',
    adibaFace: 'itachi',
    pov: {
      itachi: {
        speaker: 'narrator',
        text: {
          en: 'Drifting petals float gently over the meadow as you both head toward the checkered picnic blanket beside the lantern basket.',
          bn: 'মাঠের ওপর দিয়ে ভেসে বেড়াচ্ছে ফুলের পাপড়ি। তোমরা দুজন এগিয়ে চললে লণ্ঠন-সাজানো পিকনিক মাদুরের দিকে।',
          banglish: 'Meadow-r upor diye fuler papri urche. Tomra dujon lantern-sajano picnic blanket-er dike agole.',
        },
      },
      adiba: {
        speaker: 'narrator',
        text: {
          en: 'Wait—someone already set up a cozy gingham picnic blanket with a warm lantern and woven basket near the birch trees!',
          bn: 'আরে—বার্চ গাছের নিচে কে যেন সুন্দর পিকনিক মাদুর, লণ্ঠন আর ঝুড়ি সাজিয়ে রেখেছে!',
          banglish: 'Areh—birch gacher niche ke jeno cozy picnic blanket, lantern ar basket sajiye rekheche!',
        },
      },
    },
    nextBeatId: 'b09_explore_picnic',
  },

  b09_explore_picnic: {
    id: 'b09_explore_picnic',
    momentTitle: {
      en: 'Afternoon Shade · Hidden Preparation',
      bn: 'বিকেলের ছায়া · নীরব আয়োজন',
      banglish: 'Afternoon Shade · Nirob Ayojon',
    },
    timeLabel: { en: 'Afternoon', bn: 'বিকেল', banglish: 'Afternoon' },
    timePhase: 0.36,
    camera: 'free_follow',
    exploreObjective: {
      id: 'obj_picnic',
      x: 5.5,
      z: 2.2,
      radius: 1.7,
      kind: 'picnic',
      label: {
        itachi: {
          en: 'Walk to the picnic blanket you prepared earlier',
          bn: 'আগে থেকে সাজিয়ে রাখা পিকনিক মাদুরের কাছে যান',
          banglish: 'Age theke sajano picnic blanket-er kache jao',
        },
        adiba: {
          en: 'Walk over to the cozy picnic blanket',
          bn: 'সুন্দর পিকনিক মাদুরটার কাছে যান',
          banglish: 'Cozy picnic blanket-er kache hato',
        },
      },
      nextBeatId: 'b10_picnic_secret',
    },
    pov: {
      itachi: {
        speaker: 'thought',
        text: {
          en: 'I set this picnic corner up before she logged in—just in case her feet got tired from exploring.',
          bn: 'ও আসার আগেই এই ছোট্ট পিকনিকের জায়গাটা গুছিয়ে রেখেছিলাম—হাঁটতে হাঁটতে ওর পা যদি ব্যথা করে।',
          banglish: 'O ashar agei ei picnic spot-ta sajiye rekhechilam—hatte hatte jodi or pa betha kore.',
        },
      },
      adiba: {
        speaker: 'thought',
        text: {
          en: 'Wait... who put this picnic blanket here? Itachi is walking toward it like he already knows it is there!',
          bn: 'দাঁড়াও... এই পিকনিক মাদুরটা এখানে কে রাখলো? ইতাচি তো এমনভাবে হাঁটছে যেন ও আগে থেকেই জানতো!',
          banglish: 'Wait... ei picnic blanket ta ekhane ke rakhlo? Itachi to emonbhabe hatche jeno o age thekei janto!',
        },
      },
    },
  },

  b10_picnic_secret: {
    id: 'b10_picnic_secret',
    momentTitle: {
      en: 'Afternoon Shade · Every Small Detail',
      bn: 'বিকেলের ছায়া · ছোট ছোট যত্ন',
      banglish: 'Afternoon Shade · Choto Choto Jotno',
    },
    timeLabel: { en: 'Afternoon', bn: 'বিকেল', banglish: 'Afternoon' },
    timePhase: 0.4,
    camera: 'picnic_warm',
    itachiTarget: [5.1, 2.0],
    adibaTarget: [6.4, 2.0],
    itachiFace: 'adiba',
    adibaFace: 'itachi',
    pov: {
      itachi: {
        speaker: 'adiba',
        text: {
          en: 'Wait a minute... You set this up before I even got here, did you not? Look at me, Itachi—why do you always do all these quiet things and never say a word?',
          bn: 'এক মিনিট... আমি আসার আগেই তুমি এসব সাজিয়ে রেখেছিলে, তাই না? আমার দিকে তাকাও তো ইতাচি—তুমি চুপচাপ এত কিছু করো আর কখনো মুখ ফুটে বলো না কেন?',
          banglish: 'Wait a minute... Ami ashar agei tumi eshob sajiye rekhechile, tai na? Amar dike takao Itachi—tumi chupchap eto kichu koro ar kichu bolo na keno?',
        },
        onuvuti: {
          en: 'Because if I speak, my voice might shake. Because loving someone silently feels safer than risking losing her laughter.',
          bn: 'কারণ কথা বললে আমার গলা কেঁপে যাবে। ওর হাসি হারানোর ভয়ের চেয়ে চুপচাপ ভালোবেসে যাওয়াটা যে অনেক সহজ মনে হয়।',
          banglish: 'Karon kotha bolle amar gola kepe jabe. Or hashi haranor bhoyer cheye chupchap bhalobeshe jawa-tai shohoj lage.',
        },
        choices: [
          {
            id: 'i_pic_1',
            text: {
              en: '"Seeing you relax and smile is enough reward for me."',
              bn: '"তোমাকে নিশ্চিন্তে হাসতে দেখলেই আমার সব কষ্ট সার্থক হয়ে যায়।"',
              banglish: '"Tomake khushi dekhtei amar shobcheye bhalo lage."',
            },
            warmthDelta: 4,
            feelingsDelta: 4,
            itachiEmote: 'blush',
            heartBurst: true,
            nextBeatId: 'b11_dock_transition',
          },
          {
            id: 'i_pic_2',
            text: {
              en: '"Someone has to keep you from getting tired... or throwing shoes at me!"',
              bn: '"কেউ তো খেয়াল রাখবে যাতে তুমি ক্লান্ত না হও... নাহলে আবার জুতা মারবে!"',
              banglish: '"Keu to kheyal rakhbe jate tumi tired na hoye jao... nahole abar juta marba!"',
            },
            warmthDelta: 3,
            feelingsDelta: 3,
            itachiEmote: 'nervous',
            adibaEmote: 'happy_hop',
            nextBeatId: 'b11_dock_transition',
          },
        ],
      },
      adiba: {
        speaker: 'thought',
        text: {
          en: 'He really woke up early and set up a whole picnic just so I would have somewhere cozy to rest. My throat suddenly feels tight in a warm, weird way...',
          bn: 'ও সত্যিই আমার জন্য আগে এসে পুরো পিকনিক সাজিয়েছে যাতে আমি একটু আরাম করতে পারি। মনের ভেতরটা কেমন যেন আদুরে আর নরম হয়ে যাচ্ছে...',
          banglish: 'O shotti amar jonno age eshe picnic sajiyeche jate ami rest korte pari. Amar moner bhetor ta kemon jeno soft ar warm hoye jacche...',
        },
        choices: [
          {
            id: 'a_pic_1',
            text: {
              en: '"You did all this for me? Wait... stop staring quietly or thapramu!"',
              bn: '"আমার জন্য এত কিছু করেছো? আরে... ওভাবে চুপ করে তাকিয়ে থেকো না, থাপড়ামু কিন্তু!"',
              banglish: '"Amar jonno eto kichu korso? Wait... chup kore takay thakle kintu thapramu!"',
            },
            warmthDelta: 4,
            feelingsDelta: 4,
            adibaEmote: 'tease_bonk',
            itachiEmote: 'blush',
            heartBurst: true,
            nextBeatId: 'b11_dock_transition',
          },
          {
            id: 'a_pic_2',
            text: {
              en: '"Itachi... why are you always looking after me without telling anyone?"',
              bn: '"ইতাচি... কাউকে না বলে সবসময় এভাবে আমার খেয়াল রাখো কেন?"',
              banglish: '"Itachi... kauke na bole shobshomoy ebhabe amar kheyal rakho keno?"',
            },
            warmthDelta: 4,
            feelingsDelta: 5,
            adibaEmote: 'notice_turn',
            itachiEmote: 'blush',
            heartBurst: true,
            nextBeatId: 'b11_dock_transition',
          },
        ],
      },
    },
  },

  // ==========================================================
  // 4. GOLDEN SUNSET (Wooden Stream Dock + Riverside Bench)
  // ==========================================================
  b11_dock_transition: {
    id: 'b11_dock_transition',
    momentTitle: {
      en: 'Golden Sunset · The Wooden Stream Dock',
      bn: 'সোনালি গোধূলি · নদীর কাঠের ঘাট',
      banglish: 'Golden Sunset · Wooden Stream Dock',
    },
    timeLabel: { en: 'Golden Sunset', bn: 'সোনালি বিকেল', banglish: 'Golden Sunset' },
    timePhase: 0.48,
    camera: 'dock_sunset',
    adibaTarget: [-11.4, -1.4],
    itachiTarget: [-10.2, -1.4],
    itachiFace: 'water',
    adibaFace: 'water',
    pov: {
      itachi: {
        speaker: 'narrator',
        text: {
          en: 'The sun sinks low, painting the stream in liquid amber. Adiba runs lightly toward the wooden dock overlooking the water.',
          bn: 'সূর্য ডুবছে ধীরে ধীরে, নদীর পানি এখন সোনালি রঙের। আদিব দৌড়ে চলে গেলো নদীর ওপরের কাঠের ঘাটে।',
          banglish: 'Shurjo niche namche, nodir pani ekhon shonali hoye geche. Adiba dour diye nodir wooden dock-er dike gelo.',
        },
      },
      adiba: {
        speaker: 'adiba',
        text: {
          en: 'Whoa, look at the golden reflections on the water! Come to the dock, Itachi—walk faster or I will kick you ("latthi marbo") off the grass!',
          bn: 'ওরে, পানিতে সোনালি রোদের ঝিলিক দেখো! তাড়াতাড়ি ঘাটে আসো ইতাচি—ধীরে হাঁটলে একদম লাত্থি মারবো বলে দিলাম!',
          banglish: 'Whoa, panite golden alor reflection dekho! Taratari dock-e asho Itachi—aste hatle kintu latthi marbo!',
        },
      },
    },
    nextBeatId: 'b12_explore_dock',
  },

  b12_explore_dock: {
    id: 'b12_explore_dock',
    momentTitle: {
      en: 'Golden Sunset · Step onto the Dock',
      bn: 'সোনালি গোধূলি · ঘাটের কিনারে',
      banglish: 'Golden Sunset · Dock Edge',
    },
    timeLabel: { en: 'Golden Sunset', bn: 'সোনালি বিকেল', banglish: 'Golden Sunset' },
    timePhase: 0.52,
    camera: 'free_follow',
    exploreObjective: {
      id: 'obj_dock',
      x: -12.6,
      z: -1.4,
      radius: 1.5,
      kind: 'dock',
      label: {
        itachi: {
          en: 'Walk onto the wooden dock and stand by the water edge for Adiba',
          bn: 'কাঠের ঘাটে যান এবং আদিবার সুরক্ষায় পানির ধারের দিকে দাঁড়ান',
          banglish: 'Wooden dock-e giye Adiba-r side guard kore darao',
        },
        adiba: {
          en: 'Walk out onto the wooden dock overlooking the golden water',
          bn: 'সোনালি পানির ওপরের কাঠের ঘাটে হেঁটে যান',
          banglish: 'Shonali panir uporer wooden dock-e hete jao',
        },
      },
      nextBeatId: 'b13_dock_protection',
    },
    pov: {
      itachi: {
        speaker: 'thought',
        text: {
          en: 'Even on a peaceful dock, I naturally take the outer water-edge side so she stays safely inside. Habit of a heart that only knows how to protect her.',
          bn: 'শান্ত ঘাটেও আমার পা দুটো নিজে থেকেই পানির কিনারের দিকে চলে যায়, যাতে ও ভেতরের নিরাপদ দিকে থাকে। ভালোবাসার মানুষের জন্য এইটুকু অভ্যাস হয়ে গেছে।',
          banglish: 'Shanto dock-eo amar mon shobshomoy chaay ami water-edge side-e thaki jate o safe side-e thake.',
        },
      },
      adiba: {
        speaker: 'thought',
        text: {
          en: 'The lantern on the dock is starting to glow! Let us look at the golden sunset water.',
          bn: 'ঘাটের লণ্ঠনটা ধীরে ধীরে জ্বলে উঠছে! চলো গোধূলির পানি দেখে আসি।',
          banglish: 'Dock-er lantern ta jole uthche! Cholo sunset-er pani dekhe ashi.',
        },
      },
    },
  },

  b13_dock_protection: {
    id: 'b13_dock_protection',
    momentTitle: {
      en: 'Golden Sunset · Safe on the Inside',
      bn: 'সোনালি গোধূলি · নীরব সুরক্ষা',
      banglish: 'Golden Sunset · Safe Side',
    },
    timeLabel: { en: 'Golden Sunset', bn: 'সোনালি বিকেল', banglish: 'Golden Sunset' },
    timePhase: 0.56,
    camera: 'dock_sunset',
    itachiTarget: [-13.1, -1.6],
    adibaTarget: [-12.0, -1.2],
    itachiFace: 'adiba',
    adibaFace: 'itachi',
    pov: {
      itachi: {
        speaker: 'adiba',
        text: {
          en: 'Wait... why did you step onto the very edge over the water while making me stand on the safe inside? You always do that when we walk near cliffs too...',
          bn: 'দাঁড়াও... আমাকে ভেতরের নিরাপদ দিকে রেখে তুমি একদম পানির কিনারে দাঁড়ালে কেন? পাহাড়ের ধারে হাঁটলেও তুমি সবসময় এমন করো...',
          banglish: 'Wait... amake safe side-e rekhe tumi ekdom panir edge-e darala keno? Paharer dhar diye hatleo tumi shobshomoy emon koro...',
        },
        onuvuti: {
          en: 'She noticed! My heart freezes for half a second. Please don’t ask why... or I might accidentally tell you everything.',
          bn: 'ও খেয়াল করেছে! এক মুহূর্তের জন্য বুকটা থমকে গেলো। প্লিজ প্রশ্ন করো না কেন করি... তাহলে হয়তো সব বলে ফেলবো।',
          banglish: 'O notice korse! Ek second-er jonno amar bukta thomke gelo. Please jiggesh koro na keno kori...',
        },
      },
      adiba: {
        speaker: 'thought',
        text: {
          en: 'Wait a second... He quietly moved to the edge over the water so I would be on the safe side. Just like on the hills. Just like with the bees. Why does he guard me like I am his whole world?',
          bn: 'এক সেকেন্ড... ও চুপচাপ পানির একদম কিনারে চলে গেলো যাতে আমি নিরাপদে থাকি। পাহাড়েও, মৌচাকের কাছেও ও ঠিক এমনটাই করেছিল। ও কেন আমাকে এত আগলে রাখে?',
          banglish: 'Ek second... O chupchap panir edge-e giye daralo jate ami safe side-e thaki. Pahar-eo, beehive-er kacheo... O keno amake eto agle rakhe?',
        },
      },
    },
    nextBeatId: 'b14_sunset_bench',
  },

  b14_sunset_bench: {
    id: 'b14_sunset_bench',
    momentTitle: {
      en: 'Golden Sunset · Riverside Confession Wish',
      bn: 'সোনালি গোধূলি · নদীর ধারের কথা',
      banglish: 'Golden Sunset · Riverside Kotha',
    },
    timeLabel: { en: 'Golden Sunset', bn: 'সোনালি বিকেল', banglish: 'Golden Sunset' },
    timePhase: 0.62,
    camera: 'side_by_side',
    itachiTarget: [-6.8, 3.0],
    adibaTarget: [-7.6, 2.0],
    itachiFace: 'adiba',
    adibaFace: 'camera',
    pov: {
      itachi: {
        speaker: 'adiba',
        text: {
          en: 'You know, Itachi... sometimes I get scared people only stick around for fun, and one day everyone leaves. I wish someone cared enough to never get tired of staying beside me.',
          bn: 'জানো ইতাচি... মাঝে মাঝে ভয় হয়, সবাই শুধু মজার জন্য পাশে থাকে, একদিন সবাই চলে যায়। খুব ইচ্ছে করে এমন কেউ থাকুক যে কখনো আমার পাশে থাকতে ক্লান্ত হবে না।',
          banglish: 'Jano Itachi... majhe majhe bhoy lage shobai shudhu mojar jonno thake, ekdin chole jay. Icche kore emon keu thakuk je kokhono amar pashe thakte tired hobe na.',
        },
        onuvuti: {
          en: 'I am right here, Adiba. I have been right here every morning, every sunset, every quiet second... even when you never looked my way.',
          bn: 'আমি তো আছিই, আদিবা। প্রতিটি ভোর, প্রতিটি গোধূলি, প্রতিটি নীরব মুহূর্তে আমি তো তোমার পাশেই আছি...',
          banglish: 'Ami to achi-i, Adiba. Protita shokal, protita sunset, protita second ami to tomar pashei achi...',
        },
        choices: [
          {
            id: 'i_sun_1',
            text: {
              en: '"You do not have to wish, Adiba. I am never going anywhere."',
              bn: '"আদিবা, আলাদা করে চাইতে হবে না। আমি কখনোই কোথাও যাচ্ছি না।"',
              banglish: '"Kono wish kora lagbe na, Adiba. Ami kokhono kothao jacchi na."',
            },
            warmthDelta: 4,
            feelingsDelta: 5,
            itachiEmote: 'blush',
            heartBurst: true,
            nextBeatId: 'b15_twilight_chill',
          },
          {
            id: 'i_sun_2',
            text: {
              en: '"Even if everyone else leaves, this annoying Anbu shinobi is staying."',
              bn: '"বাকি সবাই চলে গেলেও, এই বিরক্তিকর আনবু নিনজা কিন্তু থেকেই যাবে।"',
              banglish: '"Shobai chole geleo, ei Anbu ninja tomar pashei theke jabe."',
            },
            warmthDelta: 3,
            feelingsDelta: 4,
            itachiEmote: 'nervous',
            heartBurst: true,
            nextBeatId: 'b15_twilight_chill',
          },
        ],
      },
      adiba: {
        speaker: 'adiba',
        text: {
          en: 'The sunset makes everything feel so honest... Tell him how you feel about people leaving, and see what he says.',
          bn: 'গোধূলির আলোয় মনটা কেমন যেন ভীষণ সত্যি হয়ে উঠেছে... মনের ভয়টার কথা ওকে বলেই দেখি, ও কী বলে।',
          banglish: 'Sunset-e mon-ta kemon jeno khub honest lagche... Moner kotha ta oke boli, dekhi o ki bole.',
        },
        choices: [
          {
            id: 'a_sun_1',
            text: {
              en: '"Sometimes I wish someone genuinely stayed beside me without getting tired..."',
              bn: '"মাঝে মাঝে মনে হয়, কেউ যদি সত্যিই ক্লান্ত না হয়ে সারাক্ষণ পাশে থাকতো..."',
              banglish: '"Majhe majhe mone hoy keu jodi shotti tired na hoye pashe thakto..."',
            },
            warmthDelta: 4,
            feelingsDelta: 5,
            itachiEmote: 'blush',
            heartBurst: true,
            nextBeatId: 'b15_twilight_chill',
          },
          {
            id: 'a_sun_2',
            text: {
              en: '"Promise you will not disappear like a ninja someday, or latthi marbo!"',
              bn: '"কথা দাও একদিন নিনজার মতো গায়েব হয়ে যাবে না, নাহলে সত্যি লাত্থি মারবো!"',
              banglish: '"Promise koro ninja-r moto vanish hoye jaba na, nahole shotti latthi marbo!"',
            },
            warmthDelta: 4,
            feelingsDelta: 4,
            adibaEmote: 'tease_bonk',
            itachiEmote: 'blush',
            heartBurst: true,
            nextBeatId: 'b15_twilight_chill',
          },
        ],
      },
    },
  },

  // ==========================================================
  // 5. TWILIGHT CAMPFIRE & ANBU VEST
  // ==========================================================
  b15_twilight_chill: {
    id: 'b15_twilight_chill',
    momentTitle: {
      en: 'Twilight Campfire · Night Wind',
      bn: 'সন্ধ্যার আগুন · ঠান্ডা বাতাস',
      banglish: 'Twilight Campfire · Night Wind',
    },
    timeLabel: { en: 'Twilight', bn: 'সন্ধ্যা', banglish: 'Twilight' },
    timePhase: 0.78,
    camera: 'free_follow',
    adibaTarget: [3.4, 3.8],
    adibaFace: 'fire',
    adibaEmote: 'shiver',
    exploreObjective: {
      id: 'obj_campfire_night',
      x: 1.6,
      z: 3.8,
      radius: 1.65,
      kind: 'campfire',
      label: {
        itachi: {
          en: 'Hurry to the campfire—Adiba is shivering in the cold breeze',
          bn: 'তাড়াতাড়ি ক্যাম্পফায়ারের কাছে যান—আদিবার খুব শীত করছে',
          banglish: 'Taratari campfire-er kache jao—Adiba thanday kapche',
        },
        adiba: {
          en: 'Walk over to the warm campfire under the rising stars',
          bn: 'তারার নিচের উষ্ণ ক্যাম্পফায়ারের কাছে যান',
          banglish: 'Tarar niche warm campfire-er kache jao',
        },
      },
      nextBeatId: 'b16_anbu_vest_gift',
    },
    pov: {
      itachi: {
        speaker: 'thought',
        text: {
          en: 'The night breeze turned cold so fast, and her off-shoulder top gives zero warmth. Look at her shivering... I am taking off my Anbu vest right now.',
          bn: 'রাতের বাতাসটা হঠাৎ কত ঠান্ডা হয়ে গেলো, আর ওর পোশাকটা একদমই গরম নয়। ও কাঁপছে... আমি এখনই আমার আনবু ভেস্টটা খুলে ওকে দেব।',
          banglish: 'Rater batash ta hotath onek thanda hoye gelo! O kapche dekho... Ami ekhoni amar Anbu vest-ta khule oke dibo.',
        },
      },
      adiba: {
        speaker: 'adiba',
        text: {
          en: 'Brr... it got freezing the second the sun disappeared! Let me get closer to the campfire...',
          bn: 'উফফ... সূর্য ডুবতেই কী কনকনে ঠান্ডা পড়লো! তাড়াতাড়ি আগুনের কাছে যাই...',
          banglish: 'Brr... shurjo dubtei ki thanda pore gelo! Taratari campfire-er kache jai...',
        },
      },
    },
  },

  b16_anbu_vest_gift: {
    id: 'b16_anbu_vest_gift',
    momentTitle: {
      en: 'Twilight Campfire · His Anbu Vest',
      bn: 'সন্ধ্যার আগুন · আনবু ভেস্টের উষ্ণতা',
      banglish: 'Twilight Campfire · His Anbu Vest',
    },
    timeLabel: { en: 'Twilight', bn: 'সন্ধ্যা', banglish: 'Twilight' },
    timePhase: 0.88,
    camera: 'campfire_night',
    vestGiven: true,
    itachiTarget: [1.7, 3.8],
    adibaTarget: [3.3, 3.8],
    itachiFace: 'adiba',
    adibaFace: 'itachi',
    itachiEmote: 'blush',
    adibaEmote: 'notice_turn',
    heartBurst: true,
    pov: {
      itachi: {
        speaker: 'narrator',
        text: {
          en: 'Without saying a single word, you unclasp your grey Anbu tactical vest—your only armor against the night chill—and drape it gently over Adiba’s shoulders.',
          bn: 'একটা কথাও না বলে আপনি আপনার ধূসর আনবু ভেস্টটা খুলে নিলেন—আর আলতো করে আদিবের কাঁধে পরিয়ে দিলেন।',
          banglish: 'Ekta kothao na bole tumi tomar grey Anbu vest ta khule Adiba-r kadhe poriye dile.',
        },
        onuvuti: {
          en: 'My arms are freezing in just the thin black undershirt, yet watching my vest wrap around her shoulders warms every corner of my chest.',
          bn: 'পাতলা কালো জামায় আমার হাত দুটো শীতে জমে আসছে, তবুও ওকে আমার ভেস্ট গায়ে দেখে বুকের ভেতরটা অদ্ভুত উষ্ণতায় ভরে গেলো।',
          banglish: 'Patla black shirt-e amar haat thanday jome asche, kintu oke amar vest pora dekhe amar puro mon ta gorom hoye gelo.',
        },
      },
      adiba: {
        speaker: 'adiba',
        text: {
          en: 'Whoa—wait, Itachi! You took off your own Anbu vest for me?! It is still warm from you... Look at your arms, you are going to freeze!',
          bn: 'আরে—দাঁড়াও ইতাচি! তুমি নিজের আনবু ভেস্টটা খুলে আমাকে দিয়ে দিলে?! এটা এখনো তোমার শরীরের উষ্ণতায় গরম... দেখো তোমার হাত, তোমার তো ভীষণ শীত করবে!',
          banglish: 'Whoa—wait, Itachi! Tumi nijer Anbu vest khule amake diye dile?! Eta ekhono tomar gayer gorom-e warm... Tomar haat dekho, tumi to thanday kapba!',
        },
        onuvuti: {
          en: 'His vest smells faintly like cedarwood and morning tulips. He is literally standing in the cold in a thin sleeve just so I stay warm... Wait. How did I miss this for so long?',
          bn: 'ওর ভেস্টে কেমন যেন কাঠ আর ভোরের টিউলিপের মিষ্টি গন্ধ। ও নিজে শীতে দাঁড়িয়ে আছে যাতে আমার ঠান্ডা না লাগে... এতদিন আমি কীভাবে এসব বুঝিনি?!',
          banglish: 'Or vest-e kemon jeno shokaler tulip-er gondho. O nije thanday dariye ache jate amar koshto na hoy... Etodin ami kibhabe eshob bujhini?!',
        },
      },
    },
    nextBeatId: 'b17_starlight_realization',
  },

  // ==========================================================
  // 6. STARLIGHT CLIMAX & HAPPY ENDING (😭💝)
  // ==========================================================
  b17_starlight_realization: {
    id: 'b17_starlight_realization',
    momentTitle: {
      en: 'Starlight Meadow · Connecting Every Clue',
      bn: 'তারার রাত · সব অনুভূতির মিলন',
      banglish: 'Starlight Meadow · Shob Onuvuti',
    },
    timeLabel: { en: 'Starlight', bn: 'তারার রাত', banglish: 'Starlight' },
    timePhase: 1.0,
    camera: 'starlight_climax',
    vestGiven: true,
    itachiTarget: [1.9, 3.6],
    adibaTarget: [3.1, 3.6],
    itachiFace: 'sky',
    adibaFace: 'itachi',
    pov: {
      itachi: {
        speaker: 'adiba',
        text: {
          en: 'Itachi... stop looking at the stars for a second and look at me. Every single day you log in before me. You remembered orange tulips are my favorite. You set up that picnic. You stood on the edge of the dock. And now you gave me your Anbu vest...',
          bn: 'ইতাচি... একটু তারার দিক থেকে চোখ সরিয়ে আমার দিকে তাকাও। প্রতিদিন তুমি আমার আগে আসো। আমার প্রিয় কমলা টিউলিপ মনে রাখো। পিকনিক সাজাও। ঘাটের কিনারে দাঁড়াও। আর এখন নিজের ভেস্টটাও দিয়ে দিলে...',
          banglish: 'Itachi... ektu akasher dike theke chokh shoriye amar dike takao. Protidin amar age asho. Orange tulip mone rakho. Picnic sajao. Dock-er edge-e darao. Ar ekhon nijer Anbu vest-tao diye dile...',
        },
        onuvuti: {
          en: 'Oh no... She remembers every single thing. My heart is racing like crazy. She finally sees it.',
          bn: 'হায় হায়... ওর সব ছোট ছোট কথা মনে আছে! বুকটা ফেটে যাওয়ার মতো ধড়ফড় করছে। ও সব বুঝে ফেলেছে।',
          banglish: 'Oh no... Or shob kichu mone ache! Amar heart beat ekdom thamtei partese na. O shob bujhe feleche.',
        },
      },
      adiba: {
        speaker: 'thought',
        text: {
          en: 'Every single memory rushes back at once—his shy blushes when I teased him, the gentle hands tying my tulips, the picnic waiting before I arrived, his silent guard on the dock edge, and now his warm vest on my shoulders...',
          bn: 'একসাথে সব স্মৃতি মনে পড়ে যাচ্ছে—খেপালে ওর লাজুক লাল হয়ে যাওয়া, যত্ন করে ফুল বাঁধা, আমার জন্য পিকনিক সাজানো, ঘাটের কিনারে দাঁড়ানো, আর এখন ওর ভেস্ট...',
          banglish: 'Ekshathe shob mone pore jacche—khepaley or blush kora, jotno kore tulip badha, picnic sajano, dock-e guard kora, ar ekhon or vest...',
        },
      },
    },
    nextBeatId: 'b18_tease_to_tears',
  },

  b18_tease_to_tears: {
    id: 'b18_tease_to_tears',
    momentTitle: {
      en: 'Starlight Meadow · One Last Threat, Full of Tears',
      bn: 'তারার রাত · শেষ খুনসুটি আর চোখের জল',
      banglish: 'Starlight Meadow · Shesh Khunshuti & Tears',
    },
    timeLabel: { en: 'Starlight', bn: 'তারার রাত', banglish: 'Starlight' },
    timePhase: 1.0,
    camera: 'adiba_closeup',
    vestGiven: true,
    itachiTarget: [2.05, 3.6],
    adibaTarget: [2.95, 3.6],
    itachiFace: 'adiba',
    adibaFace: 'itachi',
    adibaEmote: 'tease_bonk',
    itachiEmote: 'nervous',
    pov: {
      itachi: {
        speaker: 'adiba',
        text: {
          en: 'Oi stupid Anbu shinobi! If you keep hiding your feelings in silence for one more second, I swear I will beat you with my shoe and kick you ("shotti juta diye pitamu ar latthi marbo")! ...Just tell me the truth, Itachi. Do you love me?',
          bn: 'এই বোকা আনবু নিনজা! আর এক সেকেন্ড যদি মনের কথা লুকিয়ে চুপ করে থাকো, তাহলে সত্যি সত্যি জুতা দিয়ে পিটামু আর লাত্থি মারবো! ...সত্যি করে বলো তো ইতাচি, তুমি কি আমাকে ভালোবাসো?',
          banglish: 'Oi boka Anbu ninja! Ar ek second jodi moner kotha lukiye chup kore thako, tahole shotti shotti juta diye pitamu ar latthi marbo! ...Shotti kore bolo Itachi, tumi ki amake bhalobasho?',
        },
        onuvuti: {
          en: 'Her voice tried to sound fierce with "juta diye pitamu", yet her teal eyes are shining with happy tears under the fireflies. There is nothing left to hide.',
          bn: 'মুখে জুতা দিয়ে পিটামু বললেও জোনাকির আলোয় ওর সবুজ-নীল চোখে আনন্দাশ্রু চিকচিক করছে। আর লুকানোর কিছু নেই।',
          banglish: 'Mukhe juta diye pitamu bolleo jonakir aloy or chokhe khushir pani chikchik korche. Ar lukabar kichu nei.',
        },
        choices: [
          {
            id: 'i_end_1',
            text: {
              en: '"Yes, Adiba... From the very first day in this meadow, every silent thing I did was because I love you."',
              bn: '"হ্যাঁ আদিবা... এই মাঠের প্রথম দিন থেকেই আমার প্রতিটি নীরব যত্ন শুধু তোমাকে ভালোবাসি বলেই।"',
              banglish: '"Hya Adiba... Prothom din thekei amar protita nirob jotno shudhu tomake bhalobashi bolei."',
            },
            warmthDelta: 6,
            feelingsDelta: 6,
            itachiEmote: 'embrace',
            adibaEmote: 'embrace',
            heartBurst: true,
            nextBeatId: 'b19_happy_ending',
          },
          {
            id: 'i_end_2',
            text: {
              en: '"I was scared of losing you... Yes, I love you more than words can ever say."',
              bn: '"তোমাকে হারানোর ভয়ে বলিনি... হ্যাঁ, আমি তোমাকে ভাষায় বোঝানোর চেয়েও বেশি ভালোবাসি।"',
              banglish: '"Tomake haranor bhoy chilo... Hya, ami tomake shob kothar cheyeo beshi bhalobashi."',
            },
            warmthDelta: 6,
            feelingsDelta: 6,
            itachiEmote: 'embrace',
            adibaEmote: 'embrace',
            heartBurst: true,
            nextBeatId: 'b19_happy_ending',
          },
        ],
      },
      adiba: {
        speaker: 'thought',
        text: {
          en: 'My heart is overflowing—I want to tease him one last time so I don’t burst out crying right here, and make this shy shinobi finally admit it!',
          bn: 'বুকটা আনন্দে ফেটে যাচ্ছে—কান্না সামলাতে শেষবারের মতো একটু খেপিয়েই এই লাজুক নিনজার মুখ থেকে সত্যি কথাটা বের করতেই হবে!',
          banglish: 'Amar mon ta anonde bhese jacche—kanna shamlate shesh barer moto oke ektu khepai jate ei lajuk ninja shotti kotha ta bole dey!',
        },
        choices: [
          {
            id: 'a_end_1',
            text: {
              en: '"If you stay quiet one more second, juta diye pitamu ar latthi marbo! Tell me—do you love me?"',
              bn: '"আর এক সেকেন্ড চুপ থাকলে জুতা দিয়ে পিটামু আর লাত্থি মারবো! বলো—তুমি কি আমাকে ভালোবাসো?"',
              banglish: '"Ar ek second chup thakle juta diye pitamu ar latthi marbo! Bolo—tumi ki amake bhalobasho?"',
            },
            warmthDelta: 6,
            feelingsDelta: 6,
            adibaEmote: 'tease_bonk',
            itachiEmote: 'blush',
            heartBurst: true,
            nextBeatId: 'b19_happy_ending',
          },
          {
            id: 'a_end_2',
            text: {
              en: '"You dummy Anbu... I finally understood every single feeling you hid for me. Don’t be scared anymore."',
              bn: '"বোকা আনবু একটা... তোমার লুকানো সব অনুভূতি আমি অবশেষে বুঝতে পেরেছি। আর ভয় পেয়ো না।"',
              banglish: '"Boka Anbu ekta... Tomar lukano shob onuvuti ami shesh porjonto bujhte parsi. Ar bhoy peyo na."',
            },
            warmthDelta: 6,
            feelingsDelta: 6,
            adibaEmote: 'embrace',
            itachiEmote: 'embrace',
            heartBurst: true,
            nextBeatId: 'b19_happy_ending',
          },
        ],
      },
    },
  },

  b19_happy_ending: {
    id: 'b19_happy_ending',
    momentTitle: {
      en: 'Happy Ending · Under the Fireflies',
      bn: 'শুভ সমাপ্তি · জোনাকির আলোয়',
      banglish: 'Happy Ending · Jonakir Aloy',
    },
    timeLabel: { en: 'Forever', bn: 'চিরকাল', banglish: 'Forever' },
    timePhase: 1.0,
    camera: 'happy_embrace',
    vestGiven: true,
    itachiTarget: [2.22, 3.6],
    adibaTarget: [2.78, 3.6],
    itachiFace: 'adiba',
    adibaFace: 'itachi',
    itachiEmote: 'embrace',
    adibaEmote: 'embrace',
    heartBurst: true,
    isEnding: true,
    pov: {
      itachi: {
        speaker: 'adiba',
        text: {
          en: 'You silly, gentle shinobi... I finally understand every single feeling you carried for me. You do not have to hide behind your Anbu mask anymore—because I am right here, and I choose you too.',
          bn: 'বোকা, মিষ্টি নিনজা আমার... তোমার মনের সব লুকানো অনুভূতি আমি আজ পুরোপুরি বুঝতে পেরেছি। আনবু মাস্কের আড়ালে আর কষ্ট লুকাতে হবে না—আমিও তোমার হাত ধরেই থাকতে চাই।',
          banglish: 'Boka, mishti shinobi amar... Tomar moner shob onuvuti ami aaj shotti bujhte parsi. Anbu mask-er piche ar lukate hobe na—ami-o tomar sathei thakte chai.',
        },
        onuvuti: {
          en: 'Warm fireflies swirl around us as Adiba steps close with happy tears and a bright smile. A love that started in silence just bloomed into forever.',
          bn: 'জোনাকিরা ঘিরে ধরেছে আমাদের, আদিবের চোখে আনন্দাশ্রু আর ঠোঁটে মিষ্টি হাসি। যে ভালোবাসা নীরবে শুরু হয়েছিল, আজ তা চিরকালের হয়ে গেলো।',
          banglish: 'Jonaki gulo ghire dhorche amader, Adiba-r chokhe khushir pani ar mukhe sweet hashi. Nirob bhalobasha aaj happy ending peye gelo!',
        },
      },
      adiba: {
        speaker: 'itachi',
        text: {
          en: '"From the very first morning we met among the tulips, every silent thing I did was for you, Adiba. Even if you threatened me with juta every day—I only ever wanted to see you smile."',
          bn: '"টিউলিপের মাঠে প্রথম দিন থেকেই আমার প্রতিটি নীরব যত্ন শুধু তোমার জন্য ছিল, আদিবা। প্রতিদিন জুতা মারার ভয় দেখালেও—আমি শুধু তোমার হাসিটাই দেখতে চেয়েছি।"',
          banglish: '"Tulip mathe prothom din thekei amar protita nirob jotno shudhu tomar jonno chilo, Adiba. Protidin juta marar bhoy dekhaileo—ami shudhu tomar hashi-tai dekhte cheyechi."',
        },
        onuvuti: {
          en: 'Tears of pure happiness blur the starlight as you step close into his warm reach. Every unspoken feeling he hid behind his Anbu armor finally belongs to both of you.',
          bn: 'আনন্দের অশ্রুতে তারার আলো ঝাপসা হয়ে আসে যখন আপনি তার উষ্ণ আলিঙ্গনে এগিয়ে যান। তার লুকানো প্রতিটি অনুভূতি আজ দুজনেরই হয়ে গেলো।',
          banglish: 'Khushir kannay tarar alo jhapsha hoye ashe jokhon tumi or kache giye darale. Itachi-r shob lukano onuvuti aaj dujoner-i hoye gelo!',
        },
      },
    },
  },
};
