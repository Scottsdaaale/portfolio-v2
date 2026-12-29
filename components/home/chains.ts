/** [title, explanation, is it a check?] */
export type Link = [string, string, boolean?];

export const CHAINS: { name: string; color: string; links: Link[] }[] = [
  {
    name: "A lead fills out a form",
    color: "#3fd6c0",
    links: [
      ["Save the lead first", "The rest runs in the background. If a later step fails, the lead is still there to retry."],
      ["Is this person already in the CRM?", "If so, that record gets updated instead of a second one being added.", true],
      ["Is their company?", "It compares names and email domains, and only accepts a match of 90% or better.", true],
      ["Fill in the CRM", "Lead source, type of organization, and whether they're already a client."],
      ["Add them to the EMP", "They're tagged by audience, so they get emails meant for their kind of work."],
      ["Send the right email", "A webinar confirmation or a welcome discount, depending on the form."],
    ],
  },
  {
    name: "Someone books a demo",
    color: "#8ab4f8",
    links: [
      ["Is this their first booking?", "Rescheduling doesn't send another confirmation, and the first campaign keeps the credit.", true],
      ["Mark them as booked", "The EMP stops asking them to book a demo."],
      ["Send a confirmation", "It shows the time in their own time zone."],
      ["Did they use the shared booking link?", "If they booked through a sales rep's personal link, the CRM is left alone.", true],
      ["Update the CRM", "Sales can see the demo and the campaign that led to it."],
    ],
  },
  {
    name: "Someone buys a course",
    color: "#ffc93c",
    links: [
      ["Work out who they are", "Their audience comes from the course they bought, and their state from the zip code."],
      ["Are they already getting follow-ups?", "If so, the new course joins the emails they're due, so they don't get two sets.", true],
      ["Send the first email", "It suggests what to take next, and leaves out anything they've already bought."],
      ["Schedule days 5 and 15", "Both dates are set once, at the time of purchase."],
      ["Is it really time to send?", "Each email is checked again on its day, so none goes out early or twice.", true],
    ],
  },
  {
    name: "A company signs up",
    color: "#b49cff",
    links: [
      ["Save them in the CRM", "This comes first, so their details are safe whatever happens next."],
      ["Set up the company", "It gets its own space on the course platform."],
      ["Create the manager's account", "They're emailed a link to choose a password."],
      ["Assign their courses", "The ones they picked on the form are ready when they log in."],
      ["Did every step work?", "If the course platform fails, their course list goes to the CRM so a person can finish the job.", true],
    ],
  },
  {
    name: "A company becomes a client",
    color: "#6fcf7c",
    links: [
      ["Notice the change", "Someone in sales marks the company as a client in the CRM. That's the only manual step."],
      ["Find everyone who works there", "One company can mean dozens of contacts."],
      ["What's different?", "Each contact is compared with the EMP, and the ones already up to date are skipped.", true],
      ["Mark them as clients", "Emails meant for new leads stop for all of them."],
    ],
  },
  {
    name: "A support ticket is resolved",
    color: "#ff7fb0",
    links: [
      ["Wait a day", "The help desk is checked every hour for tickets resolved 24 hours ago."],
      ["Has this ticket been handled?", "Every ticket is logged, so none gets two surveys.", true],
      ["Did they get a survey this week?", "Nobody gets more than one in seven days, however many tickets they open.", true],
      ["Send the survey", "The result is logged whether it was sent, skipped, or failed."],
    ],
  },
];
