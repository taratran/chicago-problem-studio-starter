// cards.js - the problem card deck. Facilitators can edit or add cards here.
const problemCards = [
  { tag: "Getting around", title: "The commute",
    body: "Getting to school on the CTA is confusing when routes change or trains are late.",
    who: "Picture this: a freshman taking the train alone for the first time." },
  { tag: "Free time", title: "Nothing to do?",
    body: "There are free things to do in Chicago every weekend, but nobody knows where to find them.",
    who: "Picture this: a teen with no budget and a free Saturday." },
  { tag: "School life", title: "Study spot",
    body: "It's hard to find a quiet place with wifi to study after school.",
    who: "Picture this: a student who can't study at home." },
  { tag: "Food", title: "What's for dinner",
    body: "Some neighborhoods have fewer places to buy fresh, affordable food.",
    who: "Picture this: a family trying to eat well on a budget." },
  { tag: "Community", title: "Lend a hand",
    body: "Students need volunteer hours, but finding places that welcome teens is hard.",
    who: "Picture this: a junior who needs 20 service hours by spring." },
  { tag: "Wellbeing", title: "Someone to talk to",
    body: "Teens don't always know where to go when they need support.",
    who: "Picture this: a student who's stressed and doesn't want to ask out loud." }
];

let draws = 0;
const MAX_DRAWS = 2; // first draw + one redraw

document.getElementById("draw").addEventListener("click", function () {
  if (draws >= MAX_DRAWS) return;
  const card = problemCards[Math.floor(Math.random() * problemCards.length)];
  document.getElementById("card-tag").textContent = card.tag;
  document.getElementById("card-title").textContent = card.title;
  document.getElementById("card-body").textContent = card.body;
  document.getElementById("card-who").textContent = card.who;
  document.getElementById("card").classList.remove("hidden");
  draws++;
  const left = MAX_DRAWS - draws;
  document.getElementById("redraws").textContent =
    left > 0 ? "Not feeling it? You have 1 redraw left." : "This is your problem. Time to build!";
  if (left === 0) document.getElementById("draw").disabled = true;
  else document.getElementById("draw").textContent = "Redraw";
});
