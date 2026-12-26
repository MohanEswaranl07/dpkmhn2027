export type WheelCategoryId =
  | 'selfie'
  | 'nextWedding'
  | 'gift'
  | 'vip'
  | 'foodie'
  | 'funny'
  | 'advice'
  | 'surprise';

export interface WheelMessageItem {
  id: string;
  en: string;
  ta: string;
}

export interface WheelCategoryConfig {
  id: WheelCategoryId;
  shortLabel: {
    en: string;
    ta: string;
  };
  fullTitle: {
    en: string;
    ta: string;
  };
  /** Wedge fill color harmonized with live Peacock Teal, Champagne Ivory, Antique Gold & Dusty Rose palette */
  fill: string;
  /** Contrasting text/icon color inside wedge */
  textColor: string;
  messages: WheelMessageItem[];
}

export const WHEEL_CATEGORIES: WheelCategoryConfig[] = [
  {
    id: 'selfie',
    shortLabel: { en: 'Selfie', ta: 'செல்ஃபி' },
    fullTitle: { en: 'Selfie Challenge', ta: 'செல்ஃபி சவால்' },
    fill: '#0E4D52', // Royal Peacock Teal
    textColor: '#FFF9F1',
    messages: [
      {
        id: 'sf1',
        en: 'Take a selfie with Mohan & Deepika. No excuses!',
        ta: 'மோகன் & தீபிகாவுடன் ஒரு செல்ஃபி எடுங்கள். சாக்குபோக்கு செல்லாது!',
      },
      {
        id: 'sf2',
        en: 'Take a funny selfie with the groom!',
        ta: 'மணமகனுடன் ஒரு கலகலப்பான செல்ஃபி எடுங்கள்!',
      },
      {
        id: 'sf3',
        en: 'Take a beautiful selfie with the bride!',
        ta: 'மணமகளுடன் ஒரு அழகான செல்ஃபி எடுங்கள்!',
      },
      {
        id: 'sf4',
        en: 'Recreate your favourite wedding pose with us!',
        ta: 'உங்களுக்குப் பிடித்த திருமண போஸை எங்களோடு மீண்டும் எடுங்கள்!',
      },
      {
        id: 'sf5',
        en: 'Take a group selfie with your friends at our wedding!',
        ta: 'திருமணத்தில் உங்கள் நண்பர்களுடன் ஒரு குழு செல்ஃபி எடுங்கள்!',
      },
    ],
  },
  {
    id: 'nextWedding',
    shortLabel: { en: 'Next', ta: 'அடுத்தது' },
    fullTitle: { en: 'Next Wedding', ta: 'அடுத்த திருமணம்' },
    fill: '#FFF9F1', // Warm Champagne Ivory
    textColor: '#0E4D52',
    messages: [
      {
        id: 'nw1',
        en: 'Congratulations! The next wedding might be yours!',
        ta: 'வாழ்த்துக்கள்! அடுத்த திருமணம் உங்களுடையதாக இருக்கலாம்!',
      },
      {
        id: 'nw2',
        en: 'Adutha kalyanam ungalodathu thaan!',
        ta: 'அடுத்த கல்யாணம் உங்களோடதுதான்!',
      },
      {
        id: 'nw3',
        en: 'Wedding bells might be waiting for you!',
        ta: 'விரைவில் உங்களுக்கும் கெட்டி மேளம் ஒலிக்கலாம்!',
      },
      {
        id: 'nw4',
        en: 'Get ready for your next beautiful adventure!',
        ta: 'உங்கள் அடுத்த அழகிய பயணத்திற்குத் தயாராக இருங்கள்!',
      },
    ],
  },
  {
    id: 'gift',
    shortLabel: { en: 'Gifts', ta: 'பரிசு' },
    fullTitle: { en: 'Gift Time', ta: 'பரிசு நேரம்' },
    fill: '#D6B265', // Antique Gold
    textColor: '#1A2B2C',
    messages: [
      {
        id: 'gf1',
        en: 'Your presence is our gift… actual gifts are also welcome!',
        ta: 'உங்கள் வருகையே எங்கள் பரிசு… நிஜப் பரிசுகளும் எப்போதும் வரவேற்கப்படும்!',
      },
      {
        id: 'gf2',
        en: 'Gift optional, unga presence compulsory!',
        ta: 'கிஃப்ட் ஆப்ஷனல், உங்க வருகை கம்பல்சரி!',
      },
      {
        id: 'gf3',
        en: "Bring your biggest smile. That's our favourite gift!",
        ta: 'உங்கள் அழகான புன்னகையைக் கொண்டு வாருங்கள் — அதுவே எங்கள் விருப்பமான பரிசு!',
      },
      {
        id: 'gf4',
        en: 'Your love and blessings are priceless!',
        ta: 'உங்கள் அன்பும் ஆசீர்வாதமும் விலைமதிப்பற்றவை!',
      },
      {
        id: 'gf5',
        en: 'Surprise us with a beautiful wedding wish!',
        ta: 'ஒரு அழகான திருமண வாழ்த்தால் எங்களை ஆச்சரியப்படுத்துங்கள்!',
      },
    ],
  },
  {
    id: 'vip',
    shortLabel: { en: 'VIP', ta: 'VIP' },
    fullTitle: { en: 'VIP Guest', ta: 'VIP விருந்தினர்' },
    fill: '#E4B2A0', // Dusty Rose / Soft Peach
    textColor: '#1A2B2C',
    messages: [
      {
        id: 'vp1',
        en: "Congratulations! You're officially our Kalyana VIP!",
        ta: 'வாழ்த்துக்கள்! நீங்கள் எங்கள் அதிகாரப்பூர்வ கல்யாண VIP!',
      },
      {
        id: 'vp2',
        en: 'You have unlocked the Special Guest title!',
        ta: 'சிறப்பு விருந்தினர் பட்டத்தை நீங்கள் வென்றுவிட்டீர்கள்!',
      },
      {
        id: 'vp3',
        en: "You're officially a member of our wedding celebration squad!",
        ta: 'எங்கள் திருமணக் கொண்டாட்டக் குழுவின் அதிகாரப்பூர்வ உறுப்பினர் நீங்கள்!',
      },
      {
        id: 'vp4',
        en: 'Certified Wedding Bestie!',
        ta: 'சான்றளிக்கப்பட்ட திருமண நெருங்கிய தோழர் / தோழி!',
      },
      {
        id: 'vp5',
        en: 'Your smile makes our celebration extra special!',
        ta: 'உங்கள் புன்னகை எங்கள் கொண்டாட்டத்தை மேலும் சிறப்பாக்குகிறது!',
      },
    ],
  },
  {
    id: 'foodie',
    shortLabel: { en: 'Foodie', ta: 'விருந்து' },
    fullTitle: { en: 'Foodie Challenge', ta: 'விருந்து சவால்' },
    fill: '#0E4D52', // Royal Peacock Teal
    textColor: '#FFF9F1',
    messages: [
      {
        id: 'fd1',
        en: 'Eat one extra sweet on behalf of the bride and groom!',
        ta: 'மணமகள் மற்றும் மணமகன் சார்பாக ஒரு கூடுதல் இனிப்பு சாப்பிடுங்கள்!',
      },
      {
        id: 'fd2',
        en: 'Saapida ready-ah?',
        ta: 'சாப்பிட ரெடியா?',
      },
      {
        id: 'fd3',
        en: 'Kalyanathukku mattum illa, saapattukkum kandippa vaanga!',
        ta: 'கல்யாணத்துக்கு மட்டும் இல்ல, சாப்பாட்டுக்கும் கண்டிப்பா வாங்க!',
      },
      {
        id: 'fd4',
        en: 'Enjoy the wedding feast without counting calories!',
        ta: 'கலோரி கணக்குப் பார்க்காமல் கல்யாண விருந்தை முழுதாக ரசியுங்கள்!',
      },
      {
        id: 'fd5',
        en: "Don't forget to taste the payasam!",
        ta: 'பாயாசத்தை ருசிக்க மறந்துவிடாதீர்கள்!',
      },
    ],
  },
  {
    id: 'funny',
    shortLabel: { en: 'Funny', ta: 'நகைச்சுவை' },
    fullTitle: { en: 'Funny Task', ta: 'கலகலப்பான பணி' },
    fill: '#FFF9F1', // Warm Champagne Ivory
    textColor: '#0E4D52',
    messages: [
      {
        id: 'fn1',
        en: 'Make Mohan laugh at least once during the wedding!',
        ta: 'திருமணத்தின்போது மோகனை ஒருமுறையாவது மனதாரச் சிரிக்க வையுங்கள்!',
      },
      {
        id: 'fn2',
        en: 'Make Deepika smile with a funny compliment!',
        ta: 'ஒரு சுவாரஸ்யமான பாராட்டால் தீபிகாவைச் சிரிக்க வையுங்கள்!',
      },
      {
        id: 'fn3',
        en: 'Find the best-dressed guest and take a selfie!',
        ta: 'மிக அழகாக உடையணிந்த விருந்தினருடன் ஒரு செல்ஃபி எடுங்கள்!',
      },
      {
        id: 'fn4',
        en: 'Muhurtham early morning. Alarm vachukonga!',
        ta: 'முகூர்த்தம் அதிகாலை நேரம். அலாரம் வச்சுக்கோங்க!',
      },
      {
        id: 'fn5',
        en: 'Capture the funniest moment at our wedding!',
        ta: 'திருமணத்தின் மிகக் கலகலப்பான தருணத்தைப் படம்பிடியுங்கள்!',
      },
      {
        id: 'fn6',
        en: 'Bring your best dance moves!',
        ta: 'உங்கள் சிறந்த நடனத் திறமையைக் கொண்டு வாருங்கள்!',
      },
    ],
  },
  {
    id: 'advice',
    shortLabel: { en: 'Advice', ta: 'அறிவுரை' },
    fullTitle: { en: 'Marriage Advice', ta: 'திருமண அறிவுரை' },
    fill: '#D6B265', // Antique Gold
    textColor: '#1A2B2C',
    messages: [
      {
        id: 'ad1',
        en: 'Give us your best marriage advice. We might actually follow it!',
        ta: 'உங்கள் சிறந்த திருமண அறிவுரையைச் சொல்லுங்கள் — அதை நாங்கள் பின்பற்றவும் கூடும்!',
      },
      {
        id: 'ad2',
        en: 'Tell us the secret to a happy married life!',
        ta: 'மகிழ்ச்சியான திருமண வாழ்க்கையின் ரகசியத்தை எங்களுக்குச் சொல்லுங்கள்!',
      },
      {
        id: 'ad3',
        en: 'Share one golden rule for a successful marriage!',
        ta: 'வெற்றிகரமான திருமணத்திற்கான ஒரு தங்க விதியைப் பகிருங்கள்!',
      },
      {
        id: 'ad4',
        en: 'Give us your funniest marriage tip!',
        ta: 'உங்களிடம் இருக்கும் மிகக் கலகலப்பான திருமண டிப்ஸ் என்ன?',
      },
      {
        id: 'ad5',
        en: 'Teach us how to win an argument peacefully!',
        ta: 'சின்ன விவாதங்களில் சமாதானமாக வெற்றி பெறுவது எப்படி என்று சொல்லுங்கள்!',
      },
    ],
  },
  {
    id: 'surprise',
    shortLabel: { en: 'Surprise', ta: 'ஆச்சரியம்' },
    fullTitle: { en: 'Surprise Mission', ta: 'சிறப்புப் பணி' },
    fill: '#E4B2A0', // Dusty Rose / Soft Peach
    textColor: '#1A2B2C',
    messages: [
      {
        id: 'sp1',
        en: 'Find an old friend and take a selfie together!',
        ta: 'ஒரு பழைய நண்பரைக் கண்டுபிடித்து ஒன்றாக ஒரு செல்ஃபி எடுங்கள்!',
      },
      {
        id: 'sp2',
        en: 'Capture a beautiful candid moment at our wedding!',
        ta: 'எங்கள் திருமணத்தில் ஒரு அழகான இயல்பான தருணத்தைப் படம்பிடியுங்கள்!',
      },
      {
        id: 'sp3',
        en: 'Give us your heartfelt blessings!',
        ta: 'உங்கள் மனமார்ந்த ஆசீர்வாதங்களை எங்களுக்கு வழங்குங்கள்!',
      },
      {
        id: 'sp4',
        en: 'Create a beautiful memory with us!',
        ta: 'எங்களோடு ஒரு அழகான நினைவை உருவாக்குங்கள்!',
      },
      {
        id: 'sp5',
        en: 'Make another wedding guest smile!',
        ta: 'திருமணத்தில் மற்றொரு விருந்தினரைச் சிரிக்க வையுங்கள்!',
      },
      {
        id: 'sp6',
        en: 'Share your favourite memory with Mohan or Deepika!',
        ta: 'மோகன் அல்லது தீபிகாவுடனான உங்களுக்குப் பிடித்த நினைவைப் பகிருங்கள்!',
      },
    ],
  },
];
