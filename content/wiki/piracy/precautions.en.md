---
title: "Precautions"
date: 2026-12-27T19:28:56+01:00
art: "(X_X)"          # text on the coloured card, when there is no image
# categories: []
---

## Why are precautions important?

{{< quote author="Alestorm" source="Drink" >}}
Piracy is a crime, and crime doesn't pay.
{{< /quote >}}

When you're doing something illegal, the first thing to remember is to always
cover your tracks. This goes both for actual crimes, like violence _(not that I'm
an expert on the subject)_, and for crimes against capitalist superpowers, like
piracy. It's especially true in the EU, and above all in Italy (thank you AGCOM,
you sons of bitches), where end users have [started getting fined](<https://en.ilsole24ore.com/art/end-user-piracy-first-2266-fines-imposed-AHWIkzk>).

And it **will** get worse. Piracy keeps getting more popular, thanks to rising
subscription prices and a catalogue that's ever more fragmented across all the
various fucking providers (currently: Amazon, Netflix, Disney, HBO, Sky, Apple,
Paramount, Discovery, and so on and so forth). So expect governments, lobbied by
the very companies you are **allegedly** stealing from, to come up with new
measures that make getting caught extremely expensive.

This page is a small collection of all the risks involved in pirating and
how to make it much harder to get caught. I will divide the risk model
into four levels, from the basics to the more advanced stuff:

0. `duuuuh`
1. `I already knew that`
2. `What, really?`
3. `Oh thank fuck you told me that`

## What can be used against you

Most people think that only your IP can be used to track illicit activities back
to you. While it is true that your IP is important to keep safe and avoid leaking
as it makes the authorities' job pretty easy, it is not the only thing that can be used:

- **Your name**, if you use it to register on a website
- **Your email**, especially the one you use for everything else
- **Your payments**: a card, bank transfer or PayPal leads straight to you
- **Your nickname**, if it's the same one you use everywhere
- **Your cookies and logins**: stay signed into Google and a VPN won't save you
- **Your browser fingerprint**: screen resolution, fonts, time zone and so on can
  add up to something nearly unique
- **Your DNS queries**, which can tell your ISP what sites you visit if they leak
  outside the VPN

To be fair, none of these matters much on its own. Put two or three together and
voilà, you have... you.

## The `duuuuh`s

### Don't use your work laptop

The software on it is basically a collection of spyware and malware. You
cannot expect to do ANYTHING on a work laptop without being tracked.

> [!WARNING]
> While you are at it, expect your work laptop to be a keylogger. Don't use
> your main password on it, buddy

### Use only trusted sources for EVERYTHING

No, you cannot search `GTA VI crack download` on Google and not expect to download
malware. This also goes for streaming (more on it later), you can't count
on the other end being a friendly pirate doing some ethical sharing.

How do you recognise a trusted source? It has been around for a while, people
moderate it, and uploaders have a reputation they can lose. Read the comments
before downloading: if something is off, someone has usually already screamed
about it. A random site full of fake "DOWNLOAD NOW" buttons is not it.

> [!TIP]
> The `r/piracy` megathread is a **fantastic** source of websites to download
> stuff. Find it [at this link](https://www.reddit.com/r/Piracy/wiki/megathread/)

### Always use a VPN

Your IP can and WILL be used to trace everything shady back to you. A VPN hides
your IP from the people you're sharing with, and what you're doing from your ISP.
It does **not** make you invisible: the VPN provider can still see your traffic,
and if you log in or pay with your real name, you're still you. There are some
extremely cheap and solid options out there, for example
[Mullvad VPN](https://mullvad.net/en/vpn), at just €5 a month!

Yes, it is worth the price. Always.

## The `I already knew that`s

### **Always** check the file extensions you are downloading

Downloading a movie? It should NOT be an `.exe`. Here are the main file extensions
you should expect when downloading something. Not here? Don't. Trust. It.

| Media | Extensions |
| - | - |
| Movie / TV | `.mkv`, `.mp4`, `.avi` |
| Subtitles | `.srt`, `.ass`, `.vtt` |
| Book | `.epub`, `.pdf`, `.mobi`, `.azw3` |
| Comic / Manga | `.cbz`, `.cbr` |
| Music | `.flac`, `.mp3`, `.m4a`, `.ogg`, `.opus` |
| Software / Games (Windows) | `.exe`, `.msi`, `.iso`, `.zip`, `.7z`, `.rar` |
| Software / Games (Linux) | `.AppImage`, `.tar.gz`, `.sh`, `.deb`, `.rpm` |
| Software (macOS) | `.dmg`, `.pkg` |
| Software (Android) | `.apk` |

For films, books and music, the right extension is a good sign. For software it
tells you **nothing** about safety: an `.exe`, a `.sh` or a `.zip` can be on this
list and still be malware. There, only the source counts.

> [!WARNING]
> Windows hides file extensions by default, so `movie.mp4.exe` looks like
> `movie.mp4`. Turn on "File name extensions" in Explorer.

## The `What, really?`s

### Don't use Google Chrome

Robbing a thief using the thief's own browser? Use whatever you like in everyday life,
I am not doing any browser wars right now. Pirating? Go for Gecko-based
browsers that focus on anonymizing your session, like Mullvad Browser or Tor
Browser (yes, you can use Tor for normal browsing too!)

> [!TIP]
> Mullvad Browser is made to be used with a VPN, so do that. Tor is different:
> the Tor Project advises against combining it with a VPN unless you know what
> you're doing. More layers are not automatically better.

> [!CAUTION]
> Do **not** torrent over Tor. It can leak your real IP, and it clogs a network
> that some people really need.

### Always prefer Torrenting to Streaming or Direct-Downloading

I know, streaming is comfy: you click, you watch. But look at what you are
clicking on. Free streaming sites make their money somehow, and it's usually with
pop-ups, fake play buttons and ads you wouldn't show to your worst enemy.
Direct downloads are not much better: a single host, links that die, and the
classic archive that wants you to "complete a survey" to get the password.

Torrenting, on the other hand, gives you:

- **A file you can check** before opening it (see the extensions table above)
- **Other people's opinions**: comments, seeders and uploader reputation tell
  you a lot before you download anything
- **Better quality**, since nobody has to squeeze it through a free video player
- **Downloads you can resume**, which don't die when a single server does

It is not all sunshine, though:

| | Malware and scam ads | Who sees your IP | Do you upload? |
| - | - | - | - |
| Streaming | A lot | The website | Usually not |
| Direct download | A lot | The file host | No |
| Torrenting | Less, with trusted sources | **Everyone in the swarm** | **Yes** |

So torrenting is the better choice for your computer and your eyes, but the worst
one for getting caught if you do it naked. Hence:

> [!BANGER]
> Don't. Torrent. Without. Using. A. VPN!

## The `Oh thank fuck you told me that`s

### When you torrent, you are also uploading

BitTorrent shares the pieces you already have while you are still downloading.
In the eyes of the law you are not just taking a copy, you are handing it out,
which is usually treated much more seriously. Closing the client when you're done
limits it, it does not undo it.

### Test for leaks

A VPN being "on" doesn't mean everything goes through it. DNS queries and WebRTC
can still give you away. Spend thirty seconds on
[Mullvad's connection check](https://mullvad.net/en/check) after setting things
up, and again after big updates.

### Give your pirate self its own identity

Remember the list at the top? Use a separate email, a nickname you have never used
anywhere else, a unique password and a separate browser profile. If that identity
ever leaks, it should lead to a dead end, not to you.
