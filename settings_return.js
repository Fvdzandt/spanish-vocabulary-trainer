/* Spaanse Woordentrainer 6.7: terug naar Settings vanuit subvensters.
   Voeg dit script toe in index.html, na de bestaande Settings-scriptcode.
*/
(function () {
  const settings = document.getElementById('settingsDialog');
  if (!settings) return;
  const subdialogs = [
    ['aboutBtn', 'about'],
    ['adminBtn', 'adminDialog']
  ];
  for (const [buttonId, dialogId] of subdialogs) {
    const button = document.getElementById(buttonId);
    const dialog = document.getElementById(dialogId);
    if (!button || !dialog) continue;
    let returnToSettings = false;
    button.addEventListener('click', function () {
      returnToSettings = settings.open;
    }, {capture: true});
    dialog.addEventListener('close', function () {
      if (!returnToSettings) return;
      returnToSettings = false;
      if (!settings.open) settings.showModal();
    });
  }
})();
