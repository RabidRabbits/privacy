const query = new URLSearchParams(location.search);
const fragment = new URLSearchParams(location.hash.slice(1));
const read = (key) => fragment.get(key) ?? query.get(key);

history.replaceState(null, '', location.pathname);

const title = document.getElementById('titolo');
const message = document.getElementById('messaggio');

if (read('error') || read('error_code') || read('error_description')) {
  title.textContent = 'Non è stato possibile confermare il link';
  message.textContent =
    'Il link potrebbe essere scaduto o già utilizzato. Se hai già confermato il tuo indirizzo, apri Rabbit’s Den e accedi.';
} else if (query.get('code') || (read('type') === 'signup' && fragment.get('access_token'))) {
  title.textContent = 'Registrazione confermata!';
  message.textContent =
    'Il tuo indirizzo email è stato confermato. Puoi tornare su Rabbit’s Den e accedere con l’email e la password che hai scelto.';
}
