/**
 * All wedding facts live here. The page reads this file.
 * Do not invent extra events. Edit this when a detail changes.
 *
 * coupleIntro is the short line under the countdown.
 */

export const wedding = {
  title: "Pavani & Shashank",
  blessing: "॥ श्री गणेशाय नमः ॥",
  invitationLine: "You are invited\nto the wedding of",
  lede: "Two days, from Vidya Niwas to Aamrapaali Living Green Resort.",
  coupleIntro: "Join us in Lucknow for two days of celebration, from Matri Pujan at Vidya Niwas to the wedding.",
  dates: {
    start: "2027-01-23",
    end: "2027-01-24",
    startLabel: "Saturday 23 January 2027",
    endLabel: "Sunday 24 January 2027",
    place: "Lucknow",
  },
  countdownTarget: "2027-01-23T09:00:00+05:30",
  countdownLabel: "Celebrations begin in",
  couple: {
    bride: {
      name: "Pavani",
      lineage: "Daughter of Shikha Srivastava and Abhay Anand",
      parents: ["Shikha Srivastava", "Abhay Anand"],
      photo: "photos/pavani.jpg",
      photoAlt: "Pavani",
    },
    groom: {
      name: "Shashank",
      lineage: "Son of Reeva Singh and Rajesh Kumar Ravi",
      parents: ["Reeva Singh", "Rajesh Kumar Ravi"],
      photo: "photos/shashank.jpg",
      photoAlt: "Shashank",
    },
  },
  photos: [
    {
      src: "photos/couple-cafe.jpg",
      alt: "Pavani and Shashank",
      role: "poster",
    },
    {
      src: "photos/couple-night.jpg",
      alt: "Pavani and Shashank at night",
      role: "portrait",
    },
    {
      src: "photos/couple-lucknow.jpg",
      alt: "Pavani and Shashank in front of a Lucknow gateway",
      role: "portrait",
    },
  ],
  closing: {
    line: "Your presence is our biggest blessing",
    sub: "Please join us in making this day unforgettable!",
    monogram: "P · S",
  },
  rsvp: {
    name: "Abhay Anand",
    role: "Pavani’s father",
    phones: [
      { display: "+91 94500 17711", tel: "+919450017711" },
      { display: "+91 97948 45654", tel: "+919794845654" },
    ],
  },
  venues: [
    {
      id: "vidya-niwas",
      name: "Vidya Niwas",
      detail: "Our residence",
      address: null,
      note: null,
      map: "https://maps.app.goo.gl/52Ax1NCRwECbP83n8",
      hosts: ["Matri Pujan"],
      when: "23 Jan · Matri Pujan",
    },
    {
      id: "aamrapaali",
      name: "Aamrapaali Living Green Resort",
      detail: null,
      address: "Hardoi Road, Sahilamau, Malihabad, Lucknow, Uttar Pradesh 226101",
      note: "About 10 km from Kisaan Path",
      map: "https://maps.app.goo.gl/o3zktEwKTnTLUErc7",
      hosts: ["Mehendi", "Sangeet", "Pushp Utsav", "Wedding"],
      when: "Mehendi, Sangeet, Pushp Utsav, Wedding",
    },
  ],
  events: [
    {
      id: "matri-pujan",
      name: "Matri Pujan",
      about: "Worship of the mother goddesses, with Ganesha. A lamp, rice and flowers ask their protection before the wedding.",
      kicker: null,
      day: "Saturday",
      date: "2027-01-23",
      dateLabel: "Saturday 23 January 2027",
      time: "9:00 AM to 11:00 AM",
      venueId: "vidya-niwas",
      theme: "matri",
    },
    {
      id: "mehendi",
      name: "Mehendi",
      about: "Henna is painted in patterns on the hands while the family gathers.",
      kicker: null,
      day: "Saturday",
      date: "2027-01-23",
      dateLabel: "Saturday 23 January 2027",
      time: "3:00 PM to 6:00 PM",
      venueId: "aamrapaali",
      theme: "mehendi",
    },
    {
      id: "sangeet",
      name: "Sangeet",
      about: "A night of music and dance, with both families.",
      kicker: null,
      day: "Saturday",
      date: "2027-01-23",
      dateLabel: "Saturday 23 January 2027",
      time: "7:00 PM onwards",
      venueId: "aamrapaali",
      theme: "sangeet",
    },
    {
      id: "pushp-utsav",
      name: "Pushp Utsav",
      about: "Dress code: Blue",
      kicker: null,
      day: "Sunday",
      date: "2027-01-24",
      dateLabel: "Sunday 24 January 2027",
      time: "9:00 AM to 12:00 PM",
      venueId: "aamrapaali",
      theme: "pushp",
    },
    {
      id: "wedding",
      name: "Wedding",
      about: "The marriage rites under the mandap, with the sacred fire as witness.",
      kicker: "The ceremony",
      day: "Sunday",
      date: "2027-01-24",
      dateLabel: "Sunday 24 January 2027",
      time: "7:00 PM onwards",
      venueId: "aamrapaali",
      theme: "wedding",
    },
  ],
};

export function venueById(id) {
  return wedding.venues.find((venue) => venue.id === id) || null;
}
