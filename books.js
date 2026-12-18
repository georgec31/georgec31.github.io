/* =========================================================================
   EVERYTHING YOU'D NORMALLY EDIT LIVES IN THIS FILE (plus the texts/ folder).

   ADDING A BOOK
   Copy one of the lines in BOOKS below and change it. Settings:

     title      The title; also printed on the spine.
     spine      Optional shorter title for the spine, if the real one is long.
     fullTitle  Optional longer title for the title page inside the book.
     author     Shown on the title page (unless it's ME, for my own writing).
     authorLink Optional web address: the author's name on the title page links there.
     color      Spine colour, e.g. "#2f4560". Leave out to have one picked.
     link       A web address (or a file in this folder, e.g. a PDF). Clicking
                the book opens it in a new tab instead of opening the book.
     file       The book's text, kept in its own file in texts/ (best for
                anything longer than a paragraph or two). See BOOK TEXT below.
     text       Or the text written right here, between backticks ( ` ).
     first      true to put the book at the far left of its shelf.
     rank       A rank from RANKS (e.g. "A-/B+"); sets the spine colour. Ranked books fill
                the empty shelves in turn.
     width      Optional spine thickness in px (e.g. 38 for a big book).
     height     Optional height as a share of the shelf (e.g. .97).
     action     "lamp-off" / "lamp-on": clicking the book switches the lamp off / on;
                "chest": clicking it opens the chest and its screen.
     row, column  Put the book on a particular shelf (row 1 = top, column
                1 = left). Normally leave these out: books with a text or a
                link fill the top-left shelf first, in the order listed here,
                then carry on into the next shelf along.

   A book with no text, file or link opens to just its title page.

   BOOK TEXT (in a texts/ file, or in `text`)
     A blank line starts a new paragraph.
     # Heading          a chapter heading
     ## Heading         a section heading
     ### Heading        a smaller heading
     **bold**  *italic*  ~~struck out~~  {{code}}
     [words](https://example.com)    a link (opens in a new tab)
     $x^2$              maths (LaTeX), in a line of text
     $$\int_0^1 x\,dx$$ maths on its own line (as its own paragraph)
     - item             a bulleted list; indent two spaces per level
     1. item            a numbered list
     + item             a list line with no bullet (used for contents)
     > words            a quotation; a line with just > between two quoted
                        paragraphs keeps them in one quote (a blank line starts a new quote)
     ---                a dashed divider
     ![](images/x.jpg)  a picture (put the file in images/)
     ~~~                a line of three tildes starts and ends a code block
     \*  \$  \[         a backslash makes the next character print as-is

   A texts/ file looks like this, and must keep the first and last lines:
     TEXT(String.raw`
     ...your text...
     `);
   Inside it, don't type a backtick, or a dollar sign directly followed by {.

   SHELVES: optional settings for particular shelves (see below).
   ========================================================================= */

const SITE = {
  fillerBooks: false,  // true fills the rest of the shelves with plain, empty books

  // The painting in the frame on the right.
  painting: { image: "images/painting.jpg", link: "https://www.naomiclementswright.com/" },

  // George's crosswords, in the newspaper on the chest. Same markup as the books (see above).
  // A link like [#28](crossword:standard-28) opens crosswords/standard-28.js in the solver (see crosswords/FORMAT.md).
  newspaper: String.raw`
## Crosswords

[Introduction](https://www.varsity.co.uk/features/17441) to solving cryptic crosswords in Varsity.

### Standard Series

[#27](crossword:standard-27) · [#26](crossword:standard-26) · [#25](crossword:standard-25) · [#24](crossword:standard-24) · [#23](crossword:standard-23) · [#22](crossword:standard-22) · [#21](crossword:standard-21) · [#20](crossword:standard-20) · [#19](crossword:standard-19) · [#18](crossword:standard-18) · [#17](crossword:standard-17) · [#16](crossword:standard-16) · [#15](crossword:standard-15) · [#14](crossword:standard-14) · [#13](crossword:standard-13) · [#12](crossword:standard-12) · [#11](crossword:standard-11) · [#10](crossword:standard-10) · [#9](crossword:standard-9) · [#8](crossword:standard-8) · [#7](crossword:standard-7) · [#6](crossword:standard-6) · [#5](crossword:standard-5) · [#4](crossword:standard-4) · [#3](crossword:standard-3) · [#2](crossword:standard-2) · [#1](crossword:standard-1)

### Roar

[Roar 1](http://roarnews.co.uk/2022/revealed-answers-to-george-clements-freshers-crossword/), [Roar 2](http://roarnews.co.uk/2022/october-crossword-reveals/), [Roar 3](http://roarnews.co.uk/2022/answers-revealed-for-december-print-edition-crossword/)

### Varsity

[Varsity 10](http://archive.varsity.co.uk/878.pdf), [Varsity 9](http://archive.varsity.co.uk/877.pdf), [Varsity 8](http://archive.varsity.co.uk/876.pdf), [Varsity 7](http://archive.varsity.co.uk/874.pdf), [Varsity 6](https://archive.varsity.co.uk/872.pdf), [Varsity 5](https://archive.varsity.co.uk/870.pdf), [Varsity 4](https://archive.varsity.co.uk/868.pdf), [Varsity 3](https://archive.varsity.co.uk/866.pdf)

### Pembroke Street

[Pembroke Street](https://www.pembrokestreetmagazine.com/) (Pembroke College’s student magazine)

[#5](crossword:pembroke-street-5) · [#4](crossword:pembroke-street-4) · [#3](crossword:pembroke-street-3) · [#2](crossword:pembroke-street-2) · [#1](crossword:pembroke-street-1)

### Themed

[Christmas Specia](crossword:christmas-specia) · [Where is Tev?](crossword:where-is-tev)
`,

  // The CD player under the painting. Same markup as the books; links open in a new tab.
  // SoundCloud links play in a player at the top of the card; other links open in a new tab.
  cd: String.raw`
### Classical

- Shostakovich's 9th Symphony
- Beethoven's 9th Symphony

### Mixes

- [milk & alcohol #30: Anish Kumar](https://www.mixcloud.com/MilknAlcohol/milk-alcohol-30-anish-kumar/) (from 16:30)

### SoundCloud

- [7 seasons Ariana Grande x Vivaldi](https://soundcloud.com/bdstf/7-seasons-ariana-grande-x-vivaldi-bdstf-blend)
- [Aerate My Mind](https://soundcloud.com/lukeie445-powell/the-golfen-x3-1)
- Anish
  - [essential mix](https://soundcloud.com/anishkumarmusic/anish-kumar-bbcr1-essential-mix-021124)
  - [Kodama Kin: Huntsman](https://soundcloud.com/kodamakin/huntsman)
- ARCA in [Paris](https://soundcloud.com/sadder-boy-936714185/arca-dj-set-paris-05-10-25)
- [Bloc Party Banquet enflure remix](https://soundcloud.com/enflure/bloc-party-banquet-enflure-remix)
- [Can - The Thief, David Hasert & Johannes Klingebiel edit](https://soundcloud.com/david-hasert/can-the-thief-david-hasert-johannes-klingebiel-edit)
- Charli
  - [club classics bootleg with fresh hex](https://soundcloud.com/freshhex/freshhexcx)
  - [hard](https://soundcloud.com/kill5eth/real-hard)
  - [Lightning](https://soundcloud.com/bippvyzee/charli-xcx-lightning-prod-sophie)
  - [Welcome to my island A.G.Cook remix](https://soundcloud.com/slsknet/welcome-to-my-island-a-g-cook-remix)
  - [XCX World](https://soundcloud.com/siafan/sets/xcx-world)
- [Childish Gambino Terrified Zikomo Remix](https://soundcloud.com/zikomo/childish-gambino-terrified-zikomo-remix)
- [CHORIBABY ft. sujigashira: plenty to remember](https://soundcloud.com/manifestoxxi/choribaby-feat-sujigashira-plenty-to-remember)
- ELOI
  - [Criskat Palace: Ligne blanche](https://soundcloud.com/criskatpalace/ligne-blanche-crispy-x-laska)
  - [evil twins, so probably with Kaiju / L A S K A B A N](https://soundcloud.com/user-295741978/evil-twins-1-arp169-lastation)
  - [jtm de ouf flip](https://soundcloud.com/hfo303/eloi-jtm-de-ouf-flip)
  - [riiiinse-covid](https://soundcloud.com/criskatpalace/sets/riiiinse-covid)
  - [Volcan Enflure extended trance mix](https://soundcloud.com/enflure/eloi-volcan-enflure-extended-trance-mix-1)
- [I've Always Liked Garage](https://soundcloud.com/nomoreparties/marswalkz-ive-always-liked-garage-free-download?in=nomoreparties/sets/marswalkz-ive-always-liked)
- [MAISON ACID](https://soundcloud.com/maison-acid/francoise-pagan-lamour-et-la-vitesse)
- SOPHIE
  - [CLUB2CLUB](https://soundcloud.com/cnttessaxo/c2c-sophie-mix)
  - [Coachella](https://soundcloud.com/freak_o_del/coachella-2019-set-sophie)
  - [Coral Reef](https://soundcloud.com/awkwaardd/sophie-coral-reef-dvnots-remake-higher-eq)
  - [Dry](https://soundcloud.com/awkwaardd/sophie-dry-pretty-remake)
  - [good thing going on](https://soundcloud.com/bippvyzee/sophie-good-good-thing-going-on-hq)
  - [Infatuation Dreeks remix](https://soundcloud.com/dreeksmusic/sophie-infatuation-dreeks-remix?in=bella-garcia-160040005/sets/sophie)
  - [in HEAV3N](https://soundcloud.com/user-928224006/sophie-livestream-heav3n)
  - [NYC](https://soundcloud.com/user-650170319-492500742/sophie-unsound-festival-nyc-2019-full-set)
  - [Polystyrene](https://soundcloud.com/benjamin-andres-salgado-fuentes/sophie-polystyrene)
  - [TRASH!](https://soundcloud.com/sutekinasteak96/sophie-trash)
  - [Womper](https://soundcloud.com/bippvyzee/sophie-womper-monomachine-transition-live-23102015)

### Boiler Room

- [Evita Manji: Hard Dance 078](https://soundcloud.com/platform/hard-dance-078-evita-manji)
- [Guapis: CDMX](https://soundcloud.com/platform/guapis-cdmx-horsegiirl-friends)
- [horsegiirL: CDMX](https://soundcloud.com/platform/horsegiirl-cdmx-horsegiirl)
- [riria: Tokyo](https://soundcloud.com/platform/riria-boiler-room-tokyo)
- [SOPHIE: Ray-Ban x Boiler Room](https://soundcloud.com/platform/sophie)
`,

  // The screen in the chest (opened by the YouTube book): one list per button. YouTube links play on the screen.
  youtube: {
    "Music videos": String.raw`
- [Billie Kark: En Lefko mini concert](https://www.youtube.com/watch?v=EQrOm3zctG8)
- Boiler Room
  - [babynymph: Athens](https://www.youtube.com/watch?v=jglTOLLhgzs)
  - Charli xcx: PARTYGIRL [New York](https://www.youtube.com/watch?v=rKPBq_j4buQ), [Ibiza](https://www.youtube.com/watch?v=T3gcbYL2VMg)
  - [Disco Tehran: MoMA PS1 Warm Up](https://www.youtube.com/watch?v=mC7ve-3TBoE)
  - [Evita Manji: Athens](https://www.youtube.com/watch?v=hspqz2Rc4d0)
  - [Habibi Funk: Manchester](https://www.youtube.com/watch?v=M7zj4agjB_Y)
  - [Rebecca Black: DC](https://www.youtube.com/watch?v=vkcyXB08BBE)
  - [Solomun: Tulum](https://www.youtube.com/watch?v=bk6Xst6euQk)
  - [¥ØU\$UK€ ¥UK1MAT\$U: Tokyo](https://www.youtube.com/watch?v=T1tcUfUhR5U)
- [Dumbo: Pink Elephants on Parade](https://www.youtube.com/watch?v=jcZUPDMXzJ8)
- [Foals: Late Night (Sasha Involv3r remix)](https://www.youtube.com/watch?v=pENP7vxqsF8)
- [God's Plan (Holy Goof bootleg)](https://www.youtube.com/watch?v=aUpsfWSI8qc)
- [Jojo Lorenzo: New Wave & Dark Wave Mix at School](https://www.youtube.com/watch?v=myu42E9GLbQ)
- [Jojo Lorenzo: New Wave Dance Mix on a Brooklyn Rooftop](https://www.youtube.com/watch?v=SRjLYKACEOc)
- [mne malo malo malo tebya](https://www.youtube.com/watch?v=6yOCwSeTVtQ)
- [RoboCop Game Boy title theme](https://www.youtube.com/watch?v=wGIKnn-COS4)
- [SOPHIE (live debut) @ Elsewhere, NYC, 8 Feb 2018](https://www.youtube.com/watch?v=sIoM21qfdDk)
- [SOPHIE @ The Brooklyn Mirage, NYC, 23 June 2018](https://www.youtube.com/watch?v=Evei8GKkzGs)
- [SOPHIE: The Megamix](https://www.youtube.com/watch?v=_GweTtNfbo0)
- [Tinzo + Jojo: Nostalgic Rock House Mix on a NYC Rooftop](https://www.youtube.com/watch?v=iPH2O2nID2w)
- [Tinzo: Groovy Disco and R&B Mix at a New York Basement Party](https://www.youtube.com/watch?v=4nvewes8Inc)
`,
    "Others": String.raw`
- [MinuteEarth: huskies, the best endurance runners](https://www.youtube.com/watch?v=HDG4GSypcIE)
- [My weekend as a 28 year old in Chicago](https://www.youtube.com/watch?v=WodT4i3uobA)
- [Daniel Craig, SNL: Deep Quote](https://www.youtube.com/watch?v=uRBXlvgF7k0)
- CGP Grey
  - [Humans Need Not Apply](https://www.youtube.com/watch?v=7Pq-S557XQU)
  - [The Fable of the Dragon-Tyrant](https://www.youtube.com/watch?v=cZYNADOHhVY)
- [Florence and the Machine house tour](https://www.youtube.com/watch?v=pF1xiy7Mjcg)
- Casey Neistat
  - [Make It Count](https://www.youtube.com/watch?v=WxfZkMm3wcg)
  - [Bike Lanes](https://www.youtube.com/watch?v=bzE-IMaegzQ)
- [Map Men: the English west-east divide](https://www.youtube.com/watch?v=DQzqmV7t6_0)
- 3Blue1Brown
  - [Moser's Circle Problem](https://www.youtube.com/watch?v=YtkIWDE36qU)
  - Terence Tao on the cosmic distance ladder: [part 1](https://www.youtube.com/watch?v=YdOXS_9_P4U), [part 2](https://www.youtube.com/watch?v=hFMaT9oRbs4)
- ContraPoints
  - [The Hunger](https://www.youtube.com/watch?v=RTRT794IQBg)
- [VICE: debt collector](https://www.youtube.com/watch?v=TUzlmWWdjEQ)
`,
  },
};

const SHELVES = [
  // e.g. { row: 4, column: 1, fillers: false } keeps filler books off one shelf
];

// Spine colour for each rank, worst to best: grey-blue, through green and ochre to red and plum; gold for favourites.
// A book with a rank (and no color of its own) takes its rank's colour.
const RANKS = {
  "D-": "#5c6470",
  "D": "#566b72",
  "B-/C+": "#517371",
  "B-": "#4b7564",
  "B": "#467653",
  "B+": "#447741",
  "A-/B+": "#53783c",
  "A-": "#667938",
  "A": "#797733",
  "A+": "#7a5f2f",
  "S-/A+": "#7a442a",
  "S-": "#7a2627",
  "S": "#7b2240",
  "S+": "#7a1f5c",
  "Favourite": "#c9a23a",
  "?": "#8a8170",          // not ranked yet
};

const ME = "George Clements";

const BOOKS = [
  // Blog posts (top-left shelf), oldest first
  { title: "Triangle Joy",                              author: ME, color: "#7a3b33", file: "texts/triangle-joy.js", date: "19th October 2021" },
  { title: "Land’s End to John o’ Groats 1", spine: "LEJOG 1", author: ME, color: "#3f5a4a", file: "texts/lands-end-to-john-o-groats-1.js", date: "6th July 2022" },
  { title: "Land’s End to John o’ Groats 2", spine: "LEJOG 2", author: ME, color: "#3f5a4a", file: "texts/lands-end-to-john-o-groats-2.js", date: "6th July 2022" },
  { title: "Land’s End to John o’ Groats 3", spine: "LEJOG 3", author: ME, color: "#3f5a4a", file: "texts/lands-end-to-john-o-groats-3.js", date: "6th July 2022" },
  { title: "Tumblr Voting Expectations", spine: "Tumblr Voting", author: ME, color: "#2f4560", file: "texts/tumblr-voting-expectations.js", date: "19th February 2023" },
  { title: "Hacking away at Hartshorne and Hatcher 1", spine: "Hartshorne & Hatcher", author: ME, color: "#9a7b3c", file: "texts/hacking-away-at-hartshorne-and-hatcher-1.js", date: "22nd October 2023" },
  { title: "Triangle Joy 2",                            author: ME, color: "#7a3b33", file: "texts/triangle-joy-2.js", date: "17th August 2024" },
  { title: "Cheng’s Categories",                        author: ME, color: "#5e3a52", file: "texts/chengs-categories.js", date: "28th October 2024" },
  { title: "The Internet and Focus", spine: "Internet & Focus", author: ME, color: "#4a6766", file: "texts/the-internet-and-focus.js", date: "14th February 2026 (edited 21st May 2026)" },
  { title: "Cautious note on unit distance problem", spine: "Unit Distance", author: ME, color: "#86664a", file: "texts/cautious-note-on-unit-distance-problem.js", date: "23rd May 2026" },
  { title: "Project Euler",                             author: ME, color: "#34473a", file: "texts/project-euler.js", date: "24th July 2026" },
  { title: "AI Predictions over the next two years", spine: "AI Predictions", author: ME, color: "#44586b", file: "texts/ai-predictions-over-the-next-two-years.js", date: "25th August 2026" },
  { title: "Condensed Language",                        author: ME, color: "#a2553a", file: "texts/condensed-language.js", date: "13th September 2026" },
  { title: "Theory of Change",                          author: ME, color: "#6f2a35", file: "texts/theory-of-change.js", date: "14th November 2026" },

  // Elsewhere online, and the Citation Needed lists (carry on into the next shelf)
  { title: "GitHub",   color: "#3a3a3a", link: "https://github.com/georgec31" },
  { title: "LinkedIn", color: "#2f4f66", link: "https://www.linkedin.com/in/george-clements-a0161a220/" },
  { title: "CV",       color: "#cbbf9c", link: "files/gclementsCV.pdf" },
  { title: "Questions",      fullTitle: "Citation Needed: Questions",      author: ME, color: "#5c6b3a", file: "texts/cn-questions.js" },
  { title: "Misconceptions", fullTitle: "Citation Needed: Misconceptions", author: ME, color: "#4f4560", file: "texts/cn-misconceptions.js" },

  // Pure maths, and About (top middle shelf, after the links)
  { title: "RPitSG", fullTitle: "Random Permutations in the Symmetric Group", author: ME, color: "#2f4560", row: 1, column: 2, file: "texts/rpitsg.js" },
  { title: "DISoP",  fullTitle: "Direct Image Sheaves of Polynomials",        author: ME, color: "#7a3b33", row: 1, column: 2, file: "texts/disop.js" },
  { title: "About", author: ME, color: "#c8502a", row: 1, column: 2, width: 34, height: .97, file: "texts/about.js" },

  // Second shelf down, far left: Heart of Darkness turns the lamp off, To the Lighthouse turns it on; YouTube opens the chest
  { title: "Heart of Darkness", author: "Joseph Conrad", color: "#2b2724", row: 2, column: 1, first: true, action: "lamp-off" },
  { title: "To the Lighthouse", author: "Virginia Woolf", color: "#3f6f8a", row: 2, column: 1, action: "lamp-on" },
  { title: "Martyr",  author: "Rory Clements", authorLink: "https://www.roryclements.co.uk/", color: "#2a2a2a", row: 2, column: 1 },
  { title: "Invitation from a Dictator", spine: "Invitation from a Dictator", author: "Rory Clements", authorLink: "https://www.roryclements.co.uk/", color: "#5a1f1f", row: 2, column: 1, file: "texts/quotes/invitation-from-a-dictator.js" },
  { title: "YouTube", color: "#8c2a24", row: 2, column: 1, action: "chest" },

  // Books I've read, coloured by rank (colours in RANKS above), in mixed order. They fill the empty shelves in turn,
  // left to right and top to bottom, each shelf full before the next. Add file: "texts/quotes/....js" for quotes.
  // rank: one of the RANKS names ("?" = not ranked yet). width / height: optional spine thickness (px) and height (share of the shelf).
  { title: "Death and the Penguin", author: "Andrey Kurkov", rank: "A-/B+" },
  { title: "Animal Farm", author: "George Orwell", rank: "A" },
  { title: "You, Your Child and Your School", spine: "You, Your Child & Your School", author: "Ken Robinson and Lou Aronica", rank: "D", file: "texts/quotes/you-your-child-and-your-school.js" },
  { title: "Rejection", author: "Tony Tulathimutte", rank: "S-" },
  { title: "For Esmé—with Love and Squalor: And Other Stories", spine: "For Esmé—with Love and Squalor", author: "J.D. Salinger", rank: "A-/B+" },
  { title: "Dr. Euler’s Fabulous Formula", author: "Paul J. Nahin", rank: "A" },
  { title: "Two Girls, One on Each Knee", author: "Alan Connor", rank: "A" },
  { title: "Who Are We Now", author: "Blaise Agüera y Arcas", rank: "A" },
  { title: "Convenience Store Woman", author: "Sayaka Murata", rank: "Favourite" },
  { title: "Fooled by Rnadomness", author: "Nassim Nicholas Taleb", rank: "S", file: "texts/quotes/fooled-by-rnadomness.js" },
  { title: "Private Citizens", author: "Tony Tulathimutte", rank: "S-/A+" },
  { title: "The Salt Path", author: "Raynor Winn", rank: "A-/B+" },
  { title: "Tomorrow, and Tomorrow, and Tomorrow", author: "Gabrielle Zevin", rank: "S+", file: "texts/quotes/tomorrow-and-tomorrow-and-tomorrow.js" },
  { title: "Algospeak", author: "Adam Aleksic", rank: "D-", file: "texts/quotes/algospeak.js" },
  { title: "Eating Animals", author: "Jonathan Safran Foer", rank: "S-/A+" },
  { title: "Across the Board", author: "John J. Watkins", rank: "A" },
  { title: "Montaigne's Assays", author: "Michel de Montaigne", rank: "S+", file: "texts/quotes/montaignes-assays.js", width: 46, height: .97 },
  { title: "Normal People", author: "Sally Rooney", rank: "A-/B+" },
  { title: "Detransition, Baby", author: "Torrey Peters", rank: "S+", file: "texts/quotes/detransition-baby.js" },
  { title: "My Cat Yugoslavia", author: "Pajtim Statovci", rank: "A-", file: "texts/quotes/my-cat-yugoslavia.js" },
  { title: "Because Internet", author: "Gretchen McCulloch", rank: "Favourite", file: "texts/quotes/because-internet.js" },
  { title: "She's Always Hungry", author: "Eliza Clark", rank: "S-" },
  { title: "Vanishing World", author: "Sayaka Murata", rank: "S-" },
  { title: "What Is Intelligence?", author: "Blaise Agüera y Arcas", rank: "A" },
  { title: "The Ghost Runner", author: "Bill Jones", rank: "A" },
  { title: "Who Was Changed and Who Was Dead", author: "Barbara Comyns", rank: "A-/B+" },
  { title: "The Black Swan", author: "Nassim Nicholas Taleb", rank: "A", file: "texts/quotes/the-black-swan.js" },
  { title: "Babel", author: "R.F. Kuang", rank: "S-", file: "texts/quotes/babel.js" },
  { title: "Stag Dance", author: "Torrey Peters", rank: "A-" },
  { title: "If Anyone Builds It, Everyone Dies", author: "Eliezer Yudkowsky and Nate Soares", rank: "S-" },
  { title: "Animal", author: "Lisa Taddeo", rank: "S" },
  { title: "Conversations with Friends", author: "Sally Rooney", rank: "A-" },
  { title: "On the Genealogy of Morals", author: "Friedrich Nietzsche", rank: "B+" },
  { title: "Crossing", author: "Pajtim Statovci", rank: "S", file: "texts/quotes/crossing.js" },
  { title: "The Catcher in the Rye", author: "J.D. Salinger", rank: "Favourite", file: "texts/quotes/the-catcher-in-the-rye.js" },
  { title: "Under the Frog", author: "Tibor Fischer", rank: "S-/A+", file: "texts/quotes/under-the-frog.js" },
  { title: "George Orwell: A Life", author: "Bernard Crick", rank: "A", file: "texts/quotes/george-orwell-a-life.js" },
  { title: "Harry Potter and the Methods of Rationality", spine: "HP and the Methods of Rationality", author: "Eliezer Yudkowsky", rank: "S-/A+" },
  { title: "The Joy of Abstraction", author: "Eugenia Cheng", rank: "S-" },
  { title: "A Little Life", author: "Hanya Yanagihara", rank: "S" },
  { title: "1984", author: "George Orwell", rank: "S-/A+" },
  { title: "Bolla", author: "Pajtim Statovci", rank: "A-/B+" },
  { title: "The Queen’s Gambit", author: "Walter Tevis", rank: "B", file: "texts/quotes/the-queens-gambit.js" },
  { title: "Boy Parts", author: "Eliza Clark", rank: "S-/A+" },
  { title: "Skin in the Game", author: "Nassim Nicholas Taleb", rank: "S", file: "texts/quotes/skin-in-the-game.js" },
  { title: "Flowers for Algernon", author: "Daniel Keyes", rank: "S" },
  { title: "Out", author: "Natsuo Kirino", rank: "A+" },
  { title: "The Hitchhiker's Guide to the Galaxy", author: "Douglas Adams", rank: "Favourite" },
  { title: "A Confederacy of Dunces", author: "John Kennedy Toole", rank: "A-/B+", file: "texts/quotes/a-confederacy-of-dunces.js" },
  { title: "Nevada", author: "Imogen Binnie", rank: "Favourite" },
  { title: "The Wonder", author: "Emma Donoghue", rank: "A" },
  { title: "The Etymologicon", author: "Mark Forsyth", rank: "A" },
  { title: "Raise High the Roof Beam, Carpenters; Seymour - an Introduction", spine: "Raise High the Roof Beam, Carpenters", author: "J.D. Salinger", rank: "B" },
  { title: "The Bed of Procrustes", author: "Nassim Nicholas Taleb", rank: "B-/C+" },
  { title: "Maus", author: "Art Spiegelman", rank: "A-/B+", file: "texts/quotes/maus.js" },
  { title: "Antifragile", author: "Nassim Nicholas Taleb", rank: "A", file: "texts/quotes/antifragile.js" },
  { title: "Homage to Catalonia", author: "George Orwell", rank: "B-" },
  { title: "All About Sarah", author: "Pauline Delabroy-Allard", rank: "S-/A+" },
  { title: "Our Wives Under the Sea", author: "Julia Armfield", rank: "A" },
  { title: "Cleopatra and Frankenstein", author: "Coco Mellors", rank: "A-/B+", file: "texts/quotes/cleopatra-and-frankenstein.js" },
  { title: "Room", author: "Emma Donoghue", rank: "Favourite" },
  { title: "Algorithms to Live By", author: "Brian Christian and Tom Griffiths", rank: "A+", file: "texts/quotes/algorithms-to-live-by.js" },
  { title: "We Need to Talk About Kevin", author: "Lionel Shriver", rank: "S" },
  { title: "We Solve Murders", author: "Richard Osman", rank: "B" },
  { title: "The Loneliness of the Long Distance Runner", spine: "Loneliness of the Long Distance Runner", author: "Alan Sillitoe", rank: "B" },
  { title: "A Short Walk in the Hindu Kush", author: "Eric Newby", rank: "B+", file: "texts/quotes/a-short-walk-in-the-hindu-kush.js" },
  { title: "Penance", author: "Eliza Clark", rank: "S" },
  { title: "Intermezzo", author: "Sally Rooney", rank: "A-", file: "texts/quotes/intermezzo.js" },
  { title: "Three Women", author: "Lisa Taddeo", rank: "S-/A+" },
];
