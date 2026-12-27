---
title: 'Writeup di "Leviathan" (OverTheWire)'
date: 2021-10-05T22:26:00+02:00
categories: ["over-the-wire"]
art: "$_"
---
## DISCLAIMER

*Perché non è un vero writeup se non inizia con un disclaimer.*\
\
Questo writeup non vuole rovinare il gioco a nessuno. Le password sono omesse in tutto il documento e pubblicate in una tabella che trovi in fondo alla pagina.\
Se non hai ancora provato a risolvere il gioco per conto tuo, prova a seguire i suggerimenti nei prossimi paragrafi prima di prendere la via facile.\
\
*Link al [gioco](https://overthewire.org/wargames/leviathan/).*

## IL FILO ROSSO

C'è un tema comune a quasi tutte le sfide: cercare di capire come un eseguibile fa quello che deve fare, per sfruttarlo e ottenere l'accesso all'utente successivo, così da stampare la relativa password salvata in `/etc/leviathan_pass`.\
Nel dubbio, in pratica, cerca su Google ogni singola system call usata per trovare un exploit, prova qualcosa e lancia spesso `whoami`.

## SOLUZIONI SENZA SPOILER

# Leviathan 0:

Entra in ssh nella macchina.
```bash
ssh -p 2223 leviathan0@leviathan.labs.overthewire.org
```
# Leviathan 0 -> Leviathan 1:

Nella home di leviathan0 c'è una cartella ".backup". L'unico contenuto è un file bookmarks.html.
Lanciando `cat .backup/bookmarks.html | grep password` si ottiene:

```html
<dt>
  <a
    href="http://leviathan.labs.overthewire.org/passwordus.html | This will be fixed later, the password for leviathan1 is XXXXXXXXXX"
    ADD_DATE="1155384634"
    LAST_CHARSET="ISO-8859-1"
    id="rdf:#$2wIU71"
    >password to leviathan1</a
  >
</dt>
```

# Leviathan 1 -> Leviathan 2:

Nella home di leviathan1 c'è solo un eseguibile, "check". Lanciandolo chiede una password.
Ho controllato l'output di `strings` sul file e provato un paio di stringhe che avevano senso (cioè "love" e "pass"), senza successo.
Il file è SUID. L'ho analizzato con `strace`, ma non è saltato fuori niente di interessante. Allora ho provato con `ltrace` e...

# Leviathan 2 -> Leviathan 3:

Questo è stato un FUCKING BANGER. Mi ci sono voluti due giorni di tentativi ed errori, ma alla fine ce l'ho fatta.\
In pratica ho creato un file in una cartella sotto tmp e ci ho lanciato sopra `printfile`. Ha solo stampato il file. Che genialata.\
Stavo per mollare, ma poi eccola lì. `ltrace` ha salvato la giornata (di nuovo).

```bash
leviathan2@leviathan:~$ ltrace ./printfile /tmp/directory/test 
__libc_start_main(0x804852b, 2, 0xffffd774, 0x8048610 <unfinished ...>
access("/tmp/directory/test", 4)                                                     = 0
snprintf("/bin/cat /tmp/directory/test", 511, "/bin/cat %s", "/tmp/directory/test")  = 24
geteuid()                                                                            = 12002
geteuid()                                                                            = 12002
setreuid(12002, 12002)                                                               = 0
system("/bin/cat /tmp/directory/test" <no return ...>
--- SIGCHLD (Child exited) ---
<... system resumed> )                                                               = 0
+++ exited (status 0) +++
```
All'inizio pensavo di poter provare un payload contro la chiamata `snprintf`. Ho provato file stupidamente grandi, file binari, code injection. Niente.\
Poi ho cercato su Google "`access` system call vulnerability", ed eccola lì. Te la lascio cercare. Per farla breve, la system call `access` è così vulnerabile che **persino la sua man page ne sconsiglia l'uso**.\
Ho creato un file. Si chiamava "file ; bash". L'ho stampato con `printfile` e mi sono beccato un "no such file or directory".\
Pensavo di essere in un altro vicolo cieco, ma non riuscivo a modificare nessuno dei miei file. Ho deciso di guardare l'output di `whoami` ed ero, in effetti, leviathan3...

# Leviathan 3 -> Leviathan 4:

In pratica come l'1 -> 2. Ho usato `ltrace` sul binario e ho trovato la password...

# Leviathan 4 -> Leviathan 5:

Questo è stato facile. Nella home del livello c'è una cartella nascosta: `.trash`. Dentro c'è un eseguibile che, una volta lanciato, stampa una serie di numeri binari. Usando il nostro signore e salvatore `ltrace` si vede che sta mostrando il contenuto di una faccia conosciuta...

# Leviathan 5 -> Leviathan 6:

Come sopra: ho lanciato `ltrace` su `./leviathan5` e ho scoperto che faceva una `fopen` sul file "/tmp/file.log". Ho fatto un symlink della password in /etc/leviathan_pass/leviathan6 su /tmp/file.log e ho ottenuto la password che cercavo...

# Leviathan 6 -> Leviathan 7:

Qui bisogna programmare. Nella home c'era un eseguibile che chiedeva un numero di 4 cifre. Sai cosa vuol dire? È L'ORA DEL BRUTE-FORCE, BABY!
Ho tirato fuori questo:
```bash
#!/bin/bash

for i in {0000..9999} 
do
    ~/leviathan6 $i
done
```
Ci ha messo un po' (anzi, un bel po') a darmi una shell in cui ero l'utente leviathan7, ma ha funzionato...

## PASSWORD (SPOILER)

*Ti avevo avvisato. Torna su o ammetti la sconfitta.*\
\
*Volevi conquistare il leviatano, ma ti sei beccato solo la L.*\
\
*Come desideri.*

| Level          | Password   |
| -------------- | ---------- |
| Lev 0          | leviathan0 |
| Lev 0 -> Lev 1 | rioGegei8m |
| Lev 1 -> Lev 2 | ougahZi8Ta |
| Lev 2 -> Lev 3 | Ahdiemoo1j |
| Lev 3 -> Lev 4 | vuH0coox6m |
| Lev 4 -> Lev 5 | Tith4cokei |
| Lev 5 -> Lev 6 | UgaoFee4li |
| Lev 6 -> Lev 7 | ahy7MaeBo9 |
