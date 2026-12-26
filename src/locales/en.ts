export interface Translations {
  meta: {
    langName: string;
    switchTo: string;
    switchAria: string;
  };
  envelope: {
    prelude: string;
    tapToOpen: string;
    skipIntro: string;
    openingHint: string;
    sealAria: string;
  };
  welcome: {
    eyebrowPersonalized: string;
    defaultGuest: string;
    message: string;
    personalizeToggle: string;
    personalizeTitle: string;
    personalizeSubtitle: string;
    namePlaceholder: string;
    nameLabel: string;
    generateButton: string;
    generatedLinkLabel: string;
    copyLink: string;
    copied: string;
    shareWhatsApp: string;
    validationEmpty: string;
    close: string;
    resetToGeneral: string;
    scrollCue: string;
  };
  reveal: {
    tagline: string;
    saveTheDate: string;
    ampersandAria: string;
    chapterLabel: string;
  };
  countdown: {
    heading: string;
    eyebrow: string;
    days: string;
    hours: string;
    minutes: string;
    seconds: string;
    states: {
      before: string;
      weddingDayBefore: string;
      duringCeremony: string;
      afterCeremony: string;
      completed: string;
    };
    calendarMonth: string;
    calendarWeekdays: string[];
    calendarHighlightLabel: string;
    timezoneNote: string;
  };
  events: {
    heading: string;
    eyebrow: string;
    ceremony: {
      tag: string;
      title: string;
      timingLabel: string;
      venueLabel: string;
    };
    reception: {
      tag: string;
      title: string;
      timingLabel: string;
      venueLabel: string;
    };
    status: {
      upcoming: string;
      live: string;
      completed: string;
    };
    getDirections: string;
    addToCalendar: string;
  };
  wheel: {
    heading: string;
    subtitle: string;
    subtitleGuest: string;
    tagline: string;
    instruction: string;
    spinAria: string;
    resultLabel: string;
    guestPrefix: string;
    resultActionsAria: string;
    spinAgain: string;
    copyMessage: string;
    copied: string;
    shareWhatsApp: string;
    shareTemplate: string;
  };
  letter: {
    eyebrow: string;
    heading: string;
    paragraphs: string[];
    closing: string;
    signature: string;
  };
  finale: {
    eyebrow: string;
    line1: string;
    line2: string;
    line3: string;
    shareWhatsApp: string;
    shareGeneralWhatsApp: string;
    copyLink: string;
    copyGeneralLink: string;
    copied: string;
    nativeShare: string;
    downloadCard: string;
    downloading: string;
    replayIntro: string;
    backToTop: string;
    shareMessagePersonalized: string;
    shareMessageGeneral: string;
    shareDivider: string;
    personalShareNote: string;
    contactDivider: string;
    groomContact: string;
    brideContact: string;
    callAria: string;
    whatsappAria: string;
  };
  audio: {
    play: string;
    pause: string;
    mute: string;
    unmute: string;
    missingNotice: string;
    ariaControl: string;
  };
  nav: {
    backToTop: string;
    sections: {
      welcome: string;
      couple: string;
      countdown: string;
      events: string;
      mission: string;
      letter: string;
      finale: string;
    };
  };
}

export const en: Translations = {
  meta: {
    langName: 'English',
    switchTo: 'தமிழ்',
    switchAria: 'Switch language to Tamil',
  },
  envelope: {
    prelude: 'With love, we invite you',
    tapToOpen: 'Tap to Open',
    skipIntro: 'Skip Intro',
    openingHint: 'Tap the wax seal to reveal your invitation',
    sealAria: 'Open wedding invitation envelope with MD monogram wax seal',
  },
  welcome: {
    eyebrowPersonalized: 'A Special Invitation For',
    defaultGuest: 'To Our Dear Family & Friends',
    message: 'Our celebration would not be complete without you.',
    personalizeToggle: 'Personalize for another guest',
    personalizeTitle: 'Create a Personal Invitation Link',
    personalizeSubtitle:
      'Enter a family or friend’s name to create a tailored invitation link. Nothing is stored or sent anywhere.',
    namePlaceholder: 'e.g., Karthik or கார்த்திக்',
    nameLabel: 'Guest Name',
    generateButton: 'Generate Link',
    generatedLinkLabel: 'Personalized Invitation URL',
    copyLink: 'Copy Link',
    copied: 'Copied',
    shareWhatsApp: 'Share on WhatsApp',
    validationEmpty: 'Please enter a guest name first.',
    close: 'Close',
    resetToGeneral: 'View general invitation',
    scrollCue: 'Scroll to unfold',
  },
  reveal: {
    tagline: 'Two Hearts. One Beautiful Beginning.',
    saveTheDate: 'Save the Date',
    ampersandAria: 'and',
    chapterLabel: 'The Beginning of Forever',
  },
  countdown: {
    heading: 'The Countdown to Forever',
    eyebrow: 'Counting Every Moment',
    days: 'Days',
    hours: 'Hours',
    minutes: 'Minutes',
    seconds: 'Seconds',
    states: {
      before: 'Counting down to our beautiful beginning.',
      weddingDayBefore: 'Today is our big day!',
      duringCeremony: 'Our forever begins now!',
      afterCeremony: 'We are married!',
      completed: 'Thank you for being part of our beautiful beginning.',
    },
    calendarMonth: 'February 2027',
    calendarWeekdays: ['S', 'M', 'T', 'W', 'T', 'F', 'S'],
    calendarHighlightLabel: 'Wedding & Reception',
    timezoneNote: 'Indian Standard Time (IST)',
  },
  events: {
    heading: 'The Celebrations',
    eyebrow: 'Thursday, 18 February 2027',
    ceremony: {
      tag: 'Sacred Muhurtham',
      title: 'Wedding Ceremony',
      timingLabel: 'Muhurtham Timing',
      venueLabel: 'Temple Venue',
    },
    reception: {
      tag: 'Celebration & Feasting',
      title: 'Wedding Reception',
      timingLabel: 'Reception Hours',
      venueLabel: 'Reception Venue',
    },
    status: {
      upcoming: 'Upcoming',
      live: 'Happening Now',
      completed: 'Completed',
    },
    getDirections: 'Get Directions',
    addToCalendar: 'Add to Calendar',
  },
  wheel: {
    heading: 'Spin the Wedding Wheel',
    subtitle: 'A Little Fun Before Forever',
    subtitleGuest: "{name}, let's discover your wedding surprise!",
    tagline: 'Spin. Smile. Celebrate.',
    instruction: 'Tap the wheel to discover your wedding surprise!',
    spinAria: 'Tap the MD monogram or wedding wheel to spin for a surprise',
    resultLabel: 'Your Wedding Surprise',
    guestPrefix: 'Especially for {name}',
    resultActionsAria: 'Wedding surprise actions',
    spinAgain: 'Spin Again',
    copyMessage: 'Copy Message',
    copied: 'Copied',
    shareWhatsApp: 'Share on WhatsApp',
    shareTemplate:
      "I spun the wedding wheel at Mohan & Deepika's wedding invitation!\n\n{category}: {mission}\n\n18 February 2027",
  },
  letter: {
    eyebrow: 'From Our Hearts',
    heading: 'A Little Note From Us',
    paragraphs: [
      'As we begin this beautiful new chapter of our lives, we would love to celebrate it with the people who make our journey special.',
      'Your presence, love and blessings mean more to us than words can express.',
      'Join us as we celebrate the beginning of our forever.',
      'We look forward to creating beautiful memories together.',
    ],
    closing: 'With love,',
    signature: 'Mohan & Deepika',
  },
  finale: {
    eyebrow: 'With Endless Gratitude',
    line1: 'Every beautiful beginning deserves beautiful company.',
    line2: 'Your presence is our greatest blessing.',
    line3: 'See you at our wedding!',
    shareWhatsApp: 'Share on WhatsApp',
    shareGeneralWhatsApp: 'Share General Invite',
    copyLink: 'Copy Invitation Link',
    copyGeneralLink: 'Copy General Link',
    copied: 'Link Copied',
    nativeShare: 'Share Invitation',
    downloadCard: 'Download Invitation Card',
    downloading: 'Preparing Card...',
    replayIntro: 'Replay Opening',
    backToTop: 'Back to Top',
    shareMessagePersonalized:
      'You are warmly invited to the wedding of Mohan & Deepika on Thursday, 18 February 2027 in Namakkal. Open your personalized invitation:',
    shareMessageGeneral:
      'With love, we invite you to celebrate the wedding of Mohan & Deepika on Thursday, 18 February 2027 in Namakkal:',
    shareDivider: 'Share the Invitation',
    personalShareNote: 'Sharing preserves your personalized link for {name}.',
    contactDivider: 'Contact',
    groomContact: 'Mohan E',
    brideContact: 'Deepika S',
    callAria: 'Call {name}',
    whatsappAria: 'Message {name} on WhatsApp',
  },
  audio: {
    play: 'Play Music',
    pause: 'Pause Music',
    mute: 'Mute',
    unmute: 'Unmute',
    missingNotice: 'Add audio/wedding-theme.mp3 to enable background music.',
    ariaControl: 'Background music controls',
  },
  nav: {
    backToTop: 'Scroll back to top',
    sections: {
      welcome: 'Welcome',
      couple: 'Mohan & Deepika',
      countdown: 'Countdown',
      events: 'Celebrations',
      mission: 'Wedding Wheel',
      letter: 'Our Note',
      finale: 'Finale',
    },
  },
};
