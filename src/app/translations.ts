export type Lang = "en" | "gr";

export const translations = {
  en: {
    nav: {
      home: "Home",
      villas: "Villas",
      architecture: "Architecture",
      experiences: "Experiences",
      wellness: "Wellness",
      dining: "Dining",
      gallery: "Gallery",
      contact: "Contact",
      bookNow: "Book Now",
      close: "Close",
    },
    night: {
      label: "After Dark",
      title: "When the Lights Come On",
      body: "As night falls over Limenaria, the pools begin to glow and the fire is lit in the garden lounge. The day slows down, and the sea is the only sound left.",
    },
    search: {
      label: "Search",
      placeholder: "What are you looking for?",
      suggestions: "Suggestions",
      results: "Results",
      empty: "No results found",
    },
    hero: {
      location: "Thassos, Greece",
      tagline: "Where Love Meets the Sea",
      discover: "Discover",
    },
    explore: {
      label: "The Wonders of Amare5",
      title: "Moments of Belonging",
      cta: "Discover more",
      villaTag: "Villa Thalassa",
      villaLocation: "Limenaria",
      cardVillas: {
        category: "Boutique Villas",
        title: "Explore the Villas",
        desc: "Five private residences by the sea, each with its own character, pool, and panoramic view of the Aegean.",
      },
      cardGallery: {
        category: "New & Noteworthy",
        title: "Moments of Amare",
        desc: "A visual journey through the architecture, landscapes, and quiet moments that define life at Amare5.",
      },
    },
    about: {
      label: "Welcome to",
      title: "A Seaside Sanctuary",
      p1: "A complex of five boutique residences, ideally oriented to embrace the stunning sea views, just a few steps from the beach. Set on the hillside of Limenaria, they blend seamlessly with the natural landscape.",
      p2: "Designed to minimize their visual impact, the residences — with their stone-built walls and earthy tones — create an unbroken connection with the environment. Each villa features a private pool, outdoor lounge with wooden pergolas, and panoramic views, offering an unparalleled experience of serenity and luxury.",
      cta: "Explore the Villas",
    },
    accommodation: {
      label: "5 Boutique Villas",
      title1: "The Definition of Luxury",
      title2: "by the Sea",
    },
    architecture: {
      label: "Design Philosophy",
      title1: "Where Architecture",
      title2: "Meets Nature",
      body: "With a refined palette of stone, natural plaster, and wood, Amare5 expresses a deep connection between architecture and nature, redefining life by the sea.",
      materialsLabel: "Materials",
      materials: ["Natural Stone", "Local Wood", "Earth Plaster", "Handmade Details"],
    },
    dining: {
      label: "Private Dining",
      title1: "Your Own",
      title2: "Private Chef",
      body: "Each villa is equipped with a fully open kitchen, crafted for the most intimate culinary experiences. Bring your own private chef and make it entirely yours — or let us arrange one for you. Bespoke dining under the stars, at your own pace.",
      option1: "Bring Your Chef",
      option2: "We Arrange Yours",
    },
    experiences: {
      label: "Live Your Story",
      title: "Experiences",
      items: [
        { title: "Beach & Sea", desc: "Crystal clear waters just steps away" },
        { title: "Private Pools", desc: "Each villa with its own infinity pool" },
        { title: "Nature Walks", desc: "Pine forests & coastal trails" },
        { title: "Local Cuisine", desc: "Thassos honey, olive oil & wine" },
      ],
      poolsCaption: "Private Pools & Sea Views",
      sunsetCaption: "Golden Hour at Limenaria",
    },
    gallery: {
      label: "Gallery",
      title: "Moments of Amare",
      slides: [
        "Five villas cascading toward the Aegean",
        "Beachfront cabanas and stone-built residences",
        "Sunken lounge with fire pit amid natural gardens",
        "Private infinity pools with panoramic sea views",
        "Al fresco dining under the wooden pergola",
      ],
    },
    footer: {
      stayInTouch: "Stay In Touch",
      emailPlaceholder: "Your email",
      subscribe: "Subscribe",
      locationLabel: "Location",
      locationLine1: "Limenaria, Thassos",
      locationLine2: "64002, Greece",
      contactLabel: "Contact",
      followUsLabel: "Follow Us",
      privacyPolicy: "Privacy Policy",
      cookiePolicy: "Cookie Policy",
      terms: "Terms & Conditions",
      copyright: "2026 © Amare5 Boutique Villas, Thassos. All rights reserved.",
    },
    pages: {
      villas: {
        heroTitle: "Our Villas",
        heroSubtitle: "Private Residences",
        heroCaption: "Limenaria, Thassos, Greece",
        intro:
          "Five meticulously designed boutique villas, each with its own character, private pool, and panoramic views. Choose your sanctuary.",
        intro2:
          "Each residence is a private world — stone walls, natural light, and a pool that dissolves into the horizon. From intimate hideaways to expansive retreats, every villa is designed to feel entirely your own.",
        bookVilla: "Book This Villa",
        viewAll: "All Villas",
        featuresLabel: "Features",
        exploreVilla: "Explore Villa",
        accommodationLabel: "Accommodation",
        viewAllAccommodation: "View all accommodation",
        roomsTitle: "Inside the Villa",
        photosLabel: "photos",
        rooms: {
          living: "Living Room", livingKitchen: "Living Room & Kitchen", kitchen: "Kitchen & Dining",
          bedroomOne: "Bedroom One", bedroomTwo: "Bedroom Two", bedroomThree: "Bedroom Three",
          guestBathroom: "Guest Bathroom", wc: "Guest WC", jacuzzi: "Jacuzzi", outdoors: "Pool & Outdoors",
        },
        facilitiesTitle: "Villa Facilities",
        specs: {
          bedrooms: "bedrooms", bathrooms: "bathrooms", guests: "guests", adults: "adults",
          sizeLabel: "Size", bedroomsLabel: "Bedrooms", bathroomsLabel: "Bathrooms", guestsLabel: "Sleeps",
          viewLabel: "View", seaView: "Sea view", unitsLabel: "Villas of this type",
        },
        villaTypes: {
          threeBed: {
            title: "Executive Villa",
            subtitle: "Three Bedrooms with Private Pool",
            desc: "The largest villa at Amare5 and the only one of its kind. Three bedrooms, a private pool, a jacuzzi and an outdoor fireplace, with the sea in view, for up to six adults.",
            facilities: [
              { title: "Outdoors", items: ["Private pool", "Jacuzzi", "Terrace", "Balcony", "Outdoor seating area", "Sunbeds", "Outdoor fireplace"] },
              { title: "Kitchen & Living", items: ["Private kitchen with kitchenware", "Refrigerator", "Wine refrigerator", "Dining table", "Living room", "4 flat-screen TVs"] },
              { title: "Comfort", items: ["Air conditioning", "Air purifiers", "Free WiFi", "Safe", "Clothes rack", "Free private parking", "Non-smoking villa"] },
            ],
          },
          twoBed: {
            title: "Superior Villa",
            subtitle: "Two Bedrooms with Private Pool",
            desc: "Two bedrooms, a private pool and a jacuzzi, with a terrace and balcony that look out to sea. There are four Superior Villas, each for up to five adults.",
            facilities: [
              { title: "Outdoors", items: ["Private pool", "Jacuzzi", "Terrace", "Balcony", "Outdoor seating area", "Sunbeds"] },
              { title: "Kitchen & Living", items: ["Private kitchen with kitchenware", "Refrigerator", "Wine refrigerator", "Dining table", "Living room", "3 flat-screen TVs"] },
              { title: "Comfort", items: ["Air conditioning", "Air purifiers", "Free WiFi", "Safe", "Clothes rack", "Free private parking", "Non-smoking villa"] },
            ],
          },
        },
        amenities: {
          label: "Amenities",
          title: "Every Detail, Considered",
          intro:
            "Each villa at Amare5 is appointed with amenities designed for effortless, uncompromising luxury — where every comfort is anticipated, and nothing is left to chance.",
          pool: {
            title: "Private Infinity Pool",
            desc: "A pool that dissolves into the horizon, exclusively yours, from sunrise to the last light of evening.",
          },
          jacuzzi: {
            title: "Outdoor Jacuzzi & Fire Lounge",
            desc: "A heated jacuzzi beneath the stars, beside a sunken fire pit built for slow, indulgent evenings.",
          },
          items: [
            { title: "Open-Air Lounge & Pergola", desc: "Shaded wooden pergolas framing panoramic sea views." },
            { title: "Fully Equipped Open Kitchen", desc: "Designed for private chefs and effortless entertaining." },
            { title: "King-Size Suites", desc: "Bedrooms dressed in fine linens, with sea or garden views." },
            { title: "Outdoor Rain Shower", desc: "An al fresco shower framed by natural stone and greenery." },
            { title: "Private Stargazing Deck", desc: "A secluded terrace for evenings under the Aegean sky." },
            { title: "Smart Climate & Entertainment", desc: "Air conditioning, high-speed WiFi, and smart TV throughout." },
          ],
        },
        gettingThere: {
          title: "Getting There",
          intro:
            "Thassos is reached by ferry from Keramoti or Kavala on the mainland, with Kavala's 'Alexander the Great' International Airport just a short drive and ferry crossing away.",
        },
        discoverTitle: "Discover More at Amare5",
        backHome: "Back to Home",
        directions: "Get directions",
      },
      architecture: {
        heroTitle: "Architecture",
        heroSubtitle: "Design Philosophy",
        intro:
          "At Amare5, architecture is an act of listening — to the landscape, to the light, to the rhythm of the sea.",
        sections: [
          {
            title: "Harmony with the Landscape",
            body: "Every element of Amare5's design was conceived to honour the natural beauty of Thassos. The villas cascade down the hillside like a natural extension of the terrain, their flat rooftops serving as elevated terraces that merge seamlessly with the sky. From the Aegean, they are almost invisible, absorbed into the hillside as if they had always been there.",
          },
          {
            title: "Materials & Craftsmanship",
            body: "Local stone harvested from the surrounding landscape, hand-applied earth plaster, and centuries-old woodworking techniques come together in a refined palette. Each surface tells a story of the island and its people — the warmth of the stone, the texture of the plaster, the grain of the wood. Every detail is considered, every finish is handmade.",
          },
          {
            title: "Indoor / Outdoor Living",
            body: "The boundary between interior and exterior dissolves at Amare5. Generous glass panels, pergola-shaded terraces, and seamlessly flowing levels blur the line between architecture and nature, making every room feel open to the world. The private pools are designed as extensions of the living space, not additions to it.",
          },
          {
            title: "Sustainability & Place",
            body: "Amare5 was built with a deep respect for Thassos and its ecosystem. Locally sourced materials, passive cooling design, and minimal site intervention ensure that the complex leaves the lightest possible footprint. The architecture does not compete with the landscape — it belongs to it.",
          },
        ],
        materialsTitle: "Materials",
        materials: [
          { name: "Natural Stone", desc: "Sourced from the surrounding Thassos hillside" },
          { name: "Earth Plaster", desc: "Hand-applied, natural pigment finish" },
          { name: "Local Timber", desc: "Pergolas, joinery and furnishings" },
          { name: "Thasian Marble", desc: "Bathrooms and pool surrounds" },
        ],
      },
      dining: {
        heroTitle: "Dining",
        heroSubtitle: "Private Dining",
        intro:
          "Each villa is equipped with a fully open kitchen, crafted for the most intimate culinary experiences.",
        sections: [
          {
            title: "Your Own Open Kitchen",
            body: "Every villa at Amare5 features a beautifully designed, fully equipped open kitchen — crafted for those who love to cook, entertain, and savour. Whether you are preparing a simple breakfast at dawn or an elaborate feast for the evening, the kitchen is entirely yours.",
          },
          {
            title: "Bring Your Private Chef",
            body: "Invite your own private chef to take over the kitchen and craft a bespoke culinary experience tailored entirely to your tastes. From intimate dinners for two to lavish family gatherings under the stars, your chef, your menu, your moment.",
          },
          {
            title: "We Arrange Everything",
            body: "Prefer to leave it all to us? Our concierge will source and arrange a top-calibre private chef on your behalf — one who understands the local ingredients of Thassos and can create a menu that truly reflects the island. Simply arrive and enjoy.",
          },
        ],
        option1: "Bring Your Chef",
        option2: "We Arrange Yours",
        specialDietary: "Dietary requirements",
        specialDietaryNote: "We cater to all dietary requirements. Please inform us of any allergies or preferences at the time of booking.",
      },
      experiences: {
        heroTitle: "Experiences",
        heroSubtitle: "Live Your Story",
        intro:
          "Every moment at Amare5 is an opportunity to immerse yourself in the natural beauty, culture and flavours of Thassos.",
        intro2:
          "From the crystalline waters of the Aegean to the ancient pine forests of the island, every day brings a new invitation to explore, unwind, and be moved by the world around you.",
        items: [
          {
            title: "Private Beach Access",
            desc: "Just steps from the complex, the crystalline waters of the Aegean await. Enjoy complimentary sun beds and umbrellas on our private beach stretch, with towel service and cold drinks delivered throughout the day.",
          },
          {
            title: "Infinity Pool Retreats",
            desc: "Each villa features its own private infinity pool, designed to blend seamlessly with the sea horizon. Spend leisurely days under the Mediterranean sun, surrounded by the scent of pine and salt.",
          },
          {
            title: "Nature & Hiking",
            desc: "Thassos is crisscrossed with ancient paths through dense pine forests, past waterfalls, and along dramatic clifftops. Our concierge can arrange guided walks tailored to your pace and interest.",
          },
          {
            title: "Water Sports",
            desc: "From kayaking along the coastline to sailing at sunset, our water sports centre offers a full range of activities for every level of adventure — snorkelling, paddleboarding, and boat excursions to secluded coves.",
          },
          {
            title: "Local Wine & Spirits",
            desc: "Discover the unique flavours of Thassos through curated tastings of local wines, tsipouro, and honey spirits — all sourced from family producers on the island, guided by our sommelier.",
          },
          {
            title: "Spa & Wellness",
            desc: "Our in-villa spa treatments bring the healing traditions of the Mediterranean to your doorstep. From aromatic olive oil massages to hot stone therapy and hammam rituals, relaxation is elevated to an art.",
          },
          {
            title: "Private Chef Dining",
            desc: "Bring your own private chef or let us arrange one — bespoke dining prepared in your villa's open kitchen, served wherever you please.",
          },
          {
            title: "Boat & Sailing Excursions",
            desc: "Charter a private boat to explore hidden coves and secluded beaches along the Thassos coastline, or set sail at sunset for an unforgettable evening at sea.",
          },
          {
            title: "Sunset & Stargazing",
            desc: "Gather around the fire pit as the sky turns gold, then deepens into a canvas of stars — an evening ritual unique to life at Amare5.",
          },
        ],
        sectionTitle: "The Experiences",
        sectionSubtitle: "New landscapes unfold through life at Amare5.",
        featuredLabel: "Featured Experiences",
        concierge: {
          title: "Amare5 Concierge",
          desc: "No request is too great and no detail too small. To begin planning your stay, contact our reservations team or check availability.",
          link1: "Check availability",
          link2: "Contact our reservations team",
        },
      },
      wellness: {
        title: "Amare5 Wellness",
        subtitle: "Stillness by the Sea",
        intro: "Wellness at Amare5 is unhurried and private: the sound of the Aegean, the scent of pine, a pool of your own and treatments brought to your villa, for body, mind and spirit as one.",
        pillars: [
          { title: "Body", desc: "In-villa treatments drawn from the healing traditions of the Mediterranean." },
          { title: "Mind", desc: "Quiet walks through pine forests and along the coast of Thassos." },
          { title: "Spirit", desc: "Slow evenings under the stars, with the sea just steps away." },
        ],
        ritualsTitle: "Explore the Rituals",
        ritualsIntro: "From the first swim of the morning to the last light of the evening, shape each day around the way you want to feel.",
        nourishTitle: "Nourish",
      },
      gallery: {
        heroTitle: "Gallery",
        heroSubtitle: "Moments of Amare",
        intro: "A visual journey through the architecture, landscapes, and moments that define Amare5.",
        intro2:
          "Stone, light, water, and the endless blue of the Aegean — these images tell the story of Amare5 as no words can.",
      },
      contact: {
        heroTitle: "Contact",
        heroSubtitle: "Get In Touch",
        intro:
          "We'd love to welcome you to Amare5. Reach out to us for reservations, enquiries, or to simply learn more about life by the sea in Thassos.",
        form: {
          name: "Full Name",
          email: "Email Address",
          phone: "Phone Number",
          dates: "Preferred Dates",
          guests: "Number of Guests",
          villaLabel: "Villa Preference",
          message: "Message",
          submit: "Send Enquiry",
          success: "Thank you for your enquiry. We will be in touch shortly.",
        },
        selectVilla: "Select a villa (optional)",
        orContact: "Or contact us directly",
        reachUs: "Reach Us",
        hours: "Office Hours",
        hoursValue: "Monday – Sunday, 09:00 – 20:00 (EEST)",
      },
    },
  },

  gr: {
    nav: {
      home: "Αρχική",
      villas: "Βίλες",
      architecture: "Αρχιτεκτονική",
      experiences: "Εμπειρίες",
      wellness: "Ευεξία",
      dining: "Γαστρονομία",
      gallery: "Γκαλερί",
      contact: "Επικοινωνία",
      bookNow: "Κράτηση",
      close: "Κλείσιμο",
    },
    night: {
      label: "Μετά τη Δύση",
      title: "Όταν Ανάβουν τα Φώτα",
      body: "Καθώς πέφτει η νύχτα στα Λιμενάρια, οι πισίνες φωτίζονται και ανάβει η φωτιά στο καθιστικό του κήπου. Η μέρα χαμηλώνει ρυθμό και μένει μόνο ο ήχος της θάλασσας.",
    },
    search: {
      label: "Αναζήτηση",
      placeholder: "Τι αναζητάτε;",
      suggestions: "Προτάσεις",
      results: "Αποτελέσματα",
      empty: "Δεν βρέθηκαν αποτελέσματα",
    },
    hero: {
      location: "Θάσος, Ελλάδα",
      tagline: "Εκεί που η Αγάπη Συναντά τη Θάλασσα",
      discover: "Ανακαλύψτε",
    },
    explore: {
      label: "Τα Θαύματα του Amare5",
      title: "Στιγμές Ανήκειν",
      cta: "Μάθετε περισσότερα",
      villaTag: "Βίλα Θάλασσα",
      villaLocation: "Λιμενάρια",
      cardVillas: {
        category: "Boutique Βίλες",
        title: "Εξερευνήστε τις Βίλες",
        desc: "Πέντε ιδιωτικές κατοικίες δίπλα στη θάλασσα, η καθεμία με τον δικό της χαρακτήρα, πισίνα και πανοραμική θέα στο Αιγαίο.",
      },
      cardGallery: {
        category: "Νέα & Αξιοσημείωτα",
        title: "Στιγμές Amare",
        desc: "Ένα οπτικό ταξίδι μέσα από την αρχιτεκτονική, τα τοπία και τις ήσυχες στιγμές που ορίζουν τη ζωή στο Amare5.",
      },
    },
    about: {
      label: "Καλωσήρθατε στο",
      title: "Ένα Καταφύγιο δίπλα στη Θάλασσα",
      p1: "Ένα σύμπλεγμα πέντε boutique κατοικιών, ιδανικά προσανατολισμένων για να αγκαλιάζουν την εκπληκτική θέα στη θάλασσα, λίγα μόλις βήματα από την παραλία. Χτισμένες στην πλαγιά της Λιμενάριας, εντάσσονται αρμονικά στο φυσικό τοπίο.",
      p2: "Σχεδιασμένες για να ελαχιστοποιούν την οπτική τους επίδραση, οι κατοικίες — με τους πέτρινους τοίχους και τις γήινες αποχρώσεις — δημιουργούν μια αδιάσπαστη σύνδεση με το περιβάλλον. Κάθε βίλα διαθέτει ιδιωτική πισίνα, υπαίθριο χώρο καθισμάτων με ξύλινες πέργκολες και πανοραμική θέα.",
      cta: "Εξερευνήστε τις Βίλες",
    },
    accommodation: {
      label: "5 Boutique Βίλες",
      title1: "Ο Ορισμός της Πολυτέλειας",
      title2: "δίπλα στη Θάλασσα",
    },
    architecture: {
      label: "Φιλοσοφία Σχεδιασμού",
      title1: "Όπου η Αρχιτεκτονική",
      title2: "Συναντά τη Φύση",
      body: "Με μια εκλεπτυσμένη παλέτα πέτρας, φυσικού σοβά και ξύλου, το Amare5 εκφράζει μια βαθιά σύνδεση μεταξύ αρχιτεκτονικής και φύσης, επαναπροσδιορίζοντας τη ζωή δίπλα στη θάλασσα.",
      materialsLabel: "Υλικά",
      materials: ["Φυσική Πέτρα", "Τοπικό Ξύλο", "Επίχρισμα Γης", "Χειροποίητες Λεπτομέρειες"],
    },
    dining: {
      label: "Ιδιωτική Γαστρονομία",
      title1: "Ο Δικός σας",
      title2: "Ιδιωτικός Σεφ",
      body: "Κάθε βίλα διαθέτει πλήρως εξοπλισμένη ανοιχτή κουζίνα, σχεδιασμένη για τις πιο οικείες γαστρονομικές εμπειρίες. Φέρτε τον δικό σας ιδιωτικό σεφ και κάντε την εμπειρία εντελώς δική σας — ή αφήστε μας να κανονίσουμε έναν για εσάς. Αποκλειστικό δείπνο κάτω από τα αστέρια, με τον δικό σας ρυθμό.",
      option1: "Φέρτε τον Σεφ σας",
      option2: "Εμείς Κανονίζουμε",
    },
    experiences: {
      label: "Ζήστε την Ιστορία σας",
      title: "Εμπειρίες",
      items: [
        { title: "Παραλία & Θάλασσα", desc: "Κρυστάλλινα νερά λίγα βήματα μακριά" },
        { title: "Ιδιωτικές Πισίνες", desc: "Κάθε βίλα με τη δική της πισίνα απείρου" },
        { title: "Βόλτες στη Φύση", desc: "Πευκοδάση & παράκτια μονοπάτια" },
        { title: "Τοπική Κουζίνα", desc: "Μέλι Θάσου, ελαιόλαδο & κρασί" },
      ],
      poolsCaption: "Ιδιωτικές Πισίνες & Θέα στη Θάλασσα",
      sunsetCaption: "Χρυσή Ώρα στη Λιμενάρια",
    },
    gallery: {
      label: "Γκαλερί",
      title: "Στιγμές Amare",
      slides: [
        "Πέντε βίλες που κατηφορίζουν προς το Αιγαίο",
        "Cabanas παραλίας και πέτρινες κατοικίες",
        "Βυθισμένος χώρος καθισμάτων με εστία",
        "Ιδιωτικές πισίνες απείρου με πανοραμική θέα",
        "Γεύμα στον ανοιχτό αέρα κάτω από πέργκολα",
      ],
    },
    footer: {
      stayInTouch: "Μείνετε σε Επαφή",
      emailPlaceholder: "Το email σας",
      subscribe: "Εγγραφή",
      locationLabel: "Τοποθεσία",
      locationLine1: "Λιμενάρια, Θάσος",
      locationLine2: "64002, Ελλάδα",
      contactLabel: "Επικοινωνία",
      followUsLabel: "Ακολουθήστε μας",
      privacyPolicy: "Πολιτική Απορρήτου",
      cookiePolicy: "Πολιτική Cookies",
      terms: "Όροι & Προϋποθέσεις",
      copyright: "2026 © Amare5 Boutique Villas, Θάσος. Με επιφύλαξη παντός δικαιώματος.",
    },
    pages: {
      villas: {
        heroTitle: "Οι Βίλες μας",
        heroSubtitle: "Ιδιωτικές Κατοικίες",
        heroCaption: "Λιμενάρια, Θάσος, Ελλάδα",
        intro:
          "Πέντε με επιμέλεια σχεδιασμένες boutique βίλες, η καθεμία με τον δικό της χαρακτήρα, ιδιωτική πισίνα και πανοραμική θέα. Διαλέξτε το καταφύγιό σας.",
        intro2:
          "Κάθε κατοικία είναι ένας ιδιωτικός κόσμος — πέτρινοι τοίχοι, φυσικό φως και μια πισίνα που χάνεται στον ορίζοντα. Από οικείες κρυψώνες έως ευρύχωρες αποδράσεις, κάθε βίλα σχεδιάστηκε να νιώθεται απόλυτα δική σας.",
        bookVilla: "Κράτηση Βίλας",
        viewAll: "Όλες οι Βίλες",
        featuresLabel: "Χαρακτηριστικά",
        exploreVilla: "Εξερευνήστε τη Βίλα",
        accommodationLabel: "Καταλύματα",
        viewAllAccommodation: "Δείτε όλα τα καταλύματα",
        roomsTitle: "Μέσα στη Βίλα",
        photosLabel: "φωτογραφίες",
        rooms: {
          living: "Καθιστικό", livingKitchen: "Καθιστικό & Κουζίνα", kitchen: "Κουζίνα & Τραπεζαρία",
          bedroomOne: "Πρώτο Υπνοδωμάτιο", bedroomTwo: "Δεύτερο Υπνοδωμάτιο", bedroomThree: "Τρίτο Υπνοδωμάτιο",
          guestBathroom: "Μπάνιο Επισκεπτών", wc: "WC Επισκεπτών", jacuzzi: "Jacuzzi", outdoors: "Πισίνα & Εξωτερικοί Χώροι",
        },
        facilitiesTitle: "Παροχές Βίλας",
        specs: {
          bedrooms: "υπνοδωμάτια", bathrooms: "μπάνια", guests: "άτομα", adults: "ενήλικες",
          sizeLabel: "Εμβαδόν", bedroomsLabel: "Υπνοδωμάτια", bathroomsLabel: "Μπάνια", guestsLabel: "Χωρητικότητα",
          viewLabel: "Θέα", seaView: "Θέα θάλασσα", unitsLabel: "Βίλες αυτού του τύπου",
        },
        villaTypes: {
          threeBed: {
            title: "Executive Villa",
            subtitle: "Τρία Υπνοδωμάτια με Ιδιωτική Πισίνα",
            desc: "Η μεγαλύτερη βίλα του Amare5 και η μοναδική του είδους της. Τρία υπνοδωμάτια, ιδιωτική πισίνα, jacuzzi και εξωτερικό τζάκι με θέα στη θάλασσα, για έως έξι ενήλικες.",
            facilities: [
              { title: "Εξωτερικοί Χώροι", items: ["Ιδιωτική πισίνα", "Jacuzzi", "Βεράντα", "Μπαλκόνι", "Υπαίθριο καθιστικό", "Ξαπλώστρες", "Εξωτερικό τζάκι"] },
              { title: "Κουζίνα & Καθιστικό", items: ["Ιδιωτική κουζίνα με σκεύη", "Ψυγείο", "Συντηρητής κρασιών", "Τραπεζαρία", "Καθιστικό", "4 τηλεοράσεις επίπεδης οθόνης"] },
              { title: "Άνεση", items: ["Κλιματισμός", "Καθαριστές αέρα", "Δωρεάν WiFi", "Χρηματοκιβώτιο", "Κρεμάστρα ρούχων", "Δωρεάν ιδιωτικό πάρκινγκ", "Βίλα μη καπνιζόντων"] },
            ],
          },
          twoBed: {
            title: "Superior Villa",
            subtitle: "Δύο Υπνοδωμάτια με Ιδιωτική Πισίνα",
            desc: "Δύο υπνοδωμάτια, ιδιωτική πισίνα και jacuzzi, με βεράντα και μπαλκόνι που κοιτούν τη θάλασσα. Υπάρχουν τέσσερις Superior Villas, η καθεμία για έως πέντε ενήλικες.",
            facilities: [
              { title: "Εξωτερικοί Χώροι", items: ["Ιδιωτική πισίνα", "Jacuzzi", "Βεράντα", "Μπαλκόνι", "Υπαίθριο καθιστικό", "Ξαπλώστρες"] },
              { title: "Κουζίνα & Καθιστικό", items: ["Ιδιωτική κουζίνα με σκεύη", "Ψυγείο", "Συντηρητής κρασιών", "Τραπεζαρία", "Καθιστικό", "3 τηλεοράσεις επίπεδης οθόνης"] },
              { title: "Άνεση", items: ["Κλιματισμός", "Καθαριστές αέρα", "Δωρεάν WiFi", "Χρηματοκιβώτιο", "Κρεμάστρα ρούχων", "Δωρεάν ιδιωτικό πάρκινγκ", "Βίλα μη καπνιζόντων"] },
            ],
          },
        },
        amenities: {
          label: "Παροχές",
          title: "Κάθε Λεπτομέρεια, Μελετημένη",
          intro:
            "Κάθε βίλα στο Amare5 διαθέτει παροχές σχεδιασμένες για μια αβίαστη, ασυμβίβαστη πολυτέλεια — όπου κάθε άνεση προβλέπεται, και τίποτα δεν αφήνεται στην τύχη.",
          pool: {
            title: "Ιδιωτική Πισίνα Απείρου",
            desc: "Μια πισίνα που χάνεται στον ορίζοντα, αποκλειστικά δική σας, από την ανατολή έως το τελευταίο φως του βραδιού.",
          },
          jacuzzi: {
            title: "Υπαίθριο Jacuzzi & Εστία Φωτιάς",
            desc: "Ένα θερμαινόμενο jacuzzi κάτω από τα αστέρια, δίπλα σε μια βυθισμένη εστία φτιαγμένη για αργά, απολαυστικά βράδια.",
          },
          items: [
            { title: "Υπαίθριο Καθιστικό & Πέργκολα", desc: "Σκιερές ξύλινες πέργκολες με πανοραμική θέα στη θάλασσα." },
            { title: "Πλήρως Εξοπλισμένη Ανοιχτή Κουζίνα", desc: "Σχεδιασμένη για ιδιωτικούς σεφ και αβίαστη φιλοξενία." },
            { title: "Υπνοδωμάτια με King-Size Κρεβάτια", desc: "Δωμάτια ντυμένα με εκλεπτυσμένα λευκά είδη, με θέα στη θάλασσα ή τον κήπο." },
            { title: "Υπαίθριο Ντους Βροχής", desc: "Ένα υπαίθριο ντους πλαισιωμένο από φυσική πέτρα και πράσινο." },
            { title: "Ιδιωτική Βεράντα Αστροθέασης", desc: "Μια απομονωμένη βεράντα για βράδια κάτω από τον ουρανό του Αιγαίου." },
            { title: "Έξυπνο Κλίμα & Ψυχαγωγία", desc: "Κλιματισμός, γρήγορο WiFi και smart TV σε όλους τους χώρους." },
          ],
        },
        gettingThere: {
          title: "Πώς να Φτάσετε",
          intro:
            "Η Θάσος προσεγγίζεται με πλοίο από την Κεραμωτή ή την Καβάλα στην ηπειρωτική χώρα, με το Διεθνές Αεροδρόμιο «Μέγας Αλέξανδρος» της Καβάλας σε μικρή απόσταση.",
        },
        discoverTitle: "Ανακαλύψτε Περισσότερα στο Amare5",
        backHome: "Επιστροφή στην Αρχική",
        directions: "Οδηγίες διαδρομής",
      },
      architecture: {
        heroTitle: "Αρχιτεκτονική",
        heroSubtitle: "Φιλοσοφία Σχεδιασμού",
        intro:
          "Στο Amare5, η αρχιτεκτονική είναι μια πράξη ακρόασης — του τοπίου, του φωτός, του ρυθμού της θάλασσας.",
        sections: [
          {
            title: "Αρμονία με το Τοπίο",
            body: "Κάθε στοιχείο του σχεδιασμού του Amare5 συνελήφθη για να τιμήσει τη φυσική ομορφιά της Θάσου. Οι βίλες κατηφορίζουν στην πλαγιά σαν φυσική προέκταση του εδάφους, με επίπεδες οροφές που λειτουργούν ως υπερυψωμένες βεράντες που συγχωνεύονται με τον ουρανό.",
          },
          {
            title: "Υλικά & Τεχνοτροπία",
            body: "Τοπική πέτρα από το περιβάλλον τοπίο, χειρόπλαστος επίχρισμα γης και αιωνόβιες ξυλουργικές τεχνικές ενώνονται σε μια εκλεπτυσμένη παλέτα. Κάθε επιφάνεια αφηγείται μια ιστορία του νησιού και των ανθρώπων του — η ζεστασιά της πέτρας, η υφή του σοβά, η ίνα του ξύλου.",
          },
          {
            title: "Εσωτερικός / Εξωτερικός Χώρος",
            body: "Τα όρια μεταξύ εσωτερικού και εξωτερικού χώρου εξαφανίζονται στο Amare5. Μεγάλα γυάλινα πανέλα, βεράντες με πέργκολα και ομαλά ροόμενα επίπεδα θολώνουν τη γραμμή μεταξύ αρχιτεκτονικής και φύσης.",
          },
          {
            title: "Βιωσιμότητα & Τόπος",
            body: "Το Amare5 χτίστηκε με βαθύ σεβασμό για τη Θάσο και το οικοσύστημά της. Τοπικά υλικά, παθητικός σχεδιασμός ψύξης και ελάχιστη παρέμβαση στο τοπίο εξασφαλίζουν το ελάχιστο δυνατό αποτύπωμα. Η αρχιτεκτονική δεν ανταγωνίζεται το τοπίο — ανήκει σε αυτό.",
          },
        ],
        materialsTitle: "Υλικά",
        materials: [
          { name: "Φυσική Πέτρα", desc: "Από τους γύρω λόφους της Θάσου" },
          { name: "Επίχρισμα Γης", desc: "Χειροποίητο, με φυσική χρωστική" },
          { name: "Τοπικό Ξύλο", desc: "Πέργκολες, ξυλουργική και έπιπλα" },
          { name: "Μάρμαρο Θάσου", desc: "Μπάνια και περιβάλλοντα πισίνας" },
        ],
      },
      dining: {
        heroTitle: "Γαστρονομία",
        heroSubtitle: "Ιδιωτική Γαστρονομία",
        intro:
          "Κάθε βίλα διαθέτει πλήρως εξοπλισμένη ανοιχτή κουζίνα, σχεδιασμένη για τις πιο οικείες γαστρονομικές εμπειρίες.",
        sections: [
          {
            title: "Η Ανοιχτή σας Κουζίνα",
            body: "Κάθε βίλα στο Amare5 διαθέτει μια όμορφα σχεδιασμένη, πλήρως εξοπλισμένη ανοιχτή κουζίνα — φτιαγμένη για όσους αγαπούν το μαγείρεμα, τη φιλοξενία και τη γεύση. Είτε ετοιμάζετε ένα απλό πρωινό στην αυγή είτε ένα εκλεπτυσμένο δείπνο το βράδυ, η κουζίνα είναι εξ ολοκλήρου δική σας.",
          },
          {
            title: "Φέρτε τον Ιδιωτικό σας Σεφ",
            body: "Προσκαλέστε τον δικό σας ιδιωτικό σεφ να αναλάβει την κουζίνα και να δημιουργήσει μια αποκλειστική γαστρονομική εμπειρία, προσαρμοσμένη πλήρως στα γούστα σας. Από οικεία δείπνα για δύο έως μεγάλες οικογενειακές γιορτές κάτω από τα αστέρια, ο σεφ σας, το μενού σας, η στιγμή σας.",
          },
          {
            title: "Εμείς Φροντίζουμε τα Πάντα",
            body: "Προτιμάτε να αφήσετε τα πάντα σε εμάς; Το κονσιέρζ μας θα βρει και θα κανονίσει έναν κορυφαίο ιδιωτικό σεφ για εσάς — κάποιον που γνωρίζει τα τοπικά υλικά της Θάσου και μπορεί να δημιουργήσει ένα μενού που αντικατοπτρίζει πραγματικά το νησί. Απλώς φτάστε και απολαύστε.",
          },
        ],
        option1: "Φέρτε τον Σεφ σας",
        option2: "Εμείς Κανονίζουμε",
        specialDietary: "Διατροφικές ανάγκες",
        specialDietaryNote: "Καλύπτουμε όλες τις διατροφικές ανάγκες. Παρακαλούμε ενημερώστε μας για τυχόν αλλεργίες κατά την κράτηση.",
      },
      experiences: {
        heroTitle: "Εμπειρίες",
        heroSubtitle: "Ζήστε την Ιστορία σας",
        intro:
          "Κάθε στιγμή στο Amare5 είναι μια ευκαιρία να βυθιστείτε στη φυσική ομορφιά, τον πολιτισμό και τις γεύσεις της Θάσου.",
        intro2:
          "Από τα κρυστάλλινα νερά του Αιγαίου έως τα αρχαία πευκοδάση του νησιού, κάθε μέρα φέρνει μια νέα πρόσκληση να εξερευνήσετε, να χαλαρώσετε και να αφεθείτε στον κόσμο γύρω σας.",
        items: [
          {
            title: "Ιδιωτική Πρόσβαση στην Παραλία",
            desc: "Λίγα βήματα από το συγκρότημα, τα κρυστάλλινα νερά του Αιγαίου σας περιμένουν. Απολαύστε ξαπλώστρες και ομπρέλες στην ιδιωτική μας παραλία, με υπηρεσία πετσετών και ψυχρά ροφήματα.",
          },
          {
            title: "Πισίνες Απείρου",
            desc: "Κάθε βίλα διαθέτει τη δική της ιδιωτική πισίνα απείρου, σχεδιασμένη να συγχωνεύεται με τον ορίζοντα της θάλασσας. Περάστε ήρεμες μέρες κάτω από τον μεσογειακό ήλιο.",
          },
          {
            title: "Φύση & Πεζοπορία",
            desc: "Η Θάσος είναι γεμάτη αρχαία μονοπάτια μέσα από πυκνά πευκοδάση, δίπλα σε καταρράκτες και κατά μήκος εντυπωσιακών βραχοκρημνών. Το κονσιέρζ μας μπορεί να οργανώσει ξεναγούμενες βόλτες.",
          },
          {
            title: "Θαλάσσια Σπορ",
            desc: "Από καγιάκ κατά μήκος της ακτής έως ιστιοπλοΐα στο ηλιοβασίλεμα, το κέντρο θαλάσσιων σπορ μας προσφέρει πλήρη γκάμα δραστηριοτήτων — κατάδυση, paddleboard και εκδρομές με σκάφος.",
          },
          {
            title: "Τοπικά Κρασιά & Ποτά",
            desc: "Ανακαλύψτε τις μοναδικές γεύσεις της Θάσου μέσα από επιλεγμένες γευσιγνωσίες τοπικών κρασιών, τσίπουρου και μελιτιτών ποτών — όλα από οικογενειακούς παραγωγούς του νησιού.",
          },
          {
            title: "Σπα & Ευεξία",
            desc: "Οι θεραπείες σπα στη βίλα σας φέρνουν τις θεραπευτικές παραδόσεις της Μεσογείου στην πόρτα σας. Από μασάζ με ελαιόλαδο έως θεραπεία με ζεστές πέτρες και τελετουργίες χαμάμ.",
          },
          {
            title: "Δείπνο με Ιδιωτικό Σεφ",
            desc: "Φέρτε τον δικό σας ιδιωτικό σεφ ή αφήστε μας να κανονίσουμε έναν — αποκλειστικό δείπνο προετοιμασμένο στην ανοιχτή κουζίνα της βίλας σας, σερβιρισμένο όπου επιθυμείτε.",
          },
          {
            title: "Βόλτες με Σκάφος & Ιστιοπλοΐα",
            desc: "Ναυλώστε ένα ιδιωτικό σκάφος για να εξερευνήσετε κρυμμένους κόλπους και απομονωμένες παραλίες κατά μήκος της ακτής της Θάσου, ή σαλπάρετε το ηλιοβασίλεμα για ένα αξέχαστο βραδινό στη θάλασσα.",
          },
          {
            title: "Ηλιοβασίλεμα & Αστροπαρατήρηση",
            desc: "Συγκεντρωθείτε γύρω από την εστία καθώς ο ουρανός γίνεται χρυσός και μετά βαθαίνει σε έναν καμβά αστεριών — μια βραδινή τελετουργία μοναδική στη ζωή στο Amare5.",
          },
        ],
        sectionTitle: "Οι Εμπειρίες",
        sectionSubtitle: "Νέα τοπία αποκαλύπτονται μέσα από τη ζωή στο Amare5.",
        featuredLabel: "Επιλεγμένες Εμπειρίες",
        concierge: {
          title: "Amare5 Concierge",
          desc: "Καμία επιθυμία δεν είναι πολύ μεγάλη και καμία λεπτομέρεια πολύ μικρή. Για να ξεκινήσετε τον σχεδιασμό της διαμονής σας, επικοινωνήστε με την ομάδα κρατήσεών μας ή ελέγξτε διαθεσιμότητα.",
          link1: "Ελέγξτε διαθεσιμότητα",
          link2: "Επικοινωνήστε με την ομάδα κρατήσεων",
        },
      },
      wellness: {
        title: "Amare5 Ευεξία",
        subtitle: "Γαλήνη δίπλα στη Θάλασσα",
        intro: "Η ευεξία στο Amare5 είναι αβίαστη και ιδιωτική: ο ήχος του Αιγαίου, το άρωμα του πεύκου, η δική σας πισίνα και θεραπείες που έρχονται στη βίλα σας, για σώμα, νου και πνεύμα μαζί.",
        pillars: [
          { title: "Σώμα", desc: "Θεραπείες στη βίλα σας, εμπνευσμένες από τις παραδόσεις της Μεσογείου." },
          { title: "Νους", desc: "Ήσυχες βόλτες σε πευκοδάση και στην ακτή της Θάσου." },
          { title: "Πνεύμα", desc: "Αργά βράδια κάτω από τα αστέρια, με τη θάλασσα λίγα βήματα μακριά." },
        ],
        ritualsTitle: "Ανακαλύψτε τις Τελετουργίες",
        ritualsIntro: "Από την πρώτη βουτιά του πρωινού ως το τελευταίο φως της μέρας, χτίστε κάθε μέρα γύρω από το πώς θέλετε να νιώθετε.",
        nourishTitle: "Θρέψη",
      },
      gallery: {
        heroTitle: "Γκαλερί",
        heroSubtitle: "Στιγμές Amare",
        intro: "Ένα οπτικό ταξίδι μέσα από την αρχιτεκτονική, τα τοπία και τις στιγμές που ορίζουν το Amare5.",
        intro2:
          "Πέτρα, φως, νερό και το ατέλειωτο γαλάζιο του Αιγαίου — αυτές οι εικόνες αφηγούνται την ιστορία του Amare5 όπως δεν μπορούν τα λόγια.",
      },
      contact: {
        heroTitle: "Επικοινωνία",
        heroSubtitle: "Επικοινωνήστε μαζί μας",
        intro:
          "Θα χαρούμε να σας καλωσορίσουμε στο Amare5. Επικοινωνήστε μαζί μας για κρατήσεις, πληροφορίες ή απλώς για να μάθετε περισσότερα για τη ζωή δίπλα στη θάλασσα στη Θάσο.",
        form: {
          name: "Ονοματεπώνυμο",
          email: "Διεύθυνση Email",
          phone: "Αριθμός Τηλεφώνου",
          dates: "Επιθυμητές Ημερομηνίες",
          guests: "Αριθμός Επισκεπτών",
          villaLabel: "Προτίμηση Βίλας",
          message: "Μήνυμα",
          submit: "Αποστολή Αιτήματος",
          success: "Ευχαριστούμε για το αίτημά σας. Θα επικοινωνήσουμε μαζί σας σύντομα.",
        },
        selectVilla: "Επιλέξτε βίλα (προαιρετικό)",
        orContact: "Ή επικοινωνήστε απευθείας",
        reachUs: "Βρείτε μας",
        hours: "Ώρες Γραφείου",
        hoursValue: "Δευτέρα – Κυριακή, 09:00 – 20:00 (EEST)",
      },
    },
  },
} as const;

export type Translations = typeof translations.en;
