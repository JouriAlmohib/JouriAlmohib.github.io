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

  /* The small "← home" link at the bottom of About, Work and Contact */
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
    // "#home" and "#about" scroll this page; work.html and contact.html open those pages.
    links: [
      { label: "home",    image: "images/title-home.png",    href: "#home" },
      { label: "about",   image: "images/title-about.png",   href: "#about" },
      { label: "work",    image: "images/title-work.webp",    href: "work.html" },
      { label: "contact", image: "images/title-contact.webp", href: "contact.html" }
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
      // PLACEHOLDER: replace files/resume.pdf with your real résumé (same name).
      file: "files/resume.pdf",
      folderImage: "images/folder-damask.webp",
      labelImage: "images/resume-script.png",
      label: "Résumé"
    },

    lilyImage: "images/lily.webp",
    // PLACEHOLDER: damask/lace texture cut from your screenshot.
    textureImage: "images/about-texture-PLACEHOLDER.png"
  },

  /* ---------------------------------------------------------------- WORK */
  work: {
    titleImage: "images/frame-work.webp",
    titleAlt: "Work",
    backgroundFloral: "images/floral-brush-red.webp",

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
        description: "A creative campaign concept exploring how Athleta could connect with Arab women and establish a stronger presence in the Middle Eastern activewear market. The project focused on translating the brand's identity into a culturally relevant campaign without losing its core positioning.",
        link: ""
      },
      {
        name: "JAL",
        logo: "images/logo-jal.png",
        logoHeight: 118,
        photo: "images/work-jal.webp",
        photoAlt: "Model in a black abaya with white embroidered sleeves",
        photoStyle: "stack",
        tilt: 0,
        textAlign: "justify",
        description: "JAL is an independent Abaya brand I founded and developed, translating my interest in fashion, design, and cultural expression into a brand of my own. I managed the it from initial concept to execution, overseeing its visual identity, collection development, and creative direction.",
        link: ""
      }
    ]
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
    phone: "347-917-9403",
    location: "New York, NY"
  }
};
