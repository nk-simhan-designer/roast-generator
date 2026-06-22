const roastTemplates = [
  "Imagine '{situation}' and still expecting success. Bold strategy.",
  "'{situation}' sounds like a side quest nobody accepted.",
  "After '{situation}', even the loading screen gave up.",
  "'{situation}' is proof that confidence and skill are not the same thing.",
  "Scientists are still studying how '{situation}' happened.",
  "'{situation}' has the same energy as forgetting your password after resetting it.",
  "Congratulations. '{situation}' unlocked a new level of confusion.",
  "'{situation}' sounds like a bug report from real life.",
  "If '{situation}' were an exam answer, the examiner would need therapy.",
  "'{situation}' deserves its own warning label.",
];

function generateRoast() {
  const situationInput = document.getElementById('situation');
  const output = document.getElementById('output');

  const situation = situationInput.value.trim();

  if (situation === '') {
    output.textContent = 'Please enter a situation first.';
    return;
  }

  const randomIndex = Math.floor(Math.random() * roastTemplates.length);

  const roast = roastTemplates[randomIndex].replace('{situation}', situation);

  output.textContent = roast;
}
