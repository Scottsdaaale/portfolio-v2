export const SYSTEMS = ["Website", "Stripe", "Calendly", "EMP", "CRM"];

/** [index into SYSTEMS, when, title, explanation] */
export type Step = [number, string, string, string];

export const JOURNEYS: { name: string; color: string; steps: Step[] }[] = [
  {
    name: "Wants a demo",
    color: "#3fd6c0",
    steps: [
      [0, "Day 1", "Fills out the contact form", "The form also notes where they came from and what kind of organization they're with."],
      [4, "Same minute", "Sales can see them", "They're in the CRM right away, so nobody has to copy anything over."],
      [3, "Week 1", "Gets the first email", "The EMP starts a weekly series inviting them to book a demo."],
      [2, "Week 3", "Books a demo", "They pick a time themselves, and Calendly tells the other systems."],
      [3, "Same minute", "The reminders stop", "They get a confirmation, and nobody asks them to book something they already booked."],
      [4, "Same minute", "Their history stays put", "The CRM marks the demo as scheduled. If a sales rep already had this person, they still do."],
    ],
  },
  {
    name: "Joins a webinar",
    color: "#b49cff",
    steps: [
      [0, "Day 1", "Signs up", "The form only asks for an email, name, role, and organization."],
      [3, "Same minute", "Gets a confirmation", "It has the Zoom link, a button to add it to their calendar, and a short optional survey."],
      [4, "Same minute", "Sales can see it too", "The CRM records which webinar they picked and what kind of organization they're with."],
      [3, "That week", "Gets reminders", "Every webinar has its own list in the EMP, and that list sends the reminders."],
      [0, "Two months later", "Signs up for another one", "It's the same person with a new webinar, which is where records usually get messy."],
      [4, "Same minute", "Both webinars are on record", "The new one is added next to the first, so their whole history is in one place."],
    ],
  },
  {
    name: "Buys a course",
    color: "#ffc93c",
    steps: [
      [0, "Day 1", "Buys a course", "They check out on the website like they would anywhere else."],
      [1, "Same minute", "The payment goes through", "Stripe tells the rest of the system what they bought."],
      [3, "Same day", "Gets the first email", "It recommends what to take next, based on what they bought."],
      [1, "Day 3", "Buys another one", "This could have started the emails over. Instead, the new course joins the series they're already in."],
      [3, "Day 5", "Gets one email, not two", "The next email was already scheduled. Now it covers both courses."],
      [3, "Day 15", "Gets the last email", "The series ends here, and it includes anything else they bought along the way."],
    ],
  },
  {
    name: "Clicks a campaign",
    color: "#8ab4f8",
    steps: [
      [3, "Day 1", "Gets a campaign", "It's one of 187 that went out that year."],
      [0, "Same day", "Clicks through", "The link remembers which campaign brought them to the website."],
      [2, "Same day", "Books a demo", "Calendly passes the campaign along with the booking."],
      [4, "Same minute", "The CRM is updated", "It adds them, or updates their record if they're already there."],
      [3, "Same minute", "Gets a confirmation", "The email platform marks them as booked."],
      [4, "Later", "Shows up in the report", "Bookings get matched to campaigns, so the team can see which ones worked."],
    ],
  },
];
