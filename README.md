# Sito SIFT: sorgenti

Questo ramo (`sorgenti`) contiene i file da modificare. Il ramo `main` contiene il sito già costruito, quello che si vede su https://www.sifttechnology.com: non va modificato a mano, perché ogni pubblicazione lo sostituisce per intero.

## Lavorare sul sito

Serve Node 22 o successivo.

```bash
npm ci
npm run dev      # anteprima in italiano su http://localhost:4390
npm run build    # sito completo, italiano e inglese, in dist/
npm run preview  # guarda dist/ su http://localhost:4391
```

- `src/`: pagine, componenti, stili e demo.
- `inglese/`: testi inglesi (`testi.mjs`) e dati inglesi della demo. Se cambi un testo in `src`, aggiorna anche la coppia qui: se manca, la build si ferma e dice quale.
- `public/`: file copiati così come sono.
- `da-conservare/`: file del vecchio sito che devono restare allo stesso indirizzo.
- `DESIGN.md`: regole di grafica, movimento e colori.

La lingua si sceglie da sola in base al browser. Per provare: `?lingua=it` oppure `?lingua=en`.

## Pubblicare

1. Salva le modifiche in questo ramo (commit e push).
2. Costruisci il sito con `npm run build`.
3. Porta il contenuto di `dist/` nel ramo `main`:

```bash
git fetch origin
git worktree add ../sito-pubblicato main
git -C ../sito-pubblicato pull --ff-only
rsync -a --delete --exclude .git dist/ ../sito-pubblicato/
git -C ../sito-pubblicato add -A
git -C ../sito-pubblicato commit -m "Descrizione delle modifiche"
git -C ../sito-pubblicato push origin main
git worktree remove ../sito-pubblicato
```

Prima di pubblicare controlla che nessuno abbia modificato `main` a mano: quelle modifiche andrebbero perse. Dopo il push servono uno o due minuti.
