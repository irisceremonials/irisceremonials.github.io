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

Menu e pulsanti social sono ripetuti in ogni pagina: se cambia una voce, va cambiata in tutte e quattro.

## Modulo contatti

GitHub Pages non può inviare email, quindi i messaggi passano da [Web3Forms](https://web3forms.com), che li manda all'email con cui è stata creata la chiave.

La chiave è in `contact.html`, nel campo `access_key`. È pubblica per come funziona il servizio: serve solo a mandare messaggi a quell'email. Per cambiare destinatario si crea una nuova chiave su Web3Forms e si sostituisce lì.
