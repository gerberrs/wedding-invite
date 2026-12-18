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
    partnerOne: 'Andrew',
    partnerTwo: 'Micah',
  },

  /**
   * Ceremony date and time in ISO format, including the UTC offset of the
   * venue (+08:00 = Philippines). The countdown counts down to this moment.
   */
  date: '2027-01-05T15:00:00+08:00',
  /** Time zone used to display the date and time (IANA name). */
  timeZone: 'Asia/Manila',

  venue: {
    name: 'Jardin de Amor',
    address: '9206 Mangas 1, Alfonso, Cavite, Philippines',
    /** Optional: paste a Google Maps link. If empty, one is built from the address. */
    mapsUrl: '',
    image: {
      src: '/images/venue.jpg',
      alt: 'The garden pavilion where the celebration will take place',
    } as Picture,
  },

  /** Section 4 — revealed word by word as you scroll. */
  inviteLine: 'Together with our families, we joyfully invite you to celebrate the beginning of our forever.',
  inviteNote: 'Please join us as we tie the knot and begin our journey as one.',
  fullNames: 'Andrew Nicole & Micah Fenille',

  story: {
    heading: 'Our Moments',
    text: '',
    /** 5 to 6 photos. The first one sits on top of the stack. */
    photos: [
      { src: '/images/06.jpg', alt: 'Andrew and Micah' },
      { src: '/images/07.jpg', alt: 'Andrew and Micah' },
      { src: '/images/08.jpg', alt: 'Andrew and Micah' },
      { src: '/images/09.jpg', alt: 'Andrew and Micah' },
      { src: '/images/10.jpg', alt: 'Andrew and Micah' },
      { src: '/images/11.jpg', alt: 'Andrew and Micah' },
    ] as Picture[],
  },

  /** Closing quote shown over the black-and-white photo. */
  quote: 'What therefore God has joined together, let no man separate. — Mark 10:9',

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
      src: '/images/01.jpg',
      alt: 'Andrew and Micah',
    } as Picture,
    /** Exactly 4 photos that slide over the corners of the hero card. */
    collage: [
      { src: '/images/02.jpg', alt: 'Andrew and Micah' },
      { src: '/images/03.jpg', alt: 'Andrew and Micah' },
      { src: '/images/04.jpg', alt: 'Andrew and Micah' },
      { src: '/images/05.jpg', alt: 'Andrew and Micah' },
    ] as Picture[],
    /** Polaroid that drops in above the date. */
    datePolaroid: {
      src: '/images/12.jpg',
      alt: 'Andrew and Micah smiling',
      caption: 'Save the date',
    } as Picture,
    /** Closing photo (shown in black and white automatically). */
    closing: {
      src: '/images/last.jpg',
      alt: 'Andrew and Micah walking together',
    } as Picture,
  },

  /** Optional background music. Put an mp3 at /public/music.mp3; the toggle only shows if it exists. */
  music: '/music.mp3',

  /** How the link looks when shared on Messenger, WhatsApp, etc. */
  meta: {
    title: 'Andrew & Micah · January 5, 2027',
    description: 'You are invited to celebrate the wedding of Andrew & Micah. Tap to open your invitation.',
    /** Preview image, ideally 1200×630. A /images/... path works once siteUrl is set. */
    image: '/images/01.jpg',
    /**
     * Your live address, e.g. "https://amelia-and-julian.vercel.app".
     * Needed to turn /images/... paths into full URLs for link previews.
     * On Vercel it falls back to the project's production domain automatically.
     */
    siteUrl: '',
  },
}

export const coupleNames = `${config.couple.partnerOne} & ${config.couple.partnerTwo}`
