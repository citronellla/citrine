CITRINE — your personal mind map & idea sandbox
==================================================

NEW: Sync with Google Drive + phone & iPad
------------------------------------------
See SYNC-SETUP.txt. The app itself now lives in the "web" folder.

Two ways to use it
------------------
A) Quick: double-click web\index.html. Everything works except transcripts,
   and some YouTube videos may refuse to play inside the canvas
   (they still open on YouTube).

B) Full (recommended): run the helper. Video playback works properly
   and you get the Transcript button.

Desktop shortcut
----------------
Double-click "Make desktop shortcut.bat" once: a yellow-crystal Citrine icon appears on
your desktop (right-click it to pin it to the taskbar or Start).
Citrine opens in its own app window, in the same browser as before.

One-time setup for B (Windows)
------------------------------
1. Install Python from https://www.python.org/downloads/
   IMPORTANT: on the first installer screen, tick "Add python.exe to PATH".
2. Double-click "Install transcript tools.bat" (takes a few minutes).
3. Double-click "Start Citrine.bat". Citrine opens in your browser at
   http://localhost:8765. Keep the black window open while you work.

From then on, just do step 3.

Transcripts
-----------
* Paste a YouTube / Shorts / TikTok / Instagram Reel link onto the canvas
  (Ctrl+V), then press "Transcript" on the video card.
* YouTube videos with captions: a few seconds.
* TikTok, Reels, or videos without captions: the audio is transcribed on
  your PC with Whisper. The first time downloads the speech model (~150 MB).
  After that, a short video takes about as long as the video itself, often less.
* The transcript appears as a card linked to the video. Use "Copy" on it,
  or edit it like any idea.
* Want better accuracy? Before starting, run:
      set CITRINE_WHISPER_MODEL=small
  (slower, more accurate). Options: tiny, base, small, medium.
* Instagram asking you to log in? Sign in to Instagram in Chrome, then start
  Citrine from a command prompt in this folder like this:
      set CITRINE_COOKIES_BROWSER=chrome
      py citrine_helper.py
  (use edge or firefox if that's your browser; close the browser first).
* Only transcribe videos you have the right to use.

Cards, text and fonts
---------------------
* Resize: select a card and drag the orange corner (bottom-right).
  "⤡ Auto" puts it back to automatic size. Long cards scroll inside.
* With a card selected, the bottom bar sets the text style (Title, Subtitle,
  Heading 1-3, Text, Small, Quote), the font (Sans, Serif, Mono) and the size (A- / A+).

Library (press B)
-----------------
A place to save links, photos, videos, social posts and quotes, sorted into
collections. Add with "+ Add", drop files onto it, or paste into it. Save cards
from the canvas with the 📚 button. Drag anything from the Library onto the canvas.
With the helper running, saved website links get their title and preview image.

Pages (press P)
---------------
Notion-style pages for the details. Select a card and press "📄 Page" to make
(or link) its page; the card then shows a 📄 chip that opens it. Pages have
headings, lists, links, images, links to other pages, and a font choice.
The bottom of each page lists the canvas cards linked to it.

Look & feel
-----------
* Theme: the ☀️/🌙/🌗 button (top left) switches Light, Dark, or System
  (follows your Windows setting).
* Background (⋯ More → Background): dots, grid, lines, blank, any color, or
  upload your own image. Use "Repeat" for seamless patterns; the Size slider
  scales it and Strength fades it. Each board can have its own background.
* Quote boxes (+ Insert → Quote box, or the ❝ menu on any card): Classic,
  Editorial, Noir, Pastel, Typewriter, Sticky note, Minimal. "— Credit" adds
  who said it. Text items in the Library show as quote cards too (❝ changes style).
* Shapes (bottom bar): box, rounded, pill, diamond, circle. Select a line to
  add an arrow or make it straight.

Templates (+ Insert → Template)
-------------------------------
Mind maps: Mind map, Brainstorm, Viral video breakdown, Content plan,
Project plan, Pros & cons, SWOT. Flowcharts: Basic flowchart, Simple process,
Content workflow, Decision tree. Tick "Put it on a new board" if you like.

Suggest groups (⋯ More)
-----------------------
Finds cards that share words (in their text, notes and pages) or are the same
kind (videos, images, quotes, links from one site). Gather each group beside a
heading card, or just color-code them. Ctrl+Z undoes it.

Version history (⋯ More)
------------------------
A version of each board is saved every few minutes while you work. Restore
any of them (your current state is saved first) or open one as a copy.
You can also save named versions. Pages and the Library aren't versioned.

Export (⋯ More → Export)
------------------------
Image (PNG) or PDF of the whole board; Word (.docx), Markdown, web page or a
printable document with your ideas as an outline (notes, quotes, images and
linked pages included). Pages have their own Export button too.

Citrine Clipper (browser extension)
-----------------------------------
Clip screenshots, notes and short video clips — with timestamps — from
lectures and calls in Chrome/Edge, straight into Citrine.
See clipper/README.txt for the 2-minute install.

Tools
-----
Top-right: ↖ Select & move (V) or ✋ Hand (H). With the Hand, dragging
anywhere — even on cards — just moves you around the board.
Text alignment: select cards → the alignment menu in the bottom bar
(left, center, right, justify). Pages have alignment buttons too.

Boards screen (🗂 button top-left, or G)
----------------------------------------
All your boards as thumbnails with their names, when you last opened them and
how many cards they have. Search, sort (last opened / edited / newest / A–Z),
and sort boards into categories (＋ next to Categories; drag boards onto a
category). Tick boards (or Ctrl/Shift-click) to open, rename, duplicate,
move or delete several at once. "Edit" next to Categories lets you rename,
reorder (drag) or delete categories — their boards are kept.

Library mode (L, or "⤢ Full view" in the Library panel, or ⋯ More)
------------------------------------------------------------------
A full-screen Library: collections on the left, everything else on the right.
* Drop or paste (Ctrl+V) links, pictures and any files anywhere to add them
  to the open collection. "⬆ Upload" adds many files at once.
* Click to select, Ctrl/Shift-click for several, Ctrl+A for all. Then: add to
  a collection, remove from this collection, put on the canvas, edit, delete.
* Drag items onto a collection to add them. Double-click to open/preview.
* Collections: ＋ to create, drag to reorder, "Edit" to rename or delete
  several (choose whether their items go too).

Pinterest boards (＋ Insert → Pinterest board, or 📌 in the Library)
---------------------------------------------------------------------
Paste a public board link (pinterest.com/name/board-name). Citrine saves the
pins' pictures, titles and links into a 📌 collection and/or lays them out as
a moodboard on the canvas. Runs on your PC (Start Citrine.bat); the result
syncs to your phone and iPad. Pinterest only shares a board's newest pins this
way (often around 25–50), and secret boards can't be read.

Selecting, moving, resizing, rotating
-------------------------------------
* Drag on empty space to draw a selection box (the "⬚ Select" button,
  bottom-right, switches empty-space dragging to "✋ Pan" if you prefer).
  Right-drag or Space+drag always pans.
* Ctrl+A selects everything. Shift- or Ctrl-click adds/removes cards.
  Drag any selected card to move the whole selection; arrow keys nudge.
* Copy & paste: Ctrl+C / Ctrl+X, switch boards, Ctrl+V (pastes at your
  mouse). Lines between copied cards, notes, quotes, files and page links come
  along. Ctrl+D duplicates. On phone/iPad: ⧉ Copy in the bottom bar, then
  + Insert → Paste copied cards.
* A single selected card shows 4 corner squares (resize from any corner)
  and a ⟳ handle above it (rotate; hold Shift to snap to 15°).

Files (PDF, Word, Excel, PowerPoint, text, audio, video)
--------------------------------------------------------
Drag files onto the canvas, paste them, or use + Insert → File.
Cards show a preview (first page of PDFs), the type, size and a snippet.
Double-click a file card (or press 👁 Open) for the preview window:
PDFs open in the built-in PDF viewer; Word (.docx) shows the document;
Excel (.xlsx) and .csv show the sheets; PowerPoint (.pptx) shows each
slide's text; text files, audio and video play/show directly.
Older .doc/.xls/.ppt files can't be previewed — use ⤓ Download to open them.
Files are stored in your browser with your boards, and Backup includes them.

Moving your existing maps
-------------------------
Maps you made by opening citrine.html directly are stored separately from
maps made at http://localhost:8765. To move them: open the old one, press
Backup, then open the new one and press Restore.

Your data
---------
Everything is saved in your browser on this PC. Press Backup now and then;
clearing browser data would erase your boards.

Shortcuts
---------
Double-click empty space ... new idea      Tab ......... add branch
Double-click an idea ...... edit           Enter ....... edit selected
Double-click a line ....... label it       Del ......... delete
Drag orange dot ........... connect/branch Ctrl+Z / Ctrl+Shift+Z  undo / redo
D draw   E eraser   T tidy layout   N notes panel   F fit to screen
Hold Space or drag the background to pan, scroll to zoom.

FONTS
Citrine includes Inter, Lora, Pixelify Sans and Geist Pixel (in web/fonts,
free under the SIL Open Font License; the license files are in the same folder). Pick a font per card
from the bottom bar or per Page from the top of the page. Change the app's own font under ⋯ More → App font.

LINK PREVIEWS
Links get a title and picture automatically. On your PC the helper fetches them (best for Instagram/TikTok,
especially with "Install transcript tools" done). On phone/iPad Citrine uses free preview services
(noembed.com, and microlink.io for up to 5 links a day). Pictures are saved small inside Citrine so they keep
working after Instagram's links expire. Any link still missing a preview gets filled in next time Citrine is
open on your PC, then syncs. Use ⟳ on a Library item to retry.
