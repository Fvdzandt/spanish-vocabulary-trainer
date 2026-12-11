/* Spaanse Woordentrainer 6.1 - patch voor app.js
   Voeg onderstaande functies toe in dezelfde module als de oefenlogica.
   Vervang de bestaande repeat.onclick en pas answer() aan zoals in de README.
*/
let lastCorrectSpanish = '';

function rememberCorrectSpanish(spanish) {
  lastCorrectSpanish = String(spanish || '').trim();
  const button = document.getElementById('repeat');
  if (button) button.disabled = !lastCorrectSpanish;
}

function replayCorrectSpanish() {
  if (!lastCorrectSpanish) return;
  if (!('speechSynthesis' in window)) {
    alert('Deze browser ondersteunt geen spraakuitspraak.');
    return;
  }
  window.speechSynthesis.cancel();
  const utterance = new SpeechSynthesisUtterance(lastCorrectSpanish.replaceAll('/', ' '));
  utterance.lang = 'es-ES';
  utterance.rate = 0.85;
  const voices = window.speechSynthesis.getVoices();
  utterance.voice = voices.find(v => v.lang.toLowerCase() === 'es-es')
    || voices.find(v => v.lang.toLowerCase().startsWith('es'))
    || null;
  window.speechSynthesis.speak(utterance);
}

rememberCorrectSpanish('');
document.getElementById('repeat').onclick = replayCorrectSpanish;
