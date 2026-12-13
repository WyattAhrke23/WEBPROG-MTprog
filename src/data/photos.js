const base = import.meta.env.BASE_URL

export const photos = [
  { id: 1, src: `${base}img/setup.jpg`, alt: 'Acer laptop on a desk showing a website design in progress', caption: 'My workspace' },
  { id: 2, src: `${base}img/Arduino.jpg`, alt: 'Breadboard with LEDs and a light sensor wired to an Arduino Uno R4', caption: 'Arduino circuit project' },
  { id: 3, src: `${base}img/ArduinoAct.jpg`, alt: 'Me holding my Arduino circuit in the lab', caption: 'Arduino lab activity' },
  { id: 4, src: `${base}img/org_event_withTeam.jpg`, alt: 'Group photo with fellow facilitators at an APC event', caption: 'Tech Barangay with the org' },
  { id: 5, src: `${base}img/GroupPhoto.jpg`, alt: 'Photo booth strips of the SoCIT Fest group', caption: 'SoCIT Fest 2026' },
  { id: 6, src: `${base}img/concert_GroupPic.jpg`, alt: 'Selfie with friends at a concert venue', caption: 'Concert night with friends' },
  { id: 7, src: `${base}img/concert.jpg`, alt: 'Musician performing on stage with a big screen', caption: 'Live music' },
  { id: 8, src: `${base}img/billiards.jpg`, alt: 'Friends playing pool at an arcade', caption: 'Billiards with friends' },
  { id: 9, src: `${base}img/Favs.jpg`, alt: 'Headphones, a drink, and bags on a table', caption: 'My everyday carry' },
]
