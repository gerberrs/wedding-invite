/**
 * Every editable detail of the invitation lives in this file.
 *
 * Images: the placeholders below come from picsum.photos. Replace them with
 * your own photos by dropping files into /public/images and pointing the
 * paths at them, e.g. "/images/hero.jpg".
 */

export type Picture = {
  /** "/images/name.jpg" for your own photos, or any absolute URL */
  src: string
  /** Short description for screen readers */
  alt: string
  /** Optional handwritten caption under polaroid photos */
  caption?: string
}

export const config = {
  couple: {
    partnerOne: 'Amelia',
    partnerTwo: 'Julian',
  },

  /**
   * Ceremony date and time in ISO format, including the UTC offset of the
   * venue (+08:00 = Philippines). The countdown counts down to this moment.
   */
  date: '2027-07-23T16:00:00+08:00',
  /** Time zone used to display the date and time (IANA name). */
  timeZone: 'Asia/Manila',

  venue: {
    name: 'The Garden Pavilion',
    address: '123 Placeholder Road, Tagaytay City, Cavite, Philippines',
    /** Optional: paste a Google Maps link. If empty, one is built from the address. */
    mapsUrl: '',
    image: {
      src: 'https://picsum.photos/seed/wedding-venue/1600/1100',
      alt: 'The garden pavilion where the celebration will take place',
    } as Picture,
  },

  /** Section 4 — revealed word by word as you scroll. */
  inviteLine: 'we are pleased to cordially invite you to the adventure that is...',

  story: {
    heading: 'our love story',
    text:
      'we met on a rainy tuesday in a tiny bookshop, both reaching for the last copy of the same novel. ' +
      'we shared it, then coffee, then every weekend after. seven years, two apartments and one very ' +
      'spoiled dog later, we are ready for our next chapter, and we would love for you to be there.',
    /** 5 to 6 photos. The first one sits on top of the stack. */
    photos: [
      { src: 'https://picsum.photos/seed/story-1/800/1000', alt: 'Our first photo together', caption: '2019' },
      { src: 'https://picsum.photos/seed/story-2/800/1000', alt: 'A trip to the beach', caption: 'la union' },
      { src: 'https://picsum.photos/seed/story-3/800/1000', alt: 'Coffee on a Sunday morning', caption: 'sundays' },
      { src: 'https://picsum.photos/seed/story-4/800/1000', alt: 'Hiking in the mountains', caption: 'sagada' },
      { src: 'https://picsum.photos/seed/story-5/800/1000', alt: 'Our dog', caption: 'mochi' },
      { src: 'https://picsum.photos/seed/story-6/800/1000', alt: 'The proposal', caption: 'she said yes' },
    ] as Picture[],
  },

  /** Closing quote shown over the black-and-white photo. */
  quote: "you're my favourite person to do anything with... for the rest of my life.",

  rsvp: {
    /** Last day to reply (YYYY-MM-DD). */
    deadline: '2027-06-01',
    /** Most guests one reply can bring (including the guest themselves). */
    maxGuests: 4,
    /**
     * Your Google Apps Script web app URL (see README → "RSVPs to Google Sheets").
     * While this is empty the form shows an error instead of sending.
     */
    scriptUrl: '',
  },

  images: {
    /** Full-screen hero photo of the couple (landscape works best). */
    hero: {
      src: 'https://picsum.photos/seed/wedding-hero/1600/1067',
      alt: 'Amelia and Julian',
    } as Picture,
    /** Exactly 4 photos that slide over the corners of the hero card. */
    collage: [
      { src: 'https://picsum.photos/seed/collage-1/600/750', alt: 'Laughing together' },
      { src: 'https://picsum.photos/seed/collage-2/600/750', alt: 'Holding hands' },
      { src: 'https://picsum.photos/seed/collage-3/600/750', alt: 'A quiet moment' },
      { src: 'https://picsum.photos/seed/collage-4/600/750', alt: 'Dancing in the kitchen' },
    ] as Picture[],
    /** Polaroid that drops in above the date. */
    datePolaroid: {
      src: 'https://picsum.photos/seed/save-the-date/800/1000',
      alt: 'Amelia and Julian smiling',
      caption: 'save the date',
    } as Picture,
    /** Closing photo (shown in black and white automatically). */
    closing: {
      src: 'https://picsum.photos/seed/wedding-closing/1600/1067',
      alt: 'Amelia and Julian walking together',
    } as Picture,
  },

  /** Optional background music. Put an mp3 at /public/music.mp3; the toggle only shows if it exists. */
  music: '/music.mp3',

  /** How the link looks when shared on Messenger, WhatsApp, etc. */
  meta: {
    title: 'Amelia & Julian · July 23, 2027',
    description: 'You are invited to celebrate the wedding of Amelia & Julian. Tap to open your invitation and RSVP.',
    /** Preview image, ideally 1200×630. A /images/... path works once siteUrl is set. */
    image: 'https://picsum.photos/seed/wedding-hero/1200/630',
    /**
     * Your live address, e.g. "https://amelia-and-julian.vercel.app".
     * Needed to turn /images/... paths into full URLs for link previews.
     * On Vercel it falls back to the project's production domain automatically.
     */
    siteUrl: '',
  },
}

export const coupleNames = `${config.couple.partnerOne} & ${config.couple.partnerTwo}`
