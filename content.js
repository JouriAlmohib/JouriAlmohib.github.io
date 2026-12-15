/* ==========================================================================
   CONTENT FILE: this is the ONLY file you need to edit to change the site.
   --------------------------------------------------------------------------
   Rules that keep it working:
   • Change only the text between the "quotes".
   • If your text contains a double quote ("), write it as \" instead.
   • Keep the commas at the end of lines exactly as they are.
   • Image paths point into the "images" folder. To swap a picture, either
     upload a new file with the SAME name, or upload it with a new name and
     change the path here.
   • Anything marked PLACEHOLDER is temporary and should be replaced.
   ========================================================================== */

window.SITE = {

  /* Text shown in the browser tab */
  pageTitle: "Jouri Almohib · Portfolio",

  /* The small "← home" link at the bottom of About, Portfolio, Contact and project pages */
  backToHome: { image: "images/title-home.png", alt: "home" },

  /* The cursive name that sits between Home and About */
  signature: {
    image: "images/signature-hq.webp",
    alt: "Jouri Almohib"
  },

  /* ---------------------------------------------------------------- HOME */
  home: {
    photo: "images/home-portrait.jpg",
    photoAlt: "Black and white portrait of Jouri by a window",
    // Placed exactly as in the design. If you swap it, use a photo with the
    // same framing (2000 x 1333) so it still lines up with the panels.

    // Side panels (transparent images). The pink flowers are laid over the
    // right panel and only show on the crimson; the crimson lily sits on the left.
    panelLeft: "images/home-panel-left.webp",
    panelLeftAccent: "images/home-lily-crimson.webp",
    panelRight: "images/home-panel-right.webp",
    panelRightOverlay: "images/home-floral-pink.webp",

    // The handwritten titles in the upper left. "href" is where each one goes:
    // "#about" scrolls this page; portfolio.html and contact.html open those pages.
    links: [
      { label: "about",     image: "images/title-about.png",     href: "#about" },
      { label: "portfolio", image: "images/title-portfolio.webp", href: "portfolio.html" },
      { label: "contact",   image: "images/title-contact.webp",  href: "contact.html" }
    ]
  },

  /* --------------------------------------------------------------- ABOUT */
  about: {
    titleImage: "images/frame-about.webp",
    titleAlt: "About",

    // One entry per paragraph. Add or remove paragraphs freely.
    paragraphs: [
      "For me, creativity is about curiosity, exploration, and seeing things from different perspectives. I find inspiration in my cultural background and the different perspectives it brings to my creative work.",
      "My work spans design, and creative direction. From developing my own fashion brand to exploring new concepts through visual storytelling and research, I like challenging familiar ideas and translating inspiration into something tangible.",
      "This portfolio brings together my work, interests, and ongoing creative exploration."
    ],

    resume: {
      // Your résumé. To update it, upload a new PDF named exactly resume.pdf into "files".
      file: "files/resume.pdf",
      folderImage: "images/folder-damask.webp",
      labelImage: "images/resume-script.png",
      label: "Résumé"
    },

    lilyImage: "images/lily.webp",
    // PLACEHOLDER: damask/lace texture cut from your screenshot.
    textureImage: "images/about-texture-PLACEHOLDER.png",
    floral: "images/floral-lily-red.webp"   // red brush flowers, bottom left (they continue at the top of Portfolio)
  },

  /* ----------------------------------------------------------- PORTFOLIO */
  work: {
    titleImage: "images/frame-portfolio.webp",
    titleAlt: "Portfolio",
    backgroundFloral: "images/floral-brush-red.webp",   // brush flowers, top left
    lilyFloral: "images/floral-lily-red.webp",          // continues the About flowers, top left
    vine: "images/work-vine.webp",                       // dark red vine, right side

    // Torn paper the photos are mounted on, and the tape on "tape" prints
    paperLandscape: "images/paper-torn-landscape.webp",
    paperPortrait: "images/paper-torn-portrait.webp",
    tape: "images/tape.webp",

    /* PROJECTS: to add a project, copy one { ... } block (including its
       braces and the comma after it), paste it below the last one, and
       change the text and images.

       photoStyle: "tape"  = landscape torn-paper print held with tape (wide photos)
                   "stack" = a pile of portrait torn-paper prints (tall photos)
       tilt:       extra rotation in degrees (0 = as designed; try -3 to 3)
       textAlign:  "left" or "justify"
       page:       optional project page (e.g. "athleta.html") opened when the
                   logo, text or photo is clicked; leave it out for none
       link:       optional web address; leave "" for none            */
    projects: [
      {
        name: "Athleta",
        logo: "images/logo-athleta.png",
        logoHeight: 60,          // logo height in pixels on a laptop-size screen
        photo: "images/work-athleta.jpg",
        photoAlt: "Model in a dark top with an embellished vest",
        photoStyle: "tape",
        tilt: 0,
        textAlign: "left",
        page: "athleta.html",    // clicking the logo, text or photo opens this page
        description: "A creative campaign concept exploring how Athleta could connect with Arab women and establish a stronger presence in the Middle Eastern activewear market. The project focused on translating the brand's identity into a culturally relevant campaign without losing its core positioning.",
        link: ""
      },
      {
        name: "JAL",
        logo: "images/logo-jal.png",
        logoHeight: 118,
        photo: "images/work-jal.webp",
        page: "jal.html",    // clicking the logo, text or photo opens this page
        photoAlt: "Model in a black abaya with white embroidered sleeves",
        photoStyle: "stack",
        tilt: 0,
        textAlign: "justify",
        description: "JAL is an independent Abaya brand I founded and developed, translating my interest in fashion, design, and cultural expression into a brand of my own. I managed it from initial concept to execution, overseeing its visual identity, collection development, and creative direction.",
        link: ""
      }
    ]
  },

  /* ------------------------------------------------- ATHLETA PROJECT PAGE */
  // Everything on athleta.html. Paragraph lists can have any number of entries.
  athleta: {
    background: "images/athleta/wallpaper.jpg",
    scarfImage: "images/athleta/coin-scarf.webp",

    title: "Athleta",
    intro: [
      "Inspired by the bold, playful femininity of early-2000s Arab pop culture and iconic music videos, the campaign reinterprets nostalgic Middle Eastern aesthetics through Athleta’s contemporary activewear.",
      "It brings a more expressive, culturally relevant dimension to Athleta’s versatility proposition and existing positioning, “My World. My Rules.”"
    ],
    heroPhoto: "images/athleta/hero.jpg",
    heroAlt: "Model seated on a wooden chair in a navy Athleta top and printed leggings",

    moodboard: [
      { image: "images/athleta/mood-1.webp", alt: "Early-2000s Arab pop mood-board image: sporty look with a cap and striped track pants" },
      { image: "images/athleta/mood-2.webp", alt: "Early-2000s Arab pop mood-board image: warm-toned portrait behind a chair" },
      { image: "images/athleta/mood-3.webp", alt: "Early-2000s Arab pop mood-board image: portrait in black against blue" }
    ],
    paletteTitle: "Color palette",
    palette: ["#4B3126", "#172A4A", "#191919", "#B18B47"],   // brown, navy, black, gold
    paletteText: [
      "A warmer, darker visual palette to introduce a sense of richness, nostalgia, and understated glamour."
    ],

    stylingTitle: "Styling & wardrobe",
    stylingText: [
      "Incorporating a coin scarf as a distinctive styling element:",
      "A Middle Eastern accessory associated with movement, femininity, and self-expression, the scarf adds character and individuality to the outfit.",
      "The contrast between Athleta’s minimal, performance-led activewear and an expressive accessory creates an unexpected styling combination, reinforcing the campaign’s message of individuality, cultural diversity, and the versatility of the brand."
    ],

    bodyTitle: "Body Language & Poses",
    bodyPhoto: "images/athleta/body-language.jpg",
    bodyAlt: "Model leaning on a chair draped with a coin scarf",
    bodyText: [
      "Her body language feels natural yet deliberate, reflecting a woman who is witty, articulate, expressive, and unapologetically comfortable in her own identity.",
      "Dark smoky eye makeup, nude lips, and dark eyebrows."
    ],
    backPhoto: "images/athleta/back-scarf.jpg",
    backAlt: "Model looking over her shoulder, wearing a gold coin scarf over a navy Athleta top",
    logoWhite: "images/athleta/logo-athleta-white.png",
    posesCaption: "Intentionally directed poses that reflect a strong, confident personality while capturing her softer, more playful side.",
    beautyTitle: "Beauty & character",
    beautyPhoto: "images/athleta/beauty.jpg",
    beautyAlt: "Model with eyes closed and one arm raised above her head",

    finalPhoto: "images/athleta/portrait-scarf.jpg",
    finalAlt: "Model wearing a coin scarf over her hair, chin resting on her hand",
    logoNavy: "images/athleta/logo-athleta-navy.png"
  },

/* ----------------------------------------------------- JAL PROJECT PAGE */
// Everything on jal.html. The pictures are in images/jal/.
jal: {
  logo: "images/logo-jal.png",
  background: "images/jal/palms-buildings.webp",       // top section, darkened
  collage: "images/jal/collage-historic-jeddah.webp",  // top right
  collageAlt: "Black abaya photographed in Historic Jeddah, framed by its old buildings",
  intro: [
    "Designed original Abayas through sketching and experimenting with different silhouettes, proportions, and details. Explored fabric selection, textures, and weights, learning how different materials influence the final design. Developed collections for different seasons and occasions, using each collection as an opportunity to explore my design skills, experiment with new ideas, and develop my own creative direction."
  ],

  fabricBackground: "images/jal/fabric-embroidery-bw.webp",  // middle section, left
  lightsBackground: "images/jal/light-trails.webp",          // middle section, right
  looks: [
    { image: "images/jal/look-navy-scarf.webp",  alt: "Beige crinkled abaya with a navy embroidered scarf" },
    { image: "images/jal/look-green-side.webp",  alt: "Grey abaya with olive satin panels, seen from the side" },
    { image: "images/jal/fabric-green.webp",     alt: "Close-up of the olive satin and grey fabric" },
    { image: "images/jal/look-green-front.webp", alt: "Grey abaya with olive satin panels, seen from the front" }
  ],

  wallLeft: "images/jal/look-brown.webp",
  wallLeftAlt: "Olive abaya with a brown scarf, moving in the wind",
  wallRight: "images/jal/look-navy-wall.webp",
  wallRightAlt: "Beige abaya with a navy embroidered scarf against a concrete wall",
  detailLace: "images/jal/detail-lace-sleeve.webp",
  detailLaceAlt: "Close-up of the sheer embroidered sleeve",
  detailNavy: "images/jal/detail-navy-embroidery.webp",
  detailNavyAlt: "Close-up of the gold embroidery on the navy scarf"
},

/* ------------------------------------------------------------- CONTACT */
  contact: {
    titleImage: "images/contact-title.webp",
    titleAlt: "contact",
    background: "images/paper-cream.webp",
    photo: "images/contact-photo.webp",
    photoAlt: "Black and white photo-booth portrait of Jouri",
    roseImage: "images/rose-cross-stitch.png",
    stampImage: "images/stamp-all-we-do-is-play.png",
    stampAlt: "All we do is play",

    instagramHandle: "@Jujuori",
    instagramUrl: "https://www.instagram.com/jujuori/",
    email: "Jalmohib@gmail.com",
    phone: "347-917-9408",
    location: "New York, NY"
  }
};
