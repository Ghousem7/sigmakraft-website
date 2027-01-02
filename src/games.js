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

// Closed test of the Android versions on Google Play (all browser games).
// The page asks people to start with FIRST_TESTS: each game needs 12 testers.
export const TEST_GROUP = 'https://groups.google.com/g/sigmakraft-playtesters'
export const FIRST_TESTS = ['zoovator', 'puffo-dash', 'tippy-boat']
export const testLink = (g) => `https://play.google.com/apps/testing/${g.slug === 'block-bloom' ? 'com.sigmakraft.' : 'com.sigmakraftstudios.'}${g.slug.replace('-', '')}`

export const WEB_GAMES = [
  {
    slug: 'puffo-dash', roblox: 'https://www.roblox.com/games/106621957644906',
    updated: '2027-01-01',
    seoTitle: 'One Button Runner Game Online',
    h1: 'One button runner game',
    desc: 'Play Puffo Dash, a free one button runner: hold to grow and smash walls, let go to shrink under pipes and bees. Four worlds, four bosses, no download.',
    about: ['How this one button runner works', 'Puffo runs forward on his own, so a one button runner like this leaves you one decision: big or small. Hold the button and Puffo puffs up, smashes red walls and floats over holes. Let go and he shrinks to slip under pipes and bees. New trouble arrives every few levels, such as thin ice, rolling rocks and falling pipes. Each level has a flag in the middle, so a crash does not cost you the whole run. Every fifth level ends with a boss. Hold when a red rock comes and it flies back at him, let go when a blue ball comes and it passes over you.'],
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
    updated: '2027-01-01',
    seoTitle: 'Animal Hotel Elevator Game Online',
    h1: 'Animal hotel elevator game',
    desc: 'Run the only lift of an animal hotel in this free hotel elevator game. Pick up guests before they lose patience and earn tips. Plays in your browser.',
    about: ['A hotel elevator game with animal guests', 'In this hotel elevator game you run the only lift, and every guest is an animal. The bubble above a guest shows the room it wants, such as the pool, the cinema or the kitchen. Tap a floor and the lift goes there. Guests step in and out on their own. Space is tight: a bear needs two places and an elephant needs three. When the ring around a bubble turns red, pick that guest up first, because a lost guest costs you the three stars. Full rides bring bigger tips, and tips buy a faster lift and nicer rooms. New floors open as you go through the City Hotel, the Snow Lodge and the Moon Hotel.'],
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
    slug: 'raybloom', roblox: 'https://www.roblox.com/games/76394110398313',
    updated: '2027-01-01',
    seoTitle: 'Mirror Light Puzzle Game Online',
    h1: 'Mirror light puzzle game',
    desc: 'Turn mirrors and bend sunlight to wake every flower in this free mirror light puzzle game. 75 levels and a puzzle of the day, in your browser.',
    about: ['How the mirror light puzzles work', 'Every level of this mirror light puzzle game starts with a ray of sunlight that does not reach the flowers yet. Turn one mirror and the whole path of the light changes. A flower opens only for its own colour, so look at the colours first and then follow the ray back from the sun. A purple flower needs red and blue light together. Hedgehogs are asleep and must get no light at all. From level 10 on, every fifth level is played at night: keep the beam on the beetles and moths until they pop, and save the Sunburst for the big wave. If you are stuck, the hint shows which mirror to turn next.'],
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
    slug: 'shellfort', roblox: 'https://www.roblox.com/games/118576479034188',
    updated: '2026-12-29',
    seoTitle: 'Turtle Tower Defense & Merge Game',
    h1: 'Turtle tower defense game with merging',
    desc: 'Free turtle tower defense game: merge weapons on the back of a giant turtle and stop the monsters. 50 levels, 14 weapons, five lands, in your browser.',
    about: ['A turtle tower defense game where you merge', 'Most tower defense games give you a road to guard. In this turtle tower defense game the fort itself walks, because it stands on the shell of a giant turtle. You buy weapons with coins and put them on the shell, where they fire on their own. Drag two weapons with the same number together and they become the next, stronger one, from the slingshot up to the Star crown. Put your best weapon on a coloured plate to boost it. Every monster you beat fills the stomp button, so save it for a crowd. Before a boss strikes, a red ring appears: press Hide and the shell protects you.'],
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
    slug: 'tippy-boat', roblox: 'https://www.roblox.com/games/128203238884451',
    updated: '2027-01-01',
    seoTitle: 'Boat Balance & Cargo Stacking Game',
    h1: 'Boat balance game online',
    desc: 'Free boat balance game: stack cargo with a crane, keep the boat level and sail home past waves, gulls and the Kraken. 60 levels, no download.',
    about: ['A boat balance game in two parts', 'Each trip in this boat balance game has two parts. First you load the boat with a crane. A gauge shows how far the boat leans, and a small arrow shows what your next drop will do to it. Put heavy cargo near the middle and fill a whole row, then rope ties it down. After that you are the walrus captain and sail to the next harbour. Run to the high side when the boat tips, push against the wind and chase off the gulls that land on your cargo. At the end of each sea the Kraken grabs the boat, and you have to hit it before the load goes overboard.'],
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
    slug: 'eeloop', roblox: 'https://www.roblox.com/games/100168500323895',
    updated: '2027-01-01',
    seoTitle: 'Free Eel Game Online, Ocean Survival',
    h1: 'Ocean eel game online',
    desc: 'Free eel game in your browser: swim a glowing circle around sea animals and catch them all. Pick powers and beat three giant sea bosses. No download.',
    about: ['An eel game without a shoot button', 'In this eel game you catch sea animals by swimming around them. Your eel pulls a glowing tail behind it. Swim a full circle so that the head crosses the tail, and every animal inside the loop is caught. Do not bump into them on the way. A big group in one circle pays far more pearls than many small ones. You can spend pearls on a longer tail, which makes bigger loops possible. At each new level you choose one of three powers, for example lightning, star bursts or a frost tail, and powers can be combined. Each of the three seas has its own giant boss.'],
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
    slug: 'moletrain', roblox: 'https://www.roblox.com/games/124759000666099',
    updated: '2027-01-01',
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
    slug: 'flingstorm', roblox: 'https://www.roblox.com/games/98263754017225',
    updated: '2027-01-01',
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
      ['Your ring is sword and shield', 'Apples, pumpkins and more fly into your ring as you pass. A full ring protects you and throws itself when smog comes near. Throw sooner yourself when the moment is right.'],
      ['Bring the garden back', 'Pick new powers along the way, guard the little tree and watch the colours return. There are 60 levels in 12 worlds, each with its own boss.'],
    ],
    controls: [
      ['Computer', 'Move the mouse and the storm follows. A full ring throws itself, a click throws sooner. Or use WASD or the arrow keys and Space.'],
      ['Phone', 'Drag a finger to move. A full ring throws itself, letting go throws sooner.'],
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

// Games that are public on Roblox only. The browser versions are not out yet.
const ROBLOX_FAQ = (name) => [
  { q: `Is ${name} free?`, a: `Yes. ${name} is free to play on Roblox.` },
  { q: `Do I need an account for ${name}?`, a: 'Yes, a Roblox account. Your progress is saved there. For now the game is for players aged 16 and over.' },
]
export const ROBLOX_GAMES = [
  {
    slug: 'avalunch',
    name: 'Avalunch!',
    roblox: 'https://www.roblox.com/games/127213056006225',
    updated: '2027-01-01',
    seoTitle: 'Hungry Snowball Game on Roblox',
    h1: 'Hungry snowball game on Roblox',
    genre: 'Arcade',
    kind: 'rolling snowball game on Roblox',
    tagline: 'This snowball eats everything.',
    desc: 'Play Avalunch! free on Roblox: roll a hungry snowball downhill, eat everything smaller than you and smash the fortress. 72 levels and six bosses.',
    intro:
      'Avalunch! is a free Roblox game where you are a very hungry snowball. Roll down the mountain, eat everything that is smaller than you and grow until houses fit in your mouth.',
    sections: [
      ['Eat, stick, grow', 'Carrots, penguins, cows, taxis and even skyscrapers: whatever you eat sticks to you. Things that turn red are still too big, so roll around them. There are 80 foods to find for your menu card.'],
      ['Smash the fortress', 'At the bottom of each slope stands a fortress with ten walls. The bigger you are, the more walls you break. Six bosses wait on the way, from the yeti to the lava giant, and you can eat them too.'],
    ],
    facts: [['Length', '72 levels in six places, from a snow village to a volcano'], ['Good for', 'Players who like growing bigger and short rounds']],
    controls: [
      ['Computer', 'Steer with the mouse, or with A and D or the arrow keys. A gamepad works too.'],
      ['Phone', 'Slide a finger to steer.'],
    ],
    faq: [{ q: 'Can I play Avalunch! with friends?', a: 'Yes. Up to eight players share a server, and friends on the mountain bring everybody more coins.' }],
  },
  {
    slug: 'colony-ridge',
    name: 'Colony Ridge',
    roblox: 'https://www.roblox.com/games/119427749493510',
    updated: '2027-01-01',
    seoTitle: 'Alien Strategy Game on Roblox',
    h1: 'Alien battle strategy game on Roblox',
    genre: 'Strategy',
    kind: 'army strategy game on Roblox',
    tagline: 'Climb the mountain. Destroy the hive.',
    desc: 'Play Colony Ridge free on Roblox: build camps, train 12 kinds of soldiers and push up the mountain to the alien hive. 40 missions and five bosses.',
    intro:
      'Colony Ridge is a free Roblox strategy game where your base stands at the bottom of a mountain and the alien hive at the top. Build camps, train soldiers and push up ledge by ledge.',
    sections: [
      ['Every camp has its own flag', 'Each camp trains its own kind of soldier, 12 kinds from troopers to big mechs. Move the flag of a camp and its soldiers follow. Send the shields first and keep the medics behind them.'],
      ['Hold the ledges', 'Place guns, missiles and freezers on the ledges and drill for crystals. 35 kinds of aliens come down in waves, and five bosses lead them. Blueprints you win make your soldiers stronger.'],
    ],
    facts: [['Length', '40 missions in eight places, then Last Stand without an end'], ['Good for', 'Players who like strategy and building an army']],
    controls: [
      ['Computer', 'Click the buttons to build and train. Click the path to put a flag there.'],
      ['Phone', 'Tap the buttons to build and train. Tap the path to put a flag there.'],
    ],
    faq: [{ q: 'Is there an endless mode in Colony Ridge?', a: 'Yes. In Last Stand the waves never stop, and you see how long you can hold.' }],
  },
  {
    slug: 'tower-tumble',
    name: 'Tower Tumble!',
    roblox: 'https://www.roblox.com/games/106187323729528',
    updated: '2027-01-02',
    seoTitle: 'Wrecking Ball Game on Roblox',
    h1: 'Wrecking ball game on Roblox',
    genre: 'Physics',
    kind: 'wrecking ball game on Roblox',
    tagline: 'One grumpy ball. No tower is safe.',
    desc: 'Play Tower Tumble! free on Roblox: swing a grumpy wrecking ball on a chain and knock towers off flying islands. 120 levels, six worlds and six bosses.',
    intro:
      'Tower Tumble! is a free Roblox game about Bonk, a very grumpy wrecking ball. A little helicopter carries him on a chain, and you swing both of them into towers on flying islands.',
    sections: [
      ['Hit the feet', 'Knock 80 percent of the blocks down before the clock runs out. Hit a tower low and the rest falls by itself. TNT, glass, ice and jelly blocks all break in their own way.'],
      ['Let the cats sleep', 'Some towers have a sleeping cat on them, and every cat you wake costs six seconds. Six bosses throw things back at you. In the garage you get a bigger ball, a faster helicopter and more time.'],
    ],
    facts: [['Length', '120 levels in six worlds, from a sunny town to a volcano'], ['Good for', 'Players who like to knock things down']],
    controls: [
      ['Computer', 'Move the mouse to fly and swing the ball. WASD and a gamepad work too.'],
      ['Phone', 'Slide a finger to fly.'],
    ],
    faq: [{ q: 'Is there something new every day in Tower Tumble?', a: 'Yes. There is a daily tower, and there are missions to finish.' }],
  },
  {
    slug: 'sticky-tongue',
    name: 'Sticky Tongue!',
    roblox: 'https://www.roblox.com/games/74059495464883',
    updated: '2027-01-02',
    seoTitle: 'Hungry Frog Game on Roblox',
    h1: 'Hungry frog game on Roblox',
    genre: 'Arcade',
    kind: 'hungry frog game on Roblox',
    tagline: 'Long tongue. Empty belly.',
    desc: 'Play Sticky Tongue! free on Roblox: aim a very long frog tongue, stick food to it and let go to eat it all at once. 120 levels in six places.',
    intro:
      'Sticky Tongue! is a free Roblox game about Hopper, a frog with a very long tongue. Point at the food, and everything the tongue touches sticks to it. Let go, and the whole bunch snaps back into his mouth.',
    sections: [
      ['Eat, grow, eat bigger', 'The more Hopper eats, the bigger he gets, until he can swallow the giant treat in the middle of the table. It starts with a picnic and sushi and ends with buses, rockets and planets.'],
      ['Mind the bees', 'Food rides past on moving belts and hides under glass covers. Go around bees, cactuses and candles, because they hurt. Every tenth level has a boss on the table: wait until its spikes are gone.'],
    ],
    facts: [['Length', '120 levels in six places, from a picnic to space'], ['Good for', 'Players who like growing bigger and collecting food']],
    controls: [
      ['Computer', 'Hold and drag the mouse to aim the tongue, let go to eat. WASD and a gamepad work too.'],
      ['Phone', 'Hold and drag a finger, lift it to eat.'],
    ],
    faq: [{ q: 'What can I collect in Sticky Tongue?', a: 'The menu book keeps everything Hopper has ever eaten, and the shop has nine funny frogs.' }],
  },
  {
    slug: 'magnet-mayhem',
    name: 'Magnet Mayhem!',
    roblox: 'https://www.roblox.com/games/125959047485739',
    updated: '2027-01-02',
    seoTitle: 'Magnet Robot Game on Roblox',
    h1: 'Magnet truck versus giant robots on Roblox',
    genre: 'Action',
    kind: 'magnet truck game on Roblox',
    tagline: 'Collect scrap. Throw it at robots.',
    desc: 'Play Magnet Mayhem! free on Roblox: drive a tow truck with a giant magnet, pick up cars and safes and throw the whole pile at giant robots.',
    intro:
      'Magnet Mayhem! is a free Roblox game where you drive a little tow truck with a very big magnet. Every piece of metal nearby sticks to it. Stop, and the whole pile flies at the giant robot.',
    sections: [
      ['From cans to cars', 'At first only cans, bolts and bikes stick to your magnet. It grows in every level, and soon you carry whole cars, safes and tanks. Knock off the arms of the robot, then his head, and scrap him.'],
      ['Red means drive away', 'The robots are built from toasters, washing machines and boilers. They fight with hammers, rockets, saws and lasers, and red on the ground shows where they will hit. Catch a dud rocket and throw it back.'],
    ],
    facts: [['Length', '120 levels in six places, from a toy town to a moon base'], ['Good for', 'Players who like action and big robots']],
    controls: [
      ['Computer', 'Hold and drag the mouse to drive, let go to throw. WASD and a gamepad work too.'],
      ['Phone', 'Hold and drag a finger to drive, lift it to throw.'],
    ],
    faq: [{ q: 'Are there bosses in Magnet Mayhem?', a: 'Yes. A boss with a crown waits in every tenth level.' }],
  },
  {
    slug: 'tilty-house',
    name: 'Tilty House!',
    roblox: 'https://www.roblox.com/games/126208741392853',
    updated: '2027-01-02',
    seoTitle: 'Hamster Ball Game on Roblox',
    h1: 'Hamster ball puzzle game on Roblox',
    genre: 'Puzzle',
    kind: 'hamster ball puzzle game on Roblox',
    tagline: 'Turn the house. Free the hamster.',
    desc: 'Play Tilty House! free on Roblox: turn a whole doll house until Pip the hamster rolls out of the green door. 120 houses in six places.',
    intro:
      'Tilty House! is a free Roblox puzzle game about Pip, a hamster stuck in a doll house. You turn the whole house, and everything in it falls: plates, sofas, pianos and Pip in his glass ball.',
    sections: [
      ['Make a mess', 'Roll Pip out of the green door and do not worry about the furniture. It tumbles, breaks and falls out too. Two pieces of cheese hide in every house, and each one is a star.'],
      ['Every house has a trick', 'Heavy things smash thin walls. Gates, one-way doors, magic rings and trampolines send Pip another way. Watch out for the cactus, the gas bottle and the sleeping cat.'],
    ],
    facts: [['Length', '120 houses in six places, from a town house to a space station'], ['Good for', 'Players who like puzzles and a bit of chaos']],
    controls: [
      ['Computer', 'Drag left or right with the mouse to turn the house. A and D, the arrow keys and a gamepad work too.'],
      ['Phone', 'Drag a finger left or right to turn the house.'],
    ],
    faq: [{ q: 'What can I unlock in Tilty House?', a: 'There are eight hats and eight balls for Pip, and a furniture album with everything that can break.' }],
  },
].map((g) => ({
  ...g,
  only: 'roblox',
  play: g.roblox,
  page: `/games/${g.slug}/`,
  img: (file) => `/games/${g.slug}/${file}`,
  faq: [...ROBLOX_FAQ(g.name), ...g.faq],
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
  {
    slug: 'star-lift',
    name: 'Star Lift: Stack Tower Game',
    short: 'Star Lift',
    app: true,
    screens: ['Star Lift home screen with Play, Daily Reward and Missions', 'Star Lift tower with a block sliding in', 'Star Lift tower turned gold after perfect drops'],
    screenH: 1024,
    seoTitle: 'Free Android Arcade',
    genre: 'Arcade',
    kind: 'one-tap stacking game for Android',
    tagline: 'One tap. One block. How high?',
    desc: 'Star Lift: Stack Tower Game is a free one-tap Android game. Drop each sliding block onto your tower. What hangs over the edge gets cut off.',
    intro:
      'Star Lift is a free one-tap stacking game for Android. A block slides across the screen and you tap to drop it onto your tower. Line it up and it keeps its full size. Miss the edge and it gets smaller.',
    sections: [
      ['Every mistake shows', 'Whatever hangs over the edge is cut off, so the next block is smaller too. Miss the tower completely and the run is over. The blocks also move faster the higher you get.'],
      ['Turn the tower gold', 'Ten perfect drops in a row turn the whole tower gold. Three perfect drops back to back already earn you extra coins.'],
    ],
    facts: [
      ['Length', 'No final floor, a run lasts until you miss'],
      ['Good for', 'Players who like short runs and beating their own best'],
    ],
    controls: [
      ['Drop', 'Tap the screen to drop the sliding block.'],
      ['The goal', 'Line each block up with the one below and build as high as you can.'],
    ],
    faq: [
      { q: 'Is Star Lift free?', a: 'Yes. Star Lift is free to download and play on Android. It shows ads and has optional purchases.' },
      { q: 'Where can I download Star Lift?', a: 'Star Lift: Stack Tower Game is on Google Play for Android phones and tablets.' },
      { q: 'How do you get a high score in Star Lift?', a: 'Go for perfect drops. A block that lines up exactly keeps its full size, and a wide block is easier to hit when the speed goes up.' },
      { q: 'Is there a last level in Star Lift?', a: 'No. The tower has no final floor. You play against your own best height.' },
    ],
    play: 'https://play.google.com/store/apps/details?id=com.sigmakraftstudios.stacktower',
    page: '/games/star-lift/',
    img: (file) => `/games/star-lift/${file}`,
  },
]

// Shown together on the "Next up" card. With `play` it is already on Google Play
// but has no page of its own here yet.
export const COMING = [
  { slug: 'block-bloom', name: 'Block Bloom: Garden Puzzle', tagline: 'Drop blocks, match colours and grow flowers.', genre: 'Puzzle' },
]

export const ALL_GAMES = [...WEB_GAMES, ...ROBLOX_GAMES, ...APPS]

// Where the games are public. Add a platform only when its games are really live there.
export const PLATFORMS = [
  { name: 'GamePix', id: 'browser', how: 'In your browser, on phone and computer. Nothing to install.', games: WEB_GAMES },
  { name: 'Roblox', id: 'roblox', how: 'With a Roblox account, for ages 16 and over for now.', games: ALL_GAMES.filter((g) => g.roblox) },
  { name: 'Google Play', id: 'android', how: 'Apps for Android phones and tablets.', games: APPS },
]
// [platform, link] pairs of one game.
export const liveOn = (g) => (g.app ? [['Google Play', g.play]] : [...(g.only ? [] : [['GamePix', g.play]]), ...(g.roblox ? [['Roblox', g.roblox]] : [])])
