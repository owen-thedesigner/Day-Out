// ===============================
// ELEMENTS
// ===============================

const moodButtons = document.querySelectorAll(".mood-btn");
const peopleButtons = document.querySelectorAll(".number-btn");
const budgetButtons = document.querySelectorAll(".budget-btn");

const generateButton = document.getElementById("generate-btn");
const resultCard = document.getElementById("result");

const againButton = document.getElementById("again-btn");
const restartButton = document.getElementById("restart-btn");
const closeButton = document.getElementById("close-result");


// ===============================
// USER CHOICES
// ===============================

let selectedMood = null;
let selectedPeople = null;
let selectedBudget = null;


// ===============================
// SELECT BUTTON FUNCTION
// ===============================

function selectButton(button, group) {

  group.forEach(item => {
    item.classList.remove("active");
  });

  button.classList.add("active");

}


// ===============================
// MOOD SELECTION
// ===============================

moodButtons.forEach(button => {

  button.addEventListener("click", () => {

    selectedMood = button.dataset.mood;

    selectButton(button, moodButtons);

  });

});


// ===============================
// PEOPLE SELECTION
// ===============================

peopleButtons.forEach(button => {

  button.addEventListener("click", () => {

    selectedPeople = button.dataset.people;

    selectButton(button, peopleButtons);

  });

});


// ===============================
// BUDGET SELECTION
// ===============================

budgetButtons.forEach(button => {

  button.addEventListener("click", () => {

    selectedBudget = button.dataset.budget;

    selectButton(button, budgetButtons);

  });

});


// ===============================
// ACTIVITY DATABASE
// ===============================

const activities = [

  // ADVENTURE

  {
    mood: "adventure",
    title: "Explore Somewhere You've Never Been",
    emoji: "🗺️",
    description:
      "Pick a random spot you've never visited and spend the day exploring with zero real plan.",
    time: "2–5 hours",
    cost: "Free–$20",
    people: "Best with 1–5 people"
  },

  {
    mood: "adventure",
    title: "Beach Mission",
    emoji: "🏖️",
    description:
      "Grab snacks, music, and make a full beach day out of it.",
    time: "3–6 hours",
    cost: "$0–$25",
    people: "Best with 1–6 people"
  },

  {
    mood: "adventure",
    title: "Random Destination Challenge",
    emoji: "📍",
    description:
      "Close your eyes, pick a direction, and find something interesting within an hour.",
    time: "2–4 hours",
    cost: "$0–$30",
    people: "Any group size"
  },


  // CHILL

  {
    mood: "chill",
    title: "Movie + Food Night",
    emoji: "🍿",
    description:
      "Everyone brings or picks something to eat, then find the most ridiculous movie possible.",
    time: "2–4 hours",
    cost: "$5–$20",
    people: "Best with 1–6 people"
  },

  {
    mood: "chill",
    title: "Sunset Mission",
    emoji: "🌅",
    description:
      "Find a good spot, bring drinks or snacks, and just hang until the sun goes down.",
    time: "1–3 hours",
    cost: "Free–$10",
    people: "Best with 1–5 people"
  },

  {
    mood: "chill",
    title: "Late Night Drive",
    emoji: "🚗",
    description:
      "Make a playlist, grab snacks, and just drive around with absolutely nowhere important to be.",
    time: "1–3 hours",
    cost: "$5–$25",
    people: "Best with 1–4 people"
  },


  // COMPETITIVE

  {
    mood: "competitive",
    title: "Bowling Battle",
    emoji: "🎳",
    description:
      "Create a tournament bracket and keep score. Loser has to buy snacks.",
    time: "1–3 hours",
    cost: "$10–$30",
    people: "Best with 2–8 people"
  },

  {
    mood: "competitive",
    title: "Mini Golf Championship",
    emoji: "⛳",
    description:
      "No casual rules. Keep score and crown a champion.",
    time: "1–3 hours",
    cost: "$10–$25",
    people: "Best with 2–6 people"
  },

  {
    mood: "competitive",
    title: "The $10 Challenge",
    emoji: "🏆",
    description:
      "Give everyone the same small budget and compete to have the best day possible.",
    time: "2–5 hours",
    cost: "$10 each",
    people: "Best with 2–6 people"
  },


  // CREATIVE

  {
    mood: "creative",
    title: "Make a Terrible Movie",
    emoji: "🎥",
    description:
      "Write a dumb plot in five minutes and film the entire thing on your phones.",
    time: "2–5 hours",
    cost: "Free",
    people: "Best with 2+ people"
  },

  {
    mood: "creative",
    title: "Photo Challenge",
    emoji: "📸",
    description:
      "Give everyone a list of weird things to photograph and see who gets the best shots.",
    time: "1–3 hours",
    cost: "Free",
    people: "Best with 1+ people"
  },

  {
    mood: "creative",
    title: "Build Something Random",
    emoji: "🛠️",
    description:
      "Find random stuff around the house and see what ridiculous creation you can make.",
    time: "1–3 hours",
    cost: "Free–$15",
    people: "Any group size"
  },


  // SOCIAL

  {
    mood: "social",
    title: "Food Crawl",
    emoji: "🍔",
    description:
      "Don't eat at one place. Get appetizers, meals, and dessert from different spots.",
    time: "2–4 hours",
    cost: "$15–$40",
    people: "Best with 2–6 people"
  },

  {
    mood: "social",
    title: "Arcade Night",
    emoji: "🕹️",
    description:
      "Play everything, keep score, and see who ends up spending all their money on tickets.",
    time: "2–4 hours",
    cost: "$15–$40",
    people: "Best with 2–8 people"
  },

  {
    mood: "social",
    title: "Go Somewhere New",
    emoji: "🚶",
    description:
      "Find a place nobody in the group has been before and make that today's mission.",
    time: "2–5 hours",
    cost: "Depends",
    people: "Best with 2+ people"
  }

];


// ===============================
// GET RANDOM ACTIVITY
// ===============================

function getActivity() {

  let possibleActivities;

  // If Surprise Me is selected,
  // use every activity

  if (selectedMood === "random") {

    possibleActivities = activities;

  } else {

    possibleActivities = activities.filter(activity => {
      return activity.mood === selectedMood;
    });

  }


  // If somehow nothing matches,
  // use everything

  if (possibleActivities.length === 0) {
    possibleActivities = activities;
  }


  const randomIndex = Math.floor(
    Math.random() * possibleActivities.length
  );

  return possibleActivities[randomIndex];

}


// ===============================
// SHOW ACTIVITY
// ===============================

function showActivity() {

  // Require mood and people

  if (!selectedMood || !selectedPeople) {

    generateButton.innerHTML = `
      <span>Pick a vibe and group size first 👀</span>
    `;

    setTimeout(() => {

      generateButton.innerHTML = `
        <span>Find our plan</span>
        <span class="arrow">→</span>
      `;

    }, 1800);

    return;
  }


  const activity = getActivity();


  // Fill in result

  document.getElementById("result-emoji").textContent =
    activity.emoji;

  document.getElementById("result-title").textContent =
    activity.title;

  document.getElementById("result-description").textContent =
    activity.description;

  document.getElementById("result-time").textContent =
    activity.time;

  document.getElementById("result-cost").textContent =
    activity.cost;

  document.getElementById("result-people").textContent =
    activity.people;


  // Show card

  resultCard.classList.remove("hidden");


  // Scroll to result

  setTimeout(() => {

    resultCard.scrollIntoView({
      behavior: "smooth",
      block: "center"
    });

  }, 100);

}


// ===============================
// GENERATE BUTTON
// ===============================

generateButton.addEventListener("click", showActivity);


// ===============================
// TRY ANOTHER
// ===============================

againButton.addEventListener("click", () => {

  const oldTitle =
    document.getElementById("result-title").textContent;

  let activity = getActivity();

  // Try not to give exact same result

  let attempts = 0;

  while (
    activity.title === oldTitle &&
    attempts < 10
  ) {

    activity = getActivity();

    attempts++;

  }


  document.getElementById("result-emoji").textContent =
    activity.emoji;

  document.getElementById("result-title").textContent =
    activity.title;

  document.getElementById("result-description").textContent =
    activity.description;

  document.getElementById("result-time").textContent =
    activity.time;

  document.getElementById("result-cost").textContent =
    activity.cost;

  document.getElementById("result-people").textContent =
    activity.people;


  // Replay animation

  resultCard.style.animation = "none";

  setTimeout(() => {
    resultCard.style.animation = "resultIn 0.45s ease";
  }, 10);

});


// ===============================
// CLOSE RESULT
// ===============================

closeButton.addEventListener("click", () => {

  resultCard.classList.add("hidden");

});


// ===============================
// START OVER
// ===============================

restartButton.addEventListener("click", () => {

  selectedMood = null;
  selectedPeople = null;
  selectedBudget = null;


  moodButtons.forEach(button => {
    button.classList.remove("active");
  });

  peopleButtons.forEach(button => {
    button.classList.remove("active");
  });

  budgetButtons.forEach(button => {
    button.classList.remove("active");
  });


  resultCard.classList.add("hidden");


  window.scrollTo({
    top: 0,
    behavior: "smooth"
  });

});