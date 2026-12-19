/* ==========================================================================
   NURTURE YOUR JOY — product & collection data
   --------------------------------------------------------------------------
   HOW TO ADD OR EDIT PIECES
   1. Drop photos into assets/products/<collection-folder>/ — one item can
      have several views, just list them all in "files" (first is the cover).
   2. Add a block below with the filenames, display name, price and, if it
      applies, a shipping note.
   3. Once you have a Stripe Payment Link for a piece, paste the URL into
      "buyLink". Until then it's null and the Buy button sends an email
      inquiry instead, so the site is always fully functional.
   ========================================================================== */

/* Shipping + holiday cutoff line used on every collection. */
const SHIP_NOTE = "In stock and ready to go: your order ships within 2 days of ordering. Order by December 13 for Christmas delivery (contiguous US).";

/* Notes appended to every collection's description, in this order. */
const STANDARD_NOTES = [
  "Finished with a marine-grade sealant, built to last for years to come.",
  "Colors may vary slightly from the photos shown.",
  SHIP_NOTE
];
/* Last line under every collection (raw HTML). */
const RETURN_NOTE = '30-day return policy for a full refund. <a href="returns.html">See details</a>.';
const SHOW_NOTE = 'Or come see it in person at our <a href="craft-shows.html">next show</a>.';
/* Appended after the color-variance note, unless the collection sets handPainted: false. */
const HAND_PAINTED_NOTE = "Every piece is hand-painted.";

const COLLECTIONS = [
  {
    id: "cedar-boxes",
    henry: { type: "video", src: "assets/henry/henry-pondering.webm", alt: "Henry wondering which box will find you", say: "Which box will find you?" , fade: "bottom" },
    name: "Cedar Boxes",
    tagline: "Locally handcrafted keepsake boxes, each one cut from a real cedar log.",
    dimensions: "approximately 3\" deep x 3\" tall x 3\" wide; exact size varies with each log",
    standardNotes: false,
    extraNotes: [
      "No two boxes are alike. Each one is shaped by the cedar log it came from, so the height and width vary, and the grain and color are all one of a kind.",
      "You can't pick a specific box. Each order is a surprise, and we'll choose a beautiful one and send it to you.",
      "These make great gifts.",
      SHIP_NOTE
    ],
    cover: "assets/collections-hero/hero-cedar-boxes.jpg",
    status: "live",
    items: [
      {
        files: ["cedar-boxes-display1.jpg", "cedar-boxes-display2.jpg"],
        name: "Cedar Keepsake Box", price: 25, shipping: "Plus $8 flat-rate shipping (contiguous US only)",
        blurb: "Each keepsake box has a little drawer with a wooden pull and measures approximately 3\" deep, 3\" tall and 3\" wide. Because every cedar log is different, the exact size and shape vary slightly, and you'll receive the box we choose for you. Just as no two trees are alike, there will never be another box like yours anywhere in the world. It's a truly unique keepsake, hard to find in a world of mass production.",
        buyLink: "https://buy.stripe.com/bJe8wI8Id7foa4S1Bcbwk0Z"
      }
    ]
  },
  {
    id: "western",
    henry: { type: "video", src: "assets/henry/henry-stick-horse.webm", alt: "Sheriff Henry riding his stick horse", say: "Howdy, pardner!", fade: "bottom" },
    name: "The Western Collection",
    tagline: "Saloons, sheriffs and general stores, whittled down to birdhouse scale.",
    dimensions: "10.5\" tall x 10\" deep x 5.5\" wide",
    handPainted: false,
    extraNotes: [
      "Porch posts, bench seats and hitching posts are made from natural juniper and cedar branches — each branch is different, so yours will vary slightly from the photo."
    ],
    cover: "assets/collections-hero/hero-western.jpg",
    status: "live",
    items: [
      { files: ["western-generalstore2-front.jpg", "western-generalstore2-front2.jpg", "western-generalstore2-side.jpg"], name: "General Store", price: 60, shipping: "Plus $15 flat-rate shipping (contiguous US only)", buyLink: "https://buy.stripe.com/bJefZa8Id7fo6SGbbMbwk1i" },
      { files: ["western-saloon2-front.jpg", "western-saloon2-front2.jpg", "western-saloon2-side.jpg"], name: "The Saloon", price: 60, shipping: "Plus $15 flat-rate shipping (contiguous US only)", buyLink: "https://buy.stripe.com/28EaEQ1fL43ca4S2Fgbwk1h" },
      { files: ["western-sheriff-front.jpg", "western-sheriff-front2.jpg", "western-sheriff-side.jpg"], name: "Sheriff", price: 60, shipping: "Plus $15 flat-rate shipping (contiguous US only)", buyLink: "https://buy.stripe.com/7sYcMYcYtbvEfpc2Fgbwk0G" },
      { files: ["western-jail-front.jpg", "western-jail-front2.jpg", "western-jail-side.jpg"], name: "Jail", price: 60, shipping: "Plus $15 flat-rate shipping (contiguous US only)", buyLink: "https://buy.stripe.com/5kQ28k5w19nwcd07ZAbwk0H" },
      { files: ["western-hotel-front.jpg"], name: "Hotel", price: 60, shipping: "Plus $15 flat-rate shipping (contiguous US only)", buyLink: "https://buy.stripe.com/bJe9AM4rXeHQ4KydjUbwk0I" }
    ]
  },
  {
    id: "spanish-mission",
    henry: { type: "video", src: "assets/henry/henry-zorro-heart.webm", alt: "Zorro Henry drawing a heart with his sword", say: "Olé!", fade: "bottom" },
    name: "Spanish Mission",
    tagline: "Bell towers, cross spires and arched windows, modeled after the old Spanish missions of the Southwest.",
    dimensions: "12.25\" tall x 10\" deep x 6.75\" wide",
    extraNotes: [
      "Made with real cedar, not substandard particle board."
    ],
    video: {
      youtubeId: "rzEfE3Qv92g",
      title: "Watch a Spanish Mission Get Built",
      caption: "From raw cedar to finished birdhouse — see the whole build, start to finish."
    },
    cover: "assets/collections-hero/hero-spanish-mission.jpg",
    status: "live",
    items: [
      { files: ["mission-tealblue-front1.jpg", "mission-tealblue-front2.jpg", "mission-tealblue-back.jpg", "mission-tealblue-n-f.jpg", "mission-tealblue-n-3q.jpg", "mission-tealblue-n-3q2.jpg", "mission-tealblue-n-3q3.jpg", "mission-tealblue-n-b.jpg", "mission-tealblue-n-o.jpg", "mission-tealblue-n-o2.jpg", "mission-tealblue-n-size.jpg", "mission-tealblue-n-bottom.jpg"], video360: "mission-tealblue-n-360", name: "Spanish Mission, Teal & Blue", price: 60, shipping: "Plus $15 flat-rate shipping (contiguous US only)", buyLink: "https://buy.stripe.com/28EbIU6A543cel8gw6bwk0B" },
      { files: ["mission-terracottaochre-n-3q.jpg", "mission-terracottaochre-n-f.jpg", "mission-terracottaochre-n-s.jpg", "mission-terracottaochre-n-b.jpg", "mission-terracottaochre-n-bottom.jpg", "mission-terracottaochre-front1.jpg", "mission-terracottaochre-front2.jpg", "mission-terracottaochre-back.jpg"], name: "Spanish Mission, Terra Cotta & Ochre", price: 60, shipping: "Plus $15 flat-rate shipping (contiguous US only)", buyLink: "https://buy.stripe.com/cNiaEQ2jP57g7WK2Fgbwk0C" },
      { files: ["mission-redblue-front1.jpg", "mission-redblue-front2.jpg", "mission-redblue-n-f.jpg", "mission-redblue-n-3q.jpg", "mission-redblue-n-3q2.jpg", "mission-redblue-n-3q3.jpg", "mission-redblue-n-s.jpg", "mission-redblue-n-b.jpg", "mission-redblue-n-o.jpg", "mission-redblue-n-o2.jpg", "mission-redblue-n-size.jpg", "mission-redblue-n-bottom.jpg"], video360: "mission-redblue-n-360", name: "Spanish Mission, Red & Blue", price: 60, shipping: "Plus $15 flat-rate shipping (contiguous US only)", buyLink: "https://buy.stripe.com/aFa6oA1fLbvEa4S3Jkbwk0D" },
      { files: ["mission-ochreteal-front1.jpg", "mission-ochreteal-back.jpg", "mission-ochreteal-n-f.jpg", "mission-ochreteal-n-3q.jpg", "mission-ochreteal-n-3q2.jpg", "mission-ochreteal-n-3q3.jpg", "mission-ochreteal-n-3q4.jpg", "mission-ochreteal-n-b.jpg", "mission-ochreteal-n-o.jpg", "mission-ochreteal-n-o2.jpg", "mission-ochreteal-n-size.jpg", "mission-ochreteal-n-bottom.jpg"], video360: "mission-ochreteal-n-360", name: "Spanish Mission, Ochre & Teal", price: 60, shipping: "Plus $15 flat-rate shipping (contiguous US only)", buyLink: "https://buy.stripe.com/6oUcMY4rXbvEcd0fs2bwk0E" },
      { files: ["mission-ochreterracotta-front1.jpg", "mission-ochreterracotta-back.jpg", "mission-ochreterracotta-n-f.jpg", "mission-ochreterracotta-n-3q.jpg", "mission-ochreterracotta-n-3q2.jpg", "mission-ochreterracotta-n-s.jpg", "mission-ochreterracotta-n-b.jpg", "mission-ochreterracotta-n-o.jpg", "mission-ochreterracotta-n-o2.jpg", "mission-ochreterracotta-n-size.jpg", "mission-ochreterracotta-n-cupot.jpg", "mission-ochreterracotta-n-bottom.jpg"], video360: "mission-ochreterracotta-n-360", name: "Spanish Mission, Ochre & Terra Cotta", price: 60, shipping: "Plus $15 flat-rate shipping (contiguous US only)", buyLink: "https://buy.stripe.com/eVqfZa8Id7foa4Sfs2bwk0F" }
    ]
  },
  {
    id: "whimsical",
    henry: { type: "video", src: "assets/henry/henry-paint-rainbow.webm", alt: "Henry the painter painting a birdhouse in rainbow colors", say: "Color me happy!", fade: "bottom" },
    name: "Whimsical",
    tagline: "A little fantasy for the flower bed, curved and painted by hand.",
    dimensions: "10.5\" tall x 9\" deep x 5.5\" wide",
    extraNotes: [
      "You may not live in a fairytale house but your birds can!"
    ],
    cover: "assets/collections-hero/hero-whimsical.jpg",
    video: {
      youtubeId: "ADvxWVesYXI",
      title: "The Tiny Details Nobody Notices",
      caption: "Window trim and tiny flower planters for a Whimsical birdhouse, a small part of the build but a lot of steps."
    },
    status: "live",
    items: [
      { files: ["wh-mlg-1.jpg", "wh-mlg-2.jpg", "wh-mlg-3.jpg", "wh-mlg-4.jpg", "wh-mlg-n-f.jpg", "wh-mlg-n-3q.jpg", "wh-mlg-n-3q2.jpg", "wh-mlg-n-s.jpg", "wh-mlg-n-b.jpg", "wh-mlg-n-o.jpg", "wh-mlg-n-o2.jpg", "wh-mlg-n-o3.jpg", "wh-mlg-n-o4.jpg", "wh-mlg-n-size.jpg", "wh-mlg-n-bottom.jpg"], video360: "wh-mlg-n-360", name: "Whimsical Cottage, Magenta & Lime Green", price: 60, shipping: "Plus $15 flat-rate shipping (contiguous US only)", buyLink: "https://buy.stripe.com/eVq7sEe2x43c5OC5Rsbwk0U" },
      { files: ["wh-pt-1.jpg", "wh-pt-2.jpg", "wh-pt-3.jpg", "wh-pt-4.jpg", "wh-pt-n-f.jpg", "wh-pt-n-3q.jpg", "wh-pt-n-3q2.jpg", "wh-pt-n-s.jpg", "wh-pt-n-b.jpg", "wh-pt-n-o.jpg", "wh-pt-n-o2.jpg", "wh-pt-n-o3.jpg", "wh-pt-n-o4.jpg", "wh-pt-n-size.jpg", "wh-pt-n-bottm.jpg"], video360: "wh-pt-n-360", name: "Whimsical Cottage, Purple & Teal", price: 60, shipping: "Plus $15 flat-rate shipping (contiguous US only)", buyLink: "https://buy.stripe.com/8x2bIUf6B43c2Cq6Vwbwk0V" },
      { files: ["wh-bt-1.jpg", "wh-bt-2.jpg", "wh-bt-3.jpg", "wh-bt-4.jpg", "wh-bt-n-f.jpg", "wh-bt-n-3q.jpg", "wh-bt-n-s.jpg", "wh-bt-n-s2.jpg", "wh-bt-n-b.jpg", "wh-bt-n-o.jpg", "wh-bt-n-o2.jpg", "wh-bt-n-o3.jpg", "wh-bt-n-size.jpg", "wh-bt-n-bottom.jpg"], video360: "wh-bt-n-360", name: "Whimsical Cottage, Blue & Teal", price: 60, shipping: "Plus $15 flat-rate shipping (contiguous US only)", buyLink: "https://buy.stripe.com/7sY5kw7E9gPY7WKdjUbwk0W" },
      { files: ["wh-rb-1.jpg", "wh-rb-2.jpg", "wh-rb-3.jpg", "wh-rb-4.jpg", "wh-rb-n-f.jpg", "wh-rb-n-3q.jpg", "wh-rb-n-3q2.jpg", "wh-rb-n-s.jpg", "wh-rb-n-b.jpg", "wh-rb-n-o.jpg", "wh-rb-n-o2.jpg", "wh-rb-n-bottom.jpg"], video360: "wh-rb-n-360", name: "Whimsical Cottage, Blue & Red", price: 60, shipping: "Plus $15 flat-rate shipping (contiguous US only)", buyLink: "https://buy.stripe.com/8x2dR2e2x43c1ymgw6bwk17" },
      { files: ["wh-bn-1.jpg", "wh-bn-2.jpg", "wh-bn-3.jpg", "wh-bn-4.jpg", "wh-bn-n-f.jpg", "wh-bn-n-3q.jpg", "wh-bn-n-3q2.jpg", "wh-bn-n-s.jpg", "wh-bn-n-b.jpg", "wh-bn-n-o.jpg", "wh-bn-n-o2.jpg", "wh-bn-n-o3.jpg", "wh-bn-n-o4.jpg", "wh-bn-n-size.jpg", "wh-bn-n-bottom.jpg"], video360: "wh-bn-n-360", name: "Whimsical Cottage, Blue & Natural", price: 60, shipping: "Plus $15 flat-rate shipping (contiguous US only)", buyLink: "https://buy.stripe.com/4gM9AM9MharA7WK2Fgbwk19" },
      { files: ["photo-coming-soon.jpg"], name: "Whimsical Cottage, Burgundy & Natural", price: 60, shipping: "Plus $15 flat-rate shipping (contiguous US only)", comingSoon: true }
    ]
  },
  {
    id: "pueblo",
    henry: { type: "video", src: "assets/henry/henry-drifter-donkey.webm", alt: "Drifter Henry coaxing his stubborn donkey with a carrot", say: "Come on, amigo!", fade: "bottom" },
    name: "Pueblo Birdhouses",
    tagline: "Stepped walls, hand-set viga beams and a rooftop ladder, inspired by the adobe homes of the Southwest.",
    dimensions: "10.5\" tall x 9\" deep x 5.5\" wide",
    didYouKnow: "Before front doors, many pueblo homes were entered from the roof by ladder. That\u2019s why every Pueblo has one.",
    cover: "assets/collections-hero/hero-pueblo.jpg",
    status: "live",
    items: [
      {
        files: ["pueblo-blue-front.jpg", "pueblo-blue-3q.jpg", "pueblo-blue-side.jpg", "pueblo-blue-back.jpg", "pueblo-blue-outdoor1.jpg", "pueblo-blue-outdoor2.jpg", "pueblo-blue-scale.jpg", "pueblo-blue-bottom.jpg"],
        video360: "pueblo-blue-360",
        name: "Pueblo, Cobalt Blue Door", price: 60, shipping: "Plus $15 flat-rate shipping (contiguous US only)",
        blurb: "A handmade Pueblo birdhouse with a cobalt blue arched door, built from cedar and finished to look like adobe, with hand-set viga beams, a rustic ladder, a tiny barrel and a real clay flower pot on the porch.",
        buyLink: "https://buy.stripe.com/cNieV60bH2Z86SG93Ebwk1a"
      },
      {
        files: ["pueblo-red-front.jpg", "pueblo-red-3q.jpg", "pueblo-red-side.jpg", "pueblo-red-back.jpg", "pueblo-red-outdoor1.jpg", "pueblo-red-outdoor2.jpg", "pueblo-red-scale.jpg"],
        video360: "pueblo-red-360",
        name: "Pueblo, Red Door", price: 60, shipping: "Plus $15 flat-rate shipping (contiguous US only)",
        blurb: "A handmade Pueblo birdhouse with a red arched door, built from cedar and finished to look like adobe, with hand-set viga beams, a rustic ladder, a tiny barrel and a real clay flower pot on the porch.",
        buyLink: "https://buy.stripe.com/eVqfZa7E9gPYel86Vwbwk1b"
      },
      {
        files: ["pueblo-yellow-front.jpg", "pueblo-yellow-3q.jpg", "pueblo-yellow-side.jpg", "pueblo-yellow-back.jpg", "pueblo-yellow-outdoor1.jpg", "pueblo-yellow-outdoor2.jpg", "pueblo-yellow-scale.jpg", "pueblo-yellow-bottom.jpg"],
        video360: "pueblo-yellow-360",
        name: "Pueblo, Yellow Door", price: 60, shipping: "Plus $15 flat-rate shipping (contiguous US only)",
        blurb: "A handmade Pueblo birdhouse with a yellow arched door, built from cedar and finished to look like adobe, with hand-set viga beams, a rustic ladder, a tiny barrel and a real clay flower pot on the porch.",
        buyLink: "https://buy.stripe.com/9B65kwf6B57g7WK6Vwbwk1c"
      },
      {
        files: ["pueblo-teal-3q2.jpg", "pueblo-teal-3q.jpg", "pueblo-teal-side.jpg", "pueblo-teal-back.jpg", "pueblo-teal-outdoor1.jpg", "pueblo-teal-outdoor2.jpg", "pueblo-teal-scale.jpg"],
        video360: "pueblo-teal-360",
        name: "Pueblo, Teal Door", price: 60, shipping: "Plus $15 flat-rate shipping (contiguous US only)",
        blurb: "A handmade Pueblo birdhouse with a teal arched door, built from cedar and finished to look like adobe, with hand-set viga beams, a rustic ladder, a tiny barrel and a real clay flower pot on the porch.",
        buyLink: "https://buy.stripe.com/aFaeV66A52Z83Gu7ZAbwk1d"
      }
    ]
  },
  {
    id: "bird-feeders",
    henry: { type: "video", src: "assets/henry/henry-sneak-peek.webm", alt: "Henry tiptoeing up to a hanging birdhouse", say: "Room for one more?", fade: "bottom" },
    name: "Bird Feeders",
    tagline: "Hanging tray feeders topped with a hand-painted Whimsical birdhouse, in four color combinations.",
    dimensions: "11.25\" tall x 11\" deep x 12\" wide",
    video: {
      youtubeId: "cEPc1EXvzBk",
      title: "Birds at our tray feeder",
      caption: "Blue Jays, towhees and more, filmed at a hand-built tray feeder in the same style, in the Northern Arizona high desert."
    },
    cover: "assets/collections-hero/hero-bird-feeders.jpg",
    status: "live",
    items: [
      { files: ["feeder-whimsical-mt1.jpg", "feeder-whimsical-mt2.jpg", "feeder-whimsical-mt-n-o.jpg", "feeder-whimsical-mt-n-o2.jpg"], blurb: "A hanging tray feeder topped with a hand-painted Whimsical birdhouse. Watch the birds eat at a feeder in this same style, just in different colors: <a href=\"https://www.youtube.com/watch?v=cEPc1EXvzBk\" target=\"_blank\" rel=\"noopener\">see the video</a>.", name: "Whimsical Tray Feeder, Magenta & Teal", price: 65, shipping: "Plus $17 flat-rate shipping (contiguous US only)", buyLink: "https://buy.stripe.com/fZu7sE9MhgPYel8fs2bwk0R" },
      { files: ["feeder-whimsical-bt1.jpg", "feeder-whimsical-bt2.jpg", "feeder-whimsical-bt-n-o.jpg", "feeder-whimsical-bt-n-o2.jpg"], blurb: "A hanging tray feeder topped with a hand-painted Whimsical birdhouse. Watch the birds eat at a feeder in this same style, just in different colors: <a href=\"https://www.youtube.com/watch?v=cEPc1EXvzBk\" target=\"_blank\" rel=\"noopener\">see the video</a>.", name: "Whimsical Tray Feeder, Blue & Teal", price: 65, shipping: "Plus $17 flat-rate shipping (contiguous US only)", buyLink: "https://buy.stripe.com/dRm8wIbUp0R07WKbbMbwk0Q" },
      { files: ["feeder-whimsical-bn1.jpg", "feeder-whimsical-bn2.jpg", "feeder-whimsical-bn-n-o.jpg", "feeder-whimsical-bn-n-o2.jpg"], blurb: "A hanging tray feeder topped with a hand-painted Whimsical birdhouse. Watch the birds eat at a feeder in this same style, just in different colors: <a href=\"https://www.youtube.com/watch?v=cEPc1EXvzBk\" target=\"_blank\" rel=\"noopener\">see the video</a>.", name: "Whimsical Tray Feeder, Blue & Natural", price: 65, shipping: "Plus $17 flat-rate shipping (contiguous US only)", buyLink: "https://buy.stripe.com/28E14gbUp57g7WK6Vwbwk0S" },
      { files: ["feeder-whimsical-brn1.jpg", "feeder-whimsical-brn2.jpg", "feeder-whimsical-brn-n-o.jpg", "feeder-whimsical-brn-n-o2.jpg"], blurb: "A hanging tray feeder topped with a hand-painted Whimsical birdhouse. Watch the birds eat at a feeder in this same style, just in different colors: <a href=\"https://www.youtube.com/watch?v=cEPc1EXvzBk\" target=\"_blank\" rel=\"noopener\">see the video</a>.", name: "Whimsical Tray Feeder, Burgundy & Natural", price: 65, shipping: "Plus $17 flat-rate shipping (contiguous US only)", buyLink: "https://buy.stripe.com/7sY9AMcYt57ga4Sgw6bwk0T" }
    ]
  },
  {
    id: "garden-carry-alls",
    henry: { type: "video", src: "assets/henry/henry-joy-jump.webm", alt: "Henry hopping with joy", say: "Let\u2019s go garden!", fade: "bottom" },
    name: "Garden Carry-Alls",
    tagline: "Handled totes for hauling tools, cut flowers and garden finds, finished with a real license plate.",
    dimensions: "12\" tall x 12.5\" deep x 5.5\" wide",
    cover: "assets/collections-hero/hero-garden-carry-alls.jpg",
    status: "live",
    items: [
      {
        files: ["carryalls-dustpans-group.jpg", "ai-purple.jpg", "ai-teal.jpg", "ai-red.jpg", "ai-yellow.jpg"],
        name: "Garden Carry-All", price: 30, shipping: "Plus $17 flat-rate shipping (contiguous US only)",
        blurb: "A sturdy hand-painted tote with a rustic branch handle and a real Arizona license plate on the front. Perfect for tools, cut flowers and garden finds, and a great gift for the gardener in your life.",
        optionLabel: "Choose your color",
        options: [
          { label: "Purple", buyLink: "https://buy.stripe.com/dRmdR2bUp8js7WK7ZAbwk0w" },
          { label: "Teal", buyLink: "https://buy.stripe.com/aFa7sE3nT8jsa4S5Rsbwk0x" },
          { label: "Red", buyLink: "https://buy.stripe.com/00waEQaQlczI4Ky93Ebwk1g" },
          { label: "Yellow", buyLink: "https://buy.stripe.com/eVqfZa5w1dDM2Cq1Bcbwk0z" },
          { label: "Blue", buyLink: "https://buy.stripe.com/cNiaEQ1fL9nw4Ky2Fgbwk0P" }
        ]
      },
      {
        files: ["carryalls-dustpans-group.jpg"],
        name: "Arizona License Plate Dust Pan", price: 15, shipping: "Plus $8 flat-rate shipping (contiguous US only)",
        blurb: "A hand-painted dust pan made with a real Arizona license plate. It's handy in the shop, the garage or the garden, and makes a great gift.",
        optionLabel: "Choose your color",
        options: [
          { label: "Purple", buyLink: "https://buy.stripe.com/28E9AM3nT7fo5OC93Ebwk0K" },
          { label: "Teal", buyLink: "https://buy.stripe.com/00w00c3nTarA90OcfQbwk0L" },
          { label: "Red", buyLink: "https://buy.stripe.com/aFa7sEaQl6bkcd04Nobwk0N" },
          { label: "Yellow", buyLink: "https://buy.stripe.com/3cI9AM0bH8jsa4SbbMbwk0M" },
          { label: "Blue", buyLink: "https://buy.stripe.com/9B64gs0bH43c0uicfQbwk0O" }
        ]
      }
    ]
  },
  {
    id: "birdhouse-kit",
    henry: { type: "video", src: "assets/henry/henry-hardhat.webm", alt: "Henry in a hard hat", say: "Let\u2019s build one!" , fade: "bottom" },
    name: "The Birdhouse Kit",
    tagline: "Paint it. Build it. Make it yours. A creative project for everyone, ages 10 to 110.",
    standardNotes: false,
    extraNotes: [
      "What's in the box: a solid cedar birdhouse kit, all the hardware you need, a 12-color paint set, 2 paint brushes, and a step-by-step assembly video.",
      "Ordering more than one item? Email us and we'll send you a combined shipping quote.",
      SHIP_NOTE
    ],
    video: {
      youtubeId: "4BCoJHyGFF4",
      title: "Birdhouse Kit Assembly Instructions",
      caption: "Follow along, step by step. Scan the QR code in the box to watch it any time."
    },
    cover: "assets/collections-hero/hero-birdhouse-kit.jpg",
    status: "live",
    items: [
      { files: ["kit-photo.jpg"], name: "Birdhouse Kit", price: 20, shipping: "Plus $15 flat-rate shipping per kit (contiguous US only)", buyLink: "https://buy.stripe.com/9B6aEQ0bH9nw6SG4Nobwk0J" }
    ]
  }
];

/* ==========================================================================
   STOCK: the ONE place to update counts after each show.
   Keys are the exact item names above. Set a number, or for color options
   an object of { color: number }.  0 = "Sold out", 1-3 = "Only N left".
   Also update the "Limit the number of payments" on the matching Stripe
   Payment Link (see Director-Log 2026-12-07). Last count: Dec 7, 2026.
   ========================================================================== */
const STOCK = {
  "General Store": 1, "The Saloon": 2, "Sheriff": 4, "Jail": 2, "Hotel": 0,
  "Spanish Mission, Teal & Blue": 1, "Spanish Mission, Terra Cotta & Ochre": 3, "Spanish Mission, Red & Blue": 0,
  "Spanish Mission, Ochre & Teal": 3, "Spanish Mission, Ochre & Terra Cotta": 3,
  "Whimsical Cottage, Magenta & Lime Green": 3, "Whimsical Cottage, Purple & Teal": 3, "Whimsical Cottage, Blue & Teal": 0,
  "Whimsical Cottage, Blue & Red": 4, "Whimsical Cottage, Blue & Natural": 5,
  "Pueblo, Cobalt Blue Door": 3, "Pueblo, Red Door": 2, "Pueblo, Yellow Door": 2, "Pueblo, Teal Door": 2,
  "Whimsical Tray Feeder, Magenta & Teal": 0, "Whimsical Tray Feeder, Blue & Teal": 1,
  "Whimsical Tray Feeder, Blue & Natural": 0, "Whimsical Tray Feeder, Burgundy & Natural": 1,
  "Garden Carry-All": { "Purple": 0, "Teal": 0, "Red": 1, "Yellow": 0, "Blue": 0 },
  "Arizona License Plate Dust Pan": { "Purple": 5, "Teal": 4, "Red": 4, "Yellow": 0, "Blue": 2 },
  "Cedar Keepsake Box": 11,
  "Birdhouse Kit": 10
};
const SOLD_OUT_NOTE = "More coming in spring";
COLLECTIONS.forEach(function(c){
  c.items.forEach(function(it){
    if(!(it.name in STOCK)){ if(it.buyLink && typeof console !== "undefined") console.warn("No STOCK entry for " + it.name); return; }
    const st = STOCK[it.name];
    if(typeof st === "object"){
      it.options.forEach(function(o){ o.stock = st[o.label]; o.soldOut = !(st[o.label] > 0); });
      it.soldOut = it.options.every(function(o){ return o.soldOut; });
    } else {
      it.stock = st; it.soldOut = !(st > 0);
    }
  });
});

const CONTACT_EMAIL = "nurtureyourjoy2026@gmail.com";

/* ==========================================================================
   MERCH — Printify Pop-Up Store items
   --------------------------------------------------------------------------
   Photos are hosted by Printify, so "image" is a full URL rather than a
   local file. "url" is the product's page on the Printify store — that's
   where the actual checkout happens, so clicking "Shop Now" leaves the site.
   ========================================================================== */
const MERCH_ITEMS = [
  {
    name: "\"Nurture Your Joy\" Graphic T-Shirt",
    price: 26.99,
    image: "https://images-api.printify.com/mockup/6aafde113dffc550ef05c094/101820/98445/nurture-your-joy-graphic-t-shirt.jpg",
    url: "https://nurture-your-joy.printify.me/product/32182303"
  },
  {
    name: "Quail 'Nurture Your Joy' Graphic Hoodie",
    price: 37.99,
    image: "https://images-api.printify.com/mockup/6a918898d86146cef500f2ac/42229/98424/quail-nurture-your-joy-graphic-hoodie.jpg",
    url: "https://nurture-your-joy.printify.me/product/31393159"
  },
  {
    name: "White Classic Dad Cap, Embroidered Bird Accent",
    price: 35.60,
    image: "https://images-api.printify.com/mockup/6a918484fdca556d3103c8f2/105379/102307/white-classic-dad-cap-with-minimal-embroidered-bird-accent-casual-baseball-hat.jpg",
    url: "https://nurture-your-joy.printify.me/product/31392897"
  },
  {
    name: "T-Shirt",
    price: 26.77,
    image: "https://images-api.printify.com/mockup/6a918551fdca556d3103c9bf/78963/98445/t-shirt.jpg",
    url: "https://nurture-your-joy.printify.me/product/31392970"
  },
  {
    name: "Nurture Your Joy Quail T-Shirt",
    price: 23.00,
    image: "https://images-api.printify.com/mockup/6a91823a7366aa756f0e4877/78883/98445/nurture-your-joy-quail-t-shirt.jpg",
    url: "https://nurture-your-joy.printify.me/product/31392814"
  },
  {
    name: "Nurture Your Joy T-Shirt — Quail Graphic Comfort Tee",
    price: 23.06,
    image: "https://images-api.printify.com/mockup/6a917e617366aa756f0e4519/102354/98445/nurture-your-joy-t-shirt-quail-graphic-comfort-tee.jpg",
    url: "https://nurture-your-joy.printify.me/product/31392722"
  }
];
