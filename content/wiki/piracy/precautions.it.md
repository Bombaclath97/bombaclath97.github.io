---
title: "Precauzioni"
date: 2026-12-27T19:28:56+01:00
art: "(X_X)"          # text on the coloured card, when there is no image
# categories: []
---

## Perché le precauzioni sono importanti?

{{< quote author="Alestorm" source="Drink" >}}
Piracy is a crime, and crime doesn't pay.
{{< /quote >}}

Quando fai qualcosa di illegale, la prima cosa da ricordare è coprire sempre le
tue tracce. Vale sia per i crimini veri e propri, come la violenza _(non che io
sia un esperto in materia)_, sia per i crimini contro le superpotenze
capitaliste, come la pirateria. Vale soprattutto in UE, e più che mai in Italia
(grazie AGCOM, figli di puttana), dove [hanno iniziato a multare](<https://en.ilsole24ore.com/art/end-user-piracy-first-2266-fines-imposed-AHWIkzk>)
anche gli utenti finali.

E **andrà** peggio. La pirateria è sempre più popolare, grazie agli abbonamenti
sempre più cari e a un catalogo sempre più frammentato tra tutti i vari provider
del cazzo (al momento: Amazon, Netflix, Disney, HBO, Sky, Apple, Paramount,
Discovery, e chi più ne ha più ne metta). Aspettati quindi che i governi, su
pressione delle stesse aziende che stai **presumibilmente** derubando, si
inventino nuove misure per rendere molto salato il farsi beccare.

Questa pagina è una piccola raccolta di tutti i rischi che corri piratando e di
come rendere molto più difficile farsi beccare. Ho diviso il modello di rischio
in quattro livelli, dalle basi alla roba più avanzata:

0. `graziearcazzo`
1. `Questa la sapevo`
2. `Ma davvero?`
3. `Meno male che me l'hai detto, cazzo`

## Cosa può essere usato contro di te

Molti pensano che per risalire a te e alle tue attività illecite si possa usare
solo il tuo IP. È vero che l'IP va protetto e non va lasciato in giro, perché
rende il lavoro delle autorità parecchio facile, ma non è l'unica cosa che si può
usare:

- **Il tuo nome**, se lo usi per registrarti su un sito
- **La tua email**, soprattutto quella che usi per tutto il resto
- **I tuoi pagamenti**: carta, bonifico o PayPal portano dritti a te
- **Il tuo nickname**, se è lo stesso che usi ovunque
- **Cookie e login**: se resti collegato a Google, la VPN non ti salva
- **Il fingerprint del browser**: risoluzione dello schermo, font, fuso orario e
  così via possono formare qualcosa di quasi unico
- **Le tue query DNS**, che se escono fuori dalla VPN possono dire al tuo ISP
  quali siti visiti

A dire il vero, nessuna di queste cose conta molto da sola. Mettine insieme due o
tre e voilà, hai... te.

## I `graziearcazzo`

### Non usare il portatile del lavoro

Il software che ci gira è praticamente una collezione di spyware e malware. Non
puoi pensare di fare NIENTE su un portatile aziendale senza essere tracciato.

> [!WARNING]
> Già che ci sei, dai per scontato che il portatile del lavoro sia un keylogger.
> Non usarci la tua password principale, amico

### Usa solo fonti affidabili per TUTTO

No, non puoi cercare `GTA VI crack download` su Google e pensare di non beccarti
un malware. Vale anche per lo streaming (ne parliamo dopo): non puoi contare sul
fatto che dall'altra parte ci sia un pirata amichevole che fa condivisione etica.

Come riconosci una fonte affidabile? Esiste da un po', qualcuno la modera e chi
carica i file ha una reputazione da perdere. Leggi i commenti prima di scaricare:
se qualcosa non va, di solito qualcuno l'ha già urlato. Un sito a caso pieno di
finti pulsanti "DOWNLOAD NOW" non lo è.

> [!TIP]
> Il megathread di `r/piracy` è una fonte **fantastica** di siti da cui scaricare
> roba. Lo trovi [a questo link](https://www.reddit.com/r/Piracy/wiki/megathread/)

### Usa sempre una VPN

Il tuo IP può essere usato, e VERRÀ usato, per ricondurre a te tutte le tue
porcate. Una VPN nasconde il tuo IP a chi condivide con te, e quello che fai al
tuo ISP. **Non** ti rende invisibile: il fornitore della VPN il tuo traffico lo
può vedere, e se fai login o paghi col tuo vero nome, sei sempre tu. In giro ci
sono opzioni solide ed economicissime, per esempio
[Mullvad VPN](https://mullvad.net/it/vpn), a soli 5 € al mese!

Sì, li vale. Sempre.

## I `Questa la sapevo`

### Controlla **sempre** le estensioni dei file che scarichi

Stai scaricando un film? NON deve essere un `.exe`. Queste sono le principali
estensioni che dovresti aspettarti quando scarichi qualcosa. Non è qui? Non. Ti.
Fidare.

| Contenuto | Estensioni |
| - | - |
| Film / Serie TV | `.mkv`, `.mp4`, `.avi` |
| Sottotitoli | `.srt`, `.ass`, `.vtt` |
| Libri | `.epub`, `.pdf`, `.mobi`, `.azw3` |
| Fumetti / Manga | `.cbz`, `.cbr` |
| Musica | `.flac`, `.mp3`, `.m4a`, `.ogg`, `.opus` |
| Software / Giochi (Windows) | `.exe`, `.msi`, `.iso`, `.zip`, `.7z`, `.rar` |
| Software / Giochi (Linux) | `.AppImage`, `.tar.gz`, `.sh`, `.deb`, `.rpm` |
| Software (macOS) | `.dmg`, `.pkg` |
| Software (Android) | `.apk` |

Per film, libri e musica, l'estensione giusta è un buon segno. Per il software non
ti dice **niente** sulla sicurezza: un `.exe`, un `.sh` o uno `.zip` possono
essere in questa lista ed essere comunque malware. Lì conta solo la fonte.

> [!WARNING]
> Windows di default nasconde le estensioni, quindi `film.mp4.exe` sembra
> `film.mp4`. Attiva "Estensioni nomi file" in Esplora file.

## I `Ma davvero?`

### Non usare Google Chrome

Vai a rubare in casa dei ladri? Nella vita di tutti i giorni usa quello che ti
pare, adesso non mi metto a fare guerre tra browser. Per piratare? Meglio un
browser basato su Gecko che punti ad anonimizzare la sessione, come Mullvad
Browser o Tor Browser (sì, Tor lo puoi usare anche per navigare normalmente!)

> [!TIP]
> Mullvad Browser è fatto per essere usato con una VPN, quindi fallo. Tor è
> un'altra storia: il Tor Project sconsiglia di combinarlo con una VPN se non sai
> cosa stai facendo. Più strati non vuol dire automaticamente meglio.

> [!CAUTION]
> **Non** usare i torrent su Tor. Può far trapelare il tuo vero IP, e intasa una
> rete di cui certe persone hanno davvero bisogno.

### Preferisci sempre i torrent a streaming e download diretti

Lo so, lo streaming è comodo: clicchi e guardi. Ma guarda dove stai cliccando. I
siti di streaming gratis i soldi in qualche modo li fanno, e di solito con popup,
finti tasti play e pubblicità che non faresti vedere al tuo peggior nemico. I
download diretti non sono tanto meglio: un solo host, link che muoiono e il
classico archivio che per darti la password vuole che tu "completi un sondaggio".

I torrent invece ti danno:

- **Un file che puoi controllare** prima di aprirlo (vedi la tabella delle
  estensioni qui sopra)
- **Il parere degli altri**: commenti, seeder e reputazione di chi carica ti
  dicono parecchio prima ancora di scaricare
- **Qualità migliore**, perché nessuno deve farlo passare per un player gratuito
- **Download che puoi riprendere**, e che non muoiono quando muore un server

Non è tutto rose e fiori, però:

| | Malware e pubblicità truffa | Chi vede il tuo IP | Fai upload? |
| - | - | - | - |
| Streaming | Tanti | Il sito | Di solito no |
| Download diretto | Tanti | L'host del file | No |
| Torrent | Meno, con fonti affidabili | **Tutti quelli nello swarm** | **Sì** |

Quindi il torrent è la scelta migliore per il tuo computer e i tuoi occhi, ma la
peggiore per farsi beccare se lo usi a culo scoperto. Perciò:

> [!BANGER]
> Niente. Torrent. Senza. Una. VPN!

## I `Meno male che me l'hai detto, cazzo`

### Quando usi i torrent, stai anche caricando

BitTorrent condivide i pezzi che hai già mentre stai ancora scaricando. Per la
legge non ti stai solo prendendo una copia, la stai distribuendo, e di solito è
trattata molto più seriamente. Chiudere il client quando hai finito limita la
cosa, non la annulla.

### Controlla che non ci siano leak

Che la VPN sia "accesa" non significa che ci passi tutto. Le query DNS e WebRTC
possono ancora tradirti. Spendi trenta secondi sul
[controllo di connessione di Mullvad](https://mullvad.net/it/check) dopo aver
configurato tutto, e di nuovo dopo gli aggiornamenti grossi.

### Dai al tuo io pirata un'identità tutta sua

Ricordi la lista all'inizio? Usa un'email separata, un nickname mai usato da
nessun'altra parte, una password unica e un profilo del browser a parte. Se
quell'identità salta fuori, deve portare a un vicolo cieco, non a te.
