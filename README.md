# Hypnotic Devices

[Browse the reference](https://ecstasyengineer.github.io/hypnosis-taxonomy/)

An encyclopedia of hypnotic and rhetorical devices: the things a writer can do in a script.
Each entry says what the device is, how to write it, how to recognize it in a script, what
it is most often confused with, and how well supported it is.

It is built for three readers, and every device page in the app has three reading levels (plain, practitioner, research):

- **Script writers** who want to know what their options are at each point in a session.
- **Hypnosis practitioners** who want plain names and honest evidence notes.
- **Agents** that label a script against the catalog, or draft copy using named devices.

## What counts as an entry

A device is listed only if it is one move, has a plain name (the one already used in
hypnosis, behavior analysis, persuasion research or rhetoric, where there is one), works
whatever the theme, and can be pointed at in the script: in its wording, or, for the delivery family
(voice and production), in the recording, which a transcript shows only as a stage direction. Combinations of devices, scenes,
storylines and themes are deliberately left out.

| word | meaning |
|---|---|
| Family | A group of devices, such as Conditioning or Presupposition. Families nest. |
| Device | One thing a writer does. |
| Variant | A named, narrower form of one device. A yes set is a variant of the compliance ladder. |
| Example | A named way of putting several devices together, step by step, such as the Elman induction. |
| Theory note | Why devices work. Background, not something to label. |

Families, devices, variants and examples are places in one tree. Session structure and delivery are families in it.

## Ways to browse

The site has six buttons, and each is one way into the same entries: **Devices** (the tree of families),
**Stage** (when in a session), **Intent** (what the writer wants from the listener), **Theory** (explanations
offered for why devices work), **Evidence** (how well supported a device is, and the tradition it comes from) and
**Examples** (devices put together). Each has one colour. A pill of that colour on a page is one value of it and
opens the page listing everything that carries it. The list under the buttons, the lit button and the highlighted
row always follow the address, so Back and Forward restore them.

## Evidence grades

Each device has one grade for one question: does this device produce the response it aims at? From best supported:
`replicated` (independent controlled studies show the device's own effect), `adjacent` (studies show a closely related
effect; the device is an extrapolation), `untested` (plausible but untested: the phenomenon it relies on is established),
`lore` (practitioner claim only), `contradicted` (controlled tests failed). `unknown` is outside the order. The rule
for each is on the About page. Two other questions are kept apart from the grade: whether a phenomenon exists (on its
theory note) and whether it is why a given device works (`why_evidence` in `devices.json`). Origin is provenance only.
Every grade was reviewed by hand against looked-up sources: `evidence.sources` (the ones shown), `evidence.tests` (every
controlled test of the claim found, with its group and result) and `evidence.searched` (the searches run). Every
device-to-theory link has a record; one with no mechanism study takes its grade from a fixed rule (About page). A grade describes what is known about the device. It does
not promise that a line will work on a given listener.

## Counts

`devices.json` `meta.counts` names every population the site counts: `labelable` (devices and variants, what a label
may name), `devices`, `variants`, `examples`, `families` and `entries` (every node in the tree). Each entry carries
`labelable` (true or false); examples are found from their steps and never labelled.

## Files

| file | what it is |
|---|---|
| `index.html` | The site. No build step, no CDN. |
| `devices.json` | Everything the site draws: entries, theory, intents, stages, which entries are easily confused, and the ways to browse with their words and colours. |
| `e/`, `t/`, `intent/`, `evidence/`, `origin/`, `stages/` | One plain page per entry, theory note, intent, evidence grade, origin and stage. Its address is the one to share: it previews with that page's own title and description. |
| `catalog.md`, `catalog.json` | Compact catalog for labeling: id, summary, cues, and how to tell each device from the ones it is confused with. |
| `book.md` | The whole reference as one long document. |

Every file here is generated from a separate source and overwritten on each release, so changes made directly to this repository do not last. Open an issue instead.

## Labeling a script

Give an agent `catalog.md` and a script. For each span it returns the line range, the
exact quote, the device id, a confidence and the cue it matched. Variant labels also count
as their parent, and spans may overlap. Themes and plot are not devices and stay unlabeled.

## Consent

This is a reference for consensual hypnosis and for recognizing influence. Entries that
depend on the listener not noticing, that persist after a session, or that come from
coercive-control research carry a consent note. Used on someone who has not agreed, those
are abuse.

## Local preview

Run `python3 -m http.server 8000` in this folder and open `http://localhost:8000/`.

Content: CC BY-SA 4.0; see [LICENSE](LICENSE).
