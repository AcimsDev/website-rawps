// RAW Private Server Data & Re-selected Asset Mappings (public/assets/)

const asset = (relPath) =>
  `./public/assets/${relPath
    .split("/")
    .map((seg) => encodeURIComponent(seg))
    .join("/")}`;

export function formatIDR(amount) {
  return `Rp ${Number(amount || 0).toLocaleString("id-ID")}`;
}

export function formatBtnIDR(amount) {
  return `IDR ${Number(amount || 0).toLocaleString("id-ID")}`;
}

export const ASSETS = {
  // Official RAW Private Logo & Brand Crests
  rawLogo: asset("raw-logo.webp"),
  logoCrest: asset("GROWPASS.png"),
  wingedCrest: asset("1712467990877.png"),
  guildCrest: asset("External_3.png"),
  growpass: asset("shop/Growpass.png"),
  qris: asset("shop/QRIS.jpg"),
  wl: asset("wl.png"),
  sb: asset("sb.png"),
  sunburst: asset("d_rlight.png"),

  // UI & Feature Sprites
  crateGreen: asset("20260106_071059.png"),
  crateBlue: asset("20260106_071616.png"),
  crateBlack: asset("20260106_072615.png"),
  guideBook: asset("guide-book.png"),
  roadToGlory: asset("Road to glory  (4).png"),
  qBlock: asset("All in pass (2).png"),
  royalVault: asset("All in pass (2)_1.png"),
  rewardBooth: asset("ItemSprites - 2024-10-28T192513959.png"),
  crackerReward: asset("ItemSprites - 2024-10-28T192505742.png"),
  musicNotes: asset("ItemSprites - 2024-07-03T215331839.png"),
  hammer: asset("ItemSprites - 2024-08-31T193838645.png"),
  terminal: asset("External (5)_3.png"),
  alertBurst: asset("ItemSprites - 2024-10-15T224053937.png"),
  lensRiches: asset("Ancestral_Lens_of_Riches.png"),

  // Core Game / Quest / Staff Sprites (staff use 20240824_185316.png)
  chest: asset("ItemSprites - 2024-06-23T013540485.png"),
  wizard: asset("1713272610956.png"),
  merchant: asset("ItemSprites - 2024-07-19T133818888.png"),
  docPencil: asset("1712467773499.png"),
  envelope: asset("1712467812909.png"),
  questScroll: asset("External 2024-10-16T15.28.03.png"),
  bulletin: asset("Bulletin_Board.png"),
  podium: asset("ItemSprites - 2024-06-23T013429027.png"),
  bundlePass: asset("All in pass (1).png"),
  creator: asset("All in pass.png"),
  faceSmile: asset("20240824_185316.png"),
  faceWhoa: asset("20240824_185316 (1).png"),

  // Scenery & Props
  floatCastle: asset("float_land1.png"),
  floatWoods: asset("float_land2.png"),
  floatTower: asset("float_land3.png"),
  floatTree: asset("float_land4.png"),
  cloud: asset("cloud.png"),
  rainbow: asset("big_rainbow.png"),
  hotAirBalloon: asset("1713353924980.png"),
  balloonGold: asset("Balloon_01.png"),
  balloonRed: asset("Balloon_02.png"),
  balloonBlue: asset("Balloon_06.png"),
  bench: asset("All in pass_1.png"),
  flowers1: asset("1713628936517.png"),
  flowers2: asset("1713629018946.png"),
  growTree: asset("growtree.png"),
  oakTree: asset("1713628993114.png"),
};

export const SERVER_INFO = {
  name: "RAW Private Server",
  shortName: "RAW Private",
  tagline: "Forged under the crimson moon.",
  description:
    "RAW is a Growtopia private server with custom items, living quests and an economy that stays fair.",
  subDescription:
    "Every system on RAW is written in house and checked item by item, so what you earn stays yours.",
  footerTagline: "Come play under the crimson moon.",
  disclaimer: "© 2026 RAW Private Server. Not affiliated with Growtopia or Ubisoft.",
  ip: "159.195.91.17",
  maxPlayers: 8000,
  statusEndpoint: "https://rawprivate.vercel.app/api/status",
  discordUrl: "https://discord.gg/rawps",
  discordHandle: "discord.gg/rawps",
  hostsBlock: [
    "159.195.91.17 growtopia1.com",
    "159.195.91.17 growtopia2.com",
    "159.195.91.17 www.growtopia1.com",
    "159.195.91.17 www.growtopia2.com",
    "159.195.91.17 growtopiagame.com",
  ].join("\n"),
};

export const FEATURES = [
  {
    id: "black-card-bank",
    title: "Black Card Bank",
    summary:
      "One vault for every World Lock you own, with safe deposits, withdrawals and transfers.",
    icon: ASSETS.royalVault,
    badge: "In-House Economy",
    details: [
      "Centralized World Lock vault built for player security.",
      "Safe deposits, withdrawals, and player-to-player transfers.",
    ],
  },
  {
    id: "daily-rewards",
    title: "Daily Rewards",
    summary:
      "Log in for seven days in a row and claim a bigger prize on the final day.",
    icon: ASSETS.crackerReward,
    badge: "7-Day Streak",
    details: [
      "Track consecutive daily logins across a 7-day reward cycle.",
      "Unlock a bigger milestone prize on Day 7.",
    ],
  },
  {
    id: "rental-station",
    title: "Rental Station",
    summary:
      "Rent out your items for a price and time you choose, collect the World Locks, or rent what other players list.",
    icon: ASSETS.rewardBooth,
    badge: "Player Market",
    details: [
      "Set custom rental pricing and duration for items you list.",
      "Collect earned World Locks or rent listed gear from other players.",
    ],
  },
  {
    id: "recipe-book",
    title: "Recipe Book",
    summary:
      "See every recipe and everything it needs before you craft, cook, splice or forge.",
    icon: ASSETS.guideBook,
    badge: "Crafting Codex",
    details: [
      "Inspect required materials upfront before committing resources.",
      "Supports crafting, cooking, splicing, and forging workflows.",
    ],
  },
  {
    id: "quests",
    title: "Quests",
    summary:
      "Pick up quests from Available, Weekly or Story, follow each task and claim the reward.",
    icon: ASSETS.roadToGlory,
    badge: "Available • Weekly • Story",
    details: [
      "Three official quest tracks: Available, Weekly, and Story.",
      "Follow task objectives in-game and claim rewards directly.",
    ],
  },
];

export const QUEST_TRACKS = [
  {
    id: "available",
    label: "Available",
    markerClass: "is-available",
    icon: ASSETS.questScroll,
    badge: "In-Game Track",
    title: "Available Quests",
    description:
      "Pick up quests from Available, follow each task inside the RAW Private world, and claim your reward once completed.",
    requirement: "Play in-game on 159.195.91.17",
    rewards: [
      { icon: ASSETS.chest, label: "Quest Rewards" },
      { icon: ASSETS.wingedCrest, label: "In-Game Claim" },
    ],
  },
  {
    id: "weekly",
    label: "Weekly",
    markerClass: "is-weekly",
    icon: ASSETS.podium,
    badge: "Rotating Cycle",
    title: "Weekly Quests",
    description:
      "Pick up quests from Weekly, follow each weekly objective in-game, and claim your reward before the cycle resets.",
    requirement: "Active Weekly Rotation In-Game",
    rewards: [
      { icon: ASSETS.crateGreen, label: "Weekly Reward" },
      { icon: ASSETS.crackerReward, label: "Bonus Loot" },
    ],
  },
  {
    id: "story",
    label: "Story",
    markerClass: "is-story",
    icon: ASSETS.roadToGlory,
    badge: "Progression Arc",
    title: "Story Quests",
    description:
      "Pick up quests from Story, progress through RAW Private's custom questline tasks, and claim progression rewards.",
    requirement: "In-Game Story Progression",
    rewards: [
      { icon: ASSETS.royalVault, label: "Story Milestone" },
      { icon: ASSETS.rawLogo, label: "RAW Lore Track" },
    ],
  },
];

export const SHOP_CATEGORIES = [
  { id: "Gems Pack", label: "Gems Pack", decor: ASSETS.crateGreen },
  { id: "Title", label: "Title", decor: ASSETS.roadToGlory },
  { id: "Role", label: "Role", decor: ASSETS.hammer },
  { id: "Immortal Item", label: "Immortal Item", decor: ASSETS.crateBlue },
  { id: "Item Buff", label: "Item Buff", decor: ASSETS.crateBlack },
];

const shopItem = (id, order, name, category, priceNum, image, contents, extra = {}) => ({
  id,
  order,
  name,
  category,
  priceNum,
  priceText: formatIDR(priceNum),
  btnPriceText: formatBtnIDR(priceNum),
  image,
  contents: contents || [{ icon: image, qty: "x1" }],
  ...extra,
});

export const SHOP_ITEMS = [
  // Featured: Growpass (129.999 IDR)
  shopItem(
    "growpass",
    1,
    "Growpass",
    "Growpass",
    129999,
    asset("shop/Growpass.png"),
    [{ icon: asset("shop/Growpass.png"), qty: "x1" }],
    {
      featured: true,
      description: "Official RAW Private Pass — bayar via QRIS dan konfirmasi di discord.gg/rawps.",
    }
  ),

  // Gems Pack
  shopItem("chest-o-gems", 2, "Chest o' Gems", "Gems Pack", 39000, asset("shop/gems-pack/chestogems.png"), [
    { icon: asset("shop/gems-pack/chestogems.png"), qty: "x250.000" },
  ]),
  shopItem("rainin-gems-pack", 3, "Rainin' Gems Pack", "Gems Pack", 160999, asset("shop/gems-pack/rainingemspack.png"), [
    { icon: asset("shop/gems-pack/rainingemspack.png"), qty: "x1.450.000" },
    { icon: ASSETS.wl, qty: "x190" },
  ]),
  shopItem("juragan-gems-pack", 4, "Juragan Gems Pack", "Gems Pack", 899000, asset("shop/gems-pack/juragangemspack.png"), [
    { icon: asset("shop/gems-pack/juragangemspack.png"), qty: "x19.000.000" },
    { icon: ASSETS.sb, qty: "x2" },
    { icon: ASSETS.wl, qty: "x654" },
  ], { featured: true }),

  // Title (69.999 – 149.900 IDR)
  shopItem("mentor-title", 5, "Mentor Title", "Title", 69999, asset("shop/title/mentor-title.png")),
  shopItem("old-timer-title", 6, "Old Timer Title", "Title", 79000, asset("shop/title/old-timer-title.png")),
  shopItem("winter-title", 7, "Winter Title", "Title", 89900, asset("shop/title/winter-title.png")),
  shopItem("grow4good-title", 8, "Grow4Good Title", "Title", 99000, asset("shop/title/Grow4Good.png")),
  shopItem("immortal-title", 9, "Immortal Title", "Title", 119000, asset("shop/title/immortal-title.png")),
  shopItem("custom-title", 10, "Custom Title", "Title", 149900, asset("shop/title/costum-title.png")),

  // Role (49.000 – 79.000 IDR)
  shopItem("farmer-role", 11, "Farmer Role", "Role", 49000, asset("shop/role/farmer-role.png")),
  shopItem("builder-role", 12, "Builder Role", "Role", 55000, asset("shop/role/builder-role.png")),
  shopItem("cooking-role", 13, "Cooking Role", "Role", 59000, asset("shop/role/cooking-role.png")),
  shopItem("fishing-role", 14, "Fishing Role", "Role", 69000, asset("shop/role/fishing-role.png")),
  shopItem("surg-role", 15, "Surg Role", "Role", 79000, asset("shop/role/surg-role.png")),

  // Immortal Items (119.000 – 159.000 IDR)
  shopItem("immortal-dirt", 16, "Immortal Dirt", "Immortal Item", 119000, asset("shop/immortal_item/immortal-dirt.png")),
  shopItem("immortal-pickaxe", 17, "Immortal Pickaxe", "Immortal Item", 125000, asset("shop/immortal_item/immortalpickaexe.png")),
  shopItem("immortal-puppy-leash", 18, "Immortal Puppy Leash", "Immortal Item", 129000, asset("shop/immortal_item/immortalpuppyleash.png")),
  shopItem("immortal-growboard", 19, "Immortal Growboard", "Immortal Item", 135000, asset("shop/immortal_item/immortalgrowboard.png")),
  shopItem("immortal-swordfish-sword", 20, "Immortal Swordfish Sword", "Immortal Item", 139000, asset("shop/immortal_item/immortal-swordfish-sword.png")),
  shopItem("immortal-alaskan-king", 21, "Immortal Alaskan King", "Immortal Item", 145000, asset("shop/immortal_item/immortal-alaskan-king.png")),
  shopItem("immortal-sonic-buster-katana", 22, "Immortal Sonic Buster Katana", "Immortal Item", 149000, asset("shop/immortal_item/immortalsonicbusterkatana.png")),
  shopItem("immortal-davinci-wings", 23, "Immortal DaVinci Wings", "Immortal Item", 155000, asset("shop/immortal_item/immortaldavinciwings.png")),
  shopItem("immortal-razor-wings", 24, "Immortal Razor Wings", "Immortal Item", 155000, asset("shop/immortal_item/immortalrezorwings.png")),
  shopItem("immortal-rayman", 25, "Immortal Rayman", "Immortal Item", 159000, asset("shop/immortal_item/immortal-rayman.png"), null, { featured: true }),

  // Item Buff (clean — zero buff specs)
  shopItem("epic-doll", 26, "Epic Doll", "Item Buff", 150000, asset("shop/item_buff/epicdool.png")),
  shopItem("freya-hammer", 27, "Freya Hammer", "Item Buff", 180000, asset("shop/item_buff/freyahammer.png")),
  shopItem("kaido", 28, "Kaido", "Item Buff", 220000, asset("shop/item_buff/kaido.png")),
  shopItem("charizard", 29, "Charizard", "Item Buff", 250000, asset("shop/item_buff/charizard.png")),
  shopItem("skull-ancestral", 30, "Skull Ancestral", "Item Buff", 290000, asset("shop/item_buff/skull-ancestral.png")),
  shopItem("wing-of-gragonoth", 31, "Wing Of Gragonoth", "Item Buff", 330000, asset("shop/item_buff/wingofgragonoth.png")),
  shopItem("black-hole-sword", 32, "Black Hole Sword", "Item Buff", 380000, asset("shop/item_buff/blackholesword.png")),
  shopItem("black-dragon-ancestral", 33, "Black Dragon Ancestral", "Item Buff", 500000, asset("shop/item_buff/Ancestral-dragon.png"), null, { featured: true }),
];

export const JOIN_PLATFORMS = [
  {
    id: "windows",
    label: "Windows",
    steps: [
      "Press Win+R, type notepad, then right-click it and choose Run as administrator.",
      "Open C:\\Windows\\System32\\drivers\\etc\\hosts",
      "Paste the block below at the very bottom of the file.",
      "Save with Ctrl+S and close Notepad.",
      "Open Growtopia and log in.",
    ],
    links: [],
  },
  {
    id: "macos",
    label: "macOS",
    steps: [
      "Open Terminal and run: sudo nano /etc/hosts",
      "Paste the block below at the bottom of the file.",
      "Press Ctrl+X, then Y, then Enter to save.",
      "Run: sudo dscacheutil -flushcache && sudo killall -HUP mDNSResponder",
      "Open Growtopia and log in.",
    ],
    links: [],
  },
  {
    id: "android-vhosts",
    label: "Android (Virtual Hosts)",
    steps: [
      "Install Virtual Hosts from Google Play, or get it from F-Droid or GitHub.",
      "Open the app and load the block below as its hosts file.",
      "Press Start and allow the VPN connection. No root needed.",
      "Open Growtopia and log in.",
    ],
    links: [
      {
        label: "Google Play",
        url: "https://play.google.com/store/apps/details?id=com.github.xfalcon.vhosts",
      },
      {
        label: "F-Droid",
        url: "https://f-droid.org/packages/com.github.xfalcon.vhosts/",
      },
      {
        label: "GitHub",
        url: "https://github.com/x-falcon/Virtual-Hosts/releases/latest",
      },
    ],
  },
  {
    id: "android-powertunnel",
    label: "Android (PowerTunnel)",
    steps: [
      "Download PowerTunnel from GitHub and install the APK.",
      "Open Plugins Settings and tap the gear next to Hosts.",
      "Add the block below as manual Hosts entries.",
      "Start PowerTunnel, then open Growtopia.",
    ],
    links: [
      {
        label: "PowerTunnel GitHub",
        url: "https://github.com/krlvm/PowerTunnel-Android/releases/latest",
      },
    ],
  },
];

export const FOUNDER = {
  name: "RAWPS",
  handle: "@tianzhi__",
  role: "Owner and Founder",
  bio: "Built RAW from the first world lock. Being a better person is the goal.",
  avatar: ASSETS.faceSmile,
};

export const STAFF_MEMBERS = [
  { name: "Regi", handle: "@quiverless", role: "Neighbore", bio: "Helps maintain the community and assists players.", avatar: ASSETS.faceSmile },
  { name: "luhnox", handle: "@luhnox", role: "Coder", bio: "Server scripting, anti cheat and this website.", avatar: ASSETS.faceSmile },
  { name: "SON L S3X", handle: "@unclesonnn", role: "Event Manager", bio: "Plans and runs community events.", avatar: ASSETS.faceSmile },
  { name: "Booms", handle: "@boomsmentality", role: "Event Manager", bio: "Plans and runs community events.", avatar: ASSETS.faceSmile },
  { name: "r1vias", handle: "@niellssa", role: "Security", bio: "Keeps the server in order.", avatar: ASSETS.faceSmile },
  { name: "Samm", handle: "@izzyyyhahay", role: "Security", bio: "Keeps the server in order.", avatar: ASSETS.faceSmile },
  { name: "Xiaoai", handle: "@xiaoai_.2", role: "Security", bio: "Keeps the server in order.", avatar: ASSETS.faceSmile },
];

export const HOUSE_RULES = [
  "Respect every player and staff member.",
  "No cheating, exploiting bugs or duplicating items. Report bugs to staff instead.",
  "No scamming. Trades are at your own risk, so check twice.",
  "No spam, advertising or hate speech in chat.",
  "Staff decisions are final. Appeal through Discord tickets.",
];
