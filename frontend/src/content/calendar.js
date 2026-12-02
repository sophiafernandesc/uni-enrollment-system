/**
 * Academic calendar. Dates are calendar days ("2026-12-05") and go through formatDay/dayParts.
 * `end` is the last day of a range. An event with `live` takes its dates from the registration period
 * the secretary's office set in PalmNet for that semester; the dates written here are the fallback.
 */
export const CALENDAR_KINDS = {
  registration: 'Registration',
  classes: 'Classes',
  exams: 'Exams',
  break: 'No classes',
  billing: 'Tuition',
  event: 'Campus event',
}

export const TERMS = [
  {
    name: 'Fall 2026',
    events: [
      { date: '2026-11-23', end: '2026-12-11', kind: 'registration', live: 'Spring 2027', title: 'Spring 2027 registration on PalmNet', note: 'Choose 4 first-choice courses and up to 2 alternates. Closes Dec 11 at 11:59 p.m.', link: '/news/spring-2027-registration' },
      { date: '2026-11-26', end: '2026-11-27', kind: 'break', title: 'Thanksgiving break', note: 'Offices closed.' },
      { date: '2026-12-05', kind: 'event', title: 'Homecoming · 37th Swamp Bowl', note: 'Flamingos vs. Leonida State Gators at Deco Field.', link: '/athletics' },
      { date: '2026-12-07', kind: 'classes', title: 'Last day of fall classes' },
      { date: '2026-12-08', end: '2026-12-14', kind: 'exams', title: 'Fall final exams' },
      { date: '2026-12-14', kind: 'registration', title: 'Spring 2027 course status posted', note: 'Courses with fewer than 3 students are cancelled; alternates take their place in the order chosen.' },
      { date: '2026-12-18', kind: 'event', title: 'Fall commencement', note: 'Ocean Beach campus, 10:00 a.m.' },
      { date: '2026-12-19', end: '2027-01-10', kind: 'break', title: 'Winter break' },
    ],
  },
  {
    name: 'Spring 2027',
    events: [
      { date: '2027-01-11', kind: 'classes', title: 'First day of spring classes' },
      { date: '2027-01-18', kind: 'break', title: 'Martin Luther King Jr. Day', note: 'Offices closed.' },
      { date: '2027-01-22', kind: 'billing', title: 'Spring tuition due', note: 'Charged by Student Financial Services for your first-choice courses.' },
      { date: '2027-03-15', end: '2027-03-19', kind: 'break', title: 'Spring break' },
      { date: '2027-04-05', end: '2027-04-23', kind: 'registration', title: 'Fall 2027 registration on PalmNet' },
      { date: '2027-04-30', kind: 'classes', title: 'Last day of spring classes' },
      { date: '2027-05-03', end: '2027-05-07', kind: 'exams', title: 'Spring final exams' },
      { date: '2027-05-15', kind: 'event', title: 'Spring commencement', note: 'Ocean Beach campus, 10:00 a.m.' },
    ],
  },
]
