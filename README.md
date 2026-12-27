# irisceremonials.github.io

Sito del duo Iris Ceremonials. HTML, Bootstrap 5.2.3 e JavaScript, senza build: si modifica un file e si fa commit.

| File | Contenuto |
|---|---|
| `index.html` | Home |
| `artists.html` | The Artists |
| `portfolio.html` | Portfolio |
| `contact.html` | Contact, con il modulo |
| `css/styles.css` | Colori, caratteri e impaginazione |
| `js/scripts.js` | Invio del modulo contatti |
| `assets/img/` | Foto ottimizzate usate dal sito |
| `foto/` | Foto originali, non pubblicate sul sito (vedi `_config.yml`) |

Menu e pulsanti social sono ripetuti in ogni pagina: se cambia una voce, va cambiata in tutte e quattro. Il pulsante TikTok non ha ancora un link: nel footer, al posto di `role="link" aria-disabled="true"` va messo `href="..." target="_blank" rel="noopener"`.

## Attivare il modulo contatti

GitHub Pages non può inviare email, quindi serve un servizio esterno.

1. Creare un modulo su [Formspree](https://formspree.io) con l'email che deve ricevere i messaggi.
2. Copiare l'indirizzo del modulo, del tipo `https://formspree.io/f/abcdwxyz`.
3. In `contact.html` inserirlo in `data-endpoint=""`.

Finché `data-endpoint` è vuoto, chi preme "Send" legge che il modulo non è ancora attivo.
