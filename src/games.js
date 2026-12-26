// The web games people can play right now. Each entry becomes a card on the
// home page and its own page at /games/<slug>/ (see src/gamePage.js).
// Pictures and video live in public/games/<slug>/. Only true statements here.
const PHONE = (name) => ({
  q: `Can I play ${name} on a phone?`,
  a: `Yes. ${name} runs in the browser on phones, tablets and computers, upright or sideways.`,
})
const FREE = (name) => ({
  q: `Is ${name} free?`,
  a: `Yes. ${name} is free to play on GamePix, with nothing to download. The game is paid for by ads.`,
})

export const WEB_GAMES = [
  {
    slug: 'puffo-dash',
    seoTitle: 'Free One-Button Runner Game',
    desc: 'Play Puffo Dash free in your browser: hold to grow big and smash walls, let go to shrink under pipes and bees. One button, four worlds, four bosses.',
    facts: [['Length','Four worlds with a boss each, then an endless road'],['Good for','Short rounds and quick reactions']],
    name: 'Puffo Dash',
    genre: 'Runner',
    kind: 'one-button runner game',
    tagline: 'Big or small? One button decides.',
    intro:
      'Puffo Dash is a free online one-button runner game where you change size to survive. Hold to puff up big and smash walls, let go to shrink and slip under pipes and bees.',
    sections: [
      ['Two sizes, one button', 'Big Puffo breaks red walls and floats over holes. Small Puffo fits under pipes and bees. Every level opens with a gate that gives one power if you pass it big and another if you pass it small.'],
      ['Friends, worlds and bosses', 'Twenty little friends sit in cages along the road. Free them and they run with you and help after a crash. Cross Sunny Hills, the Dark Woods, the Bounce Islands and the Lava Escape, with a boss in each world and an endless road at the end.'],
    ],
    controls: [
      ['Computer', 'Hold the mouse button or Space to grow big. Let go to shrink.'],
      ['Phone', 'Hold a finger on the screen to grow. Lift it to shrink.'],
    ],
    faq: [{ q: 'What happens when I crash in Puffo Dash?', a: 'You go back to the last flag you passed, and the friends you freed can help you after a crash.' }],
  },
  {
    slug: 'zoovator', roblox: 'https://www.roblox.com/games/88819927339270',
    seoTitle: 'Free Animal Elevator Game',
    desc: 'Play Zoovator free in your browser: run the lift of a hotel full of animals, fill it with guests and earn big tips. 30 days in three hotels.',
    facts: [['Length','30 days in three hotels, then endless'],['Good for','Players who like time management and animals']],
    name: 'Zoovator',
    genre: 'Management',
    kind: 'elevator management game',
    tagline: 'Run the lift of a hotel full of animals.',
    intro:
      'Zoovator is a free online elevator game where you run the only lift of a hotel full of animals. Tap a floor, pick up the guests and drop them where they want to go before they lose patience.',
    sections: [
      ['Every guest is different', 'Elephants need three places and never ride with a mouse. The sloth takes his time, King Lion tips well but hates to wait, and the raccoon steals coins until you bring him to the lobby.'],
      ['Three hotels to run', 'Work through 30 days in the City Hotel, the Snow Lodge and the Moon Hotel, then keep going without an end. Spend your tips on a faster lift and nicer rooms, and keep bananas ready for Big Bongo the gorilla.'],
    ],
    controls: [
      ['Computer', 'Click a floor to send the lift there. Up and Down arrows move one floor, Space is Turbo.'],
      ['Phone', 'Tap a floor.'],
    ],
    faq: [{ q: 'How do I earn bigger tips in Zoovator?', a: 'Carry several guests at once and let as many as you can out at the same stop.' }],
  },
  {
    slug: 'raybloom',
    seoTitle: 'Free Mirror Puzzle Game',
    desc: 'Play Raybloom free in your browser: turn mirrors, bend the sunlight and wake every flower in the garden. 75 levels and a puzzle of the day.',
    facts: [['Length','75 levels in five gardens, plus a puzzle of the day'],['Good for','Players who like logic puzzles']],
    name: 'Raybloom',
    genre: 'Puzzle',
    kind: 'mirror and light puzzle game',
    tagline: 'Bend the sunlight. Wake the garden.',
    intro:
      'Raybloom is a free online mirror puzzle game where you bend a ray of sunlight to wake up a sleeping garden. Turn the mirrors until every flower gets light of its own colour.',
    sections: [
      ['A puzzle made of light', 'Split the beam with half mirrors, paint it with coloured glass and mix red with blue for the purple flowers. Some mirrors can be dragged to a new place, and sleeping hedgehogs must stay in the dark.'],
      ['When night falls', 'On shadow nights, bugs creep towards your flowers and the same beam becomes your only defence. There are 75 levels in five gardens, a puzzle of the day and a garden of your own to decorate.'],
    ],
    controls: [
      ['Computer', 'Click a mirror to turn it, drag an orange mirror to move it. H gives a hint, R starts again.'],
      ['Phone', 'Tap a mirror to turn it, drag an orange mirror to move it.'],
    ],
    faq: [{ q: 'What can I do when I am stuck in Raybloom?', a: 'Press Hint. A hand shows you the next mirror to turn.' }],
  },
  {
    slug: 'shellfort',
    seoTitle: 'Free Merge Tower Defense Game',
    desc: 'Play Shellfort free in your browser: merge weapons on the back of a giant turtle and stop the monsters. 50 levels, 14 weapons, five lands.',
    facts: [['Length','50 levels in five lands, then endless'],['Good for','Players who like merging and tower defense']],
    name: 'Shellfort',
    genre: 'Strategy',
    kind: 'merge and tower defense game',
    tagline: 'A fort on the back of a giant turtle.',
    intro:
      'Shellfort is a free online merge and tower defense game where your whole fort rides on a giant turtle. Merge two equal weapons into a stronger one and stop the monsters before they bite.',
    sections: [
      ['Merge, place, defend', 'There are 14 weapons, from a slingshot to lightning, rockets and a dragon head. Coloured plates on the shell make the weapon on them stronger, faster or luckier, so the place matters as much as the weapon.'],
      ['Stomp the crowd, hide from the boss', 'Fill the stomp button and flatten everything around the turtle. When a boss is about to hit, hide in the shell. The walk goes through 50 levels in five lands, then on without an end.'],
    ],
    controls: [
      ['Computer', 'Drag two equal weapons together. Click a monster to aim at it. Space buys a weapon, Q stomps, E hides.'],
      ['Phone', 'Drag weapons with a finger and tap the buttons.'],
    ],
    faq: [{ q: 'How do I beat a boss in Shellfort?', a: 'Tap the boss so that all weapons aim at it, and press Hide when the red ring appears.' }],
  },
  {
    slug: 'tippy-boat',
    seoTitle: 'Free Boat Balance Game',
    desc: 'Play Tippy Boat free in your browser: stack cargo on a wobbly boat, keep it level and sail past waves, gulls and the Kraken. 60 levels, six seas.',
    facts: [['Length','60 levels on six seas'],['Good for','Players who like stacking and balance']],
    name: 'Tippy Boat',
    genre: 'Balance',
    kind: 'balance and stacking game',
    tagline: 'Stack it. Balance it. Sail it home.',
    intro:
      'Tippy Boat is a free online balance game where you load cargo on a wobbly boat and sail it home. Keep both sides level, or the sofa goes swimming.',
    sections: [
      ['Load it level', 'Choose where the crane drops each piece: rolling barrels, sliding ice, fish bowls, pianos and one very heavy elephant. Fill a whole row and it is tied up with rope, so it stays put.'],
      ['Then run the captain', 'On the trip you move the walrus captain to the high side against waves and wind. Chase fat gulls off your cargo and bonk the Kraken when he grabs the boat. Sail 60 levels on six seas.'],
    ],
    controls: [
      ['Computer', 'Move the mouse to aim the crane and click to drop. On the trip, move the mouse to run the captain.'],
      ['Phone', 'Slide a finger and let go to drop. On the trip, touch and slide to run.'],
    ],
    faq: [{ q: 'What happens when cargo falls off in Tippy Boat?', a: 'You lose a heart. After three lost hearts the trip is over.' }],
  },
  {
    slug: 'eeloop',
    seoTitle: 'Free Eel Game in the Ocean',
    desc: 'Play Eeloop free in your browser: swim a circle of light around sea animals and catch them all. Pick new powers and beat three giant sea bosses.',
    facts: [['Length','Three seas with three giant bosses'],['Good for','Players who like survival games and upgrades']],
    name: 'Eeloop',
    genre: 'Action',
    kind: 'ocean survival game',
    tagline: 'Circle them and they are caught.',
    intro:
      'Eeloop is a free online eel game where your glowing tail is your only weapon. Swim a circle around the sea animals, close the loop and everything inside is caught.',
    sections: [
      ['Close the loop', 'There is no shoot button. Swim around a group until your head crosses your own tail. One big catch pays far more pearls than many small ones.'],
      ['Powers that stay', 'Each time you level up you pick one of three powers, such as lightning, whirlpools, a frost tail or little helper eels. You keep them even when a dive goes wrong. Three seas and three giant bosses are waiting.'],
    ],
    controls: [
      ['Computer', 'Swim with the mouse, WASD or the arrow keys. Press 1, 2 or 3 to pick a power.'],
      ['Phone', 'Drag a finger to swim.'],
    ],
    faq: [{ q: 'Do I lose my powers after a lost dive in Eeloop?', a: 'No. Powers, pearls and upgrades are all kept.' }],
  },
  {
    slug: 'moletrain',
    seoTitle: 'Free Digging and Mining Game',
    desc: 'Play Moletrain free in your browser: drive a train with a giant drill, fill the wagons with gems and free caged animals to build Mole Town.',
    facts: [['Length','Eight underground layers and four bosses'],['Good for','Players who like digging and upgrades']],
    name: 'Moletrain',
    genre: 'Digging',
    kind: 'digging and mining game',
    tagline: 'A train with a giant drill.',
    intro:
      'Moletrain is a free online digging game where you drive a mole train with a giant drill. Fill the wagons with gems and get home before the fuel runs out.',
    sections: [
      ['Dig, sell, upgrade', 'Sell your load, then buy a better drill, a bigger tank and more wagons to reach the next layer. There are eight layers underground and four big bosses on the way to the Sun Gem.'],
      ['Build Mole Town', 'Free eight caged animals and each one moves into a house in your town. They earn coins, and up to three of them can ride along to fetch gems, freeze pests or burn a tunnel ahead.'],
    ],
    controls: [
      ['Computer', 'Steer with the mouse, WASD or the arrow keys. Space uses your power, H goes home to sell.'],
      ['Phone', 'Drag a finger to steer.'],
    ],
    faq: [{ q: 'How do I free the animals in Moletrain?', a: 'Follow the yellow arrow to the cage, break it with your drill and go home. The animal then moves into Mole Town.' }],
  },
  {
    slug: 'flingstorm',
    seoTitle: 'Free Arcade Storm Game',
    desc: 'Play Flingstorm free in your browser: whirl fruit into a ring and fling it at the smog to bring the colours back. 60 levels, 12 worlds, 12 bosses.',
    facts: [['Length','60 levels in 12 worlds, 12 bosses'],['Good for','Players who like fast arcade action']],
    name: 'Flingstorm',
    genre: 'Arcade',
    kind: 'arcade action game',
    tagline: 'Swirl the fruit. Fling it at the smog.',
    intro:
      'Flingstorm is a free online arcade game where you are a little storm that brings the colours back. Whirl fruit into a ring around you, then fling it at the smog that turned the garden grey.',
    sections: [
      ['Your ring is sword and shield', 'Apples, pumpkins and more fly into your ring as you pass. A full ring gives a super throw and also protects you, so choose the moment to let go.'],
      ['Bring the garden back', 'Pick new powers along the way, guard the little tree and watch the colours return. There are 60 levels in 12 worlds, each with its own boss.'],
    ],
    controls: [
      ['Computer', 'Move the mouse and the storm follows. Click to throw. Or use WASD or the arrow keys and Space.'],
      ['Phone', 'Drag a finger to move and let go to throw.'],
    ],
    faq: [{ q: 'How do I make a super throw in Flingstorm?', a: 'Fill the whole ring with fruit before you throw.' }],
  },
].map((g) => ({
  ...g,
  play: `https://www.gamepix.com/play/${g.slug}`,
  page: `/games/${g.slug}/`,
  img: (file) => `/games/${g.slug}/${file}`,
  faq: [FREE(g.name), PHONE(g.name), ...g.faq],
}))

// Android apps. An app gets a page and a Google Play button only once it is
// public there: add `play` and the page texts, and remove it from COMING.
export const APPS = [
  {
    slug: 'color-sort',
    name: 'Color Sort: Water Sort Puzzle',
    short: 'Color Sort',
    app: true,
    screens: ['Color Sort home screen with the Play button', 'Color Sort level 7 with seven tubes', 'Color Sort level list with stars'],
    seoTitle: 'Free Android Puzzle',
    genre: 'Puzzle',
    kind: 'water sort puzzle game for Android',
    tagline: 'Pour, sort and solve.',
    desc: 'Color Sort: Water Sort Puzzle is a free Android game. Pour colours from tube to tube until each tube holds one colour. Every level can be solved.',
    intro:
      'Color Sort is a free water sort puzzle game for Android where you pour colours from tube to tube until each tube holds only one. Your moves are limited, so plan before you pour.',
    sections: [
      ['Every level can be solved', 'Each puzzle is built backwards from a solved board and then mixed, so a solution always exists. If you are stuck, use a hint, undo a move or add an extra tube.'],
      ['It keeps going', 'Play hundreds of levels, then new puzzles without an end. Timed levels and boss boards wait in between. There is no music, only soft sounds you can switch off.'],
    ],
    facts: [
      ['Length', 'Hundreds of levels, then endless puzzles'],
      ['Good for', 'Players who like calm sorting puzzles'],
    ],
    controls: [
      ['Pour', 'Tap a tube, then tap the tube you want to pour into.'],
      ['The rule', 'A colour only pours onto the same colour or into an empty tube.'],
    ],
    faq: [
      { q: 'Is Color Sort free?', a: 'Yes. Color Sort is free to download and play on Android. It shows ads and has optional purchases.' },
      { q: 'Where can I download Color Sort?', a: 'Color Sort: Water Sort Puzzle is on Google Play for Android phones and tablets.' },
      { q: 'Can every level in Color Sort be solved?', a: 'Yes. Each level starts from a solved board that is then mixed, so there is always a solution.' },
      { q: 'Does Color Sort need an internet connection?', a: 'Yes. You need to be online to play. No account or sign-up is needed.' },
    ],
    play: 'https://play.google.com/store/apps/details?id=com.sigmakraftstudios.colorsort',
    page: '/games/color-sort/',
    img: (file) => `/games/color-sort/${file}`,
  },
]

// Shown together on the "Next up" card. With `play` it is already on Google Play
// but has no page of its own here yet.
export const COMING = [
  { slug: 'block-bloom', name: 'Block Bloom: Garden Puzzle', tagline: 'Drop blocks, match colours and grow flowers.', genre: 'Puzzle' },
  { slug: 'star-lift', name: 'Star Lift: One-Tap Stacker', tagline: 'Stack a tower up to the stars with one tap.', genre: 'Arcade', play: 'https://play.google.com/store/apps/details?id=com.sigmakraftstudios.stacktower' },
]

export const ALL_GAMES = [...WEB_GAMES, ...APPS]
