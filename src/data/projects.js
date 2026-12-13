const base = import.meta.env.BASE_URL

// `link` is optional: leave it out for projects that aren't published yet.
// `course` is optional: shows a USERDES / WebProg label on the card.
export const projects = [
  { id: 1, title: 'VYATT', category: 'E-commerce',
  course: 'USERDES + WebProg',
  tags: ['React', 'Vite', 'CSS'],
  desc: 'An online store for authenticated vintage leather shoes, with a warm editorial look, a browse page, accounts and a cart.',
  image: `${base}img/projects/vyatt.jpg`,
  imageAlt: 'VYATT homepage with vintage leather boots and the headline "Good shoes. Better stories."',
  link: 'https://wyattahrke23.github.io/vyatt/',
  repo: 'https://github.com/WyattAhrke23/vyatt' }
  ,
  { id: 2, title: 'The Teyvat Journal', category: 'Content site',
    tags: ['HTML', 'CSS', 'JavaScript'],
    course: 'WebProg',
    desc: 'A fan-written Genshin Impact guide site with ten articles, element tags and a "Start here" section.',
    image: `${base}img/projects/teyvat-journal.jpg`, imageAlt: 'The Teyvat Journal homepage with the heading "Notes from a Traveler across Teyvat" and two article cards',
  },
  { id: 3, title: 'Mini Expense Tracker', category: 'Web app',
    tags: ['HTML', 'CSS', 'JavaScript'],
    course: 'WebProg',
    desc: 'Add expenses with a title, amount and category, filter the list by category and see a running total.',
    image: `${base}img/projects/expense-tracker.jpg`, imageAlt: 'Mini Expense Tracker with an add-expense form and a filtered list showing the total',
  },
  { id: 4, title: 'Personal Profile Site', category: 'Web app',
    tags: ['React', 'Vite', 'React Router'],
    desc: 'My arcade-themed profile site with a photo gallery, dark mode and a guestbook form.',
    link: 'https://wyattahrke23.github.io/my-profile/' },
  { id: 5, title: 'Arduino Light Sensor', category: 'Hardware',
    tags: ['Arduino', 'C++', 'Sensors'],
    desc: 'Breadboard circuit with LEDs and a light sensor on an Arduino Uno R4.',
  },
]
