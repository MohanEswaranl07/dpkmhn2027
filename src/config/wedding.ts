export interface WeddingEventConfig {
  id: 'ceremony' | 'reception';
  /** ISO 8601 timestamp with explicit timezone offset (+05:30 for Asia/Kolkata) */
  startISO: string;
  endISO: string;
  dateDisplay: {
    en: string;
    ta: string;
  };
  dayDisplay: {
    en: string;
    ta: string;
  };
  timeDisplay: {
    en: string;
    ta: string;
  };
  venueName: {
    en: string;
    ta: string;
  };
  addressLines: {
    en: string[];
    ta: string[];
  };
  fullAddress: string;
  mapsUrl: string;
  calendarTitle: {
    en: string;
    ta: string;
  };
  calendarDescription: {
    en: string;
    ta: string;
  };
}

export const WEDDING_CONFIG = {
  monogram: 'MD',
  siteUrl: 'https://dpkwedsmhn18-02-27.online',
  repositoryUrl: 'https://github.com/MohanEswaranl07/dpkmhn2027',
  timezone: 'Asia/Kolkata',
  timezoneOffset: '+05:30',

  couple: {
    groomFirst: 'Mohan',
    groomFull: 'Mohan E',
    brideFirst: 'Deepika',
    brideFull: 'Deepika S',
    groomTamil: 'மோகன்',
    groomFullTamil: 'மோகன் E',
    brideTamil: 'தீபிகா',
    brideFullTamil: 'தீபிகா S',
  },

  contacts: {
    groom: {
      raw: '9994605118',
      display: '+91 99946 05118',
      telHref: 'tel:+919994605118',
      whatsappHref: 'https://wa.me/919994605118',
    },
    bride: {
      raw: '8883350804',
      display: '+91 88833 50804',
      telHref: 'tel:+918883350804',
      whatsappHref: 'https://wa.me/918883350804',
    },
  },

  weddingDate: {
    year: 2027,
    monthIndex: 1, // 0-indexed: 1 = February
    day: 18,
    shortNumeric: '18.02.2027',
    isoDate: '2027-02-18',
    displayEn: '18 February 2027',
    displayTa: '18 பிப்ரவரி 2027',
    dayStartISO: '2027-02-18T00:00:00+05:30',
  },

  events: {
    ceremony: {
      id: 'ceremony',
      startISO: '2027-02-18T04:30:00+05:30',
      endISO: '2027-02-18T06:00:00+05:30',
      dateDisplay: {
        en: '18 February 2027',
        ta: '18 பிப்ரவரி 2027',
      },
      dayDisplay: {
        en: 'Thursday',
        ta: 'வியாழக்கிழமை',
      },
      timeDisplay: {
        en: '4:30 AM – 6:00 AM',
        ta: 'காலை 4:30 – 6:00 மணி',
      },
      venueName: {
        en: 'Arulmigu Sri Thanthondreeswarar Temple',
        ta: 'அருள்மிகு ஸ்ரீ தான்தோன்றீஸ்வரர் திருக்கோவில்',
      },
      addressLines: {
        en: ['Vallipuram, Namakkal', 'Tamil Nadu 637003'],
        ta: ['வல்லிபுரம், நாமக்கல்', 'தமிழ்நாடு 637003'],
      },
      fullAddress:
        'Arulmigu Sri Thanthondreeswarar Temple, Vallipuram, Namakkal, Tamil Nadu 637003',
      mapsUrl: 'https://maps.app.goo.gl/bEuANeLp5bjwjLu57',
      calendarTitle: {
        en: 'Wedding Ceremony – Mohan & Deepika',
        ta: 'திருமண முகூர்த்தம் – மோகன் & தீபிகா',
      },
      calendarDescription: {
        en: 'Join us for the wedding Muhurtham of Mohan E & Deepika S at Arulmigu Sri Thanthondreeswarar Temple, Vallipuram, Namakkal.',
        ta: 'மோகன் E மற்றும் தீபிகா S ஆகியோரின் திருமண முகூர்த்தத்தில் கலந்துகொண்டு ஆசீர்வதிக்க அன்புடன் அழைக்கிறோம்.',
      },
    } satisfies WeddingEventConfig,

    reception: {
      id: 'reception',
      startISO: '2027-02-18T11:00:00+05:30',
      endISO: '2027-02-18T15:00:00+05:30',
      dateDisplay: {
        en: '18 February 2027',
        ta: '18 பிப்ரவரி 2027',
      },
      dayDisplay: {
        en: 'Thursday',
        ta: 'வியாழக்கிழமை',
      },
      timeDisplay: {
        en: '11:00 AM – 3:00 PM',
        ta: 'காலை 11:00 – மதியம் 3:00 மணி',
      },
      venueName: {
        en: 'Sangeetha Mahal',
        ta: 'சங்கீதா மஹால்',
      },
      addressLines: {
        en: ['Keerambur Tollgate', 'Namakkal'],
        ta: ['கீரம்பூர் டோல்கேட்', 'நாமக்கல்'],
      },
      fullAddress: 'Sangeetha Mahal, Keerambur Tollgate, Namakkal',
      mapsUrl: 'https://maps.app.goo.gl/hVG8omaaoL96LgYM7',
      calendarTitle: {
        en: 'Wedding Reception – Mohan & Deepika',
        ta: 'திருமண வரவேற்பு – மோகன் & தீபிகா',
      },
      calendarDescription: {
        en: 'Celebrate with Mohan E & Deepika S at their Wedding Reception at Sangeetha Mahal, Keerambur Tollgate, Namakkal.',
        ta: 'மோகன் E மற்றும் தீபிகா S ஆகியோரின் திருமண வரவேற்பு விழாவில் கலந்துகொண்டு மகிழ அன்புடன் அழைக்கிறோம்.',
      },
    } satisfies WeddingEventConfig,
  },

  /**
   * Centralized base-aware asset registry.
   * Uses import.meta.env.BASE_URL so assets resolve cleanly on the custom domain root (/)
   * as well as any subpath build when VITE_BASE_PATH is overridden.
   */
  assets: {
    mdLogoDark: `${import.meta.env.BASE_URL}images/md-logo-dark.png`,
    mdLogoLight: `${import.meta.env.BASE_URL}images/md-logo-light.png`,
    couplePortrait: `${import.meta.env.BASE_URL}images/couple-portrait.jpg`,
    weddingTemple: `${import.meta.env.BASE_URL}images/wedding-temple.jpg`,
    receptionHall: `${import.meta.env.BASE_URL}images/reception-hall.jpg`,
    /** Drop your licensed MP3/M4A instrumental here to enable background music */
    backgroundAudio: `${import.meta.env.BASE_URL}audio/wedding-theme.mp3`,
    /** High-res static invitation card fallback */
    invitationCard: `${import.meta.env.BASE_URL}invitation/mohan-deepika-invitation.png`,
    ogImage: `${import.meta.env.BASE_URL}og-image.jpg`,
  },

  seo: {
    title: 'Mohan & Deepika | Wedding Invitation',
    description:
      'You are warmly invited to celebrate the traditional Tamil wedding of Mohan E & Deepika S on Thursday, 18 February 2027 in Namakkal, Tamil Nadu.',
    themeColor: '#0E4D52',
  },

  guestName: {
    maxLength: 60,
  },
} as const;
