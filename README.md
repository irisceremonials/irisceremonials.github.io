# irisceremonials.github.io

Sito del duo Iris Ceremonials. HTML, Bootstrap 5.2.3 e JavaScript, senza build: si modifica un file e si fa commit.

Il sito è in due lingue: le pagine in italiano sono nella cartella principale, quelle in inglese in `en/`. Il menu passa da una lingua all'altra restando sulla stessa pagina.

| Italiano | Inglese | Contenuto |
|---|---|---|
| `index.html` | `en/index.html` | Home |
| `artists.html` | `en/artists.html` | Le Artiste |
| `portfolio.html` | `en/portfolio.html` | La Cerimonia, L'Aperitivo e i video |
| `contact.html` | `en/contact.html` | Contatti, con il modulo |
| `privacy.html` | `en/privacy.html` | Informativa sulla privacy |

| File | Contenuto |
|---|---|
| `css/styles.css` | Colori, caratteri e impaginazione |
| `js/scripts.js` | Barra del menu su telefono e invio del modulo contatti |
| `assets/img/` | Foto ottimizzate usate dal sito |
| `foto/` | Foto originali, non pubblicate sul sito (vedi `_config.yml`) |

Se cambia un testo, un video o una foto, va aggiornato in tutte e due le lingue. Menu e pulsanti social sono ripetuti in ognuna delle dieci pagine.

## Modulo contatti

GitHub Pages non può inviare email, quindi i messaggi passano da [Web3Forms](https://web3forms.com), che li manda all'email con cui è stata creata la chiave.

La chiave è in `contact.html` e in `en/contact.html`, nel campo `access_key`. È pubblica per come funziona il servizio: serve solo a mandare messaggi a quell'email. Per cambiare destinatario si crea una nuova chiave su Web3Forms e si sostituisce in entrambe le pagine.
