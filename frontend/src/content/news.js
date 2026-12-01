/** Campus news, newest first. Dates are ISO so they sort and format the same everywhere. */
export const NEWS = [
  {
    slug: 'spring-2027-registration',
    date: '2026-11-23',
    category: 'Academics',
    title: 'Spring 2027 registration is open on PalmNet',
    summary: 'Choose four first-choice courses and up to two alternates before December 11.',
    body: [
      'Registration for Spring 2027 opened on November 23 and closes on December 11 at 11:59 p.m. Sign in to PalmNet, choose four first-choice courses and, if you like, up to two alternates.',
      'A course needs at least three students to run. If one of your first choices is cancelled when registration closes, your first alternate with an open seat takes its place. Courses close at 60 students.',
      'Student Financial Services is notified when you confirm, and again whenever your first choices change. Your bill always matches your schedule, which is more than we can say about the campus shuttle.',
    ],
  },
  {
    slug: 'homecoming-swamp-bowl',
    date: '2026-11-20',
    category: 'Athletics',
    title: 'Homecoming: the Flamingos host the Gators in the Swamp Bowl',
    summary: 'Saturday, December 5 at Deco Field. Students get in free with a PalmNet ID.',
    body: [
      'The 37th Swamp Bowl brings the Leonida State Gators to Deco Field on December 5. The series is tied 18 to 18; the 2004 game was called for a hurricane and both teams still claim it.',
      'Gates open at 4 p.m. Sunscreen is strongly recommended for the first three quarters and bug spray for the fourth.',
      'Deco will perform his halftime routine on one leg, as always. Please do not bring live alligators to taunt the visiting team. This has been a problem.',
    ],
  },
  {
    slug: 'sunlight-ranking',
    date: '2026-11-18',
    category: 'Campus',
    title: 'VCIU ranked #1 in Leonida for sunlight per student',
    summary: 'The Office of Rankings celebrated with a ribbon cutting at the pool.',
    body: [
      'For the fourth year in a row, VCIU leads every university in Leonida in hours of sunlight per enrolled student. The Office of Rankings, which also produced the ranking, called the result "independent."',
      'Methodology: a graduate assistant went outside, looked up and wrote down what he saw. He has since been treated for a mild sunburn.',
    ],
  },
  {
    slug: 'deco-hall-gator',
    date: '2026-11-04',
    category: 'Campus',
    title: 'Gator spotted near the Deco Hall pond (again)',
    summary: 'Facilities asks students to stop naming him. Students named him Professor Chomps.',
    body: [
      'An eight-foot alligator was seen sunbathing beside the Deco Hall pond on Tuesday morning. Wildlife officers relocated him to Grassrivers that afternoon.',
      'He returned on Thursday. Facilities reminds everyone that the pond is decorative, that the alligator is not, and that feeding him is a violation of the Student Code of Conduct and common sense.',
    ],
  },
  {
    slug: 'marina-parking',
    date: '2026-11-09',
    category: 'Campus Safety',
    title: 'The marina is not student parking',
    summary: 'Vessels left at Dock C after 10 p.m. will be towed, again.',
    body: [
      'Campus Security reminds students that the Ocean Beach marina is reserved for the Sailing team and research boats. Jet skis count as vessels. So does the inflatable flamingo.',
      'Students who need parking can apply for a permit at Lot B, proudly sponsored by Sunshine Autos.',
    ],
  },
  {
    slug: 'hurricane-plan',
    date: '2026-10-28',
    category: 'Administration',
    title: 'Hurricane season ends November 30. Our hurricane plan does not.',
    summary: 'Class cancellations and campus alerts are posted on PalmNet and on the home page.',
    body: [
      'The Atlantic hurricane season officially ends on November 30, but weather in Leonida has never read the official calendar. The VCIU Emergency Plan stays in effect all year.',
      'If classes are cancelled, a banner appears on PalmNet and on this website. The plan itself is laminated and posted in every building, next to the other laminated plan.',
    ],
  },
  {
    slug: 'keys-field-trip',
    date: '2026-10-15',
    category: 'Academics',
    title: 'International Business students tour the Leonida Keys port',
    summary: 'Forty students learned about customs, shipping containers and reapplying sunscreen.',
    body: [
      'Students in INT 230 spent a day at the Leonida Keys Marine Station and the nearby container port, where customs officers explained how goods move between Leonida and the Caribbean.',
      'Professor Simone Baptiste reported that every student returned, which is above average for a Keys field trip.',
    ],
  },
  {
    slug: 'campus-blotter',
    date: '2026-10-03',
    category: 'Campus Safety',
    title: 'Campus blotter: a selection from the week',
    summary: 'A costume, an airboat and a very determined pelican.',
    body: [
      'Monday: A man in a flamingo costume tried to register for nine courses at the Registrar’s window. Deco was in class at the time. The investigation continues.',
      'Wednesday: An airboat was found in the Lot C parking garage. Its owner said the GPS "suggested it." The airboat was returned to Grassrivers.',
      'Friday: A pelican took a sandwich from the dean’s outdoor lunch meeting. No arrests were made. The pelican remains at large.',
    ],
  },
  {
    slug: 'mount-kalaga-hike',
    date: '2026-09-19',
    category: 'Student Life',
    title: 'Outdoor Club returns from Mount Kalaga, mostly hydrated',
    summary: 'Thirty-two students reached the summit. Thirty-two students came back down.',
    body: [
      'The Outdoor Club completed its annual Mount Kalaga hike on Saturday. The club president reports that everyone reached the summit, enjoyed the view of the whole Leonida coast and drank the recommended amount of water, eventually.',
    ],
  },
]

export function findNews(slug) {
  return NEWS.find((item) => item.slug === slug)
}

export function latestNews(count) {
  return [...NEWS].sort((a, b) => b.date.localeCompare(a.date)).slice(0, count)
}
