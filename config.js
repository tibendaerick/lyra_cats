/* ============================================================
   EDIT THIS FILE ONLY to change the page content.
   Everything marked (EDIT) is placeholder text/numbers.
   ============================================================ */
const SITE = {
  name: "2025 - 2026 Lyra & Friends Rescue",                       // (EDIT) foundation name
  location: "Mubende - Uganda",                            // (EDIT)
  headline: "Give rescued cats a safe home and a full bowl",
  subhead: "We are raising funds to build a permanent shelter and keep every rescued cat fed, vaccinated and loved.",

  campaign: {
    target: 3543,          // goal in GBP
    raised: 260,          // (EDIT) update as donations arrive
    donors: 38,            // (EDIT) number of donors so far
    currency: "£",
    ugxRate: 5559.68,         // (EDIT) 1 GBP in UGX, used to show Mobile Money amounts
    split: [               // (EDIT) where the money goes, percentages add to 100
      { label: "Shelter Building", pct: 65 },
      { label: "Vaccines, Food and feeding", pct: 35 }
    ]
  },

  story: {
    catName: "Lyra",                               // (EDIT) the featured cat
    title: "Lyra was found with nowhere to go",    // (EDIT)
    paragraphs: [
      "Lyra was found thin and shivering beside on the muddy roadside against a hard concrete. She didn't have strength to even run.  I thought she could not make it by the time, the vet said she had gotten an infection but luckily she survived after treatment. Yet Lyra's survival wasn't the  end of the story; it was the spark.",
      "One rescue became five, five became twenty. Today, more than fifty cat lives beat because of Lyra. Every bowl filled, every fever broken and every second chance given carries the miracle of Lyra - proving that when love meets action, a single rescue can become a lifeline for an entire community.",
    ]
  },

  images: [                                         // (EDIT) replace files in /images, keep names or change here
    { src: "images/cat-1.jpg", alt: "Rescued cats at shelter", caption: "Safe at Last" },
    { src: "images/cat-2.jpg", alt: "Rescued cats feeding", caption: "Meal time" },
    { src: "images/cat-3.jpg", alt: "Together We Can", caption: "They also Believe" },
    { src: "images/cat-4.jpg", alt: "The Hard Times", caption: "We are in this together" }
  ],

  tiers: [                                          // (EDIT) amounts in GBP and what each does
    { gbp: 89,  does: "Feeds a cat for a week" },
    { gbp: 99, does: "Covers vaccination for one cat and its papers" },
    { gbp: 199, does: "Buys building equipment for the shelter" },
    { gbp: 299, does: "Sponsors a cat's care for a month" }
  ],

  pay: {
    mtn:    { number: "0770 711 339", name: "NANYONGA TEOPISTA" },   // (EDIT)
    airtel: { number: "0770 711 339", name: "NANYONGA TEOPISTA" },   // (EDIT)
    mobileSteps: [                                  // (EDIT) step-by-step guide
      "Dial *165# for MTN or *185# for Mobile Money.",
      "Choose Send Money, then enter the number shown above.",
      "Enter your gift amount and confirm the name shown matches.",
      "Enter your PIN, then tap the green button below to tell us on WhatsApp."
    ],
    remitlySteps: [                                 // (EDIT)
      "Open the Remitly app and choose Uganda as the destination.",
      "Select Mobile Money as the delivery method.",
      "Enter the MTN or Airtel number shown on this page as the recipient.",
      "Send your gift, then share the reference on WhatsApp for reference and thank you message from cats."
    ]
  },

  testimonials: [                                   // (EDIT) real quotes and names
    { quote: "I saw their rescue videos on TikTok and had to help. They sent updates immediately. They desrve more help", who: "Marcus, Kampala" },
    { quote: "Transparent and caring. I helped feed 5 cats this month.", who: "Anonymous, London" },
    { quote: "Our adopted cat came healthy and vaccinated. We trust Lyra Cats Rescue.", who: "Sharlot, Mubende" }
  ],

  social: {                                         // (EDIT) links
    whatsapp: "256770711339",                       // number with country code, no + or spaces
    tiktok: "https://www.tiktok.com/@savingstraycats0",
    instagram: "https://www.instagram.com/savingstraycats0"
  }
};