// Live, ranked search for pages built by render.js.
// Needs <input id="search"> on the page (nav.js adds it); load after commands.js and render.js.
const searchBox = document.getElementById("search");

// Random placeholder lines: keep your own list here
const PLACEHOLDERS = [
  "So, which one is it going to be my amazing amazing perfect brother? ;)",
"Broadcast says ``cloudy with a chance of chit-chat``",
"Exactly as Aether intended!",
"Brought to you by the timber god (he still has no name lmao)",
"Honey says: ``Pick 'em, i'm weady!~``",
"Sonic says: ``Time to save the day!`` *sounds of gemma being smashed*",
"Jessica says: ``Hmph. Finally some good food.``",
"Roxanne says: ``Choose my theme, I will make it worth your while~``",
"Whirl says: ``Where is the CP background?!? Uh, yes, it is for a friend.``",
"Scarlett says: ``So many backgrounds... the foxes won't find me here.``",
"Mint says: ``Where is Home Sweet Home? I wanna give my friends some R&R~``",
"Sinister says: ``I̸̙̋ ̵͇͒L̴͚̏I̴̛͓Ḳ̴͌Ḛ̶̏ ̴̪̀T̷̙́H̸͉̑È̵͈ ̷͇͝O̸̤͒N̶̗̾E̷͉̕ ̶̮̍W̸͎̓I̴͕̚T̸̘̒H̴͔͋ ̶̡̈́T̴̝̔H̸̟̀E̴͖̐ ̷̖̓S̵͍͊C̵̜̓R̵͇̃Ë̸̲Ȧ̴̟M̴̤̀I̶̦̿N̶̢͂G̸͚̏``",
"88... 88... 88...",
"Mrs.Diamond says: ``THE TOASTER BROKE AGAIN?!?``",
"n̸̢̧̢̡̡̢̡̧̢̢̧̨̢̨̨̨̢̡̛̛̛͕̻̻̘̯͈͖̥̪̟͙͍̜̱̬̰͙̻̼̠̦̻̤̫̬̗̥̝͎̰̤̞̹͓̫͍͚̺̦̟͔͈̥͎͕̩̮̼͎͉͚͖̠̼̖͍̫͈͙͚̮̜̖͇̥̬̠̣̠̤͚͖͓͈̱̲̪̣͖̟̙͈͍̺̟̪̯̝̬̦̣̼̹͔͕͉̞̯̳̪͎̪̮̖̟̫̬͙͖͔̙̟̳͖̗̙͕̣͉̭̼̫̲̘̠̩͓͔̫̣͓̟̥̪͖̗͖̪̰͚̲̭̦̦̥̯͈̘̜̜͙̳̖̠̮̣̪͉̙̱̜̱̙͕̹̠̪͉͕̫̝͔̦͇̺͖̩̻͉̞̅̿͋̌̑̎͒̌̄̀̒͛̓̑͒̉̂̊̈̌͐͋̃͂̈́́̋͒̆̆̉̈̂̑́̂̌̎̃̽̉̄̅́̿̆̄͌̐͆̈́̊͋̽̈́̓̈́̒̽̋̾̉̔́̒͐̓̋͒͑̆͋̽̉͒̀̊̊̈́̓͒̈́̓̔͋̌̃͒̈́̎̐̿̀̔̈́̓̎̇̏̀̄̈́͐͋̏͂́̏̄̾̓͌̌̀̾̈́̽̄͋̆͌̓͑͊͛̎̔̋̓̿̇̀͒́͐͂̈́̆̿̓͋̇̏̃̀̔͂̄́̇̊̋̃̽̓͒́̊̈́̋͑̅͛̾̂̂̈́̅́̈́̊͗̐͆̓̇͒̔̂̆͊́̿̏̒̐̊̉̎̉̓̒͋̄͗͆̃̓̒͋͛̈́͗͛͐̓̈́͛̌̓̾͛̀̈́͊̂̈́̔͂͂̓̾̋͐̀̈́̎́̄̿̽̾̑͊̾̄̎̍͑̍̈́̀̆͊̊̓̄̓̒͆́̑̓̑̏̽̑̽̕̚̚̚͘͘̚͘̚͘̕̚͘̕̕̚̕͘͘͘̕̕̕͜͜͜͝͝͝͝͝͠͝͝͝͝͠ͅͅͅͅͅͅį̸̧̨̨̢̧̧̨̨̡̧̢̧̢̛̛̛̛̛̛̛̛̛͖͓̬̗̗̩̘̼̖̟̰̪͈̙̘̞̙̼̦̬͈͚͚̠̙̼̩̪̖̰̤̜̙̹̘̹̫̼̱̺͖̠̮̤̜̻̩͖̝͇͇͕̹̥̯͚͔̜̰̪͍̲̫̰̠͙̗͙̦͈͔͙̪̣̞̼̳̲͇̭̱̘͕͔͙̼̘̟͎̜͈̗̭̟̦̟̠̩͈͎̫̲̱̦͕̹̲̣̹̠̯̻̻͙̬̘͎̩̭͖̟̘͙̥̣̫̭̙̳̝̯̹̙̘͇̰͓͙̬̠͔̥̯̞͎͖̖̺̦̬̦̯̲͓̬̲̞̺̮̥̬̤̲̮͎̗͎̩̥͇̹̤̩̯̲͙͈͈̜̺̙͕̫̠̝͓͙̪̭͙͈̮̱̞̩̺̱͉̫̔̿͛͆͐̈́̅̊́̏͒̽͑̓͌͊̓̈́̐̈́̑̍̈́̊͒́͆͑́͗̒̽͊́̓̎͆̓́̓̓̋̉̅̊̑̃̈́̈̿͊͌͌̀̇̑́͐̌́̎̇̀̇͐̋̍͂͐̍͒̉̈́̑̏́̐̀́̔͊̎̇̊͐̾̈́̐͆͛̊̇̀̔̾̂̉̈́̄̀̈́͆͗͒̿̑͗̐͑̓̀̍̆͊̏̏̊́̀̈͋́̉̽̑̍̄͒̾̒͌̓͌̈́̍̃̒̀̋͗̅̾̅̏́́̐̄̅̓͂͋̋̽͗̒̏͐͒͗̈́̔̄́̒̋̔̒̏̏͑̈́̈́̆̓̇̓̾̏̂̈́̎́̀́̋̾̃͂̅̔͊͋̾͛͒͆͆̒̽̒͑̊̊̿̓̔͆̿́̀́͛̀̐̂̆̀͊̽̿̾̂̈̓̆́̏̾̋̾͛͌́̂̂̅̅̈́͊̕͘̕͘̚̚̚̚̚̕̚͘̚̕̚̚͘̕̕̕͜͝͝͠͠͝͝͝͝͝͠͝͝͝͠ͅͅg̵̡̡̡̧̡̨̡̡̨̛̛̛̛̛̛̛̯͉͙̗̼̼̺͙̖̯̺̜̱͖͕̩̮̘̖͇͚͇̗͔͚͕̤̦͚̲͖̪̭̗̞̮̝̞̞͇̝̻̦̰̮̘̦̤̪̙̭͈̝͔̲̩̼͚̳͕͖̙̝͉̙͙̮̯͕̦̗͇̝̪̻͙̤̝̬̳͙̱͎̟̹͕̘̉͐̏̿̌̔͊͒̉̓͂̋̄̈͋̍̍́̇̄̄̽̏͌̆̏̓̇̓̌̐̍̀̑̌̋͆͒̒͐́̿̿̌͑͋́̀̓̈́̋̀͌̏́͊͐̆̑͂̆̎͆͌̀̈́̅͂͌̑̄͂͂̐͌͋͋̉̅͌̈́͊̿̈̋̈̓̀̑̅̾̂́̔̄̃̿̇̌̊͂͂̒̎̐̀̅̉̓́̅̒͆̊̎̑͌́̍͂͑͂̓̉͋͆͌͋̔̈̀̉̊̽͌̈̈́̂͊̿̓̿͆̍̉́̓̀̌͂̊̌̊̒̍̈́̾̂̊̆̓̈́̀̃͂͊̅̏̀́̔̆̃̃̃̊̈́̓͗̓́̒͒̈̈̀̾̓̐̅̈́̔̆̇̄̈́̇͆̈́̌̔̂͋́̂͒̈̓͛̎̄̈́́̽̅̀̆̍̽̋̅͗̕̕͘̕̚̚͘̚̚̕̕͘̚̕͘̕̚͘̕̚͜͜͜͜͜͠͝͝͠͝͠͝͠͠͝͝͝͝͝͠͝͝͝͝͠ͅͅģ̷̨̡̨̧̢̧̨̡̨̡̧̢̢͙̯͍̹̼̘̻̮̭̯̪̞͔͎̼͍̱͈̣̥̩̟͓̦̳͕̣͔̩͔̩̥̗̺̗͔̳̘̩̞͙̪̤̝͔̩̳̯̳̰̟̝̦̺̭̗̲̣̲͚͇̯̫͇̫̞̱̤͈̳̹̥̭̪͉͈͈̻̲̪̩̹̬̩̝͈͉͍̤̝͕̖̳̰̭͖̹͍̩̥̞̜̗̘̘̻̺͈͉͉͍̘̻̻͓̟̠̦̣̭̞̠̜̼̯̫̬̰̫̤̤͔̦̤̮̥͓͓̲̖̘͚͚̘̫̘̯̱̬͍̻̻̻͖̣͎̬̏̍͊̇͋̈́̽͌̑͗̒́̀̂̂̎͐̈́̿́̄͛̆̈̀̽̆̌̇͊̓̇͆͆̍́̋̌̎̏̏̅͆̇͗̈́͌̇̍̈́̑̈́̆̄͐͋̄̆͌̿̀̾̽͒̓̎̂͌̅̈́̊̀͂͘̕̕̚̚͜͜͜͝͠͝͝͝͝͝ͅͅͅả̷̢̨̡̨̢̧̢̧̧̧̡̨̡̛̘̣̫̮̗̦̫̦̜͕̲̝̟͚̖͎̰̭͉͔͍̭͎͚͎̯̻̯͎͈͇͉̭̲̯̦̲̩͔͎̻̻͍͇̲̭̞̘̖̱̤̜̭̖͖̩̖̗̼̠͉̬͎̱̘͓̭̻͎̱͉̫̖̱͇̙̮͖̫̳̦͎̟̬̯̺̬̹͙̦͍͈̞̤̤̻̟̗̟͇̗̠̲̜͎̳̝̠̟̲̪͈̭͖̦̫͕̫̟͓̤̫͖̊͆̎̒̎̇̎͒̏̔̓̊̂̾̈̇͗̂̎̎̌͗̊́̎̄͂̏͋̇̿͑̑̐̽̇͌͌̂̒̅̅̿̌̎̀̑̑̿̍̀̾͗́͗́̽̀̃̓͒̈́͒͋̌̉̑́̏̐́̇̋͗͒̈́̅̎̌̎̎̀̌̃͗̄̓̎͋͆̔̆͊̾̒̈́̎̐͐̋̀͛͒͘̚͘͘͘̕̚̚͘͜͜͜͜͜͝͝͝͝͝͝͝͝͝͝͝͝͝ͅͅͅ",
"Rebecca says: ``O-HO-HO! I LOVE THE HAPPY ONES!~",
"Jeffrey says: ``So, which background is it gonna be, Rip?``",
"Shadow says: ``Hey, have you seen collector around here?``",
"Swabby says: ``This place should be relaxing enough, vanilla c'mere~``",
"Mighty says: ``WRAAAAAAAGHHHHHHHHHHH!!!``",
"Freddy says: ``im freddy fazbear, im gonna kick you and im gonna make you scared``",
"Marco says: ``So much pain... I hope you found peace, Whisper.``",
"Skip says: ``Mmmm... I love it here~``",
"Sparkle says: ``West Island... I wish I could go back there.``",
"Amy says: ``Mmmhmmm~... no place like this~``",
"Gemma says: ``peace... i... i missed this.``",
"Stardew Timber says: *howl*",
"Whisper says: ``Here, here, Tangle. My favorite when I am stressed is serenity.``",
"Sonia says: ``Any horny men who want to fuck me in front of my husband around here?~``",
"Iris says: ``S... sister...``",
"Caccee says: ``Chit-Chat, eh? Que gustoso! Yu-hu!~``",
"Bounty says: ``Keep the girl away from this.``",
"Reverie says: ``Please... save us...``",
"MINION says: ``I will find you.``",
"Bowser says: ``There is no place like home.``",
"Peach says: ``CANNONS READY? FIRE!``",
"*suddenly, drake appears before you to sing a song*",
"*The sounds of Tails fucking all the women have taken over what was supposed to be seen here...*",
"already did lmao",
"IT IS NOT A LINUX ISSUEEEEEEEEEEEEEEEEEEEEEEEEEE",
"how do we tell him?",
"sudo pacman -S new-chit-chat-backgrounds",
"YOU! ARE! AMAZINGGG :DDD",
"Work that sucker to death, C'mon now! Work that sucker to death!",
"YEEEEEEEEAHHHH :DDD",
"*in a duke nukem voice* mmph, where is it...",
"Saint Douglas says: ``One down. Let's find the rest.``",
"Luigi says: *screaming*",
"Blood... and Beauty~",
"DRUGS XL! ALWAYS AVAILABLE AT http://100.120.71.64:8096 ;)))",
"Approved by Stardew Twilight!~",
"Scarier than Ohio.",
"``Hey, at least I'm not drinking, Sonic.``",
"VECTOR SAYS: ``MMMMMMM! YUMMYYYYYYYYYYYY``",
"COMPUTER ODDLY CERTAIN ABOUT VECTOR (D.XL) VICTORY",
"Judgement Day... is coming...",
"Jessie says: ``S-Stop it, Raggyyy~``",
"``Hey there, kiddo~``",
"Miku says: ``Ahhh... Majin~``",
"SONIA HAS TRIED: [HITTING ON EGGMAN!] - It was very ineffective...",
"Ragnar says: ``PULL THE TRIGGER...``",
"Sonia says: ``Go... you can do it! Grab that bull by the horns and show him you mean it!``",
"Loona says: *broken dreams starts playing*",
"Depo says: *home depot theme starts playing*",
"Brazilian X says: ``You know what? I like this storyline. Keep doing it! Go!!!``",
"Dallas seems to be in dire need of a medic bag...",
"I! AM NOT! A CUCK!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!",
"QUEEEEE?!?!?!?!?!?",
"The northern fan noise is blowing strong...",
"Sherman says: ``You know what? I am done. I am done with this fucking bullshit.``",
"David says: ``I hate these fucking animals.``",
"In memory of: Stripe the Fox.",
"Miracle says: ``This is sacred.. cherish it, hold it, it is only meant for you~``",
"AT LEAST IM NOT A HOG",
"IM GOING TO LOOK LIKE THE 88 KILLER WITH WHAT IM ABOUT TO DO",
"Joanna sends you her best wishes from the other world...",
"timber is the kind of guy to depict a fusion incorrectly and cry about it lmao",
"hold on a sec my srb2 is green *leaves call*",
"hopefully the .sh file is still up to date >a<",
"The website that gave Lisa the respect it deserves! :D",
"IM SO FUCKING TOUGH IM SO FUCKING TOUGH THATS RIGHT",
"IM HERE! REACHING FAAAR ACROSS THESE NEW FRONTIERS~",
"i forgor 💀",
"HELLO EVERYBODY MY NAME IS MARKIPLIER AND TODAY I AM GETTING STRAIGHT FREDDY FAZTEETH! YUUUN! MUUUUN! MUUUUH! MUUUN! YAAAAHH!! AAAAAAAH!! AAHHH AH H A H A HA H H AH HA H HA HA H HAHH AAAAAAAAAAAAAAAAAAAAAAAAAA",
"MARIO LUIGI WARIO WALUIGI WAWARIO AND WAWALUIGI",
"Mayor Doodle seems like he has something to say...",
"Gerson says: ``HELLO ITS ME GERSON- AHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHH``",
"FIRE IN THE HOLEEEEEE!",
"Mayor Lewis says: ``PELICAN... BLAST!!!!!!!!!!1!``",
"Molly says: ``Hiya, cutie~``",
"SO MANY BACKGROUNDS TO PLAY WITH... SO LITTLE TIME. WOULDNT YOU AGREE?",
"If only Rosita got to see this...",
"DONT. DROP. THE TNT.",
"AND THEN THE FAIRY ODDPARENTS WORLD EXPLODED",
"AND I UTTON! I UTTON! I PRESS MY ASSCHEEKS TOGETHEEEERRR",
"I PRESS THE START BUTTON AND I START PLAYING AS BLAAAAZEEEEEEEE 🗣️❤️‍🔥",
"ALL I HEARD WAS THE FIRING OF THE GUN RRRRRRRRRRRRRRRRRRRRRRRRRRRRRRRRRRRRRRRRRRRRRRRRRRRRRRRRRRRRRRRRRRRRRRRRRRRRRRRRRRRRRRRRRRRRRRRRRRRRRRRRRRRRRRRRRRRRRR",
"CAMERA 13",
"DRUGS XL, DRUGS XL, DRUGS XL SONGGG~",
"my face when the character abruptly fires a gun but it was completely unintentional:",
"givemeallrings",
"Tikal says: ``Woo-hoo! Money! Come to momma~``",
"Beast tried to copy you... but you are too perfect so it failed B)",
"I never beat Pizza Delivery... and I never will",
"Saaaaaaallyyyyyyyy~",
"SHUT UPPPPPPPPPPPPPPPPPPPPPPPPPPPPP",
"please... dont hurt me...",
"timber trying not to use yume nikki songs challenge: (impossible)",
"mleb 🥺",
"Hey before you search for backgrounds, put on those sand shoes!",
"Collector would like access to your Camera, Microphone and Location.",
"WHAT WERE THEY THINKING?!?",
"*sub-zero falling noises*",
"Pandora says: ``Mr.Depo, buy this man more backgrounds. He deserves them.``",
"SEXOOOOOOOOOOOOOOOOOOOOOOOOOOOO",
"And then they got SUPER pregnant. The end!",
"he be sleepin",
"MY QUEEENNNNNNNNN :DDD",
"``I totally think so!~`` 💖",
"THE SAIYANS ARE A TRUE WARRIOR RACE! DONT UNDERESTIMATE US 👺",
"guys does anyone",
"Noelle says: ``Time for the holiday special~``",
"*mate noise*",
"MOUTH WINSSSSSSSSSSS",
"XL PUNCH! BEAUTY BLOCK! BLOOD DODGE! XL BLASTTT",
"AMONGUSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSS",
"Life... is Depo Wars.",
"SLENDERMANNNNNNNNN :D",
"Sonic and Mint have found a chaos emerald... will the return back to the base alive?",
"Mmmmmmmm~ 🦊THESE FOXES MAN! STOP FUCKING THE SEARCHBARRR",
"Brothers forever! <3",
"*switches to x-gaster*",
"*pulls out davy crockett*",
"MERICAAAAA! FUCK YEAH!!"
];
searchBox.placeholder = PLACEHOLDERS[Math.floor(Math.random() * PLACEHOLDERS.length)];

// ---- ranked search: everything below replaces your old search code ----

const DELAY_MS = 150;  // wait for a pause in typing before searching
const SHOW_TOP = 25;   // only the best matches get re-sorted; the rest keep their normal order

// How much a match is worth, best first. Change these numbers to change the priority.
const WEIGHTS = {
  nameExact: 100,  // you typed the command itself
  nameStart: 80,   // the command starts with what you typed
  nameHas: 60,     // the command contains it
  desc: 40,        // the description
  keyword: 30,     // hidden keywords and variant buttons
  tag: 10,         // the category
};

const lower = text => String(text || "").toLowerCase();
const entries = new Map(COMMANDS.map(c => [String(c.cmd), c]));

// Built once: what each row can be searched by, plus its original position
const index = [...document.querySelectorAll("tbody[data-tag] tr")].map((row, order) => {
  const entry = entries.get(row.dataset.cmd) || {};
  return {
    row, order, parent: row.parentNode, shown: true,
    names: lower(row.dataset.cmd).split(" "),
    desc: lower(entry.desc),
    keywords: lower([entry.keywords, ...Object.keys(entry.variants || {})].join(" ")),
    tags: lower((entry.tags || []).join(" ")),
  };
});

function score(item, word) {
  if (item.names.includes(word)) return WEIGHTS.nameExact;
  if (item.names.some(n => n.startsWith(word))) return WEIGHTS.nameStart;
  if (item.names.some(n => n.includes(word))) return WEIGHTS.nameHas;
  if (item.desc.includes(word)) return WEIGHTS.desc;
  if (item.keywords.includes(word)) return WEIGHTS.keyword;
  if (item.tags.includes(word)) return WEIGHTS.tag;
  return 0;
}

// Only touch the page when a row actually changes
function show(item, shown) {
  if (item.shown === shown) return;
  item.shown = shown;
  item.row.style.display = shown ? "" : "none";
}

// Moves the rows in ONE operation per table, in the order given ("prepend" = to the top)
function place(items, where) {
  const batches = new Map();
  items.forEach(item => {
    if (!batches.has(item.parent)) batches.set(item.parent, document.createDocumentFragment());
    batches.get(item.parent).append(item.row);
  });
  batches.forEach((batch, parent) => parent[where](batch));
}

let reordered = false;

function runSearch() {
  const words = lower(searchBox.value).split(/\s+/).filter(Boolean);

  if (!words.length) {                           // empty box: everything back, original order
    index.forEach(item => show(item, true));
    if (reordered) place(index, "append");       // index is already in the original order
    reordered = false;
    return;
  }

  // every word has to match somewhere; the scores of the words add up
  const matches = index.filter(item => {
    const scores = words.map(word => score(item, word));
    item.total = scores.reduce((a, b) => a + b, 0);
    const ok = scores.every(s => s > 0);
    show(item, ok);
    return ok;
  });

  matches.sort((a, b) => b.total - a.total || a.order - b.order);
  place(matches.slice(0, SHOW_TOP), "prepend");
  reordered = true;
}

let timer;
searchBox.addEventListener("input", () => {
  clearTimeout(timer);
  timer = setTimeout(runSearch, DELAY_MS);
});
