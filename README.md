# Apicoltura Alpina

Home illustrata e bottega, senza librerie: basta aprire `index.html`.

- `index.html`, `app.js`, `style.css`: la home
- `bottega.html`, `bottega.js`, `bottega.css`: la bottega, con carrello e ordine via mail
- `prodotti.js`: **prezzi e disponibilità**, si modificano qui
- `audio.js`, `suoni.js`: suoni della natura
- `assets/`: illustrazioni, dipinte dal codice in `tools/`

`index.html` e `bottega.html` nascono da `tools/template.html` e `tools/bottega.html`. Per rigenerarle:

```bash
python3 tools/build.py
```

## Licenze di terzi

- Regina Display deriva da Anton, SIL Open Font License 1.1 (`assets/regina-display-OFL.txt`)
- Suoni da Freesound, licenza CC0. Gli autori sono nel pannello "Crediti e cookie"
