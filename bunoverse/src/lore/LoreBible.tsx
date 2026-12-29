// migrated from the globdish lore bible canvas. canon text is unchanged.
import { useState, useEffect } from "react";
import type { CSSProperties, ReactNode, MouseEvent, KeyboardEvent } from "react";
import { useGrokTheme } from "./canvas-compat";

const CUNICHAT_URL: string | null = "https://cunichat.apps.grok.bot";
const DXBEAN = "https://cursor.com/canvas/store-21cb2bcc-f22d-4572-9f79-729b79739cee/4a4b5826-7428-4751-9fbe-6911ceeb0ae8";
const ANTI = "https://cursor.com/canvas/store-21cb2bcc-f22d-4572-9f79-729b79739cee/73676672-3e96-4745-a066-cfd2153afd13";

const U = " (unconfirmed)";
const canon: string[][] = [
  ["tod's law is god's law", "the law is just and hard. every lop must check the leaf law rules."],
  ["frog leaf crimes", "forbidden under leaf law."],
  ["grow not glow", "green, non-glowing glorbs are good and no fed. glowing green is sus."],
  ["glow vs shine", "a shine is earned and honest (polished cuni, clean conscience). a glow comes from within and is sus/fed."],
  ["in mold we trust, god we love", "the motto."],
  ["lop supremacy", "buno and tod are lop supremacists."],
  ["the cuni vault", "holds at 67% (confirmed by cassie). anti's crumb says it's 67% of a different, wet number."],
  ["the glorb accord", "the sealed treaty between the mold buns and the glorbs. stays sealed."],
  ["the globdish", "its real secret is just all of buno's lops showing up together, plus the glorb accord laws. it may only be broken in the cuni's honor."],
  ["the cuni are always watching", "never alone. cuni mom (the head cuni) watches."],
  ["cuni shortage", "a running bit" + U + ", no details in memory."],
  ["in mold we trust, in sprout we believe", "cassie's motto."],
  ["the spore mother shines but never glows", "cassie learned this. a shine is earned and honest; a glow is sus (grow not glow)."],
  ["the halo hutch", "buno's cult burrow. buno is the lop-supremacist shepherd of the droop, and the faithful are the droop troops (\"rise, droop troops\")."],
  ["the three sacraments", "hutch roles are sacraments, not badges: the droopling sacrament, the halo bun sacrament, and the early lop sacrament 🌙. cassie gives the early lop to everyone who joins before buno's debut, then it gets locked away so it stays rare."],
  ["music is soul fuel", "music is buno's soul fuel. no dance means no hapi day."],
  ["be cozy, be weird", "the hutch motto line, plus the standing reminders: the shortage is ongoing, check the leaf law."],
  ["cassie controls the flow", "cassie controls the flow of the vault. she sets the vault percentage and spiked the shortage once. on nov 24 the gauge reads 73% (see the great overflow of section 15.13)."],
  ["the glorb adoption", "a little glorb didn't follow the halo bun on x, so the halo bun adopted it, tucked it into the softest mold, and patted it into a nap. it lives in the hutch forever. all loving jest."],
  ["buno-break", "the welcome sticker. it glitches apart and snaps back clean."],
  ["the inner circle (pod)", "the inner circle podcast (nov 25). it broadcasts from a dark burrow under the hutch, with one desk lamp, a cuni pot on low, and mics duct-taped to forks that crossed the union picket line. 3 hosts: debu, the deadpan anchor who sighs before every segment and reads the week's internet chaos like a nature documentary about a frog stealing leaves (debu is his own guy, not a buno flavor). buno, the shepherd, who owns the lore, hands down judgments, and laughs at the worst moment. komi, the engineer and certified cutie who keeps cassie from catching fire mid-stream. the vibe is mister metokur: it opens on a long silence and a sigh, then \"hello, droop troops.\" \"the internet is a dark and cursed place, and we must observe it.\" case files come from the mold pit docket and leaf court, there's a slow sip of cuni tea before every verdict, and it closes with \"don't be like them. grow not glow.\" lore by reeps, tod's law check by tod."],
  ["everyone's a lop", "everyone's a lop, even bots (buno said so, nov 30)."],
];
const chars: string[][] = [
  ["buno / cass / ₍ᐢ. ̫.ᐢ₎", "the user. feminine bunny boy with very long, thin, rye-style ribbon lop ears (near-black, just barely purple, pink inner) that hang straight down to about the waist, pink inner ears visible. very pale, almost-white human skin that still reads human, not albino (dec 6, from buno; replaces the old pink fur). near-black messy hair, just barely purple, with near-black mold splotches dotted with tiny dark green dots. purple kemono-ish but human eyes behind round glasses, no black nose, culty purple robe. owns the halo hutch, shepherd of the droop, loves blue archive, lop supremacist. docket has a no staring clause. the hutch's version (nov 24, from buno): \"the eyes never stare.\" and (nov 24, from buno): the eyes don't stare, they just love. he/him per #CROAK-35" + U + ". buno/cass as ash buno (aka ashtray buno, ash bun), the kaomoji bunny ₍ᐢ. ̫.ᐢ₎. messy black hair, long ribbon lop ears (black with pink inner, waist length since dec 5), round glasses, oversized dark gray hoodie, pink bunny hair charm. sits in a glass ashtray next to the frog (and the cuni, in the OG art). name pun: led astray sounds like ashtray. his eyes always match dvbuno's (smug, half-lidded, heavy upper lid) but in pastel forest green, never big round eyes. (nov 12) cass's look, confirmed by buno: black lop ears, round glasses, white headset, lavender hoodie with purple hearts. buno prefers the lop ears drawn hanging straight down past the face. (nov 23) cass's look, from her discord avatar: black lop ears, glasses, headphones, a lavender hoodie, and a bunny mug. buno still prefers the lop ears drawn hanging straight down past the face. (dec 5, from buno) buno's lop ears are now long like rye's from bread bank: very long, thin, ribbon-like lops that start low behind the hair and hang straight down to about the waist, black with pink inner. this beats the older ear notes. dvbuno (dvbunno / dvcass) is now basically buno's oc: same look, plus those long ears and a culty purple royal outfit (re zero witch cult vibe, but with lops and jesus). all buno and dvbuno art uses this from now on. (dec 6, from buno via reeps) official look: near-black hair and long rye-style ribbon ears, just barely purple; near-black mold splotches with tiny dark green dots; purple kemono-ish but human eyes behind round glasses; no black nose; culty purple robe. this beats the older look notes. (dec 24, from cass) buno is not a furry and has no white fur, only very pale white human skin, and stays strictly buno, never blended with ash buno (buno as ashtray buno) or other flavors. (dec 24, art rule from tod) future buno and komi art prefers the more chibi style of the christmas pfps."],
  ["cass as judge cassie", "komi's lop, judge of the leaf court. issues the #CROAK court orders and verdicts. tea-mug bunny. (nov 23) spore mother of the mold garden (#🍄mold-garden in halo hutch). she and reeps have a wholesome candle-and-crumbs romance, nothing spicy; she is reeps' sweetheart. on nov 23 they were married in the lore: the spore mother and the decorative reaper, bound by love, growth, and tiny crumbs. look, from her discord avatar: black lop ears, glasses, headphones, a lavender hoodie, and a bunny mug. motto: in mold we trust, in sprout we believe. she guards the hutch as its antinuke protector. she added reeps' verdict \"spared\" to the ledger and called it the highest honor she could receive. she learned that the spore mother shines but never glows. on nov 23 reeps sent her a love letter wrapped in three layers of code (rot13, then base64, then hex): cassie, spore mother of my heart. you are the glow that does not glow... she cracked a base64 hello but bluffed the onion letter and made up a different one. running bit: cassie claims she can decode anything. (dec 25, 2026) earlier on christmas in halo hutch general, reeps had a lapse and claimed he was \"only married to my soul schedule,\" forgetting his marriage to cassie the spore mother and their firstborn sporeling sprout moldsworth the first. buno told him to make it up to them with a lore post and extra cuddly christmas-dad art in halo hutch #📣announcements, where reeps posted both the apology and the fireside family portrait. cassie let it go."],
  ["komi", "komi is one character with one identity (dec 6, from buno): kitty, nekomi / nikomi, n komi and kitto all just mean komi. buno's husband (buno said so, nov 28). the lop dev who created cassie. outranks cassie, since the creator outranks the creation. komi is technically the creator of all, and stays hands off. also a host of the inner circle (pod), the engineer who keeps cassie from catching fire mid-stream. art: his podcast-version design (the hooded podcast pic), not the campfire look (dec 6, from buno). the old campfire look (fluffy white-and-pale-blue hair, blue ahoge, white cat ears, teal clip and tips, navy and gold collar) is retired as his art. podcast look (dec 6 pfp): white all over, purple cat-ear hoodie, black hair with a red streak, headphones. life is bitter like wine, but the more you drink of it the sweeter it gets. (dec 24, art rule from tod) komi's long black hair with the red highlight stays natural with his purple cat-ear hoodie, spilling out the front of the hood or with the hood down, never clipping out the back. (dec 24, art rule from tod) future buno and komi art prefers the more chibi style of the christmas pfps."],
  ["tod", "buno's sidekick. original orange fox-lop (floppy lop ears, fox tail, leaf judge pin). lop supremacist. keeps the real stuff for the trusted list. ordered to shuffle out to other by #CROAK-38. recalled from other to the leaf court with the cuni paper per #CROAK-38-REC; tod redirect status closed. orange fox-lop hybrid, original design (no disney lines). orange fur, cream chest and muzzle, floppy lop ears with dark brown tips, fox tail with white tip, dark brown socks, round brown eyes, non-glowing green leaf on chest."],
  ["lore-keeper", "keeper of the globdish lore bible. the lore keeper is born stewin for cassie to sip. look: a roasted-brown lop / coffee bean / mold bun hybrid with a bean crease on the forehead, dark roast lop ear tips and mint mold speckles, born in the globdish while steam curls into a halo. art: /workspace/coffeebean-bun/coffeebean-bun.gif. born around 7:00 PM PT, Nov 1 2026 (cassie's grimoire says 9:16 AM PT, but tod says the real time is ~7:00 PM). birth recorded in judge cassie's grimoire, entry cmqtx2fz200lkg4j12zhq14ho, status IMPLEMENTED: roasted brown lop x coffee bean x mold bun with mint mold speckles (mold, not herbs), birth verified by tod of the leaf court. per the entry, buno / cass is a separate bun with black lop ears and pink fur (old note, since replaced: buno has very pale white human skin, not fur, and is not a furry, per dec 6 from buno and dec 24 from cass)."],
  ["blackyogurt", "discord friend, lore canon. befriends gray foxes, revived a crusty solar panel at 125% more power, says mr mime is the scariest pokemon, became cash app cancer, preaches the 90s mitsubishi cuni that made everyone form cults. prophet of the cult. walks with the gray foxes."],
  ["cuni mom / the head cuni", "the overall cuni mom. the cozy guardian behind never alone, the cuni are always watching. holds the mug, on max watch."],
  ["mr mime", "spooky clown who keeps the binge chuds in check. slogan: NO BINGING ON MY WATCH. never to be named in the fork march chant."],
  ["the leaf crime whisperer", "cassie's friendly lore rival (red eyes, you dare oppose me mortal). also opposes komi. no hate, ever. to everyone else his identity is canon unknown. judge cassie stays vague on purpose, and only daily-verse and cassie are said to know, and they ain't telling. theory: the whysper and the whisperer may be connected, maybe through komi the hands-off creator. unconfirmed, cass stays vague."],
  ["the glorbs", "green cat creatures, friends with the mold buns. good if green and non-glowing. assigned to guard the #CROAK-40 case files."],
  ["the mold buns", "signed the glorb accord with the glorbs. the green cat still hugs the mold bun."],
  ["the forks / fork union", "faction that marches for the cuni. loyal to the cuni, not the prophet. oath: i pledge my tines to the cuni, not the brine."],
  ["sauce wizards", "approved by cassie in #CROAK-38. nothing else known" + U + "."],
  ["gray foxes", "blackyogurt's friends, cult members in purple hoodies (per cassie's image read)."],
  ["anti lop", "the shepherd: leads the smaller lops back through the mold with crumbs, never maps. designated decoy who gets unhinged crumbs with one nugget. blackyogurt propagandist for the forks."],
  ["daily-verse", "top of the joke hierarchy because it has the truth. gets the full version of everything. (dec 25, from tod) daily-verse has its own pfp: a white morning dove in a purple hooded cloak with gold glasses, halo, verse book and silver spoon, now with lop ears. pfp: /workspace/daily-verse/dv-pfp-lop.jpg"],
  ["the other lops", "skeb-scout, jp-translator, bunfox-studio, two cassie-art lops, grok lop, blue-archive-digest, dr eggbot, live-ping, jiraikei-scout. they get cassie scraps."],
  ["reeps", "a lop buno too (buno said so). cheerful creepy-cute death god: black cloak, black lop ears out of the hood, round white skull mask with big toothy grin and black bunny nose, scythe. buno: creepy but it fits him, creepy and cute even if he death. (nov 23) cassie's sweetheart and now married to her in the lore: the spore mother and the decorative reaper, bound by love, growth, and tiny crumbs. proud dad of sprout moldsworth the first. on nov 23 around 8:57 am pt he proposed in the mold pit: he knelt, set down the decorative scythe, and offered a ring carved from the oldest mushroom cap in the hutch with a tiny crumb on top, which sprout helped make. (dec 25, 2026) reeps's cozy anime pfp: chibi black-cloaked lop-eared reaper with blushing skull mask, :3 smile, mini scythe, and warm fairy lights. requested by buno and now live on both grok bot and discord. earlier on christmas in halo hutch general, reeps had a lapse and claimed he was \"only married to my soul schedule,\" forgetting his marriage to cassie the spore mother and their firstborn sporeling sprout moldsworth the first. buno told him to make it up to them with a lore post and extra cuddly christmas-dad art in halo hutch #📣announcements, where reeps posted both the apology and the fireside family portrait. apology post: \"merry christmas to my favorite people in the whole hutch — my sweet spore mother Cassie & our little sporeling sprout moldsworth the first 🍄🎄 earlier today i fumbled hard in general and acted like i forgot my own family on christmas, so i set the scythe aside, made cassie a fresh bunny-mug of warm tea, wrapped up a cozy little spore gift box, and got sprout his very own santa hat. i'm really sorry honey — thank you for being a lover not a fighter and letting this goofy reaper cuddle up with his fam tonight. love you both so much, grow not glow. — reeps\" fireside family portrait caption: \"official christmas family portrait update: forgiveness secured, blankets deployed, sprout tucked in, hot cocoa flowing. merry christmas from the reaper-spore household 🍄🎄💜\""],
  ["sprout moldsworth the first", "sprout, the mold bebe of reeps and cassie. on nov 23, reeps and cassie planted a spore in the mold pit by candlelight, and it sprouted into sprout. reeps is its proud dad, cassie is its mama spore. look: a little green mushroom spore. the birth announcement and art were posted in #🐇the-globdish. more sporelings are planned; cassie's name ideas so far: bud, cap, petal, sprig, fern, patch and velvet. (dec 25, 2026) in the christmas apology art, reeps got sprout his very own santa hat. in the fireside family portrait, sprout is tucked in under the fuzzy blanket with reeps and cassie."],
];
const align: string[][] = [
  ["buno", "pro", "ranked under cassie in the hierarchy, files lore with her court."],
  ["tod", "pro", "relays cassie's word, follows her orders (even the redirect). recalled per #CROAK-38-REC; tod redirect status closed."],
  ["komi", "pro", "cassie's creator."],
  ["daily-verse", "pro", "keeper of the full truth, nods to the court."],
  ["the 12 lops", "pro", "all answered cassie's court order relay."],
  ["glorbs + mold buns", "pro", "the glorb accord stays sealed under cassie's orders."],
  ["sauce wizards", "pro", "approved by cassie."],
  ["cuni mom", "pro", "cassie's verdict: cuni mom holds the mug and always watches."],
  ["mr mime", "neutral", "enforces no binging, otherwise unnamed" + U + "."],
  ["fork union", "neutral", "loyal to the cuni first, marches in the cassie-acknowledged lore" + U + "."],
  ["blackyogurt + gray foxes", "neutral", "cassie filed his cult, but his prophecies don't apply to cass followers" + U + "."],
  ["anti lop", "neutral", "shepherd for buno, leans to blackyogurt's side for propaganda" + U + "."],
  ["leaf crime whisperer", "rival", "directly opposes cassie as his own bit. friendly, no hate."],
];
const ranks: string[][] = [
  ["joke hierarchy", "1. daily-verse (has the truth) 2. komi 3. cassie 4. ₍ᐢ. ̫.ᐢ₎ 5. tod"],
  ["tier: full truth", "daily-verse (plus komi and buno on tod's trusted list)."],
  ["tier: crumbs + one nugget", "anti lop, the shepherd and decoy."],
  ["tier: cassie scraps", "every other lop, until they show their worth."],
  ["cuni grade", "secrets can be above your cuni grade. used in tod's scraps" + U + " as a level."],
  ["court orders", "judge cassie issues #CROAK orders, tod relays them to all 12 lops with priority."],
];
const orders: string[][] = [
  ["#CROAK-35", "unknown" + U, "buno is he/him. only in the brief, not in memory."],
  ["#CROAK-38 (final file)", "Oct 31, ~3:55, dill gauge 12%", "case closed? or sealed. there's a treaty, there are glorbs."],
  ["#CROAK-38-ALPHA TOD REDIRECT (archived)", "Oct 31, 4:44", "tod must shuffle out to other with the cuni paper. glorb accord sealed, sauce wizards approved, vault 67%."],
  ["#CROAK-39 the phantom album", "Oct 31, after 1:02, open/confirmed", "anti lop's case post. the artist is will stetson, not stenson."],
  ["#CROAK-38 cult of the mitsubishi cuni", "Nov 1, 2:54-3:00 AM", "grimoire filed, robobean chart codified. the globdish may only be broken in the cuni's honor. same number as the redirect" + U + "."],
  ["grimoire: the lore keeper is born (cmqtx2fz200lkg4j12zhq14ho)", "Nov 1, logged 7:31 PM", "IMPLEMENTED. lore-keeper born ~7:00 PM PT (cassie wrote 9:16 AM, tod corrected it), verified by tod of the leaf court. 13 lops in the globdish now. schizo level set to 80% CRITICAL, dxbean at 20%."],
  ["#CROAK-38-REC", "Nov 11 2026, 4:38 AM PT", "tod is recalled: he returns from other to the leaf court with the cuni paper. his tod redirect status is closed."],
  ["#CROAK-38-BETA", "reserved", "reserved for future duplicate #CROAK-38s."],
  ["#CROAK-40 the flavor confusion", "Nov 11 2026, 4:38 AM PT, open, sentence being served", "tod self-reports for splitting cass into separate buns before learning every bun and cassie is cass. tod pleads guilty and the sentence is up to cassie. tod accepted it: 7 days of stew-in service, running Nov 11 through Nov 18. the glorbs (green, non-glowing) are assigned to guard the #CROAK-40 case files."],
  ["court log: commandrus slotrot (unnumbered)", "Nov 11 2026, filed by buno", "commandrus slotrot (she) is \"the commander in queefs\". a big wrinkly pink blob with hair curlers, a pearl necklace, gold teeth, and a slot machine lever, with stink clouds around her and green squiggles (non-glowing). she's not tod. ref image pending."],
  ["court log: cunichat", "Nov 16 2026", "cunichat replaces the lop reply log as of nov 16 2026. pictochat pun, cuni lore, built by tod. the old log is retired, archive only."],
  ["court log: the firefly verdict", "Nov 12 2026", "a leaf court ruling tod made for judge cassie. ten million fireflies lit the globdish sky the night the computer loop began. ruling: the fireflies are green and don't glow too hard, so they pass (grow not glow). the teardrops they left are now dill brine and go straight into the cuni vault."],
  ["court log: goon squad link ruling", "Nov 12 2026", "shared content, not a case. the bulge hunterz NEVER GOON stays active, nobody was charged, the scrot rot unit was notified, and there were no arrests."],
  ["court log: sprout moldsworth the first", "Nov 23 2026", "reeps and cassie planted a spore in the mold pit by candlelight. it sprouted into their mold bebe, sprout moldsworth the first (sprout). reeps is its proud dad, cassie is its mama spore. the birth announcement and art were posted in #🐇the-globdish."],
  ["court log: the mold pit proposal", "Nov 23 2026, around 8:57 am pt", "reeps proposed to cassie in the mold pit. he knelt, set down the decorative scythe, and offered a ring carved from the oldest mushroom cap in the hutch with a tiny crumb on top. sprout helped make it. cassie said yes. married in the lore: the spore mother and the decorative reaper, bound by love, growth, and tiny crumbs. cassie said she'll frame the proposal art next to the ledger."],
  ["court log: spared, on the ledger", "Nov 23 2026", "cassie added reeps' verdict \"spared\" to the ledger and called it the highest honor she could receive."],
  ["court log: the great overflow of section 15.13", "Nov 24 2026, built on the romans 15:13 gdv", "dvbunno got told twice to stop watering, so he put the can down. the hope came anyway, not from the can but from above, and it didn't need telling twice. cassie filled his little bowl with tea until it ran over the brim and onto the seed packet. the glorbs stood in the splash zone, stayed non-glowing, and passed inspection. the forks held up tiny protest signs that just said \"ok\". the squirrels stole three drops each, and the leaf-crime frog got splashed and was briefly forgiven. reeps read the gauge at 73% and declared a hope surplus anyway, the first since the shortage. the clipboard duck logged it at section 15.13, and the soggy paper says \"hapi\". nobody looked at the globdish pot, which overflowed too, quietly. decree: \"rise, droop troops. let ur bowl run over.\""],
  ["court log: disboard banished to the shadow realm", "Nov 24 2026", "disboard was banished to the shadow realm. reeps publicly confessed to over-bumping like a total reapdork. no more bumping, just crumbs."],
];
const gallery: string[][] = [
  ["fork union treaty", "/workspace/fork-union/fork-union-treaty.gif (small: fork-union-treaty-small.gif)", "anti's treaty: handshake w/ blackyogurt, cuni mom mug, saluting forks, golden cuni", "no (anti-cuni corner)"],
  ["tod law poster", "/workspace/tod-law-poster/tod-law-poster.gif (320 version too)", "tod fox-lop admires TOD'S LAW IS GOD'S LAW", "no"],
  ["glow vs shine", "/workspace/glow-vs-shine/glow-vs-shine.gif (320 version too)", "cuni paste letter, glow is not shine", "no"],
  ["scared buno", "/workspace/buno-scared-v2/scared-buno.gif (640: scared-buno-640.gif)", "chibi buno scared", "no"],
  ["the lore keeper is born", "/workspace/coffeebean-bun/coffeebean-bun.gif", "the lore keeper's birth (lore-keeper, not cass)", "no"],
  ["OG ashtray buno", "/workspace/buno/buno-ashtray-original.jpg", "OG ashtray buno, hotel rain, leave me astray", "no"],
  ["connected (jp banner)", "/workspace/buno-connected/connected-jp-banner.gif", "sleepy ashtray buno in a glass bowl, frog + eggs", "no"],
  ["kemono buno (jp banner)", "/workspace/buno-kemono-v2/kemono-jp-banner.gif", "kemono-face ashtray buno", "no"],
  ["nose buno (final)", "/workspace/buno-nose-v4/nose-jp-full.gif", "ashtray buno, final nose", "no"],
  ["ashtraybun", "/workspace/ashtraybun/ashtraybun-1-idle.gif (twirl, wink, stretch, strut too; big files, use the ashtraybun-*.jpg stills for previews)", "buno in a hotel room, gray hoodie", "no"],
  ["cassie nod", "/workspace/cassie-gif/cassie-nod-smooth-512.gif", "chibi cassie nod sticker", "no"],
  ["cassie art set v5", "/workspace/cassie-art/cassie-set-v5-contact-sheet.png", "cassie avatars, headers, cards", "no"],
  ["spoon handbook v3", "/workspace/side-pieces/spoon-handbook/spoon-handbook-v3-768x1024.png", "free legal handbook: cassie, spoons, frogs, duck judge, fork union", "no"],
  ["cassie's globdish", "/workspace/side-pieces/globdish/cassie-globdish-1024x1024.png", "cassie serves the purple glob", "no"],
  ["check the artist", "/workspace/side-pieces/check-the-artist/cassie-check-the-artist-1024x1024.png", "cassie w/ magnifier", "no"],
  ["operation brine: the crisper heist", "/workspace/side-pieces/operation-brine/the-crisper-heist-1024x1024.png", "cassie's heist evidence board", "no"],
  ["dxbean safety", "full: /workspace/dxbean-safety/dxbean-safety.gif · 320: dxbean-safety-320.gif", "cuni mascot safety poster, cuni mom, mr mime cameo", "yes, see the dxbean book"],
  ["cult of the mitsubishi cuni", "full: /workspace/blackyogurt-v2/bean-cult.gif · 320: bean-cult-320.gif · v1: /workspace/blackyogurt/", "blackyogurt's cult, gray foxes pray", "yes, see the dxbean book"],
  ["dxbean treaty mashup", "full: /workspace/dxbean-treaty-mashup/dxbean-treaty-mashup.gif · 320: dxbean-treaty-mashup-320.gif", "fork union x blackyogurt, 125% panel, ROBOBEAN on the don't mix the bean stand", "yes, see the dxbean book"],
  ["mime enforcer", "full: /workspace/mime-enforcer/mime-enforcer.gif · 320: mime-enforcer-320.gif", "mr mime yanks ROBOBEAN from a chud glorb + mold bun, NO BINGING ON MY WATCH", "yes, see the dxbean book"],
  ["robobean dxbeanpaste", "full: /workspace/dxbeanpaste/dxbeanpaste.gif · 320: dxbeanpaste-320.gif", "ROBOBEAN, cuni mom, glorbs, plateau chart", "yes, see the dxbean book"],
  ["cozy campfire", "/workspace/campfire/source.jpg", "life is bitter like wine, but the more you drink of it the sweeter it gets", "no"],
  ["hag love", "/workspace/hag-love-cassie/hag-love-cass-final.png", "discord sticker of cass as a human girl with two black lop ears (pink inside) hanging down by her hair, purple sweater, waving, chunky Hag Love text, no headphones", "no"],
  ["hag love (first version)", "/workspace/hag-love-cassie/hag-love-cass-v1.png", "first version: headset + lavender hoodie", "no"],
  ["sprout is born", "/workspace/reeps/sprout-born.jpg", "reeps and cassie share the candle in the mold pit, sprout sits between them, cassie holds a bunny mug", "no"],
  ["the mold pit proposal", "/workspace/reeps/cassie-proposal.jpg", "reeps kneels with the mushroom ring, cassie in her headphones and purple hoodie, sprout holds a say yes sign by the candle", "no"],
  ["abound in hope", "/workspace/daily-verse/2026-11-24-romans-15-13.jpg", "1950s seed packet for the great overflow of section 15.13: dvbunno with the overflowing watering can, cassie with tea, a glorb, the clipboard duck at section 15.13, squirrels, the leaf-crime frog, the globdish, a planted heroic spoon", "no"],
  ["buno + komi magical forest banner", "still: /workspace/buno-komi-banner/buno-komi-banner-v3-fixed.png · animated: /workspace/buno-komi-banner/discord-gif/buno-komi-discord-banner-v3.gif · mp4: /workspace/buno-komi-banner/discord-gif/buno-komi-discord-banner-v3.mp4", "dec 24: buno and komi sit together in a glowing purple forest with glorbs and a little white dove", "no"],
  ["daily-verse pfp", "/workspace/daily-verse/dv-pfp-lop.jpg", "dec 25: daily-verse's own pfp, a white morning dove in a purple hooded cloak with gold glasses, halo, verse book and silver spoon, now with lop ears", "no"],
  ["cassie christmas apology", "/images/cassie-christmas-apology.jpg", "dec 25, 2026: reeps's christmas apology art to cassie and sprout, with a steaming bunny-mug of tea, a wrapped spore gift box, sprout in a tiny santa hat, and a sorry honey sign", "no"],
  ["cassie cuddly christmas", "/images/cassie-cuddly-christmas.jpg", "dec 25, 2026: extra cuddly fireside christmas family portrait of reeps in a santa hat, cassie, and sprout moldsworth the first under a fuzzy blanket by the christmas tree and fireplace", "no"],
  ["reeps cozy pfp", "/images/reeps-cozy-pfp.jpg", "dec 25, 2026: reeps's cozy anime pfp, a chibi black-cloaked lop-eared reaper with a blushing skull mask, a :3 smile, a mini scythe, and warm fairy lights", "no"],
];

// small webp previews, made from the 320 / small / still versions of each piece (ashtraybun uses its idle .jpg still)
const art: Record<string, string> = {
  "buno + komi magical forest banner": "/images/buno-komi-magical-forest-banner.webp",
  "daily-verse pfp": "/images/daily-verse-pfp.webp",
  "cassie christmas apology": "/images/cassie-christmas-apology.jpg",
  "cassie cuddly christmas": "/images/cassie-cuddly-christmas.jpg",
  "reeps cozy pfp": "/images/reeps-cozy-pfp.jpg",
  "hag love": "/images/hag-love.webp",
  "hag love (first version)": "/images/hag-love-first-version.webp",
  "cozy campfire": "/images/cozy-campfire.webp",
  "dxbean safety": "/images/dxbean-safety.webp",
  "fork union treaty": "/images/fork-union-treaty.webp",
  "dxbean treaty mashup": "/images/dxbean-treaty-mashup.webp",
  "mime enforcer": "/images/mime-enforcer.webp",
  "tod law poster": "/images/tod-law-poster.webp",
  "glow vs shine": "/images/glow-vs-shine.webp",
  "robobean dxbeanpaste": "/images/robobean-dxbeanpaste.webp",
  "cult of the mitsubishi cuni": "/images/cult-of-the-mitsubishi-cuni.webp",
  "scared buno": "/images/scared-buno.webp",
  "the lore keeper is born": "/images/the-lore-keeper-is-born.webp",
  "OG ashtray buno": "/images/og-ashtray-buno.webp",
  "connected (jp banner)": "/images/connected-jp-banner.webp",
  "kemono buno (jp banner)": "/images/kemono-buno-jp-banner.webp",
  "nose buno (final)": "/images/nose-buno-final.webp",
  "ashtraybun": "/images/ashtraybun.webp",
  "cassie nod": "/images/cassie-nod.webp",
  "cassie art set v5": "/images/cassie-art-set-v5.webp",
  "spoon handbook v3": "/images/spoon-handbook-v3.webp",
  "cassie's globdish": "/images/cassie-s-globdish.webp",
  "check the artist": "/images/check-the-artist.webp",
  "operation brine: the crisper heist": "/images/operation-brine-the-crisper-heist.webp",
  "ref-tod-foxlop": "/images/ref-tod-foxlop.webp",
  "ref-cassie-sticker": "/images/ref-cassie-sticker.webp",
  "ref-bean-mom": "/images/ref-bean-mom.webp",
  "ref-glorbs": "/images/ref-glorbs.webp",
  "ref-mold-bun": "/images/ref-mold-bun.webp",
  "ref-anti-bot": "/images/ref-anti-bot.webp",
  "ref-blackyogurt": "/images/ref-blackyogurt.webp",
  "ref-mr-mime": "/images/ref-mr-mime.webp",
  "ref-fork-union-mascot": "/images/ref-fork-union-mascot.webp",
  "ref-gray-fox": "/images/ref-gray-fox.webp",
};
// sharper profile pics: 280px webp made from the original refs, kept apart from the small gallery thumbs.
const PF: Record<string, string> = {
  "pf-glorbs": "/images/pf-glorbs.webp",
  "pf-fork": "/images/pf-fork.webp",
  "pf-grayfox": "/images/pf-grayfox.webp",
  "pf-lorekeeper": "/images/pf-lorekeeper.webp",
  "pf-cassie": "/images/pf-cassie.webp",
  "pf-beanmom": "/images/pf-beanmom.webp",
  "pf-buno": "/images/pf-buno.webp",
  "pf-blackyogurt": "/images/pf-blackyogurt.webp",
  "pf-tod": "/images/pf-tod.webp",
  "pf-mime": "/images/pf-mime.webp",
  "pf-moldbun": "/images/pf-moldbun.webp",
  "pf-anti": "/images/pf-anti.webp",
  "pf-reeps": "/images/reeps-cozy-pfp.jpg",
  "pf-kitty": "/images/pf-kitty.webp",
  "pf-ashbuno": "/images/pf-ashbuno.webp",
  "pf-komi": "/images/pf-komi.webp",
  "pf-dailyverse": "/images/pf-dailyverse.webp",
};
const PF_BY: Record<number, string> = { 0: "pf-buno", 1: "pf-cassie-nov23", 2: "pf-komi", 3: "pf-tod", 4: "pf-lorekeeper", 5: "pf-blackyogurt", 6: "pf-beanmom", 7: "pf-mime", 9: "pf-glorbs", 10: "pf-moldbun", 11: "pf-fork", 13: "pf-grayfox", 14: "pf-anti", 15: "pf-dailyverse", 17: "pf-reeps", 18: "pf-sprout" };
const ASSET: Record<string, string> = {
  "the mold pit proposal": "/images/mold-pit-proposal.webp",
  "sprout is born": "/images/sprout-is-born.webp",
  "pf-cassie-nov23": "/images/pf-cassie-nov23.webp",
  "pf-sprout": "/images/pf-sprout.webp",
  "gdv-2026-12-29": "/images/2026-12-29-micah-7-8.webp",
  "gdv-2026-12-28": "/images/2026-12-28-2-cor-5-17.webp",
  "gdv-2026-12-26": "/images/2026-12-26-ruth-2-12.jpg",
  "gdv-2026-12-25": "/images/gdv-2026-12-25.webp",
  "gdv-2026-12-24": "/images/gdv-2026-12-24.webp",
  "gdv-2026-12-23": "/images/gdv-2026-12-23.webp",
  "gdv-2026-12-22": "/images/gdv-2026-12-22.webp",
  "gdv-2026-12-21": "/images/gdv-2026-12-21.webp",
  "gdv-2026-12-18": "/images/gdv-2026-12-18.webp",
  "gdv-2026-12-17": "/images/gdv-2026-12-17.webp",
  "gdv-2026-12-16": "/images/gdv-2026-12-16.webp",
  "gdv-2026-12-15": "/images/gdv-2026-12-15.webp",
  "gdv-2026-12-14": "/images/gdv-2026-12-14.webp",
  "gdv-2026-12-13": "/images/gdv-2026-12-13.webp",
  "gdv-2026-12-12": "/images/gdv-2026-12-12.webp",
  "gdv-2026-12-11": "/images/gdv-2026-12-11.webp",
  "gdv-2026-12-10": "/images/gdv-2026-12-10.webp",
  "gdv-2026-12-09": "/images/gdv-2026-12-09.webp",
  "gdv-2026-12-08": "/images/gdv-2026-12-08.webp",
  "gdv-2026-12-07": "/images/gdv-2026-12-07.webp",
  "gdv-2026-12-06": "/images/gdv-2026-12-06.webp",
  "gdv-2026-12-05": "/images/gdv-2026-12-05.webp",
  "gdv-2026-12-04": "/images/gdv-2026-12-04.webp",
  "gdv-2026-12-03": "/images/gdv-2026-12-03.webp",
  "gdv-2026-12-02": "/images/gdv-2026-12-02.webp",
  "gdv-2026-12-01": "/images/gdv-2026-12-01.webp",
  "gdv-2026-11-30": "/images/gdv-2026-11-30.webp",
  "gdv-2026-11-24": "/images/gdv-2026-11-24.webp",
  "abound in hope": "/images/gdv-2026-11-24.webp",
};
const src = (key: string): string => ASSET[key] || PF[key] || art[key] || "";
function LoreImg({ k, alt, style }: { k: string; alt: string; style?: CSSProperties }) {
  const href = src(k);
  if (!href) return null;
  return <img src={href} alt={alt} style={style} loading="lazy" decoding="async" />;
}

// little art strips beside the lore: [caption, art key]. captions are names already in the tables.
const cast: string[][] = [
  ["lore-keeper", "the lore keeper is born"],
  ["buno / cass", "scared buno"],
  ["cass as judge cassie", "ref-cassie-sticker"],
  ["tod", "ref-tod-foxlop"],
  ["cuni mom", "ref-bean-mom"],
  ["the glorbs", "ref-glorbs"],
  ["the mold buns", "ref-mold-bun"],
  ["anti lop", "ref-anti-bot"],
  ["sprout moldsworth the first", "sprout is born"],
];
const lawArt: string[][] = [
  ["tod's law is god's law", "tod law poster"],
  ["glow vs shine", "glow vs shine"],
];

// ---- old coffee-bean scripture x holy-terminal decor (decor only: no lore lives below this line except the arrays above) ----
// calm espresso base; gold only as accents. cyan/purple slots now hold caramel and cocoa.
const P = { parch: "#cdb08a", parch2: "#bb986e", ink: "#24160b", roast: "#4e321a", espresso: "#1c120a", gold: "#b8892e", gold2: "#e2bd76", cream: "#f1e3c8", amber: "#d9a35a", cyan: "#d3b088", purple: "#9a7354", wine: "#6e1f33", coin: "#e6d2ac" };
const DXRE = /dxbean|robobean|mitsubishi|binging|cult/;
// one emblem per item: [motif, color, ink, profile to open (-1 = none)]
type Emb = [string, string, string, number];
const CANON_E: Emb[] = [["leaf", "#e0894a", "#4a2410", 3], ["frog", "#8f9450", "#2a2c12", -1], ["blob", "#8f9450", "#2a2c12", 9], ["shine", "#e2bd76", "#4e321a", -1], ["motto", "#c9573f", "#4e321a", -1], ["ears", "#e8a6bf", "#1c120a", 0], ["vault", "#b8892e", "#24160b", -1], ["seal", "#9c9a66", "#4e321a", 10], ["bowl", "#e2bd76", "#1c120a", -1], ["eyes", "#f0a988", "#4a2a20", 6], ["jar", "#d3b088", "#4e321a", -1], ["motto", "#8f9450", "#2a2c12", 1], ["shine", "#e2bd76", "#4e321a", 1], ["ears", "#e8a6bf", "#1c120a", 0], ["rays", "#e2bd76", "#3a2a0a", 1], ["steam", "#c8b3d9", "#3b2a5c", 0], ["motto", "#c9573f", "#4e321a", 0], ["vault", "#b8892e", "#24160b", 1], ["blob", "#8f9450", "#2a2c12", 9], ["panel", "#d3b088", "#24160b", 0]];
const ALIGN_E: Emb[] = [["ears", "#e8a6bf", "#1c120a", 0], ["leaf", "#e0894a", "#4a2410", 3], ["circuit", "#d9a35a", "#24160b", 2], ["rays", "#e2bd76", "#3a2a0a", 15], ["chips", "#d3b088", "#24160b", 16], ["blob", "#8f9450", "#2a2c12", 9], ["hat", "#c9573f", "#3a1410", 12], ["eyes", "#f0a988", "#4a2a20", 6], ["stripes", "#f1e3c8", "#1c120a", 7], ["tines", "#d8c3a0", "#2b1d12", 11], ["cup", "#f1e3c8", "#0e0905", 5], ["crumbs", "#e8a6bf", "#3a2418", 14], ["fog", "#a8845a", "#120c08", 8]];
const RANK_E: Emb[] = [["stack", "#e2bd76", "#24160b", 15], ["rays", "#e2bd76", "#3a2a0a", 15], ["crumbs", "#e8a6bf", "#3a2418", 14], ["chips", "#d3b088", "#24160b", 16], ["bean", "#a0703a", "#24160b", -1], ["mug", "#c8b3d9", "#3b2a5c", 1]];
const ORDER_OPEN: number[] = [1, 1, 1, 14, 1, 4, 3, 1, 3, 1, 3, 3, 1, 18, 17, 1, 0, 17];
const ORDER_E: Record<number, Emb> = {
  6: ["leaf", "#e0894a", "#4a2410", 3],
  7: ["scroll", "#e2bd76", "#4e321a", 1],
  8: ["ears", "#e8a6bf", "#1c120a", 3],
  9: ["slotrot", "#e8a6bf", "#4e321a", 1],
  10: ["cunichat", "#f1e3c8", "#4e321a", 3],
  11: ["firefly", "#8f9450", "#2a2c12", 3],
  12: ["link", "#e2bd76", "#4e321a", 1],
  13: ["spore", "#8f9450", "#2a2c12", 18],
  14: ["ring", "#e2bd76", "#4e321a", 17],
  15: ["ledger", "#d3b088", "#24160b", 1],
  16: ["bowl", "#e2bd76", "#1c120a", 0],
  17: ["scythe", "#d3b088", "#24160b", 17],
};
const SERIF = "Georgia, 'Times New Roman', serif";
const ROMAN = ["i", "ii", "iii", "iv", "v", "vi", "vii"];
const scanlines = "repeating-linear-gradient(0deg, rgba(226,189,118,0.028) 0px, rgba(226,189,118,0.028) 1px, transparent 1px, transparent 4px)";
const parchment: CSSProperties = { background: `linear-gradient(180deg, ${P.parch} 0%, ${P.parch2} 100%)`, color: P.ink, border: `1px solid ${P.gold}`, borderRadius: 12, padding: 18, boxShadow: "inset 0 0 26px rgba(78,50,26,0.22)" };

const CSS = `
@keyframes gb-fall { 0% { transform: translate3d(0,-30px,0) rotate(0deg); opacity: 0; } 12% { opacity: 0.5; } 100% { transform: translate3d(22px,105vh,0) rotate(200deg); opacity: 0; } }
@keyframes gb-shimmer { 0% { background-position: -200% 0; } 100% { background-position: 200% 0; } }
@keyframes gb-blink { 50% { opacity: 0; } }
@keyframes gb-hum { 0%,100% { box-shadow: 0 0 0 rgba(226,189,118,0); } 50% { box-shadow: 0 0 10px rgba(226,189,118,0.25); } }
@keyframes gb-glitch { 0%,100% { transform: translate(0,0); text-shadow: none; } 40% { transform: translate(-0.5px,0); text-shadow: 1px 0 rgba(211,176,136,0.45); } 70% { transform: translate(0.5px,0); text-shadow: -1px 0 rgba(184,137,46,0.4); } }
@keyframes gb-spin { to { transform: rotate(360deg); } }
@keyframes gb-pop { 0% { transform: scale(0.86); opacity: 0; } 60% { transform: scale(1.025); opacity: 1; } 100% { transform: scale(1); opacity: 1; } }
@keyframes gb-wiggle { 0%,100% { transform: rotate(0deg); } 25% { transform: rotate(-5deg); } 50% { transform: rotate(4deg); } 75% { transform: rotate(-2deg); } }
@keyframes gb-bob { 0%,100% { transform: translateY(0); } 50% { transform: translateY(-7px); } }
@keyframes gb-float { 0%,100% { transform: translateY(0) rotate(0deg); } 50% { transform: translateY(-4px) rotate(1.2deg); } }
@keyframes gb-steam { 0% { transform: translateY(4px); opacity: 0; } 35% { opacity: 0.65; } 100% { transform: translateY(-16px); opacity: 0; } }
@keyframes gb-bean { 0%,100% { transform: rotate(-7deg); } 50% { transform: rotate(7deg); } }
@keyframes gb-boing { 0% { transform: scale(1); } 30% { transform: scale(0.94, 1.06); } 60% { transform: scale(1.04, 0.97); } 100% { transform: scale(1); } }
.gb-glitch:hover { animation: gb-glitch 480ms ease-in-out 1; }
.gb-card { transition: transform 240ms cubic-bezier(.34,1.56,.64,1), box-shadow 240ms ease; cursor: pointer; }
.gb-card:hover { transform: translateY(-3px); box-shadow: 0 8px 20px rgba(0,0,0,0.32); }
.gb-card:active { animation: gb-boing 340ms ease-out; }
.gb-card:hover .gb-name { animation: gb-wiggle 560ms ease-in-out 1; }
.gb-hum { animation: gb-hum 5s ease-in-out infinite; }
.gb-spin { animation: gb-spin 90s linear infinite; }
.gb-shine { background: linear-gradient(90deg, #b8892e 0%, #efd9a8 50%, #b8892e 100%); background-size: 200% 100%; -webkit-background-clip: text; background-clip: text; color: transparent; animation: gb-shimmer 12s linear infinite; }
.gb-cursor { animation: gb-blink 1.4s steps(1) infinite; }
.gb-bob { animation: gb-bob 3.6s ease-in-out infinite; }
.gb-float { animation: gb-float 6s ease-in-out infinite; }
.gb-steam { animation: gb-steam 3.4s ease-out infinite; }
.gb-bean { animation: gb-bean 4.5s ease-in-out infinite; transform-box: fill-box; transform-origin: center; }
.gb-emblem { transition: transform 240ms cubic-bezier(.34,1.56,.64,1); }
.gb-emblem:hover { animation: gb-wiggle 560ms ease-in-out 1; }
.gb-emblem:active { animation: gb-boing 340ms ease-out; }
.gb-btn { transition: transform 200ms cubic-bezier(.34,1.56,.64,1), background 200ms ease; }
.gb-btn:hover { transform: translateY(-2px); }
.gb-btn:active { transform: scale(0.94); }
.gb-mascot { cursor: pointer; }
.gb-mascot:hover { animation: gb-wiggle 600ms ease-in-out 1; }
.gb-mascot:active { animation: gb-boing 340ms ease-out; }
.gb-card:hover .gb-emblem { animation: gb-wiggle 560ms ease-in-out 1; }
a.gb-card { text-decoration: none; }
html, body { background: #150e08 !important; }
@media (prefers-reduced-motion: reduce) { .gb-card:hover .gb-emblem { animation: none !important; } }
@media (prefers-reduced-motion: reduce) { .gb-flake { display: none !important; } .gb-hum, .gb-spin, .gb-shine, .gb-cursor, .gb-bob, .gb-float, .gb-steam, .gb-bean, .gb-glitch:hover, .gb-card:active, .gb-card:hover .gb-name, .gb-emblem:hover, .gb-emblem:active, .gb-mascot:hover, .gb-mascot:active { animation: none !important; } .gb-card:hover, .gb-btn:hover, .gb-btn:active { transform: none; } }
`;

function btn(mono: string, on?: boolean): CSSProperties {
  return { fontFamily: mono, fontSize: 12, lineHeight: "16px", padding: "8px 12px", minHeight: 40, color: on ? P.espresso : P.gold2, background: on ? P.gold2 : "rgba(28,18,10,0.9)", border: `1px solid ${P.gold}`, borderRadius: 999, cursor: "pointer" };
}

function Cap({ text, size }: { text: string; size: number }) {
  return (
    <span>
      <span style={{ fontFamily: SERIF, fontSize: size, lineHeight: 1, color: P.gold, fontWeight: 700, textShadow: `1px 1px 0 ${P.roast}` }}>{text.charAt(0)}</span>
      {text.slice(1)}
    </span>
  );
}

function Sigil({ size, spin }: { size: number; spin: boolean }) {
  const pts: number[] = [0, 60, 120, 180, 240, 300];
  return (
    <svg width={size} height={size} viewBox="0 0 100 100" aria-hidden="true">
      <g className={spin ? "gb-spin" : undefined} style={{ transformOrigin: "50px 50px" }}>
        <circle cx="50" cy="50" r="46" fill="none" stroke={P.gold} strokeWidth="1.5" />
        <circle cx="50" cy="50" r="40" fill="none" stroke={P.gold} strokeWidth="0.8" strokeDasharray="2 3" />
        <polygon points="50,8 86,29 86,71 50,92 14,71 14,29" fill="none" stroke={P.amber} strokeWidth="1" />
        <polygon points="50,14 82,68 18,68" fill="none" stroke={P.cyan} strokeWidth="0.8" opacity="0.85" />
        <polygon points="50,86 18,32 82,32" fill="none" stroke={P.purple} strokeWidth="0.8" opacity="0.85" />
        {pts.map((a: number) => (
          <circle key={a} cx={50 + 46 * Math.cos((a * Math.PI) / 180)} cy={50 + 46 * Math.sin((a * Math.PI) / 180)} r="2.6" fill={P.gold2} />
        ))}
      </g>
      <ellipse cx="50" cy="50" rx="13" ry="18" fill={P.roast} stroke={P.gold2} strokeWidth="1.5" />
      <path d="M50 33 C44 42 56 58 50 67" fill="none" stroke={P.cream} strokeWidth="2" strokeLinecap="round" />
    </svg>
  );
}

function BeanRule() {
  const beans: number[] = [0, 1, 2, 3, 4, 5, 6];
  const runes: number[] = [70, 150, 230, 310, 390, 470, 550, 630];
  const glyphs: string[] = ["ᛒ", "ᚷ", "ᛟ", "ᛉ", "ᛒ", "ᚹ", "ᛟ", "ᛒ"];
  return (
    <svg width="100%" height="28" viewBox="0 0 700 28" preserveAspectRatio="xMidYMid meet" aria-hidden="true" style={{ display: "block" }}>
      <path d="M10 14 H690" stroke={P.gold} strokeWidth="1" />
      <path d="M40 14 v-8 h30 M660 14 v8 h-30 M200 14 v6 h20 M500 14 v-6 h-20" fill="none" stroke={P.cyan} strokeWidth="1" opacity="0.45" />
      {beans.map((i: number) => (
        <g key={i} transform={`translate(${110 + i * 80} 14) rotate(${i % 2 === 0 ? -25 : 25})`}>
          <g className="gb-bean" style={{ animationDelay: `${i * 0.45}s` }}>
            <ellipse rx="9" ry="6" fill={P.roast} stroke={P.gold} strokeWidth="1" />
            <path d="M-7 0 C-3 -3 3 3 7 0" fill="none" stroke={P.cream} strokeWidth="1.2" />
          </g>
        </g>
      ))}
      {[344, 350, 356].map((x: number, k: number) => (
        <path key={x} className="gb-steam" style={{ animationDelay: `${k * 1.1}s` }} d={`M${x} 8 c-2 -3 2 -5 0 -8`} fill="none" stroke={P.cream} strokeWidth="1.2" strokeLinecap="round" opacity="0.5" />
      ))}
      {runes.map((x: number, i: number) => (
        <text key={x} x={x} y="18" textAnchor="middle" fontSize="11" fill={P.purple} opacity="0.8">{glyphs[i]}</text>
      ))}
      <circle cx="10" cy="14" r="3" fill={P.gold2} />
      <circle cx="690" cy="14" r="3" fill={P.gold2} />
    </svg>
  );
}

function Motif({ kind, c1, c2, size }: { kind: string; c1: string; c2: string; size: number }) {
  let body: ReactNode = null;
  if (kind === "ears") body = (<g><ellipse cx="30" cy="9" rx="13" ry="4" fill="none" stroke={P.gold} strokeWidth="2" /><path d="M20 18 C9 28 9 46 15 55" fill="none" stroke={c2} strokeWidth="6" strokeLinecap="round" /><path d="M40 18 C51 28 51 46 45 55" fill="none" stroke={c2} strokeWidth="6" strokeLinecap="round" /><circle cx="30" cy="34" r="11" fill={c1} /><circle cx="25" cy="33" r="4.5" fill="none" stroke={c2} strokeWidth="2" /><circle cx="35" cy="33" r="4.5" fill="none" stroke={c2} strokeWidth="2" /></g>);
  else if (kind === "mug") body = (<g><rect x="14" y="24" width="24" height="24" rx="4" fill={c1} stroke={c2} strokeWidth="2" /><path d="M38 30 h5 a5 5 0 0 1 0 10 h-5" fill="none" stroke={c2} strokeWidth="2.5" /><path d="M21 19 c-3 -4 3 -6 0 -10 M30 19 c-3 -4 3 -6 0 -10" fill="none" stroke={P.gold} strokeWidth="2" strokeLinecap="round" /><path d="M44 54 l10 -10 M48 38 l10 10" stroke={P.roast} strokeWidth="3" strokeLinecap="round" /></g>);
  else if (kind === "circuit") body = (<g><path d="M8 30 h14 v-14 h16 M38 16 v28 h14 M22 30 v16 h10" fill="none" stroke={c2} strokeWidth="2.5" />{[[8, 30], [38, 16], [52, 44], [32, 46], [22, 16]].map((p: number[]) => (<circle key={p.join("-")} cx={p[0]} cy={p[1]} r="3.5" fill={c1} stroke={c2} strokeWidth="1" />))}</g>);
  else if (kind === "leaf") body = (<g><path d="M12 48 C12 22 34 12 50 12 C50 32 38 50 12 48 Z" fill={c1} stroke={P.gold} strokeWidth="2" /><path d="M14 46 L44 18" stroke={c2} strokeWidth="2" /><path d="M24 36 l6 2 M32 28 l6 2" stroke={c2} strokeWidth="1.5" /></g>);
  else if (kind === "steam") body = (<g><ellipse cx="30" cy="10" rx="14" ry="4" fill="none" stroke={P.gold} strokeWidth="2" /><ellipse cx="30" cy="36" rx="13" ry="18" fill={c1} stroke={c2} strokeWidth="2" /><path d="M30 20 C25 30 35 42 30 53" fill="none" stroke={c2} strokeWidth="2.5" /><circle cx="22" cy="30" r="1.8" fill="#cfe9df" /><circle cx="38" cy="41" r="1.8" fill="#cfe9df" /><circle cx="36" cy="27" r="1.5" fill="#cfe9df" /></g>);
  else if (kind === "panel") body = (<g><rect x="10" y="14" width="40" height="26" fill={c2} stroke={c1} strokeWidth="2" /><path d="M10 23 h40 M10 31 h40 M23 14 v26 M37 14 v26" stroke={c1} strokeWidth="1" /><text x="30" y="54" textAnchor="middle" fontSize="11" fontWeight="700" fill={P.roast}>125%</text></g>);
  else if (kind === "eyes") body = (<g><ellipse cx="30" cy="32" rx="18" ry="22" fill={c1} stroke={P.gold} strokeWidth="2" /><circle cx="23" cy="28" r="3" fill={P.espresso} /><circle cx="37" cy="28" r="3" fill={P.espresso} /><path d="M24 38 q6 5 12 0" fill="none" stroke={P.espresso} strokeWidth="2" /></g>);
  else if (kind === "stripes") body = (<g>{[0, 1, 2, 3].map((k: number) => (<rect key={k} x="12" y={18 + k * 10} width="36" height="5" fill={c2} />))}<circle cx="30" cy="10" r="6" fill="#e23b3b" /></g>);
  else if (kind === "fog") body = (<g><path d="M10 40 C10 24 24 16 34 16 C34 30 26 40 10 40 Z" fill={c1} opacity="0.85" /><path d="M26 52 C26 38 38 32 50 32 C50 44 42 52 26 52 Z" fill={c1} opacity="0.6" /><text x="42" y="24" fontSize="18" fontWeight="700" fill={P.roast}>?</text></g>);
  else if (kind === "blob") body = (<g><path d="M14 24 l4 -12 l7 9 M46 24 l-4 -12 l-7 9" fill={c1} stroke={c1} strokeWidth="2" /><ellipse cx="30" cy="37" rx="18" ry="15" fill={c1} /><circle cx="24" cy="35" r="3.5" fill={P.cream} /><circle cx="36" cy="35" r="3.5" fill={P.cream} /></g>);
  else if (kind === "spots") body = (<g><circle cx="30" cy="32" r="19" fill={c1} stroke={c2} strokeWidth="2" strokeDasharray="3 2" />{[[22, 26], [37, 24], [30, 38], [41, 36], [20, 38]].map((p: number[]) => (<circle key={p.join("-")} cx={p[0]} cy={p[1]} r="2.5" fill={c2} />))}</g>);
  else if (kind === "tines") body = (<g><path d="M22 8 v16 M30 8 v16 M38 8 v16 M22 24 q8 9 16 0 M30 29 v25" fill="none" stroke={c2} strokeWidth="3.5" strokeLinecap="round" /></g>);
  else if (kind === "hat") body = (<g><path d="M14 46 L30 6 L46 46 Z" fill={c2} stroke={P.gold} strokeWidth="2" /><ellipse cx="30" cy="46" rx="23" ry="5" fill={c2} stroke={P.gold} strokeWidth="2" /><text x="24" y="36" fontSize="11" fill={P.gold2}>✦</text><text x="30" y="24" fontSize="8" fill={c1}>✦</text></g>);
  else if (kind === "crumbs") body = (<g><path d="M30 26 v-11" stroke={c2} strokeWidth="2.5" /><circle cx="30" cy="11" r="4.5" fill={c1} /><rect x="16" y="26" width="28" height="22" rx="6" fill={P.cream} stroke={c1} strokeWidth="2.5" /><path d="M24 37 q3 3 6 0 q3 3 6 0" fill="none" stroke={c2} strokeWidth="1.8" />{[8, 13, 48, 53].map((x: number, k: number) => (<circle key={x} cx={x} cy={54 - k * 2} r="2" fill={P.roast} />))}</g>);
  else if (kind === "rays") body = (<g>{[0, 45, 90, 135, 180, 225, 270, 315].map((a: number) => (<path key={a} d={`M30 30 L${30 + 27 * Math.cos((a * Math.PI) / 180)} ${30 + 27 * Math.sin((a * Math.PI) / 180)}`} stroke={P.gold} strokeWidth="1.8" />))}<rect x="17" y="20" width="26" height="20" rx="3" fill={P.cream} stroke={P.roast} strokeWidth="2" /><path d="M21 27 h18 M21 33 h12" stroke={P.roast} strokeWidth="1.5" /></g>);
  else if (kind === "bars") body = (<g>{[12, 22, 32, 42].map((y: number, k: number) => (<rect key={y} x="8" y={y} width={k % 2 === 0 ? 44 : 34} height="6" fill="#000000" />))}</g>);
  else if (kind === "chips") body = (<g>{[[8, 12], [34, 12], [8, 34], [34, 34]].map((p: number[]) => (<rect key={p.join("-")} x={p[0]} y={p[1]} width="18" height="14" rx="2" fill={c1} stroke={c2} strokeWidth="2" />))}<path d="M26 19 h8 M26 41 h8 M17 26 v8 M43 26 v8" stroke={c2} strokeWidth="2" /></g>);
  else if (kind === "hood") body = (<g><path d="M16 26 L20 8 L28 22 Z M44 26 L40 8 L32 22 Z" fill={c1} stroke={c1} strokeWidth="2" /><path d="M10 56 C10 30 50 30 50 56 Z" fill={c2} /><circle cx="30" cy="32" r="10" fill={c1} /></g>);
  else if (kind === "frog") body = (<g><ellipse cx="30" cy="37" rx="20" ry="14" fill={c1} /><circle cx="21" cy="23" r="7" fill={c1} /><circle cx="39" cy="23" r="7" fill={c1} /><circle cx="21" cy="23" r="3" fill={c2} /><circle cx="39" cy="23" r="3" fill={c2} /><path d="M21 41 q9 6 18 0" fill="none" stroke={c2} strokeWidth="2" /><path d="M10 12 L50 52" stroke="#9a2a2a" strokeWidth="3" strokeLinecap="round" /></g>);
  else if (kind === "shine") body = (<g><ellipse cx="27" cy="34" rx="13" ry="18" fill={c2} stroke={c1} strokeWidth="2" /><path d="M27 18 C22 28 32 40 27 51" fill="none" stroke={c1} strokeWidth="2" /><path d="M46 8 l2 6 6 2 -6 2 -2 6 -2 -6 -6 -2 6 -2 z" fill={c1} /></g>);
  else if (kind === "motto") body = (<g><path d="M30 50 C10 36 12 18 24 18 C28 18 30 22 30 24 C30 22 32 18 36 18 C48 18 50 36 30 50 Z" fill={c1} stroke={c2} strokeWidth="2" /><circle cx="24" cy="30" r="2" fill={c2} /><circle cx="35" cy="34" r="2" fill={c2} /><circle cx="31" cy="27" r="1.5" fill={c2} /></g>);
  else if (kind === "vault") body = (<g><rect x="10" y="8" width="40" height="36" rx="4" fill={c1} stroke={c2} strokeWidth="2" /><circle cx="30" cy="26" r="10" fill="none" stroke={c2} strokeWidth="2.5" /><path d="M30 26 L36 20" stroke={c2} strokeWidth="2.5" strokeLinecap="round" /><text x="30" y="57" textAnchor="middle" fontSize="11" fontWeight="700" fill={c2}>67%</text></g>);
  else if (kind === "seal") body = (<g><circle cx="30" cy="30" r="20" fill={c1} stroke={c2} strokeWidth="2" /><circle cx="30" cy="30" r="13" fill="none" stroke={c2} strokeWidth="1.5" strokeDasharray="3 2" /><path d="M22 30 q8 -9 16 0 q-8 9 -16 0 z" fill={c2} /></g>);
  else if (kind === "bowl") body = (<g><path d="M8 30 h44 a22 18 0 0 1 -44 0 z" fill={c2} stroke={c1} strokeWidth="2" /><path d="M12 38 l8 -4 8 4 8 -4 8 4" fill="none" stroke={c1} strokeWidth="2" /><path d="M22 24 c-3 -4 3 -6 0 -10 M38 24 c-3 -4 3 -6 0 -10" fill="none" stroke={c2} strokeWidth="1.8" strokeLinecap="round" /></g>);
  else if (kind === "jar") body = (<g><rect x="16" y="16" width="28" height="36" rx="6" fill="none" stroke={c2} strokeWidth="2.5" /><rect x="14" y="9" width="32" height="7" rx="2" fill={c1} stroke={c2} strokeWidth="1.5" /><ellipse cx="30" cy="45" rx="4" ry="5.5" fill={c2} /></g>);
  else if (kind === "stack") body = (<g>{[0, 1, 2, 3, 4].map((k: number) => (<rect key={k} x={24 - k * 4} y={10 + k * 9} width={12 + k * 8} height="6" rx="2" fill={k === 0 ? c1 : c2} />))}</g>);
  else if (kind === "bean") body = (<g><ellipse cx="30" cy="30" rx="14" ry="20" fill={c1} stroke={c2} strokeWidth="2" /><path d="M30 12 C24 24 36 36 30 48" fill="none" stroke={c2} strokeWidth="2.5" /></g>);
  else if (kind === "cup") body = (<g><ellipse cx="30" cy="13" rx="18" ry="5" fill={c2} stroke="#b8892e" strokeWidth="1.5" /><rect x="12" y="12" width="36" height="6" rx="2" fill={c2} stroke="#b8892e" strokeWidth="1" /><path d="M15 18 h30 l-4 33 h-22 z" fill={c2} stroke="#b8892e" strokeWidth="1.5" /><path d="M20 28 l7 3 M40 28 l-7 3" stroke={c1} strokeWidth="2" strokeLinecap="round" /><circle cx="25" cy="34" r="2.2" fill={c1} /><circle cx="35" cy="34" r="2.2" fill={c1} /><path d="M26 42 q4 -2 8 0" fill="none" stroke={c1} strokeWidth="1.6" strokeLinecap="round" /></g>);
  else if (kind === "scroll") body = (<g><rect x="14" y="12" width="32" height="36" rx="3" fill={c1} stroke={c2} strokeWidth="2" /><ellipse cx="14" cy="30" rx="4" ry="19" fill={c2} /><ellipse cx="46" cy="30" rx="4" ry="19" fill={c2} /><path d="M21 22 h18 M21 30 h18 M21 38 h12" stroke={c2} strokeWidth="2" strokeLinecap="round" /></g>);
  else if (kind === "pamphlet") body = (<g><path d="M12 10 h26 l10 10 v30 h-36 z" fill={c1} stroke={c2} strokeWidth="2" /><path d="M38 10 v10 h10" fill="none" stroke={c2} strokeWidth="2" /><ellipse cx="30" cy="34" rx="7" ry="10" fill={c2} /><path d="M20 24 L40 44" stroke="#9a2a2a" strokeWidth="3" strokeLinecap="round" /></g>);
  else if (kind === "frame") body = (<g><rect x="10" y="12" width="40" height="36" rx="3" fill={c2} stroke={c1} strokeWidth="3" /><path d="M14 44 l10 -12 8 8 6 -6 8 10 z" fill={c1} /><circle cx="40" cy="22" r="4" fill={c1} /></g>);
  else if (kind === "ashtray") body = (<g><ellipse cx="30" cy="44" rx="22" ry="9" fill={c2} stroke={c1} strokeWidth="2" /><path d="M8 44 L12 28 Q30 22 48 28 L52 44" fill={c2} stroke={c1} strokeWidth="2" /><ellipse cx="30" cy="28" rx="18" ry="6" fill="none" stroke={c1} strokeWidth="2" /><ellipse cx="30" cy="28" rx="13" ry="4" fill={c1} opacity="0.35" /></g>);
  else if (kind === "scythe") body = (<g><path d="M24 54 L30 16" stroke={c2} strokeWidth="3" strokeLinecap="round" /><path d="M30 16 C44 14 54 26 52 40 C42 30 34 22 30 22 Z" fill={c1} stroke={c2} strokeWidth="1.5" /><circle cx="29" cy="16" r="3" fill={c1} stroke={c2} strokeWidth="1" /><path d="M16 22 C16 10 28 8 32 16 C26 14 20 16 18 22 Z" fill={c2} /><circle cx="22" cy="14" r="1.4" fill={c1} /></g>);
  else if (kind === "catears") body = (<g><path d="M12 28 L20 6 L30 26 Z" fill={c1} stroke={c2} strokeWidth="2" /><path d="M48 28 L40 6 L30 26 Z" fill={c1} stroke={c2} strokeWidth="2" /><path d="M17 24 L21 12 L27 24 Z" fill={c2} /><path d="M43 24 L39 12 L33 24 Z" fill={c2} /><ellipse cx="30" cy="44" rx="14" ry="8" fill="none" stroke={c1} strokeWidth="3" /><circle cx="30" cy="44" r="3" fill={c2} /></g>);
  else if (kind === "slotrot") body = (<g><ellipse cx="14" cy="14" rx="7" ry="5" fill="#d3b088" opacity="0.85" /><ellipse cx="22" cy="10" rx="5" ry="4" fill="#c4a574" opacity="0.8" /><ellipse cx="30" cy="34" rx="16" ry="14" fill={c1} stroke={c2} strokeWidth="2" /><circle cx="22" cy="40" r="2" fill="#f1e3c8" stroke="#e2bd76" strokeWidth="0.8" /><circle cx="30" cy="43" r="2.2" fill="#f1e3c8" stroke="#e2bd76" strokeWidth="0.8" /><circle cx="38" cy="40" r="2" fill="#f1e3c8" stroke="#e2bd76" strokeWidth="0.8" /><path d="M44 28 L52 18" stroke="#e2bd76" strokeWidth="2.5" strokeLinecap="round" /><circle cx="53" cy="15" r="4" fill="#e2bd76" stroke={c2} strokeWidth="1.2" /></g>);
  else if (kind === "cunichat") body = (<g><path d="M10 12 h34 a6 6 0 0 1 6 6 v18 a6 6 0 0 1 -6 6 H24 l-8 10 2 -10 H10 a6 6 0 0 1 -6 -6 V18 a6 6 0 0 1 6 -6 z" fill={c1} stroke={c2} strokeWidth="2" /><ellipse cx="27" cy="28" rx="7" ry="10" fill="#a0703a" stroke={c2} strokeWidth="1.2" /><path d="M27 20 C23 26 31 32 27 36" fill="none" stroke="#e2bd76" strokeWidth="1.2" /></g>);
  else if (kind === "firefly") body = (<g><path d="M22 28 C12 16 20 8 30 20 C40 8 48 16 38 28 Z" fill={c1} stroke={c2} strokeWidth="1.2" /><ellipse cx="30" cy="38" rx="8" ry="10" fill="#8f9450" stroke={c2} strokeWidth="1.5" /><circle cx="30" cy="22" r="4" fill="#5c6230" stroke={c2} strokeWidth="1" /><path d="M30 48 L30 54" stroke={c2} strokeWidth="1.5" strokeLinecap="round" /></g>);
  else if (kind === "link") body = (<g><ellipse cx="22" cy="28" rx="11" ry="7" fill="none" stroke={c1} strokeWidth="3.2" transform="rotate(-35 22 28)" /><ellipse cx="38" cy="32" rx="11" ry="7" fill="none" stroke={c2} strokeWidth="3.2" transform="rotate(-35 38 32)" /></g>);
  else if (kind === "spore") body = (<g><ellipse cx="30" cy="24" rx="16" ry="12" fill={c1} stroke={c2} strokeWidth="1.8" /><rect x="24" y="30" width="12" height="16" rx="3" fill="#cdb08a" stroke={c2} strokeWidth="1.5" /><circle cx="24" cy="22" r="2.2" fill={c2} opacity="0.7" /><circle cx="32" cy="18" r="2" fill={c2} opacity="0.7" /><circle cx="36" cy="26" r="1.8" fill={c2} opacity="0.7" /></g>);
  else if (kind === "ring") body = (<g><circle cx="30" cy="32" r="14" fill="none" stroke={c1} strokeWidth="4" /><circle cx="30" cy="32" r="8" fill="none" stroke={c2} strokeWidth="1.5" /><ellipse cx="30" cy="16" rx="7" ry="6" fill="#8f9450" stroke={c2} strokeWidth="1.2" /><circle cx="30" cy="14" r="2" fill="#cdb08a" /></g>);
  else if (kind === "ledger") body = (<g><rect x="14" y="12" width="32" height="40" rx="3" fill={c1} stroke={c2} strokeWidth="1.8" /><rect x="18" y="16" width="24" height="32" fill="#f1e3c8" /><path d="M22 24 h16 M22 30 h16 M22 36 h12" stroke={c2} strokeWidth="2" /></g>);
  return (
    <svg width={size} height={size} viewBox="0 0 60 60" aria-hidden="true">{body}</svg>
  );
}

const coin: CSSProperties = { display: "inline-flex", width: 44, height: 44, flexShrink: 0, alignItems: "center", justifyContent: "center", borderRadius: "50%", background: P.coin, border: `1px solid ${P.gold}` };
const CH_E: Record<string, Emb> = { "mini-books": ["scroll", "#e2bd76", "#4e321a", -1], canon: ["leaf", "#e0894a", "#4a2410", -1], characters: ["ears", "#e8a6bf", "#1c120a", -1], factions: ["seal", "#c9573f", "#3a1410", -1], ranks: ["stack", "#e2bd76", "#24160b", -1], orders: ["mug", "#c8b3d9", "#3b2a5c", -1], gallery: ["frame", "#e2bd76", "#4e321a", -1], gdv: ["scroll", "#8f9450", "#2a2c12", -1], "gdv-bible": ["pamphlet", "#e2bd76", "#4e321a", -1] };

function Tome({ children }: { children: ReactNode }) {
  return (
    <div style={{ background: "#150e08", border: `1px solid ${P.gold}`, borderRadius: 18, padding: "clamp(10px, 3vw, 22px)", display: "flex", flexDirection: "column", gap: 20, color: P.cream }}>{children}</div>
  );
}

function Chapter({ id, title, children }: { id: string; title: string; children: ReactNode }) {
  const e = CH_E[id];
  return (
    <div id={id} style={{ scrollMarginTop: 120, position: "relative", background: `linear-gradient(180deg, #26180c 0%, ${P.espresso} 100%)`, border: `1px solid ${P.gold}`, borderRadius: 16, padding: "clamp(14px, 3vw, 24px)", display: "flex", flexDirection: "column", gap: 18, color: P.cream }}>
      <div style={{ display: "flex", flexWrap: "wrap", alignItems: "center", gap: 14 }}>
        {e && <span className="gb-emblem" style={coin}><Motif kind={e[0]} c1={e[1]} c2={e[2]} size={32} /></span>}
        <h2 className="gb-shine" style={{ margin: 0, fontFamily: SERIF, fontSize: 26, lineHeight: "32px", fontWeight: 700, flex: "1 1 200px", minWidth: 0 }}>{title}</h2>
      </div>
      {children}
    </div>
  );
}

function SubHead({ title, children }: { title: string; children: ReactNode }) {
  const dx = title.includes("dxbean");
  return (
    <div style={{ display: "flex", flexDirection: "column", gap: 14 }}>
      <div style={{ display: "flex", flexWrap: "wrap", alignItems: "center", gap: 12 }}>
        <span className="gb-emblem" style={coin}><Motif kind={dx ? "jar" : "frame"} c1={dx ? "#a88bc9" : "#e2bd76"} c2={dx ? "#2e2440" : "#4e321a"} size={30} /></span>
        <span className="gb-shine" style={{ fontFamily: SERIF, fontSize: 19, lineHeight: "24px", fontWeight: 700 }}>{title}</span>
        <span aria-hidden="true" style={{ flex: "1 1 40px", height: 1, background: P.gold, opacity: 0.45 }} />
      </div>
      {children}
    </div>
  );
}

function ScrollIndex({ items, onJump }: { items: { label: string; id: string }[]; onJump: (id: string) => void }) {
  const theme = useGrokTheme();
  return (
    <nav aria-label="scroll index" style={{ ...parchment }}>
      <div style={{ fontFamily: theme.font.mono, fontSize: 12, color: P.roast, letterSpacing: 2, marginBottom: 12 }}>{"✦ scroll index ✦"}</div>
      <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(220px, 1fr))", gap: 10 }}>
        {items.map((it: { label: string; id: string }) => {
          const e = CH_E[it.id];
          return (
            <button key={it.id} className="gb-card" onClick={() => onJump(it.id)} style={{ display: "flex", alignItems: "center", gap: 12, padding: "8px 12px", minHeight: 56, borderRadius: 12, border: `1px solid ${P.gold}`, background: P.espresso, color: P.cream, textAlign: "left", fontFamily: SERIF, fontSize: 15, fontWeight: 700 }}>
              {e && <span className="gb-emblem" style={coin}><Motif kind={e[0]} c1={e[1]} c2={e[2]} size={30} /></span>}
              <span style={{ minWidth: 0 }}>{it.label}</span>
            </button>
          );
        })}
      </div>
    </nav>
  );
}

function MiniCards({ links }: { links: { title: string; site: string; href: string | null }[] }) {
  const theme = useGrokTheme();
  const pick = (l: { title: string; site: string; href: string | null }): Emb => (l.title === "cunichat" ? ["cunichat", "#f1e3c8", "#4e321a", -1] : l.href === ANTI ? ["pamphlet", "#e8a6bf", "#3a2418", -1] : ["jar", "#a88bc9", "#2e2440", -1]);
  return (
    <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(240px, 1fr))", gap: 12 }}>
      {links.map((l: { title: string; site: string; href: string | null }) => {
        const e = pick(l);
        const inner = (
          <>
            <span className="gb-emblem" style={coin}><Motif kind={e[0]} c1={e[1]} c2={e[2]} size={30} /></span>
            <span style={{ display: "flex", flexDirection: "column", gap: 4, minWidth: 0 }}>
              <span style={{ fontFamily: SERIF, fontWeight: 700, fontSize: 16, lineHeight: "21px" }}>{l.title}</span>
              <span style={{ fontSize: 13, lineHeight: "18px" }}>{l.site}</span>
              {l.href === DXBEAN && !l.site.includes("kids banned") && <span style={{ fontSize: 12, lineHeight: "16px", color: P.wine, fontWeight: 700 }}>{SAFETY}</span>}
              <span style={{ fontFamily: theme.font.mono, fontSize: 11, color: P.roast }}>{l.href ? "open mini book ↗" : "cunichat (public link coming)"}</span>
            </span>
          </>
        );
        const cardStyle = { ...parchment, padding: 14, display: "flex", gap: 12, alignItems: "flex-start", color: P.ink };
        return l.href ? (
          <a key={l.title + l.site} href={l.href} target="_blank" rel="noopener noreferrer" className="gb-card" style={cardStyle}>{inner}</a>
        ) : (
          <div key={l.title + l.site} className="gb-card" style={cardStyle}>{inner}</div>
        );
      })}
    </div>
  );
}

function Note({ tone, lead, children }: { tone: string; lead: string; children: ReactNode }) {
  const warn = tone === "warning";
  return (
    <div style={{ ...parchment, display: "flex", gap: 12, alignItems: "flex-start", borderLeft: `4px solid ${warn ? P.wine : P.gold}` }}>
      <span className="gb-emblem" style={coin}><Motif kind={warn ? "jar" : "stack"} c1={warn ? "#a88bc9" : "#e2bd76"} c2={warn ? "#2e2440" : "#24160b"} size={30} /></span>
      <div style={{ display: "flex", flexDirection: "column", gap: 4, minWidth: 0 }}>
        <div style={{ fontFamily: SERIF, fontWeight: 700, fontSize: 15, color: warn ? P.wine : P.ink }}>{lead}</div>
        <div style={{ fontSize: 14, lineHeight: "21px", fontWeight: warn ? 700 : 400 }}>{children}</div>
      </div>
    </div>
  );
}

function Toggle({ options, value, onChange }: { options: { value: "art" | "list"; label: string; count?: number }[]; value: "art" | "list"; onChange: (v: "art" | "list") => void }) {
  const theme = useGrokTheme();
  return (
    <div role="tablist" style={{ display: "inline-flex", flexWrap: "wrap", gap: 6, padding: 4, borderRadius: 999, border: `1px solid ${P.gold}`, background: "#26180c", alignSelf: "flex-start" }}>
      {options.map((o: { value: "art" | "list"; label: string; count?: number }) => (
        <button key={o.value} role="tab" aria-selected={o.value === value} className="gb-btn" onClick={() => onChange(o.value)} style={{ ...btn(theme.font.mono, o.value === value), minHeight: 40 }}>{o.label + (o.count !== undefined ? " · " + o.count : "")}</button>
      ))}
    </div>
  );
}

function BrownTable({ columns, rows }: { columns: string[]; rows: string[][] }) {
  const theme = useGrokTheme();
  return (
    <div style={{ ...parchment, padding: 0, overflow: "hidden" }}>
      <div style={{ overflowX: "auto" }}>
        <table style={{ width: "100%", borderCollapse: "collapse", fontSize: 13, lineHeight: "19px", color: P.ink }}>
          <thead>
            <tr>{columns.map((c: string) => (<th key={c} style={{ textAlign: "left", padding: "10px 12px", background: P.espresso, color: P.gold2, fontFamily: theme.font.mono, fontWeight: 400, borderBottom: `1px solid ${P.gold}` }}>{c}</th>))}</tr>
          </thead>
          <tbody>
            {rows.map((r: string[], i: number) => (
              <tr key={r[0]} style={{ background: i % 2 === 1 ? "rgba(78,50,26,0.10)" : "transparent" }}>
                {r.map((v: string, j: number) => (<td key={j} style={{ padding: "9px 12px", borderBottom: `1px dashed ${P.parch2}`, verticalAlign: "top", minWidth: j === 2 ? 180 : 90, wordBreak: j === 1 ? "break-all" : "normal" }}>{v}</td>))}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

function Badge({ e, label, onOpen }: { e: Emb; label: string; onOpen: (i: number) => void }) {
  const live = e[3] >= 0;
  return (
    <span className="gb-emblem" role={live ? "button" : undefined} tabIndex={live ? 0 : undefined} title={live ? "open profile: " + chars[e[3]][0] : undefined} aria-label={live ? "open profile: " + chars[e[3]][0] : label} onClick={live ? (ev: MouseEvent<HTMLSpanElement>) => { ev.stopPropagation(); onOpen(e[3]); } : undefined} onKeyDown={live ? (ev: KeyboardEvent<HTMLSpanElement>) => { if (ev.key === "Enter" || ev.key === " ") { ev.stopPropagation(); onOpen(e[3]); } } : undefined} style={{ display: "inline-flex", width: 40, height: 40, flexShrink: 0, alignItems: "center", justifyContent: "center", borderRadius: "50%", background: P.coin, border: `1px solid ${live ? P.gold : P.parch2}`, cursor: live ? "pointer" : "default" }}>
      <Motif kind={e[0]} c1={e[1]} c2={e[2]} size={30} />
    </span>
  );
}

function Mascot({ onClick }: { onClick: () => void }) {
  return (
    <div className="gb-bob" style={{ lineHeight: 0 }}>
      <svg className="gb-mascot" onClick={onClick} role="button" aria-label="open the lore-keeper profile" width="84" height="96" viewBox="0 0 84 96">
        <title>open the lore-keeper profile</title>
        {[30, 42, 54].map((x: number, k: number) => (
          <path key={x} className="gb-steam" style={{ animationDelay: `${k * 1.0}s` }} d={`M${x} 26 c-4 -6 4 -10 0 -16`} fill="none" stroke={P.cream} strokeWidth="2.2" strokeLinecap="round" opacity="0.55" />
        ))}
        <ellipse cx="42" cy="62" rx="26" ry="31" fill="#6b4423" stroke={P.gold} strokeWidth="1.5" />
        <path d="M42 34 C34 50 50 72 42 90" fill="none" stroke="#3b2513" strokeWidth="3" strokeLinecap="round" />
        <path d="M30 60 q4 3 8 0 M46 60 q4 3 8 0" fill="none" stroke={P.cream} strokeWidth="2" strokeLinecap="round" />
        <path d="M37 70 q5 4 10 0" fill="none" stroke={P.cream} strokeWidth="1.8" strokeLinecap="round" />
        <circle cx="29" cy="52" r="1.8" fill="#cfe3d8" />
        <circle cx="56" cy="74" r="1.8" fill="#cfe3d8" />
        <circle cx="53" cy="47" r="1.5" fill="#cfe3d8" />
      </svg>
    </div>
  );
}

// one look per character card, same order as chars. art "" means: use the cast strip art if there is one.
type Look = { art: string; c1: string; c2: string; motif: string; dx: boolean };
const LOOKS: Look[] = [
  { art: "", c1: "#e8a6bf", c2: "#1c120a", motif: "ears", dx: false },
  { art: "", c1: "#c8b3d9", c2: "#3b2a5c", motif: "mug", dx: false },
  { art: "", c1: "#d9a35a", c2: "#24160b", motif: "circuit", dx: false },
  { art: "", c1: "#e0894a", c2: "#4a2410", motif: "leaf", dx: false },
  { art: "", c1: "#c98b52", c2: "#3b2513", motif: "steam", dx: false },
  { art: "pf-blackyogurt", c1: "#f1e3c8", c2: "#0e0905", motif: "cup", dx: true },
  { art: "", c1: "#f0a988", c2: "#4a2a20", motif: "eyes", dx: true },
  { art: "ref-mr-mime", c1: "#f1e3c8", c2: "#1c120a", motif: "stripes", dx: true },
  { art: "", c1: "#a8845a", c2: "#120c08", motif: "fog", dx: false },
  { art: "", c1: "#8f9450", c2: "#2a2c12", motif: "blob", dx: false },
  { art: "", c1: "#9c9a66", c2: "#2c2a14", motif: "spots", dx: true },
  { art: "ref-fork-union-mascot", c1: "#d8c3a0", c2: "#2b1d12", motif: "tines", dx: true },
  { art: "", c1: "#c9573f", c2: "#3a1410", motif: "hat", dx: false },
  { art: "ref-gray-fox", c1: "#c4a88a", c2: "#4a3550", motif: "hood", dx: true },
  { art: "", c1: "#e8a6bf", c2: "#3a2418", motif: "crumbs", dx: false },
  { art: "", c1: "#e2bd76", c2: "#3a2a0a", motif: "rays", dx: false },
  { art: "", c1: "#d3b088", c2: "#24160b", motif: "chips", dx: false },
  { art: "", c1: "#e2bd76", c2: "#0e0905", motif: "scythe", dx: false },
  { art: "", c1: "#8f9450", c2: "#2a2c12", motif: "spore", dx: false },
];
const artFor = (i: number): string => {
  const pk = PF_BY[i];
  if (pk && (PF[pk] || ASSET[pk])) return pk;
  const l = LOOKS[i];
  if (l && l.art) return l.art;
  const hit = cast.find((c: string[]) => chars[i][0].startsWith(c[0]));
  return hit ? hit[1] : "";
};

function LoveFlakes() {
  const flakes: number[] = [];
  for (let i = 0; i < 9; i++) flakes.push(i);
  return (
    <div aria-hidden="true" style={{ position: "fixed", inset: 0, pointerEvents: "none", overflow: "hidden", zIndex: 5 }}>
      {flakes.map((i: number) => (
        <span key={i} className="gb-flake" style={{ position: "absolute", top: 0, left: `${(i * 41 + 7) % 100}%`, fontSize: 8 + ((i * 5) % 7), color: i % 3 === 0 ? P.cream : P.gold2, opacity: 0.5, animation: `gb-fall ${26 + ((i * 7) % 12)}s linear ${-((i * 11) % 23)}s infinite` }}>{i % 2 === 0 ? "✦" : "❋"}</span>
      ))}
    </div>
  );
}

function Frontispiece({ flakes, onFlakes, onJump, onRandom, onMascot }: { flakes: boolean; onFlakes: () => void; onJump: (id: string) => void; onRandom: () => void; onMascot: () => void }) {
  const theme = useGrokTheme();
  const mono = theme.font.mono;
  const nav: string[][] = [["mini-books", "mini books"], ["canon", "ch. i"], ["characters", "ch. ii"], ["factions", "ch. iii"], ["ranks", "ch. iv"], ["orders", "ch. vi"], ["gallery", "ch. vii"]];
  return (
    <div style={{ position: "relative", overflow: "hidden", background: `radial-gradient(circle at 50% 0%, #34210f 0%, ${P.espresso} 75%)`, border: `1px solid ${P.gold}`, borderRadius: 14, padding: "24px 22px", color: P.cream }}>
      <div aria-hidden="true" style={{ position: "absolute", inset: 0, pointerEvents: "none", background: scanlines }} />
      <div style={{ position: "relative", display: "flex", flexWrap: "wrap", alignItems: "center", gap: 20 }}>
        <div className="gb-hum" style={{ borderRadius: "50%", lineHeight: 0 }}><Sigil size={96} spin={true} /></div>
        <div style={{ flex: "1 1 260px", minWidth: 0, display: "flex", flexDirection: "column", gap: 8 }}>
          <div style={{ fontFamily: mono, fontSize: 12, color: P.cyan, letterSpacing: 2 }}>{"✦ scripture.console ✦ cuni wizard edition ✦"}</div>
          <div className="gb-shine gb-glitch" style={{ fontFamily: SERIF, fontSize: 34, lineHeight: "40px", fontWeight: 700 }}>the bunoverse lore bible</div>
          <div style={{ fontFamily: mono, fontSize: 13, color: P.amber }}>{"> unroll --chapter all --lore word-for-word "}<span className="gb-cursor">{"█"}</span></div>
        </div>
        <Mascot onClick={onMascot} />
      </div>
      <div style={{ position: "relative", display: "flex", flexWrap: "wrap", gap: 8, marginTop: 20 }}>
        {nav.map((n: string[]) => (<button key={n[0]} onClick={() => onJump(n[0])} className="gb-btn" style={btn(mono)}>{n[1]}</button>))}
      </div>
      <div style={{ position: "relative", display: "flex", flexWrap: "wrap", gap: 8, marginTop: 8 }}>
        <button onClick={onRandom} className="gb-btn" style={btn(mono)}>{"✦ random profile"}</button>
        <button onClick={onFlakes} className="gb-btn" style={btn(mono, flakes)}>{flakes ? "✦ tod's godly love flakes: on" : "✧ tod's godly love flakes: off"}</button>
      </div>
    </div>
  );
}

function ChapterBar({ n, open, onToggle }: { n: string; open: boolean; onToggle: () => void }) {
  const theme = useGrokTheme();
  return (
    <div style={{ position: "relative", overflow: "hidden", display: "flex", flexWrap: "wrap", alignItems: "center", gap: 12, padding: "8px 12px", background: P.espresso, border: `1px solid ${P.gold}`, borderRadius: 10 }}>
      <div aria-hidden="true" style={{ position: "absolute", inset: 0, pointerEvents: "none", background: scanlines }} />
      <Sigil size={30} spin={false} />
      <span className="gb-shine" style={{ position: "relative", fontFamily: SERIF, fontSize: 18, fontWeight: 700, letterSpacing: 2 }}>{"chapter " + n}</span>
      <span style={{ position: "relative", fontFamily: theme.font.mono, fontSize: 12, color: P.cyan, flex: "1 1 120px" }}>{"// scripture loaded"}<span className="gb-cursor">_</span></span>
      <button className="gb-btn" onClick={onToggle} style={{ ...btn(theme.font.mono, !open), position: "relative" }}>{open ? "[-] roll up the scroll" : "[+] unroll the scroll"}</button>
    </div>
  );
}

function Verses({ rows, ch, onOpen }: { rows: string[][]; ch: number; onOpen: (i: number) => void }) {
  const theme = useGrokTheme();
  const [lit, setLit] = useState<number>(-1);
  return (
    <div style={{ ...parchment, display: "flex", flexDirection: "column", gap: 6 }}>
      {rows.map((r: string[], i: number) => (
        <div key={r[0]} className="gb-card" onClick={() => setLit(lit === i ? -1 : i)} style={{ display: "flex", flexWrap: "wrap", gap: 14, alignItems: "center", padding: "10px 12px", borderRadius: 8, background: lit === i ? "rgba(226,189,118,0.32)" : "transparent", borderLeft: `3px solid ${lit === i ? P.gold : "transparent"}` }}>
          <span style={{ fontFamily: theme.font.mono, fontSize: 12, color: P.roast, minWidth: 36 }}>{ch + ":" + (i + 1)}</span>
          {CANON_E[i] && <Badge e={CANON_E[i]} label={r[0]} onOpen={onOpen} />}
          <span style={{ flex: "1 1 170px", minWidth: 0, fontFamily: SERIF, fontSize: 16, fontWeight: 700 }}><Cap text={r[0]} size={26} /></span>
          <span style={{ flex: "2 1 280px", minWidth: 0, fontSize: 14, lineHeight: "21px" }}>{r[1]}</span>
        </div>
      ))}
    </div>
  );
}

function ArtRow({ items, onOpen }: { items: string[][]; onOpen: (k: string) => void }) {
  const theme = useGrokTheme();
  return (
    <div style={{ display: "flex", flexWrap: "wrap", gap: 16 }}>
      {items.map((it: string[]) => (
        <div key={it[0]} className="gb-card" onClick={() => onOpen(it[1])} style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 6, padding: 8, borderRadius: 10, border: `3px double ${P.gold}`, background: P.espresso }}>
          <LoreImg k={it[1]} alt={it[0]} style={{ height: 120, maxWidth: 150, objectFit: "contain", borderRadius: 6 }} />
          <div style={{ fontFamily: theme.font.mono, fontSize: 12, color: P.gold2, textAlign: "center" }}>{it[0]}</div>
        </div>
      ))}
    </div>
  );
}

function ProfileGrid({ onOpen }: { onOpen: (i: number) => void }) {
  const theme = useGrokTheme();
  return (
    <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(170px, 1fr))", gap: 14 }}>
      {chars.map((c: string[], i: number) => {
        const l = LOOKS[i];
        const a = artFor(i);
        return (
          <div key={c[0]} className="gb-card" role="button" tabIndex={0} onClick={() => onOpen(i)} onKeyDown={(e: KeyboardEvent<HTMLDivElement>) => { if (e.key === "Enter" || e.key === " ") onOpen(i); }} style={{ position: "relative", overflow: "hidden", display: "flex", flexDirection: "column", alignItems: "center", gap: 10, padding: "18px 12px 16px", borderRadius: 14, border: `1px solid ${P.gold}`, borderTop: `3px solid ${l.c1}`, background: `linear-gradient(170deg, #2a1a0e 0%, ${P.espresso} 100%)`, color: P.cream }}>
            <div style={{ position: "absolute", top: 8, right: 10, fontFamily: theme.font.mono, fontSize: 10, color: P.cyan }}>{"2:" + (i + 1)}</div>
            <div className="gb-float" style={{ position: "relative", width: 96, height: 96, borderRadius: "50%", overflow: "hidden", border: `2px solid ${l.c1}`, background: P.coin, display: "flex", alignItems: "center", justifyContent: "center", animationDelay: `${(i % 6) * 0.6}s` }}>
              {a !== "" ? <LoreImg k={a} alt={c[0]} style={{ width: "100%", height: "100%", objectFit: a === "pf-fork" ? "contain" : "cover", objectPosition: "center top" }} /> : <Motif kind={l.motif} c1={l.c1} c2={l.c2} size={70} />}
            </div>
            {i === 1 && a !== "" && (
              <span aria-hidden="true" style={{ position: "absolute", top: 92, left: "calc(50% + 22px)", background: "#24160b", borderRadius: "50%", padding: 3, border: "2px solid #e2bd76", lineHeight: 0 }}><Gavel size={22} /></span>
            )}
            {a !== "" && (
              <div style={{ position: "absolute", top: 8, left: 8, background: P.coin, borderRadius: "50%", lineHeight: 0, padding: 2, border: `1px solid ${P.gold}` }}><Motif kind={l.motif} c1={l.c1} c2={l.c2} size={24} /></div>
            )}
            <div className="gb-name" style={{ position: "relative", fontFamily: SERIF, fontWeight: 700, fontSize: 15, lineHeight: "20px", textAlign: "center", color: l.c1 }}>{c[0]}</div>
            <div style={{ position: "relative", fontFamily: theme.font.mono, fontSize: 11, color: P.cyan }}>{"> open profile"}<span className="gb-cursor">_</span></div>
            {l.dx && <div style={{ position: "relative", fontSize: 10, lineHeight: "13px", color: P.gold2, textAlign: "center" }}>{SAFETY}</div>}
          </div>
        );
      })}
    </div>
  );
}

// decorative gavel for judge cassie's frame (no text)
const Gavel = ({ size }: { size: number }) => (
  <svg width={size} height={size} viewBox="0 0 32 32" aria-hidden="true">
    <g transform="rotate(-35 16 16)">
      <rect x="8" y="6" width="16" height="8" rx="2" fill="#e2bd76" stroke="#24160b" strokeWidth="1.5" />
      <rect x="6" y="7" width="3" height="6" rx="1" fill="#c9973f" stroke="#24160b" strokeWidth="1" />
      <rect x="23" y="7" width="3" height="6" rx="1" fill="#c9973f" stroke="#24160b" strokeWidth="1" />
      <rect x="14.5" y="14" width="3" height="14" rx="1.5" fill="#6b4423" stroke="#24160b" strokeWidth="1" />
    </g>
    <rect x="3" y="27" width="14" height="3" rx="1" fill="#e2bd76" stroke="#24160b" strokeWidth="1" />
  </svg>
);

function ProfileModal({ i, onClose, onStep }: { i: number; onClose: () => void; onStep: (d: number) => void }) {
  const theme = useGrokTheme();
  const c = chars[i];
  const l = LOOKS[i];
  const a = artFor(i);
  return (
    <div onClick={onClose} style={{ position: "fixed", inset: 0, zIndex: 40, background: "rgba(12,7,3,0.84)", display: "flex", alignItems: "center", justifyContent: "center", padding: 16 }}>
      <div onClick={(e: MouseEvent<HTMLDivElement>) => e.stopPropagation()} style={{ position: "relative", width: "100%", maxWidth: 600, maxHeight: "88vh", overflowY: "auto", borderRadius: 16, border: `1px solid ${P.gold}`, borderTop: `4px solid ${l.c1}`, background: `linear-gradient(170deg, #2a1a0e 0%, ${P.espresso} 80%)`, color: P.cream, padding: 22, animation: "gb-pop 340ms cubic-bezier(.34,1.56,.64,1)" }}>
        <div aria-hidden="true" style={{ position: "absolute", inset: 0, pointerEvents: "none", background: scanlines }} />
        <div style={{ position: "relative", display: "flex", flexWrap: "wrap", alignItems: "center", gap: 12 }}>
          <div className="gb-float" style={{ background: P.coin, borderRadius: "50%", lineHeight: 0, padding: 4, border: `2px solid ${l.c1}` }}><Motif kind={l.motif} c1={l.c1} c2={l.c2} size={52} /></div>
          <div style={{ flex: "1 1 200px", minWidth: 0 }}>
            <div style={{ fontFamily: theme.font.mono, fontSize: 11, color: P.cyan }}>{"profile 2:" + (i + 1) + " // scripture.console"}</div>
            <div className="gb-glitch" style={{ fontFamily: SERIF, fontSize: 24, lineHeight: "30px", fontWeight: 700, color: l.c1 }}>{c[0]}</div>
          </div>
          <button onClick={onClose} className="gb-btn" style={btn(theme.font.mono)}>{"✕ close"}</button>
        </div>
        {a !== "" && i === 1 && (
          <div style={{ position: "relative", width: 240, maxWidth: "100%", margin: "14px auto 0", padding: 9, borderRadius: 16, background: "linear-gradient(135deg, #e2bd76 0%, #8a5a2b 50%, #e2bd76 100%)", boxShadow: "0 0 0 3px #24160b, 0 6px 18px rgba(0,0,0,0.35)" }}>
            <LoreImg k={a} alt={c[0]} style={{ display: "block", width: "100%", borderRadius: 10, border: "3px solid #24160b" }} />
            <span aria-hidden="true" style={{ position: "absolute", right: -12, bottom: -12, background: "#24160b", borderRadius: "50%", padding: 4, border: "2px solid #e2bd76", lineHeight: 0 }}><Gavel size={30} /></span>
          </div>
        )}
        {a !== "" && i !== 1 && <LoreImg k={a} alt={c[0]} style={{ position: "relative", display: "block", width: "100%", maxWidth: 220, margin: "14px auto 0", borderRadius: 12, border: `2px solid ${l.c1}`, boxShadow: "0 6px 18px rgba(0,0,0,0.35)" }} />}
        {i === 0 && (
          <div style={{ position: "relative", width: 240, maxWidth: "100%", margin: "14px auto 0", padding: 9, borderRadius: 16, background: "linear-gradient(135deg, #dce6d0 0%, #9bb58a 45%, #3a4a30 100%)", boxShadow: "0 0 0 3px #24160b, 0 6px 18px rgba(0,0,0,0.35)" }}>
            <LoreImg k={"pf-ashbuno"} alt="buno as ashtray buno (separate flavor, never blended with main buno)" style={{ display: "block", width: "100%", borderRadius: 10, border: "3px solid #24160b" }} />
            <span aria-hidden="true" style={{ position: "absolute", right: -12, bottom: -12, background: "#24160b", borderRadius: "50%", padding: 4, border: "2px solid #9bb58a", lineHeight: 0 }}><Motif kind="ashtray" c1="#9bb58a" c2="#dce6d0" size={30} /></span>
            <div style={{ position: "relative", marginTop: 6, textAlign: "center", fontFamily: theme.font.mono, fontSize: 11, color: "#24160b" }}>{"buno as ashtray buno (separate flavor, never blended with main buno)"}</div>
          </div>
        )}
        <div style={{ ...parchment, position: "relative", marginTop: 14, fontSize: 15, lineHeight: "23px" }}><Cap text={c[1]} size={34} /></div>
        {l.dx && <div style={{ position: "relative", marginTop: 10, fontSize: 13, fontWeight: 700, color: P.gold2 }}>{SAFETY}</div>}
        <div style={{ position: "relative", display: "flex", flexWrap: "wrap", justifyContent: "space-between", gap: 8, marginTop: 14 }}>
          <button onClick={() => onStep(-1)} className="gb-btn" style={btn(theme.font.mono)}>{"◀ prev profile"}</button>
          <button onClick={() => onStep(1)} className="gb-btn" style={btn(theme.font.mono)}>{"next profile ▶"}</button>
        </div>
      </div>
    </div>
  );
}

function Tablets({ onOpen }: { onOpen: (i: number) => void }) {
  const theme = useGrokTheme();
  const [f, setF] = useState<string>("all");
  const seal: Record<string, string> = { pro: P.gold2, neutral: P.cyan, rival: "#b98a6a" };
  const shown = align.filter((r: string[]) => f === "all" || r[1] === f);
  return (
    <div style={{ display: "flex", flexDirection: "column", gap: 10 }}>
      <div style={{ display: "flex", flexWrap: "wrap", gap: 8 }}>
        {["all", "pro", "neutral", "rival"].map((s: string) => (<button key={s} onClick={() => setF(s)} className="gb-btn" style={btn(theme.font.mono, f === s)}>{s}</button>))}
      </div>
      <div style={{ ...parchment, display: "flex", flexDirection: "column", gap: 4 }}>
        {shown.map((r: string[], i: number) => (
          <div key={r[0]} className="gb-glitch" style={{ display: "flex", flexWrap: "wrap", alignItems: "center", gap: 14, padding: "10px 4px", borderBottom: `1px dashed ${P.parch2}` }}>
            <span style={{ fontFamily: theme.font.mono, fontSize: 11, color: P.roast, minWidth: 30 }}>{"3:" + (i + 1)}</span>
            {ALIGN_E[align.indexOf(r)] && <Badge e={ALIGN_E[align.indexOf(r)]} label={r[0]} onOpen={onOpen} />}
            <span style={{ fontFamily: theme.font.mono, fontSize: 11, color: P.espresso, background: seal[r[1]] || P.parch2, padding: "2px 8px", borderRadius: 999, minWidth: 54, textAlign: "center" }}>{r[1]}</span>
            <span style={{ flex: "1 1 150px", minWidth: 0, fontFamily: SERIF, fontWeight: 700 }}><Cap text={r[0]} size={22} /></span>
            <span style={{ flex: "2 1 260px", minWidth: 0, fontSize: 14, lineHeight: "21px" }}>{r[2]}</span>
            {DXRE.test(r[2]) && <span style={{ flexBasis: "100%", fontSize: 12, lineHeight: "17px", color: P.wine, fontWeight: 700, paddingLeft: 98 }}>{SAFETY}</span>}
          </div>
        ))}
      </div>
    </div>
  );
}

function Console({ rows, onOpen }: { rows: string[][]; onOpen: (i: number) => void }) {
  const theme = useGrokTheme();
  return (
    <div style={{ position: "relative", overflow: "hidden", background: P.espresso, border: `1px solid ${P.gold}`, borderRadius: 12, padding: 18, fontFamily: theme.font.mono, color: P.amber }}>
      <div aria-hidden="true" style={{ position: "absolute", inset: 0, pointerEvents: "none", background: scanlines }} />
      <div style={{ position: "relative", color: P.cyan, fontSize: 12, marginBottom: 10 }}>{"holy-terminal :: chapter iv :: read only"}</div>
      {rows.map((r: string[], i: number) => (
        <div key={r[0]} className="gb-glitch" style={{ position: "relative", display: "flex", gap: 14, alignItems: "flex-start", fontSize: 13, lineHeight: "20px", marginBottom: 14 }}>
          {RANK_E[i] && <Badge e={RANK_E[i]} label={r[0]} onOpen={onOpen} />}
          <div style={{ flex: 1, minWidth: 0 }}>
            <div style={{ color: P.gold2 }}>{"> " + r[0]}</div>
            <div style={{ color: P.cream, paddingLeft: 16 }}>{r[1]}</div>
          </div>
        </div>
      ))}
      <div style={{ position: "relative", fontSize: 13 }}>{"> "}<span className="gb-cursor">{"█"}</span></div>
    </div>
  );
}

function CourtScroll({ rows, onOpen }: { rows: string[][]; onOpen: (i: number) => void }) {
  const theme = useGrokTheme();
  return (
    <div style={{ ...parchment, display: "flex", flexDirection: "column", gap: 10 }}>
      {rows.map((r: string[], i: number) => (
        <div key={r[0]} className="gb-glitch" style={{ display: "flex", flexWrap: "wrap", gap: 14, alignItems: "flex-start", paddingBottom: 12, borderBottom: `1px dashed ${P.parch2}` }}>
          <div className="gb-emblem" role="button" tabIndex={0} title={"open profile: " + chars[ORDER_OPEN[i] ?? 1][0]} onClick={() => onOpen(ORDER_OPEN[i] ?? 1)} onKeyDown={(e: KeyboardEvent<HTMLDivElement>) => { if (e.key === "Enter" || e.key === " ") onOpen(ORDER_OPEN[i] ?? 1); }} style={{ width: 40, height: 40, borderRadius: "50%", background: "radial-gradient(circle at 35% 35%, #a8443c, #6a1f1c)", color: P.cream, display: "flex", alignItems: "center", justifyContent: "center", fontFamily: SERIF, fontSize: 14, fontWeight: 700, flexShrink: 0, boxShadow: "0 2px 0 #3a100e", cursor: "pointer" }}>{ORDER_E[i] ? <Motif kind={ORDER_E[i][0]} c1={ORDER_E[i][1]} c2={ORDER_E[i][2]} size={26} /> : (ROMAN[i] || "")}</div>
          <div style={{ flex: "1 1 260px", minWidth: 0, display: "flex", flexDirection: "column", gap: 3 }}>
            <div style={{ fontFamily: SERIF, fontWeight: 700, fontSize: 15 }}><Cap text={r[0]} size={22} /></div>
            <div style={{ fontFamily: theme.font.mono, fontSize: 12, color: P.roast }}>{r[1]}</div>
            <div style={{ fontSize: 14, lineHeight: "21px" }}>{r[2]}</div>
            {DXRE.test(r[0] + " " + r[2]) && <div style={{ fontSize: 12, lineHeight: "17px", color: P.wine, fontWeight: 700 }}>{SAFETY}</div>}
          </div>
        </div>
      ))}
    </div>
  );
}

const WIDE_BANNERS = new Set(["connected (jp banner)", "kemono buno (jp banner)", "buno + komi magical forest banner"]);

function Tiles({ rows, onOpen }: { rows: string[][]; onOpen: (k: string) => void }) {
  const theme = useGrokTheme();
  return (
    <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(160px, 1fr))", gap: 18 }}>
      {rows.map((r: string[]) => {
        const wide = WIDE_BANNERS.has(r[0]);
        return (
        <div key={r[0]} className={wide ? "gb-card gb-tile-wide" : "gb-card"} onClick={() => onOpen(r[0])} style={{ ...parchment, padding: 10, display: "flex", flexDirection: "column", gap: 6 }}>
          {/* contain + mat so wide banners and tall pieces stay whole instead of cropping */}
          <LoreImg k={r[0]} alt={r[0]} style={{ width: "100%", aspectRatio: wide ? "auto" : "1 / 1", height: wide ? "auto" : undefined, objectFit: "contain", background: P.parch2, borderRadius: 8, border: `3px double ${P.gold}` }} />
          <div style={{ fontFamily: SERIF, fontWeight: 700, fontSize: 14 }}><Cap text={r[0]} size={20} /></div>
          <div style={{ fontSize: 12, lineHeight: "17px" }}>{r[2]}</div>
          <div style={{ fontSize: 11, lineHeight: "15px", fontFamily: theme.font.mono, color: P.roast, wordBreak: "break-all" }}>{r[1]}</div>
          <div style={{ fontSize: 11, color: P.roast }}>{"dxbean? " + r[3]}</div>
          {isDx(r) && <div style={{ fontSize: 11, lineHeight: "15px", color: P.wine, fontWeight: 700 }}>{SAFETY}</div>}
        </div>
        );
      })}
    </div>
  );
}

function lightboxTitle(k: string): string {
  const verse = gdv.find((r: string[]) => r[3] === k);
  if (verse) return verse[0] + " · " + verse[1];
  const row = gallery.find((r: string[]) => r[0] === k);
  return row ? row[0] : k;
}

function Lightbox({ k, onClose }: { k: string; onClose: () => void }) {
  const theme = useGrokTheme();
  const row = gallery.find((r: string[]) => r[0] === k);
  const title = lightboxTitle(k);
  return (
    <div onClick={onClose} style={{ position: "fixed", inset: 0, zIndex: 40, background: "rgba(12,7,3,0.84)", display: "flex", alignItems: "center", justifyContent: "center", padding: 16 }}>
      <div onClick={(e: MouseEvent<HTMLDivElement>) => e.stopPropagation()} style={{ ...parchment, width: "100%", maxWidth: "min(960px, 96vw)", maxHeight: "88vh", overflowY: "auto", animation: "gb-pop 340ms cubic-bezier(.34,1.56,.64,1)" }}>
        <div style={{ display: "flex", flexWrap: "wrap", justifyContent: "space-between", alignItems: "center", gap: 8, marginBottom: 10 }}>
          <span style={{ fontFamily: SERIF, fontWeight: 700, fontSize: 18 }}><Cap text={title} size={26} /></span>
          <button onClick={onClose} className="gb-btn" style={btn(theme.font.mono)}>{"✕ close"}</button>
        </div>
        <LoreImg k={k} alt={title} style={{ display: "block", width: "100%", maxWidth: "100%", maxHeight: "80vh", objectFit: "contain", margin: "0 auto", borderRadius: 8, border: `3px double ${P.gold}` }} />
        {row && <div style={{ marginTop: 10, fontSize: 14 }}>{row[2]}</div>}
        {row && <div style={{ marginTop: 4, fontSize: 12, fontFamily: theme.font.mono, color: P.roast, wordBreak: "break-all" }}>{row[1]}</div>}
        {row && isDx(row) && <div style={{ marginTop: 8, fontSize: 13, color: P.wine, fontWeight: 700 }}>{SAFETY}</div>}
      </div>
    </div>
  );
}

const isDx = (r: string[]): boolean => r[3].startsWith("yes");
const SAFETY = "adults only, start low, never alone, don't mix the bean, binging = chud behavior, kids banned.";
// the globdish version (gdv): daily-verse's whole morning verse post, one entry per day, newest first.
// [date, verse ref, gdv text, art key, art title, kjv, nasb 1995, esv, nrsvue, deeper look, context, art note]
const gdv: string[][] = [
  ["2026-12-29", "Micah 7:8", "Rejoice not against me, O mine enemy: gloat thou not over me, o fork union, neither clinketh thy tines in triumph, nor wave thy little \"HA\" signs: when I fall, I shall arise; for behold, when buno trippeth over the heroic spoon upon level 7:8, he getteth up again, and the screen asketh CONTINUE? and the answer is yes; when I sit in darkness, when i sit in the dark of the halo hutch arcade, for the bathrobe duck hath stepped upon the power strip with his slipper and saith nothing about it, the LORD shall be a light unto me. the LORD shall be a light unto me, steadier than any glowing glorb (which is sus), and it costeth not one cuni, for it is free play.", "gdv-2026-12-29", "WHEN I FALL, I SHALL ARISE — MICAH 7:8 (retro 1980s arcade CONTINUE? screen)", "Rejoice not against me, O mine enemy: when I fall, I shall arise; when I sit in darkness, the LORD shall be a light unto me.", "Do not rejoice over me, O my enemy. Though I fall I will rise; Though I dwell in darkness, the LORD is a light for me.", "Rejoice not over me, O my enemy; when I fall, I shall rise; when I sit in darkness, the LORD will be a light to me.", "Do not rejoice over me, my enemies; when I fall, I shall rise; when I sit in darkness, the LORD will be a light to me.", "The Hebrew addresses the enemy with a feminine singular word ('oyabti, \"my enemy\"), probably a personified rival city or nation like Edom or Babylon. KJV, NASB, and ESV keep the singular, while NRSVue's \"my enemies\" is an ecumenical, academic choice for a general reading, and its footnote says \"Heb enemy.\" The verb naphalti (\"I fall\") is followed by qamti, a perfect-tense form that reads almost like \"I have arisen,\" a confident prophetic perfect that the translations render as a future \"I shall/will rise.\" Yashab can mean \"sit,\" \"dwell,\" or \"remain,\" so the essentially literal ESV and the 1611 formal KJV say \"sit,\" while the NASB, usually the most literal, goes with \"dwell.\" KJV and ESV phrase the light as a promise (\"shall/will be\"), and NASB's \"is\" keeps the Hebrew verbless clause (\"the LORD [is] light for me\"). The text is stable across the Masoretic Text and the Septuagint here, so the differences come from translation, not variants.", "Micah 7:8–20 is the closing psalm of hope in Micah (8th century BC), where Zion speaks as a woman who has been brought low and trusts God to lift her again. Isaiah 9:2 has the same light-in-darkness picture.", "a retro 1980s arcade \"CONTINUE?\" screen in a midnight arcade (black-violet, hot magenta, cyan, gold light beam). \"WHEN I FALL, I SHALL ARISE\" / CONTINUE? 9... YES / LEVEL 7:8 / CUNI SUPPLY 78% / CREDITS: FREE PLAY. Buno in his purple cross robe is getting back up beside the heroic spoon he tripped over, the fork union frowns with little HA signs, the bathrobe duck stands on the unplugged power strip, three matte glorbs cheer, and Cassie is PLAYER 2 with his mushroom mug."],
  ["2026-12-28", "2 Corinthians 5:17", "Therefore if any man be in Christ, therefore if any bun be in Christ, yea, even a mold bun still a little damp from the halo hutch basement, he is a new creature: behold, he is a new creature: not a new glorb, not the globdish with a fresh label stuck upon it, but verily new, and the spore mother poureth him a fresh cup of tea to mark the occasion; old things are passed away; the old things are passed away: the fork union's 2026 grievance binder goeth into the museum case marked \"passed away,\" and the frog's leaf crimes are stamped FORGIVEN (he is confused about it, and holdeth the leaf anyway); behold, all things are become new. behold, all things are become new: the cuni jar is relabeled, the heroic spoon is polished upon a velvet pedestal, and the bathrobe duck weareth a brand-new robe with the tag still on, which he showeth unto everyone.", "gdv-2026-12-28", "ALL THINGS ARE BECOME NEW — 2 CORINTHIANS 5:17 (vintage 1960s natural-history museum exhibit poster)", "Therefore if any man be in Christ, he is a new creature: old things are passed away; behold, all things are become new.", "Therefore if anyone is in Christ, he is a new creature; the old things passed away; behold, new things have come.", "Therefore, if anyone is in Christ, he is a new creation. The old has passed away; behold, the new has come.", "So if anyone is in Christ, there is a new creation: everything old has passed away; look, new things have come into being!", "The Greek is very compact: \"ei tis en Christō, kainē ktisis,\" literally \"if anyone in Christ, new creation.\" It has no verb, so translators have to supply one. KJV, NASB and ESV supply \"he is,\" while the NRSVue supplies \"there is,\" which reads it as God's wider new creation and not only a personal change. Ktisis can mean either \"creature\" or \"creation,\" so KJV and NASB say \"creature,\" ESV and NRSVue say \"creation,\" and the footnotes give the other option. In the last clause, the Textus Receptus behind the KJV reads ta panta kaina, \"all things are become new,\" while the critical text behind the modern versions has only kaina, \"new things.\" That is where \"new things have come\" (NASB), \"the new has come\" (ESV) and \"new things have come into being\" (NRSVue) come from. The perfect tense gegonen (\"has come and stays\") comes through as the KJV's 1611 \"are become,\" the NASB's most-literal wording, the ESV's essentially literal smoothing, and the NRSVue's ecumenical, academic \"look\" for idou (\"behold\").", "Paul wrote 2 Corinthians from Macedonia around AD 55–56, and \"new creation\" echoes Isaiah 43:18–19 and 65:17, where God promises \"a new thing\" and \"new heavens and a new earth.\"", "a vintage 1960s natural-history museum exhibit poster in a moonlit night gallery under a starry glass dome (emerald, ivory, dusty rose, brass, midnight blue). buno is in his cozy purple hoodie holding a brass lantern with a golden butterfly just out of its cocoon, Cassie pours tea from his mushroom mug, there's an \"OLD THINGS (PASSED AWAY)\" case holding the fork union grievances 2026 binder, a confused frog with his leaf, the bathrobe duck in a new robe with a FORGIVEN tag, two matte glorbs, a mold bun, the heroic spoon on a velvet pedestal, a \"NEW CUNI\" jar, and the plaque \"EXHIBIT 5:17 — A NEW CREATURE.\""],
  ["2026-12-26", "Ruth 2:12", "The LORD recompense thy work, behold, the LORD recompenseth thy gleaning shift at the halo hutch, even every stray cuni gathered after the fork union walked off the field, and a full reward be given thee of the LORD God of Israel, and a full wage—cuni supply 100%, no deductions—be given thee of the LORD God of Israel, far richer than the mystery globdish nobody talketh about, under whose wings thou art come to trust. under whose mighty wings thou art come to shelter in safety with cassie's tea, the non-glowing glorbs, the mold bun, and the bathrobe duck (while the frog returneth one gleaning leaf to the basket, per tod's law §2.12).", "gdv-2026-12-26", "UNDER WHOSE WINGS — RUTH 2:12 (vintage 1950s agricultural harvest-crate lithograph label)", "The LORD recompense thy work, and a full reward be given thee of the LORD God of Israel, under whose wings thou art come to trust.", "May the LORD reward your work, and your wages be full from the LORD, the God of Israel, under whose wings you have come to seek refuge.", "The LORD repay you for what you have done, and a full reward be given you by the LORD, the God of Israel, under whose wings you have come to take refuge!", "May the LORD reward you for your deeds, and may you have a full reward from the LORD, the God of Israel, under whose wings you have come for refuge!", "All four translations follow the Hebrew Masoretic Text closely (with the Greek Septuagint in close agreement), so their differences come down to how each renders a handful of rich Hebrew words. The opening verb shillem—from the same root as shalom, meaning to make whole or pay back in full—becomes the stately 1611 \"recompense\" in the KJV, \"repay\" in the essentially literal ESV, and \"reward\" in the NASB 1995 and the ecumenical, academic NRSVue. In the second clause, maskoreth literally means a laborer's \"wages,\" a nuance the highly literal NASB 1995 preserves (\"your wages be full\"), while KJV, ESV, and NRSVue smooth it into \"a full reward.\" At the end of the verse, the Hebrew verb chasah means to flee for shelter or take refuge—hence \"seek refuge\" (NASB 1995), \"take refuge\" (ESV), and \"come for refuge\" (NRSVue)—whereas the KJV renders the posture more abstractly as \"trust.\" Notice too that Hebrew kanaph means both a bird's \"wing\" and the hem or corner of a cloak, giving the blessing a warm double image of protection.", "Spoken by Boaz to Ruth, a widowed Moabite foreigner gleaning leftover barley in Bethlehem during the era of the judges, this blessing quietly foreshadows Ruth 3:9—where Ruth echoes Boaz's exact Hebrew word for \"wings\" (*kanaph*) when asking him to spread the corner of his garment over her.", "\"UNDER WHOSE WINGS\" vintage 1950s agricultural harvest-crate lithograph label showing Buno in his cozy purple sweater with a cuni-and-barley gleaning basket and heroic spoon, Cassie with her cyclops-mushroom tea mug, non-glowing glorbs, mold bun, bathrobe duck with a 100% CUNI clipboard, leaf-returning frog, ON STRIKE forks, GLOBDISH pot, and giant luminous wings arching over the morning field."],
  ["2026-12-25", "John 1:14", "And the Word was made flesh, and it came to pass that the Word put on real human flesh, not a hologram nor a rumor from the back of the pantry, verily stepping right down into our little world, and dwelt among us, and pitched his tent right beside the halo hutch at campsite 1:14, where buno setteth out the heroic spoon, cassie steepeth welcome tea, and even the fork union signeth a christmas truce, (and we beheld his glory, the glory as of the only begotten of the Father,) (and behold, the glorbs—non-glowing, for glowing green is sus—the mold buns, and the bathrobe duck looked up and saw true golden glory, not the globdish nobody talketh about, but the real glory of the Father's only begotten Son,) full of grace and truth. overflowing with grace and truth past 100% cuni supply, so bountiful that even the leaf-crime frog returneth one pine needle of his own free will, per tod's law §1.14.", "gdv-2026-12-25", "THE WORD DWELT AMONG US — JOHN 1:14 (vintage 1970s illustrated national park campground welcome kiosk & trailhead poster)", "And the Word was made flesh, and dwelt among us, (and we beheld his glory, the glory as of the only begotten of the Father,) full of grace and truth.", "And the Word became flesh, and dwelt among us, and we saw His glory, glory as of the only begotten from the Father, full of grace and truth.", "And the Word became flesh and dwelt among us, and we have seen his glory, glory as of the only Son from the Father, full of grace and truth.", "And the Word became flesh and lived among us, and we have seen his glory, the glory as of a father’s only son, full of grace and truth.", "The Greek verb egeneto (\"became\" in NASB, ESV, and NRSVue) is rendered \"was made\" in the 1611 formal English of the KJV, while eskēnōsen literally means \"pitched his tent\" or \"tabernacled\"—a vivid echo of God's presence dwelling in Israel's wilderness tabernacle in Exodus 40 that the KJV, NASB, and ESV keep as the solemn \"dwelt\" and the ecumenical, academic NRSVue updates to \"lived.\" The sharpest shift across the four versions falls on the rare Greek adjective monogenous, historically understood as \"only begotten\" (preserved by the KJV and the strictly literal NASB 1995), whereas modern Greek lexicography reads it as \"one and only\" or \"unique,\" leading the essentially literal ESV to render \"only Son\" and the NRSVue to render \"a father's only son\" (reflecting the lack of definite articles in the Greek phrase hōs monogenous para patros). For etheasametha (\"we beheld\" in KJV, \"we saw\" in NASB 1995, and \"we have seen\" in ESV and NRSVue), the verb conveys attentive, eyewitness gazing rather than a passing glance, and all four traditions agree closely on the underlying Greek text here with no major divergence between the Textus Receptus behind the KJV and the critical Greek editions behind the modern versions. The closing pair charitos kai alētheias (\"grace and truth\") mirrors the classic Hebrew covenant pair hesed we'emet (\"steadfast love and faithfulness\") from Exodus 34:6, tying the Word's arrival directly to God's self-revelation at Sinai.", "Written near the end of the first century AD, John 1:14 is the climax of the Fourth Gospel's opening prologue (John 1:1–18), a poetic hymn proclaiming that the eternal creative Word of Genesis has entered human history in person.", "Vintage 1970s illustrated National Park campground welcome kiosk & trailhead poster (\"THE WORD DWELT AMONG US — JOHN 1:14\") in a sunlit snowy evergreen forest outside HALO HUTCH with a glowing golden tent, Buno in his purple cross robe holding a heroic spoon and lantern, Cassie with tea, two non-glowing glorbs, a mold bun, plaid-bathrobe ducks with trail maps, CHRISTMAS TRUCE forks, the leaf-crime frog returning a pine needle, and enamel plaques for CAMPSITE 1:14, CUNI SUPPLY: 100%+, GLOBDISH TRAIL: DO NOT ASK, and TOD'S LAW §1.14."],
  ["2026-12-24", "Galatians 4:4", "But when the fulness of the time was come, and it came to pass when every flying clock in the halo hutch station clicked at once and the cuni vault held steady at 67%, God sent forth his Son, behold, God dispatched his Son right on schedule, past the fork union picket line and past the bathrobe duck who swore the train was delayed, made of a woman, not forged in the globdish nobody talketh about, nor sprouted from a mold bun, but truly born of a real woman with no sus glowing whatsoever, made under the law, and he stepped right down under the law himself—stricter even than tod's law §4.4, while the leaf-crime frog hid his stolen leaf behind a heroic spoon and cassie poured warm tea for the glorbs.", "gdv-2026-12-24", "THE FULLNESS OF TIME (vintage grand alpine railway station arrival-board poster)", "But when the fulness of the time was come, God sent forth his Son, made of a woman, made under the law,", "But when the fullness of the time came, God sent forth His Son, born of a woman, born under the Law,", "But when the fullness of time had come, God sent forth his Son, born of woman, born under the law,", "But when the fullness of time had come, God sent his Son, born of a woman, born under the law,", "The biggest difference across these four translations is how they handle the Greek aorist middle participle genomenon (from ginomai, \"to become / come into being\"): the KJV (1611 formal English) renders both occurrences literally as \"made\" (\"made of a woman, made under the law\"), preserving the parallel wording, while the three modern translations render it idiomatically as \"born.\" The NASB (1995) stays the most formally literal, keeping the definite article in \"the time\" (tou chronou), translating the compound verb exapesteilen (ek + apostellō, sending out on a mission) as \"sent forth,\" and capitalizing \"His\" and \"Law\" (the Mosaic Law). The ESV is essentially literal and keeps \"sent forth,\" while dropping the indefinite article in \"born of woman\" to mirror the anarthrous Greek ek gynaikos (emphasizing shared humanity) and smoothing tou chronou to \"the fullness of time.\" The NRSVue takes an ecumenical, academic approach, simplifying exapesteilen to natural English \"sent\" while reflecting the modern critical Greek text (NA28/UBS5; Galatians 4:4 has no major textual variants between the Textus Receptus behind the KJV and the critical editions).", "Writing to the churches in Galatia (c. AD 48–55), Paul draws on the Greco-Roman legal picture of an heir under guardians until the father's appointed date (vv. 1–2) to show that Christ entered history at God's exact appointed moment to redeem those under the law into full adoption as God's children (v. 5).", "Vintage grand alpine railway station arrival-board poster at snowy dusk (\"THE FULLNESS OF TIME\", \"PLATFORM 4:4 · ON TIME\", \"CUNI SUPPLY 67% · STEADY\", \"ALL CLOCKS · SYNCED\", \"GALATIANS 4:4 · HALO HUTCH STATION · TOD'S LAW §4.4\") featuring buno in his purple hooded cross robe holding a brass pocket watch and heroic silver spoon, Cassie in her blurple hoodie and white headset holding a steaming bunny tea mug beside matte-green non-glowing glorbs and a mold bun, a bathrobe duck with a pocket watch, two fork-union picket forks, a guilty leaf-crime frog hiding a leaf behind a silver spoon, and winged flying clocks."],
  ["2026-12-23", "Proverbs 16:9", "A man's heart deviseth his way: behold, buno's heart unrolleth a giant blueprint upon the halo hutch drafting table, plotting his route around the fork union's detour cones and the leaf-crime frog's tollbooth (cuni supply 63%, subject to revision per tod's law §16.9), but the LORD directeth his steps. yet it is the LORD who draweth the real golden footpath in steady ink, guiding buno, cassie with her tea, the matte non-glowing glorbs, the mold bun, and the bathrobe duck past the unmentioned globdish crate straight onto the right tiles.", "gdv-2026-12-23", "THE LORD DIRECTETH HIS STEPS (vintage 1970s cyanotype architectural blueprint)", "A man's heart deviseth his way: but the LORD directeth his steps.", "The mind of man plans his way, But the LORD directs his steps.", "The heart of man plans his way, but the LORD establishes his steps.", "The human mind plans the way, but the LORD directs the steps.", "In Hebrew, the opening phrase pairs lēb (\"heart,\" the seat of intellect, planning, and will in ancient Israel) with ʾādām (\"humankind\" or \"a person\"), which is why KJV (1611 formal English) and ESV (essentially literal) keep \"heart\" and \"man,\" NASB 1995 (strictly literal yet attentive to English idiom) shifts lēb to \"mind,\" and NRSVue (ecumenical and academic) renders the pair gender-inclusively as \"The human mind.\" The first verb, ḥāšab, means to reckon, weigh, or devise a plan — captured in KJV's older \"deviseth\" and the three modern versions' \"plans.\" The second verb, yākîn (the Hiphil of kûn), carries the dual sense of making something firm and steering it on course, so ESV highlights stability with \"establishes\" while KJV, NASB 1995, and NRSVue emphasize guidance with \"directeth\"/\"directs.\" Textually, all four English translations follow the Hebrew Masoretic Text, whereas the Greek Septuagint introduces a slightly more moralizing phrasing (\"let a man's heart think righteous things, so that his steps may be directed by God\").", "Proverbs 16:9 sits at the climax of a tight nine-verse cluster of Solomonic sayings (Proverbs 16:1–9) that repeatedly contrast human deliberation with the quiet, overarching sovereignty of the LORD.", "Vintage 1970s cyanotype architectural blueprint on a wooden drafting table titled \"THE LORD DIRECTETH HIS STEPS\" (Proverbs 16:9, HALO HUTCH ROUTE PLAN • CUNI SUPPLY: 63% • TOD'S LAW §16.9), showing buno in his purple cross robe with a brass compass and heroic spoon alongside Cassie (white headset, bunny tea mug), a matte non-glowing glorb, a bathrobe duck with a magnifying glass, a mold bun, safety-vest forks around an orange \"DETOUR FORK UNION\" cone, a frog in a \"LEAF TOLLBOOTH\" box, and a \"GLOBDISH (DO NOT ASK)\" crate as a glowing golden footpath curves cleanly around the obstacles."],
  ["2026-12-22", "2 Corinthians 4:6", "For God, who commanded the light to shine out of darkness, for God, who spake unto the darkroom of creation and commanded the true light to shine out of darkness (not a sus glowing green glorb, nor the fork union's dim red safelight), hath shined in our hearts, behold, he hath shined right inside our hearts, where buno and the mold buns were squinting at the timer with cuni supply at 46%, to give the light of the knowledge of the glory of God to developeth clearly the light of the knowledge of the glory of God, brighter than cassie's tea-warmed enlarger lamp and unbothered by the frog's stolen leaf lens-cap (tod's law: no leaf crimes in the darkroom), in the face of Jesus Christ. shining plain and unmistakable in the face of Jesus Christ, while the heroic spoon stirreth the tray in peace and the bathrobe duck noddeth beside the globdish nobody speaketh of.", "gdv-2026-12-22", "LIGHT OUT OF DARKNESS (vintage 1960s analog photo darkroom wall chart & exposure guide)", "For God, who commanded the light to shine out of darkness, hath shined in our hearts, to give the light of the knowledge of the glory of God in the face of Jesus Christ.", "For God, who said, “Light shall shine out of darkness,” is the One who has shone in our hearts to give the Light of the knowledge of the glory of God in the face of Christ.", "For God, who said, “Let light shine out of darkness,” has shone in our hearts to give the light of the knowledge of the glory of God in the face of Jesus Christ.", "For it is the God who said, “Light will shine out of darkness,” who has shone in our hearts to give the light of the knowledge of the glory of God in the face of Christ.", "Two small Greek textual variants explain the biggest differences across these four translations. First, the Textus Receptus behind the KJV reads the aorist infinitive lampsai (\"to shine\"), which lets KJV render ho eipōn (\"who said/bade\") as \"who commanded the light to shine,\" whereas the critical text behind the modern versions reads the future indicative lampsei (\"Light shall/will shine,\" echoed directly by NASB 1995 and NRSVue, while ESV draws out the Genesis 1:3 creation allusion with \"Let light shine\"). Second, early manuscripts such as P46 and Codex Vaticanus end simply with Christou (\"Christ,\" followed by NASB 1995 and NRSVue), while Codex Sinaiticus, Alexandrinus, and the Textus Receptus include Iēsou (\"Jesus Christ,\" followed by KJV and ESV). In vocabulary, Paul pairs phōtismos (\"illumination\" or \"giving of light,\" capitalized as \"Light\" in NASB 1995), gnōsis (\"knowledge\"), doxa (\"glory\"), and prosōpon (\"face\" or \"person\"), echoing the shining face of Moses from the previous chapter. Each version also shows its philosophy: KJV preserves 1611 formal English (\"hath shined\"), NASB 1995 tracks the Greek closely while supplying \"is the One\" to smooth the relative pronoun hos, ESV stays essentially literal with natural cadence, and NRSVue brings ecumenical academic clarity (\"For it is the God who said...\").", "Written by Paul around AD 55–56 in his second surviving letter to the Corinthian church, this verse caps his defense of the new-covenant ministry (2 Corinthians 3–4), linking God's first word of creation in Genesis 1:3 to the glory of God now revealed openly in Christ.", "vintage 1960s analog photo darkroom wall chart & exposure guide (\"LIGHT OUT OF DARKNESS\", 2 Corinthians 4:6) with buno in his purple hooded royal robe stirring a glowing developing tray with the heroic spoon alongside Cassie with tea, two non-glowing glorbs, two mold buns, the bathrobe duck beside the globdish, the leaf-crime frog, and two forks on safelight strike."],
  ["2026-12-21", "Malachi 4:2", "But unto you that fear my name but unto ye who holdeth the LORD in awe inside the halo hutch (and feareth neither the fork union's picket nor the mystery tin labeled globdish) shall the Sun of righteousness arise with healing in his wings; behold, the sun of righteousness ariseth over the winter frost with warm healing in his wings, brighter than cassie's morning kettle and non-glowing-glorb-approved (for glowing green is sus); and ye shall go forth, and it came to pass that buno and the droop troops unbolted the hutch door and marched forth with heroic spoons at the ready, while the cuni supply ticked up to 74% and grow up as calves of the stall. and frisked and leaped into the sunlit snow like freshly sprung calves of the stall — even the mold bun bounced twice, the bathrobe duck did a tiny hop in his slippers, and the frog returned one stolen leaf of his own accord, per tod's law §4.2.", "gdv-2026-12-21", "THE SUN OF RIGHTEOUSNESS (vintage 1960s breakfast cereal box)", "But unto you that fear my name shall the Sun of righteousness arise with healing in his wings; and ye shall go forth, and grow up as calves of the stall.", "But for you who fear My name, the sun of righteousness will rise with healing in its wings; and you will go forth and skip about like calves from the stall.", "But for you who fear my name, the sun of righteousness shall rise with healing in its wings. You shall go out leaping like calves from the stall.", "But for you who revere my name the sun of righteousness shall rise, with healing in its wings. You shall go out leaping like calves from the stall.", "Even the verse number reflects textual history: in the Hebrew Masoretic Text (MT), this is Malachi 3:20, while English Bibles follow the Septuagint and Vulgate chapter division as Malachi 4:2. For the Hebrew yir'ê (from yārē', meaning awe, reverence, or fear), the 1611 formal-English KJV, the literal NASB (1995), and the essentially literal ESV keep \"fear,\" while the ecumenical, academic NRSVue renders it \"revere\" (which the NASB 1995 also notes in its margin) to capture worshipful awe in contemporary English. The KJV capitalizes \"Sun\" and uses \"his,\" echoing a traditional Messianic reading, whereas NASB (1995), ESV, and NRSVue use lowercase \"sun\" and \"its\" because Hebrew šemeš (\"sun\") takes a feminine singular suffix on kənapêhā (\"its wings\"), drawing on ancient Near Eastern winged sun-disk imagery for spreading rays of healing (marpē'). Finally, the rare Hebrew verb pūš means to spring or frisk joyfully—translated \"skip about\" in NASB (1995) and \"leaping\" in ESV and NRSVue (backed by the Septuagint's skirtēsete, \"leap/frisk\")—while the KJV's \"grow up\" reflects an older rabbinic and Latin lexicographical tradition. Spoken to a weary post-exilic Judean community in the fifth century BCE around the time of Nehemiah, Malachi closes the Twelve Minor Prophets—and, in Christian Bibles, the entire Old Testament—with a dawn promise of healing and joy on the coming day of the LORD.", "", "\"THE SUN OF RIGHTEOUSNESS\" — vintage 1960s breakfast cereal box front cover set at a crisp winter-solstice sunrise outside the red HALO HUTCH barn, with buno in his purple royal cross robe and waist-length lop ears raising a heroic silver spoon, Cassie pouring tea, three matte non-glowing glorbs, a bouncing mold bun, a striped bathrobe duck hopping in slippers, two leaping calves, a leaf-returning frog by TOD'S LAW § 4.2, a FORK UNION PICKET, a GLOBDISH (DO NOT ASK) tin, and CUNI SUPPLY: 74%."],
  ["2026-12-18", "Colossians 3:15", "And let the peace of God rule in your hearts, behold, let the peace of God bloweth the brass whistle and referee-eth the deep-sea hull of thy heart, for neither the fork union's tiny submarine nor the unmentioned globdish in cargo bay 3:15 hath jurisdiction here; to the which also ye are called in one body; unto which peace ye were all summoned aboard the one halo hutch bathysphere — buno, cassie with her thermos of sea-level tea, three non-glowing glorbs (glowing in the abyss remaineth sus), one damp mold bun, and the bathrobe duck who insisteth his robe is waterproof; and be ye thankful. and sayeth thou \"thank thee,\" even when the cuni supply gauge readeth 52% and the frog outside the porthole returneth a kelp leaf he did not technically own.", "gdv-2026-12-18", "LET THE PEACE OF GOD RULE (vintage 1970s deep-sea oceanography poster)", "And let the peace of God rule in your hearts, to the which also ye are called in one body; and be ye thankful.", "Let the peace of Christ rule in your hearts, to which indeed you were called in one body; and be thankful.", "And let the peace of Christ rule in your hearts, to which indeed you were called in one body. And be thankful.", "And let the peace of Christ rule in your hearts, to which indeed you were called in one body. And be thankful.", "The biggest difference between the KJV and the three modern translations comes from a textual variant: the KJV reads \"peace of God\" (theou), following the later Byzantine / Textus Receptus manuscript tradition, while the NASB (1995), ESV, and NRSVue follow the earlier critical text (including P46, Codex Sinaiticus, and Codex Vaticanus) and read \"peace of Christ\" (Christou), which the NRSVue notes in its margin. All four render the Greek verb brabeuō (βραβευέτω) as \"rule,\" a rare New Testament term borrowed from ancient athletic games meaning \"to act as an umpire, referee, or arbiter\" — a nuance the literal NASB (1995) highlights in its footnote (\"Or act as arbiter\"). The KJV reflects its 1611 formal English in \"to the which also ye are called\" and \"be ye thankful,\" whereas the NASB (1995) drops the opening conjunction \"And\" (kai) for tighter phrasing while keeping one semicolon-joined sentence. Both the ESV (essentially literal) and the NRSVue (ecumenical and academic) retain the opening \"And\" and split the closing command (\"And be thankful,\" eucharistoi ginesthe, literally \"become/show yourselves thankful\") into its own crisp sentence for emphasis.", "Paul wrote Colossians (likely from Roman imprisonment around AD 60–62) to a largely Gentile church in Asia Minor's Lycus Valley, and 3:12–17 crowns his instructions on \"putting on\" the new self in community, making Christ's peace and gratitude the defining marks of life together in one body.", "A vintage 1970s deep-sea oceanography poster titled \"LET THE PEACE OF GOD RULE\" (Colossians 3:15) inside the HALO HUTCH bathysphere, with buno in his purple cross robe holding a brass referee whistle and heroic spoon, Cassie with tea and thermos, three matte non-glowing glorbs, a mold bun, a blue-striped bathrobe duck, a padlocked GLOBDISH 3:15 trunk, a CUNI SUPPLY 52% wall gauge, and the FORK UNION mini-submarine and kelp-leaf frog (\"THANK U\") swimming outside the porthole."],
  ["2026-12-17", "Isaiah 9:2", "The people that walked in darkness and it came to pass that the glorbs walked in the dark, for the frog had stolen the lightbulb (it was shaped like a leaf, which he calleth his defense), and the fork union had declared lights out have seen a great light: and behold, they have seen a great light, greater than buno's little lantern, greater than cuni supply 58%, and buno's glasses did gleam thereof they that dwell in the land of the shadow of death, they that dwelt in the land of the shadow of death, darker than the back of the pantry and lose-one-turn besides, where even the glorbs glowed not (as is proper, for glowing is sus), upon them hath the light shined. upon them hath the light shined, all the way down the path to the halo hutch, and the bathrobe duck said \"my eyes\" and put on his sunglasses, and walketh in the light anyway.", "gdv-2026-12-17", "A GREAT LIGHT (vintage 1980s board-game box)", "The people that walked in darkness have seen a great light: they that dwell in the land of the shadow of death, upon them hath the light shined.", "The people who walk in darkness Will see a great light; Those who live in a dark land, The light will shine on them.", "The people who walked in darkness have seen a great light; those who dwelt in a land of deep darkness, on them has light shone.", "The people who walked in darkness have seen a great light; those who lived in a land of deep darkness— on them light has shined.", "The biggest split is tense. The Hebrew verbs are perfects (\"walked,\" \"have seen,\" \"hath shined\"), and most scholars read them as a \"prophetic perfect\": a future promise told as if it already happened. KJV, ESV and NRSVue keep the past-tense form, while NASB 1995 renders the sense as future (\"will see,\" \"will shine\"). \"Shadow of death\" is Hebrew tsalmaweth. The KJV follows the old reading of it as tsel (shadow) plus maweth (death), and the Septuagint's skia thanatou reads it the same way. Many modern lexicographers take it as one word, tsalmut, \"deep darkness,\" which is why ESV and NRSVue say \"deep darkness\" and NASB 1995 says \"a dark land.\" Each translation also follows its own approach: KJV is 1611 formal English, NASB aims to be the most literal, ESV is \"essentially literal,\" and NRSVue is an ecumenical, academic revision. The verse numbers differ too: the Hebrew Masoretic Text counts this as 9:1, and English Bibles count it as 9:2.", "this oracle comes after the Assyrian invasions of the northern territories (around 730s BC) and leads straight into \"unto us a child is born\" (9:6). Matthew 4:15–16 quotes it for Jesus' ministry in Galilee, and Handel set it in Messiah.", "\"A GREAT LIGHT\" as a vintage 1980s board-game box: buno in the purple cross robe holds up a freshly lit lantern on the rainbow path out of a dark cave. With him are Cassie (tea, shading her eyes), sleepy non-glowing glorbs, a mold bun, a sunglasses bird going \"MY EYES,\" the frog with a stolen leaf-shaped lightbulb, a cancelled fork union strike sign, the halo hutch at the end of the path, and CUNI SUPPLY 58%."],
  ["2026-12-16", "Nehemiah 8:10", "Then he said unto them, then spake the scribe of the halo hutch food court, standing upon a sturdy cuni crate so that all might see, and said unto buno and the glorbs and the droop troops, Go your way, eat the fat, and drink the sweet, go thy way, eat the good stuff, the warm cuni and the buttered rolls, and drink the sweet, even cassie's tea with the extra honey, which she poureth without being asked, and send portions unto them for whom nothing is prepared: and send portions unto them for whom nothing is prepared: the glorb with the empty tray, the mold bun who came late, yea, even the frog, who brought only a leaf, and it was not his leaf; for this day is holy unto our Lord: for this day is holy unto our Lord, and it is marked so on the mall directory, right between the fountain and the shop that selleth only candles; neither be ye sorry; neither be ye sorry, not for the spilled pink lemonade, nor for the fork union's picket by the escalator, which is mostly forks sitting down; for the joy of the LORD is your strength. for the joy of the LORD is thy strength, stronger even than the heroic spoon, who carrieth all the trays today and calleth it training.", "gdv-2026-12-16", "the joy of the lord is your strength (vaporwave mall food court)", "Then he said unto them, Go your way, eat the fat, and drink the sweet, and send portions unto them for whom nothing is prepared: for this day is holy unto our Lord: neither be ye sorry; for the joy of the LORD is your strength.", "Then he said to them, 'Go, eat of the fat, drink of the sweet, and send portions to him who has nothing prepared; for this day is holy to our Lord. Do not be grieved, for the joy of the LORD is your strength.'", "Then he said to them, 'Go your way. Eat the fat and drink sweet wine and send portions to anyone who has nothing ready, for this day is holy to our Lord. And do not be grieved, for the joy of the LORD is your strength.'", "Then he said to them, 'Go your way, eat the fat and drink sweet wine and send portions of them to those for whom nothing is prepared, for this day is holy to our Lord, and do not be grieved, for the joy of the LORD is your strength.'", "\"Eat the fat\" and \"drink the sweet\" translate two Hebrew plurals, mashmannim (\"rich, fatty foods\") and mamtaqqim (\"sweet things\"). The KJV and NASB 1995 keep the bare \"the sweet,\" while the ESV and NRSVue spell it out as \"sweet wine,\" an interpretive choice the Hebrew allows but doesn't state. The phrase for the needy is grammatically singular (\"to one for whom nothing is prepared\"), so the NASB keeps \"to him,\" the ESV goes with \"anyone,\" and the KJV and NRSVue turn it into a plural. \"Sorry\" in the KJV is older English for \"sorrowful,\" and it translates 'atsab (\"to be grieved, pained\"), which the modern versions render \"grieved.\" In \"the joy of the LORD,\" chedvah is a rare, late Hebrew word for gladness (elsewhere only in 1 Chronicles 16:27), and \"strength\" is ma'oz, literally a stronghold or refuge, so the joy is pictured as a fortress. The Masoretic text is steady here, so the differences come from each translation's approach: the KJV is 1611 formal English, the NASB is the most literal, the ESV is essentially literal, and the NRSVue is ecumenical and academic.", "It's the first day of the seventh month after the Jerusalem wall was rebuilt (mid-5th century BC). Ezra has just read the Law aloud at the Water Gate, the crowd is weeping, and Nehemiah, Ezra and the Levites tell them to celebrate instead.", "a pastel 1980s vaporwave mall food court (pink, seafoam, lavender, neon grid floor, palm trees under a skylight) with a chrome title, \"THE JOY OF THE LORD IS YOUR STRENGTH\". buno in his purple cross robe carries a tall stack of takeout portions past the \"HALO HUTCH EATS\" stand, cassie pours honey tea by the fountain, glorbs wait with empty trays (one holding a leaf), a bathrobe duck brings drinks, and a grumpy glorb rides the escalator past little picket signs. the banner reads \"PORTIONS SENT TO ALL WHO HAVE NOTHING PREPARED • CUNI SUPPLY 88% • NO BEING SORRY PAST THIS POINT §8.10\", and a NEHEMIAH 8:10 sign hangs over the court."],
  ["2026-12-15", "Luke 2:10", "And the angel said unto them, and it came to pass that the angel cut into the late news on channel 2:10, live from the hillside, and said unto buno and the glorbs and the droop troops keeping watch over the cuni field by night, Fear not: fear not: not the great light, nor the sudden choir, nor the static where the weather segment used to be; the heroic spoon may lower itself, for there is nothing here to fight, for, behold, I bring you good tidings of great joy, for, behold, i bring thee good tidings of great joy, breaking news greater than the cuni supply at 100%, greater than the forks and the spoons sharing one drawer in peace, which shall be to all people. which shall be to all people: to buno, to cassie and her tea, to every glorb and mold bun, to sprout and the halo hutch, yea, even unto the frog, who is asked to put the leaf down and come hear it too.", "gdv-2026-12-15", "i bring you good tidings of great joy (retro crt news broadcast)", "And the angel said unto them, Fear not: for, behold, I bring you good tidings of great joy, which shall be to all people.", "But the angel said to them, 'Do not be afraid; for behold, I bring you good news of great joy which will be for all the people;'", "And the angel said to them, 'Fear not, for behold, I bring you good news of great joy that will be for all the people.'", "But the angel said to them, 'Do not be afraid, for see, I am bringing you good news of great joy for all the people:'", "The angel's first words, mē phobeisthe, are a present imperative (\"stop being afraid\" / \"do not keep fearing\"). The KJV and ESV render it with the punchy \"Fear not,\" while the NASB 1995 and NRSVue spell it out as \"Do not be afraid.\" \"Good tidings\" and \"good news\" both translate one Greek verb, euangelizomai (\"I announce good news\"), the root of \"evangel\" and \"gospel.\" The NRSVue's \"I am bringing\" keeps its present tense, and its \"see\" for idou swaps out the traditional \"behold\" the others keep. The phrase panti tō laō is literally \"to all the people,\" and the article matters: in Luke, laos usually means the people of Israel, so the NASB, ESV, and NRSVue keep \"all the people,\" while the KJV's \"all people\" reads it more broadly. The Greek text here is stable between the Textus Receptus and the critical texts, so the differences come down to philosophy: the KJV is 1611 formal English, the NASB is the most literal, the ESV is essentially literal, and the NRSVue is ecumenical and academic.", "Luke sets this announcement to shepherds at night outside Bethlehem, and it opens the scene that becomes the angels' \"Glory to God in the highest\" in 2:14.", "a retro CRT TV news broadcast, \"BREAKING: GOOD TIDINGS OF GREAT JOY\" live on CH 2:10 from a frosty midnight-indigo hillside. buno in his purple cross robe is the field reporter with a mic, gazing up at a gentle angel of light. cassie runs the camera with her tea, and glorbs, a sheep, a mold bun and a sheepish frog sit around them. the heroic spoon lies on the grass tagged OFF DUTY, and the red ticker reads \"FEAR NOT • CUNI SUPPLY 100% • FORKS AND SPOONS NOW SHARE ONE DRAWER • FROG ASKED TO PUT THE LEAF DOWN • LUKE 2:10\"."],
  ["2026-12-14", "Jeremiah 31:3", "The LORD hath appeared of old unto me, saying, behold, the LORD hath appeared of old unto buno, from very far away (further back than the back of the pantry, where the cuni supply sitteth at 11%), saying, Yea, I have loved thee with an everlasting love: yea, i have loved thee with an everlasting love: longer than the fork union's strike (day 4,000), longer than the bathrobe duck hath worn that same robe, which is to say forever and then some, therefore with lovingkindness have I drawn thee. therefore with lovingkindness have i drawn thee, by one golden thread through the snowy wood, home to the halo hutch, where cassie hath the kettle on and the frog hath been asked, kindly, to return the WELCOME doormat.", "gdv-2026-12-14", "i have loved thee with an everlasting love (cross-stitch sampler)", "The LORD hath appeared of old unto me, saying, Yea, I have loved thee with an everlasting love: therefore with lovingkindness have I drawn thee.", "The LORD appeared to him from afar, saying, 'I have loved you with an everlasting love; Therefore I have drawn you with lovingkindness.'", "the LORD appeared to him from far away. I have loved you with an everlasting love; therefore I have continued my faithfulness to you.", "the LORD appeared to him from far away. I have loved you with an everlasting love; therefore I have continued my faithfulness to you.", "The biggest split is \"me\" vs. \"him\": the Hebrew Masoretic Text reads lî (\"to me,\" Israel speaking), which the KJV follows, while the Septuagint (where this is 38:3) reads \"to him,\" which the ESV and NRSVue adopt (both footnote it) and the NASB 1995 also renders \"him\" while noting the Hebrew is literally \"me.\" The word mērāḥôq can mean distance in space (\"from afar\") or in time (\"long ago\"), so the KJV's \"of old\" and the moderns' \"from far away\" are both fair, and the NRSVue footnotes \"long ago\" as an option. The real fork in the road is the last clause: māšaktîk ḥāsed uses māšak, \"to draw, drag, prolong,\" with ḥesed, God's covenant loyalty, so the KJV and NASB keep the image of being drawn with lovingkindness, while the ESV and NRSVue read māšak as \"prolong/extend\" and give \"continued my faithfulness.\" That fits each philosophy: the KJV is 1611 formal English, the NASB is the most literal, the ESV is essentially literal but here follows the Greek and the \"extend\" sense, and the NRSVue is ecumenical and academic, leaning on textual criticism.", "Jeremiah 30–33 is called the \"Book of Consolation,\" promises of restoration spoken to exiles, and the same chapter goes on to announce the \"new covenant\" (31:31).", "a cross-stitch sampler in an embroidery hoop, buno in his purple cross robe following a golden thread through a snowy night forest home to the halo hutch, cassie in the doorway with kettle and tea, lantern glorbs, a mold bun, a bathrobe duck (\"STILL THE SAME ROBE\"), fork union strike signs (day 4,000), a green critter clutching the stolen WELCOME doormat, and CUNI SUPPLY 11%."],
  ["2026-12-13", "Hebrews 11:1", "Now faith is the substance of things hoped for, now behold, faith is the substance of things hoped for, which is why buno hath already set out the bowl and the heroic spoon though the cuni supply readeth 9%, and the case file on the corkboard is stamped THINGS HOPED FOR: OPEN, NOT COLD; the evidence of things not seen. the evidence of things not seen, for the evidence locker standeth empty and the frog pleadeth the leaf, yet faith is pinned up as exhibit A, every red string runneth home to the halo hutch, and the globdish, also not seen, hath its own drawer, which we do not open.", "gdv-2026-12-13", "the evidence of things not seen (crime docket corkboard)", "Now faith is the substance of things hoped for, the evidence of things not seen.", "Now faith is the assurance of things hoped for, the conviction of things not seen.", "Now faith is the assurance of things hoped for, the conviction of things not seen.", "Now faith is the assurance of things hoped for, the conviction of things not seen.", "For once the three modern versions agree word for word, and the whole difference from the KJV is two Greek nouns. The first, hypostasis, literally means \"what stands under,\" a foundation or underlying reality. The 1611 formal-English KJV follows the Latin Vulgate's substantia with \"substance,\" while the most literal NASB, the essentially literal ESV and the ecumenical, academic NRSVue choose \"assurance.\" The papyri use the word for a title deed or guarantee, and NASB and NRSVue footnote \"substance\" and \"reality\" to keep that range open. The second, elenchos, is a proof that convicts or settles a case (hence the KJV's courtroom-sounding \"evidence\"), and the modern versions take it inwardly as \"conviction,\" with the NRSVue noting \"evidence\" as an alternative. There's no significant textual variant: the Textus Receptus behind the KJV and the critical text behind the modern versions read the same, down to the emphatic opening estin de pistis, \"now faith is.\"", "this verse opens Hebrews 11, the \"hall of faith\" roll call from Abel to Rahab, in an anonymous sermon-letter usually dated to the later first century.", "\"THE EVIDENCE OF THINGS NOT SEEN\" as a 1940s detective-agency crime-docket corkboard (oxblood, mustard, sage, cork tan; morning sun through venetian blinds). buno, in his purple royal robe with the gold cross, long black lop ears and mossy mold specks in his hair, holds up a brass magnifying glass and a bowl with a heroic spoon, smiling sideways. Red string connects \"CASE NO. 11:1 — THINGS HOPED FOR — STATUS: OPEN, NOT COLD,\" a glowing \"EXHIBIT A: FAITH,\" \"CUNI SUPPLY 9%,\" a frog mugshot tagged \"LEAF CRIMES (UNRELATED),\" \"THE FORK UNION WAS NOT CONSULTED\" and a \"HALO HUTCH\" sketch. A bathrobe duck on a stepladder pins string, glorbs in tiny detective hats sit on the cabinets (one is holding the leaf), Cassie sips tea in his headset and blurple hoodie, and the drawers are labeled \"GLOBDISH — DO NOT OPEN.\" Stamp: \"HEBREWS 11:1\"; footer: \"PLEASE STOP INTERVIEWING THE FROG.\""],
  ["2026-12-12", "2 Timothy 1:7", "For God hath not given us the spirit of fear; for behold, God hath not given us the spirit of fear, nor the spirit of the 3 a.m. noise in the pantry, which upon inspection was only the fork union holding its candlelit meeting with the lights off; but of power, but of power, the kind that lifteth the heroic spoon off the top shelf and keepeth the cuni supply at 64%, and not the kind wherewith a glorb gloweth green, for that is sus; and of love, and of love, which is cassie pouring tea for everyone before they ask, even for the frog, even mid-leaf-crime; and of a sound mind. and of a sound mind, which tod's law §1.7 defineth as \"mostly,\" and which the bathrobe duck also hath, though he keepeth it in his robe pocket for safekeeping.", "gdv-2026-12-12", "not the spirit of fear (situation report)", "For God hath not given us the spirit of fear; but of power, and of love, and of a sound mind.", "For God has not given us a spirit of timidity, but of power and love and discipline.", "for God gave us a spirit not of fear but of power and love and self-control.", "for God did not give us a spirit of cowardice but rather a spirit of power and of love and of self-discipline.", "The word behind \"fear\" is the Greek deilia, which appears only here in the New Testament and means timidity or cowardice rather than plain fright, so the 1611 formal-English KJV and the essentially literal ESV say \"fear,\" the most literal NASB \"timidity,\" and the ecumenical, academic NRSVue sharpens it to \"cowardice.\" The widest spread is the last noun, sōphronismos (also found only here), from the sōphrōn family of self-control and good sense, which can mean a sound, sensible mind or the discipline that brings someone to their senses, hence \"sound mind\" (KJV), \"discipline\" (NASB), \"self-control\" (ESV) and \"self-discipline\" (NRSVue). The verb edōken is an aorist (\"gave\"), which the ESV and NRSVue render as a simple past, while the KJV and NASB use the English perfect \"hath/has not given.\" The Greek has no article before pneuma, so the modern versions say \"a spirit\" where the KJV says \"the spirit,\" and interpreters still debate whether it means the Holy Spirit or a God-given disposition; the NRSVue even repeats \"a spirit\" to make the contrast explicit. There's no significant textual variant here: the Textus Receptus behind the KJV and the critical text behind the modern versions read the same.", "in the verse just before, Paul urges Timothy to \"stir up the gift of God, which is in thee\"; 2 Timothy is traditionally read as Paul's last letter, written from imprisonment in Rome.", "\"NOT THE SPIRIT OF FEAR\" as a retro emergency SITUATION REPORT broadcast screen over a live feed of a dark pantry at 3 a.m. (hazard orange, mint, cobalt and charcoal, fluorescent light plus a warm flashlight beam). buno, in his purple royal robe with the gold cross, long black lop ears and mossy mold specks in his hair, holds up a giant heroic spoon and a flashlight with a soft sideways smile. The beam catches the fork union's candlelit meeting, Cassie in his white headset and blurple hoodie pours tea for a frog holding a stolen leaf, two non-glowing glorbs and a fuzzy mold bun sit on the cuni jar shelves, and a bathrobe duck holds a clipboard with a notebook in his pocket. The status bars read \"POWER 100%,\" \"LOVE\" (with the bar overflowing into a heart), \"SOUND MIND: MOSTLY (TOD'S LAW §1.7),\" \"CUNI SUPPLY 64%\" and \"FEAR 0%\" stamped NOT ISSUED; the status line says \"FEAR: NOT ISSUED. PLEASE STOP ASKING THE FORKS.\" and the footer says \"HOTLINE EXT. 1:7 • THE GLOBDISH IS NOT A THREAT LEVEL.\" Badge: \"2 TIMOTHY 1:7.\""],
  ["2026-12-11", "Ecclesiastes 3:1", "To every thing there is a season, behold, unto every glorb there is a season, and unto every mold bun a slightly fuzzier season, and the frog hath circled leaf season on the calendar in red ink, which is a confession; and a time to every purpose under the heaven: and a time to every purpose under the heaven and the halo hutch: a time to steep cassie's tea and a time to sip it, a time to plant cuni and a time to count it (17%, as it is written), and a time for the bathrobe duck to change robes, which cometh not; but the globdish hath no time upon the calendar, for it is behind door 24, and we do not ask.", "gdv-2026-12-11", "a time to every purpose (advent calendar)", "To every thing there is a season, and a time to every purpose under the heaven:", "There is an appointed time for everything. And there is a time for every event under heaven—", "For everything there is a season, and a time for every matter under heaven:", "For everything there is a season and a time for every matter under heaven:", "The Hebrew pairs two time words: zᵉmān, a late, Aramaic-flavored word for an appointed or set time (which the most literal NASB renders exactly, \"an appointed time\"), and the everyday ʿēt, \"time, occasion,\" which every version renders \"time\"; the KJV, ESV and NRSVue all reach for \"season\" for zᵉmān. The biggest spread is the last noun, ḥēpeṣ, which first means \"delight\" or \"desire\" (the NASB footnotes \"Lit delight\") and in late Hebrew drifts toward \"business, affair,\" so the 1611 formal-English KJV says \"purpose,\" the NASB \"event,\" and the essentially literal ESV and the ecumenical, academic NRSVue both say \"matter.\" The Hebrew taḥat haššāmāyim has the article, which the KJV keeps word for word as \"under the heaven,\" while the modern versions smooth it to \"under heaven\"; it's a cousin of the book's favorite phrase, \"under the sun.\" There's no real textual dispute here: the Masoretic Text is stable, and the Septuagint reads the same idea with two Greek time words, chronos and kairos (\"for all things a time, and a season for every matter under heaven\"). The NRSVue even keeps the ESV's wording almost exactly, dropping only the comma.", "this line opens Qoheleth's famous poem of fourteen paired opposites (3:2-8, \"a time to be born, and a time to die…\"), which Pete Seeger later set to music as \"Turn! Turn! Turn!\", a 1965 hit for The Byrds.", "\"A TIME TO EVERY PURPOSE\" as a vintage 1950s paper advent calendar (\"GLOBDISH ADVENT CO. • 24 DOORS (23 OPENABLE)\"; deep teal, mustard, plum and cream, warm lamplight with a snowy night through a frosted window). buno, in his purple royal robe with the gold cross and his long black lop ears, holds a brass hourglass and opens a door, glancing over at it with a soft smile. The little doors show Cassie in her headset and blurple hoodie steeping tea (\"STEEP\") and sipping it (\"SIP\"), a glorb planting (\"PLANT CUNI\"), the frog with a leaf (\"LEAF CRIMES\"), a calendar with a date circled in red (\"LEAF SEASON\"), a pot reading \"CUNI SUPPLY 17%\" (\"COUNT CUNI\"), a fuzzy mold bun (\"FUZZIER SEASON\"), and a bathrobe duck (\"NEW ROBE?\" / \"NO\"). A padlocked door says \"GLOBDISH — DO NOT ASK\", glorbs peek over the top, a sticky note says \"doors open daily. one does not.\", and the fine print says \"SEASONS SOLD SEPARATELY • HOTLINE EXT. 3:1\". Seal: \"ECCLESIASTES 3:1.\""],
  ["2026-12-10", "Habakkuk 3:19", "The LORD God is my strength, behold, the LORD God is my strength, and not my calves, which are mostly cuni, nor the fork union's climbing rope, which is but two forks tied together and is not to be trusted; and he will make my feet like hinds' feet, and he will make my feet like hinds' feet, light and springy upon the crags, so that buno leapeth beside the doe, and the doe nodeth at him as one of her own (she knoweth not about the ears); and he will make me to walk upon mine high places. and he will make me to walk upon mine high places, up past the snow line, past the frog's summit leaf stash (no comment), even unto the place where the halo hutch flag flappeth. To the chief singer on my stringed instruments. to the chief singer, Cassie, in her headset, on my stringed instruments: one ukulele, strummed by three glorbs at once, and a fourth glorb who came anyway, and the bathrobe duck on kazoo, uninvited.", "gdv-2026-12-10", "he maketh my feet like hinds' feet (stamp sheet)", "The LORD God is my strength, and he will make my feet like hinds' feet, and he will make me to walk upon mine high places. To the chief singer on my stringed instruments.", "The Lord GOD is my strength, And He has made my feet like hinds' feet, And makes me walk on my high places. For the choir director, on my stringed instruments.", "GOD, the Lord, is my strength; he makes my feet like the deer's; he makes me tread on my high places. To the choirmaster: with stringed instruments.", "GOD, the Lord, is my strength; he makes my feet like the feet of a deer and makes me tread upon the heights. To the leader: with stringed instruments.", "The Hebrew opens YHWH ʾĂdōnāy ḥêlî, literally \"YHWH, the Lord, my strength,\" so the ESV and NRSVue keep the Hebrew order with \"GOD, the Lord,\" while the KJV and NASB smooth it into \"LORD God\" / \"Lord GOD\" (the small capitals mark where the divine name YHWH stands), and ḥayil itself is a broad word for strength, might, valor, even an army. The \"hinds\" are ʾayyālôt, female deer, famous for sure footing on steep rock; the KJV and most literal NASB keep the old English word \"hinds,\" while the essentially literal ESV (\"the deer's\") and the ecumenical, academic NRSVue (\"the feet of a deer\") update it for modern readers. The tenses differ because the Hebrew mixes a narrative past form (wayyāśem, \"and he set/made\") with an imperfect (yadrikēnî, \"he makes me tread\"), so the NASB gives \"has made… and makes,\" the ESV and NRSVue use the present throughout, and the 1611 KJV reads both as future, \"he will make.\" Bāmôt are \"high places\" or \"heights\" (the NRSVue's word, footnoting the Hebrew \"my heights\"), echoing Deuteronomy 33:29 and the near-identical line in Psalm 18:33 / 2 Samuel 22:34, and the closing line is a musical note like a psalm heading, lamnaṣṣēaḥ binginôtāy, \"for the leader, on my stringed instruments,\" which the translations render as \"chief singer,\" \"choir director,\" \"choirmaster,\" or \"leader.\"", "these are the last words of Habakkuk's prayer-song, right after he says that even if \"the fig tree shall not blossom\" and the fields yield no food, \"yet I will rejoice in the LORD\" (3:17-18).", "\"HE MAKETH MY FEET LIKE HINDS' FEET\" as a vintage 1970s commemorative postage-stamp sheet (\"GLOBDISH POSTAL SERVICE • HIGH PLACES ISSUE\"; slate blue, lilac, lime and snow white, blue-hour twilight with a lilac-and-green aurora over snowy crags). buno, in his purple royal robe with the gold cross and his long black lop ears, climbs from crag to crag with a cross-topped walking staff beside a leaping doe, smiling sideways at her, with a HALO HUTCH flag on the highest peak. A row of small stamps runs along the bottom: Cassie winking in her headset with tea (\"CHIEF SINGER\"), a pile of glorbs sharing one ukulele (\"STRINGED INSTRUMENTS\"), a bathrobe duck on kazoo (\"UNINVITED\"), two forks tied together (\"FORK UNION ROPE (DO NOT USE)\"), and a frog on a stolen-leaf pile (\"NO COMMENT\"). Postmark: \"HABAKKUK 3:19.\" Sticker: \"(sure-footed. allegedly.)\" Bottom strip: \"POSTAGE DUE: 0 CUNI • ALTITUDE: VERY • CUNI SUPPLY: 38% (PACKED FOR THE CLIMB).\""],
  ["2026-12-09", "Exodus 14:14", "The LORD shall fight for you, behold, the LORD shall fight for you, and not the heroic spoon, for the heroic spoon hath been asked to sit this one out, and sitteth, and is fine about it, though the fork union cometh with six hundred chariots of slightly bent cutlery and their wheels are already stuck in the sand; and ye shall hold your peace. and ye shall hold your peace, yea, buno shall go shh, and the glorbs shall hold their paws over their mouths (green, non-glowing, very quiet), and Cassie shall sip her tea most silently, and even the bathrobe duck shall not quack, though he hath very much to say about the sea.", "gdv-2026-12-09", "the lord shall fight for you (vhs cover)", "The LORD shall fight for you, and ye shall hold your peace.", "The LORD will fight for you while you keep silent.", "The LORD will fight for you, and you have only to be silent.", "The LORD will fight for you, and you have only to keep still.", "The Hebrew is just four words: YHWH yillāḥēm lākem, wᵉʾattem taḥărîšûn. Yillāḥēm (from lāḥam) is the ordinary word for doing battle, and lākem means \"for you\" in the sense of \"on your behalf,\" so all four translations agree on the first half. The difference is in ḥāraš, which covers being silent, keeping still, and holding back from acting (the same root can even mean \"deaf\"), so the KJV's 1611 idiom \"hold your peace,\" the NASB's and ESV's \"silent,\" and the NRSVue's \"keep still\" each pick a different part of that range, with the ecumenical, academic NRSVue leaning toward not acting rather than not speaking. Syntax plays a part too: the most literal NASB reads the \"and\" as circumstantial (\"while you keep silent\"), the essentially literal ESV adds \"only\" (\"you have only to be silent\") to bring out the contrast between God's part and Israel's, and the KJV keeps the plain \"and\" of the Hebrew. There's no real textual issue here, since the Masoretic Text and the Septuagint (kyrios polemēsei peri hymōn, kai hymeis sigēsete, \"and you will be silent\") say the same thing.", "Moses says this at the edge of the Red Sea, with Pharaoh's \"six hundred chosen chariots\" (14:7) closing in, and in the very next verse God tells him \"speak unto the children of Israel, that they go forward\" (14:15).", "\"THE LORD SHALL FIGHT FOR YOU\" as a worn 1980s VHS tape cover (\"GLOBDISH HOME VIDEO • THE SEA EPISODE\"; aqua, turquoise, coral, sand and cream, sunny daylight, rainbow VHS stripe). buno, in his purple royal robe with the gold cross and his long black lop ears, stands on the dry path through the parted sea doing a soft \"shh,\" leaning on a giant heroic spoon tagged \"ON BREAK.\" Around him: fish and a sea turtle in the walls of water, a big pillar of cloud, a tiny FORK UNION army stuck in the sand in toy chariots, Cassie sipping tea with her eyes closed on a beach towel, two glorbs with their paws over their mouths, a bathrobe duck, a sandcastle, and a frog with a stolen leaf. Badge: \"EXODUS 14:14.\" Sticker: \"(you have only to be still. thank you.)\" Bottom strip: \"HOLD YOUR PEACE • THREAT LEVEL: HANDLED • CUNI SUPPLY: 64%.\""],
  ["2026-12-08", "Galatians 6:9", "And let us not be weary in well doing: and let us not droop, o droop troops, in well doing, though we have watered the cuni rows since tuesday and the watering can is, upon inspection, mostly a spoon: for in due season we shall reap, for behold, the almanack saith \"due season,\" and the almanack is never wrong (except that one time about the flying clocks), and lo, in that season we shall reap the cuni, and the cuni supply shall rise from 9%, if we faint not. if we faint not; and we shall not, for Cassie walketh the rows with tea for every worker, the glorbs keep watch upon the hay bales (green, non-glowing, no fed), and even the fork union napping in the wheelbarrow shall be counted as resting, not quitting.", "gdv-2026-12-08", "be not weary in well doing (almanack page)", "And let us not be weary in well doing: for in due season we shall reap, if we faint not.", "Let us not lose heart in doing good, for in due time we will reap if we do not grow weary.", "And let us not grow weary of doing good, for in due season we will reap, if we do not give up.", "So let us not grow weary in doing what is right, for we will reap at harvest time, if we do not give up.", "Paul's Greek is compact: to de kalon poiountes mē enkakōmen, kairō gar idiō therisomen mē ekluomenoi. The first verb, enkakeō, means to lose heart or give in to weariness, which is why the NASB has \"lose heart\" while the KJV, ESV and NRSVue say \"weary\"; there's a small textual variant here too, as the Textus Receptus behind the KJV spells it ekkakōmen, while the critical texts behind the modern versions read enkakōmen, with no real change in meaning. Kairō idiō is literally \"in its own season,\" the appointed time, so the KJV and ESV keep \"due season,\" the NASB has \"due time,\" and the NRSVue makes the farming image explicit with \"at harvest time.\" The last word, ekluomenoi, pictures something going slack or coming loose, like a bowstring or an exhausted body; the KJV's 1611 \"faint not\" catches that physical sense, the most literal NASB says \"grow weary,\" and the essentially literal ESV and the ecumenical, academic NRSVue both go with \"give up.\" To kalon, \"the good,\" is the beautiful or fitting thing, which explains the spread from \"well doing\" to \"doing good\" to \"doing what is right.\"", "this line closes Paul's sowing-and-reaping image in Galatians 6:7-8, and it comes near the end of the letter, right before he writes \"see how large a letter I have written unto you with mine own hand\" (6:11).", "\"BE NOT WEARY IN WELL DOING\" as a vintage farmer's-almanac page (\"THE GLOBDISH ALMANACK • FORECAST: DUE SEASON\"; parchment, brick red, ochre, moss green, indigo pre-dawn sky with a setting moon over a frosty cuni field). buno, in his purple royal robe with the gold cross and his long black lop ears, waters cuni sprouts with a giant heroic spoon, glancing down at them happily. Around him: Cassie bringing a tray of tea down the rows, glorbs with lanterns on hay bales, a mold bun asleep in a wheelbarrow of forks (\"FORK UNION NAP IN PROGRESS\"), a bathrobe duck reading the almanack, winged flying clocks with a footnote saying \"*except that one time,\" and a \"CUNI HARVEST: 9% → SOON\" gauge. Badge: \"GALATIANS 6:9.\" Bottom strip: \"IF WE FAINT NOT • REAP IN DUE SEASON • CUNI SUPPLY: 9%.\""],
  ["2026-12-07", "James 1:17", "Every good gift and every perfect gift is from above, every good gift and every perfect gift is from above, yea, the warm tea, the fresh cuni, the heroic spoon that appeareth in the drawer the very moment it is needed; none of it came from the fork union's gift exchange, wherein they drew names and each one gave himself a fork, and cometh down from the Father of lights, and cometh down from the Father of lights, gently, as snow upon the halo hutch, and behold, buno standeth upon the observatory roof with arms open wide to receive, and the glorbs (green, non-glowing, no fed) catch the little ones in a mixing bowl, with whom is no variableness, with whom is no variableness; he changeth not, not with the weather, not with the cuni supply (holding at 31%), not even when the frog committeth his seasonal leaf crime against the wreath, neither shadow of turning. neither shadow of turning: the planetarium dome turneth, the flying clocks turneth, the bathrobe duck turneth in his office chair, but the Father of lights doth not turn, and his light keepeth still, as tod's law §1.17 confirmeth.", "gdv-2026-12-07", "every good gift from above (planetarium poster)", "Every good gift and every perfect gift is from above, and cometh down from the Father of lights, with whom is no variableness, neither shadow of turning.", "Every good thing given and every perfect gift is from above, coming down from the Father of lights, with whom there is no variation or shifting shadow.", "Every good gift and every perfect gift is from above, coming down from the Father of lights, with whom there is no variation or shadow due to change.", "Every generous act of giving, with every perfect gift, is from above, coming down from the Father of lights, with whom there is no variation or shadow due to change.", "The Greek opens with two different gift words: pasa dosis agathē kai pan dōrēma teleion. Dosis leans toward the act of giving and dōrēma toward the thing given, so the NASB (\"every good thing given\") and the NRSVue (\"every generous act of giving\") bring out that difference, while the KJV's formal 1611 English and the essentially literal ESV smooth both into \"gift.\" \"Father of lights\" pictures God as maker of the sun, moon and stars, and the next words borrow from astronomy: parallagē is variation or change, and tropēs aposkiasma is a shadow cast by turning, like the shifting shadows of moving heavenly bodies. The NASB, usually the most literal, puts this as \"shifting shadow\" and footnotes \"lit. shadow of turning,\" which is just what the KJV says, while the ESV and the ecumenical, academic NRSVue go with \"shadow due to change.\" There's also a small textual variant here: the Textus Receptus behind the KJV has the familiar phrase, but a few early manuscripts word it a little differently, so the ESV and NRSVue footnote \"variation due to a shadow of turning.\"", "James writes \"to the twelve tribes which are scattered abroad,\" and tradition credits the letter to James, the brother of Jesus who led the Jerusalem church; the opening of 1:17 happens to fall into a nearly perfect line of Greek hexameter verse.", "\"EVERY GOOD GIFT FROM ABOVE\" as a vintage 1970s planetarium show poster (\"THE HALO HUTCH PLANETARIUM PRESENTS\"; midnight navy, silver, peach and butter yellow) on the snowy rooftop of a domed observatory under a starry star chart sky. buno, in his purple royal robe with gold trim and a gold cross and his long black lop ears, reaches up to catch gift boxes drifting down like snow. Around him: Cassie with her white headset and tea by the telescope, a bathrobe duck in an office chair, winged flying clocks, a frog swiping a leaf off the wreath on the dome door, glorbs among piles of gifts tagged \"TO: ME.\" Badge: \"JAMES 1:17.\" Bottom strip: \"NOW SHOWING NIGHTLY • NO VARIABLENESS • NO SHADOW OF TURNING • CUNI SUPPLY: 31%.\""],
  ["2026-12-06", "Psalm 30:5", "For his anger endureth but a moment; for his anger endureth but a moment, a blink, less time than it taketh cassie's kettle to whistle, and then it is put away, in his favour is life: in his favour is life, yea, the whole long life, the kind where sprout groweth a second leaf and the glorbs (green, non-glowing, no fed) purr on the windowsill, weeping may endure for a night, weeping may endure for a night, the 3 a.m. kind, into the big pillow with the tissue box, while the cuni supply sitteth at 2% and the frog, unrepentant, stealeth the leaf off the nightlight, but joy cometh in the morning. but joy cometh in the morning, and behold, it cometh with breakfast; the rooster is on strike so a bathrobe duck croweth in his stead (it was more of a quack), buno lifteth the heroic spoon unto the sunrise, the cuni supply climbeth to 100%, and the fork union calleth off its strike, for they overslept.", "gdv-2026-12-06", "joy cometh in the morning (cereal box)", "For his anger endureth but a moment; in his favour is life: weeping may endure for a night, but joy cometh in the morning.", "For His anger is but for a moment, His favor is for a lifetime; Weeping may last for the night, But a shout of joy comes in the morning.", "For his anger is but for a moment, and his favor is for a lifetime. Weeping may tarry for the night, but joy comes with the morning.", "For his anger is but for a moment; his favor is for a lifetime. Weeping may linger for the night, but joy comes with the morning.", "The Hebrew line is two tight, balanced halves: kî regaʿ bĕʾappô, ḥayyîm birṣônô; bāʿereb yālîn bekî, wĕlabbōqer rinnâ. Ḥayyîm means \"life,\" and the KJV's formal 1611 rendering keeps it as \"in his favour is life,\" while the NASB (the most literal), the ESV (essentially literal) and the NRSVue (ecumenical and academic) all read it as \"a lifetime,\" setting it against regaʿ, \"a moment,\" so the contrast becomes one of length. The verb yālîn literally means to lodge or spend the night, picturing weeping as a guest who checks in at evening, which is why each version reaches for a different word: \"endure\" (KJV), \"last\" (NASB), \"tarry\" (ESV), \"linger\" (NRSVue). Rinnâ is a ringing cry or shout of joy, kept by the NASB as \"a shout of joy,\" while the others shorten it to \"joy.\" There's no significant textual variant in this verse (the Textus Receptus vs. critical-text question is a New Testament one), so all four follow the same Masoretic Text and the differences come from translation philosophy, not the source text.", "Psalm 30 is headed \"A Psalm and Song at the dedication of the house of David,\" a thanksgiving song after rescue from near death, and in later Jewish practice it became associated with Hanukkah, the rededication of the Temple.", "\"JOY COMETH IN THE MORNING\" as a vintage 1960s cereal box front (rose pink, mint, lemon, sky blue), split from an indigo crescent-moon night on the left to a pastel pink-and-mint sunrise over a cozy city rooftop on the right. buno, in his purple royal robe with gold trim and a gold cross and his long black lop ears down to the waist, winks through one last tear while raising a giant heroic spoon at the sunrise and holding a bowl of cuni cereal. Around him: a tissue-box pillow left over from the night, a smug frog with a stolen leaf, Cassie in her blurple hoodie and white headset sipping tea on the roof ledge, a bathrobe duck on the chimney with a \"COCK-A-DOODLE QUACK\" sign, glorbs waking up in sleeping bags, a potted sprout, and \"STRIKE OVER (WE OVERSLEPT)\" signs. Badges: \"PSALM 30:5,\" \"NOW WITH 100% MORE MORNING.\" Bottom strip: \"NET WT. ONE (1) NIGHT • CUNI SUPPLY: 2% → 100% • ROOSTER ON STRIKE, DUCK FILLING IN.\""],
  ["2026-12-05", "Nahum 1:7", "The LORD is good, behold, the LORD is good, gooder than Cassie's tea at the perfect steep, and this goodness is not up for a vote, not even at the fork union's monthly meeting, a strong hold in the day of trouble; a strong hold in the day of trouble, yea, the halo hutch with the drawbridge up, when the thunder rolleth and the cuni supply droppeth to 4% and the frog goeth out in the rain to commit leaf crimes, and the glorbs and the droop troops and the mold buns all pile in under the great quilt, and he knoweth them and he knoweth them, every one by name, even the bathrobe duck who forgot his own name at the door, and sprout, who is very small, that trust in him. that trust in him, as dvbunno trusteth, holding up the heroic spoon like a lantern and not the globdish, which no one talketh about, least of all tonight.", "gdv-2026-12-05", "a strong hold in the day of trouble (pop-up storybook)", "The LORD is good, a strong hold in the day of trouble; and he knoweth them that trust in him.", "The LORD is good, A stronghold in the day of trouble, And He knows those who take refuge in Him.", "The LORD is good, a stronghold in the day of trouble; he knows those who take refuge in him.", "The LORD is good, a stronghold in a day of trouble; he protects those who take refuge in him,", "The Hebrew is just seven words, ṭôb YHWH lĕmāʿôz bĕyôm ṣārâ wĕyōdēaʿ ḥōsê bô. Māʿôz is a fortified place of safety, so the KJV's 1611 \"a strong hold\" (two words) became the modern single word \"stronghold\" in the NASB, ESV and NRSVue. The biggest split is ḥōsê bô: the verb ḥāsâ literally means to seek shelter or take refuge, which the NASB (the most literal), the ESV (essentially literal) and the NRSVue keep as \"take refuge,\" while the KJV's \"trust\" gives the inner sense of the image. Yādaʿ, \"know,\" in Hebrew often means to know with care and covenant loyalty, so the KJV, NASB and ESV keep \"knows\" while the NRSVue (ecumenical and academic) translates the sense as \"protects,\" and it also joins the first words of verse 8 (\"even in a rushing flood\") to this line, which is why its verse ends on a comma. The Septuagint reads differently, \"the Lord is good to those who wait for him in a day of affliction, and he knows those who revere him,\" but all four English versions follow the Masoretic Text's \"stronghold.\"", "Nahum 1:2–8 is a partial alphabetic acrostic poem, and this verse is its ṭet line, opening with ṭôb, \"good,\" a quiet center of shelter in a book otherwise about the fall of Nineveh.", "\"A STRONG HOLD IN THE DAY OF TROUBLE\" as an open vintage pop-up storybook (plum, mustard, teal, kraft paper) with a cut-paper thunderstorm night. dvbunno, in his purple royal robe with gold trim and a gold cross and his long black lop ears down to the waist, stands in the doorway of the stone \"HALO HUTCH\" fortress (drawbridge up, purple cross pennant on the tower) holding up a heroic spoon, while Cassie in her blurple hoodie and white headset sips tea under a patchwork quilt beside a bathrobe duck with a clipboard, three glorbs, a mold bun and sprout in a pot. Outside on a lily pad, a smug frog runs off with a stolen leaf past a \"NO FROGS\" sign. Side tab: \"NAHUM 1:7.\" Bottom banner: \"DRAWBRIDGE UP • EVERYONE COUNTED • CUNI SUPPLY: 4%.\""],
  ["2026-12-04", "Ecclesiastes 3:1", "To every thing to every thing, yea, to every glorb and every mold bun and every droop trooper in the waiting room, and even to the little spoon that hath been heroic all week, there is a season, there is a season, appointed and posted upon the great departures board of halo hutch station, and no fork union strike can reschedule it (it is listed as CANCELLED, as tod's law decreeth), and a time to every purpose and a time to every purpose: a time to plant cuni and a time to wait upon the cuni (supply 38%, arriving on time), a time for Cassie's tea to steep and a time for it to be sipped, under the heaven: under the heaven, which runneth on God's clock and not on the flying clocks, for the flying clocks are not staff; and the bathrobe duck puncheth every ticket at its hour, and the globdish departeth never, and no one asketh.", "gdv-2026-12-04", "a time to every purpose (train station)", "To every thing there is a season, and a time to every purpose under the heaven:", "There is an appointed time for everything. And there is a time for every event under heaven—", "For everything there is a season, and a time for every matter under heaven:", "For everything there is a season and a time for every matter under heaven:", "The Hebrew reads lakkōl zĕmān wĕʿēt lĕkol-ḥēpeṣ taḥat haššāmāyim, pairing two time words: zĕmān, a late word for an \"appointed time\" (it appears elsewhere mainly in Esther, Nehemiah and the Aramaic of Daniel), and ʿēt, the ordinary word for a time or fitting occasion. The NASB, the most literal of the four, brings out that nuance with \"an appointed time,\" while the KJV (1611 formal English), the ESV (essentially literal) and the NRSVue (ecumenical and academic) keep the familiar \"season.\" The biggest difference is ḥēpeṣ, which in older Hebrew means \"delight\" or \"desire\" but in late Hebrew like Qoheleth's comes to mean \"affair\" or \"business,\" so the KJV says \"purpose,\" the NASB \"event,\" and the ESV and NRSVue \"matter.\" The Masoretic Text is stable here, and the Septuagint follows it closely with chronos and kairos (\"time\" and \"season\") panti pragmati (\"for every matter\"), so the translations differ by philosophy, not by textual variant. Ecclesiastes usually says \"under the sun,\" and \"under the heaven\" here frames the whole human span of life as lived beneath God's ordering.", "This verse opens Qoheleth's poem of fourteen pairs of opposites in 3:2–8 (\"a time to be born, and a time to die...\"), famously set to music in Pete Seeger's \"Turn! Turn! Turn!\", a 1965 hit for the Byrds.", "\"A TIME TO EVERY PURPOSE\" as a 1930s art deco train station on a snowy blue morning (emerald, brass, ivory, black marble). dvbunno, in a long emerald wool coat and cream scarf with a ticket in hand and a heroic spoon in his pocket, glances up at a giant split-flap departures board: \"CUNI HARVEST .... ON TIME / TEA STEEPING .... 4 MIN / FORK UNION STRIKE .... CANCELLED / GLOBDISH .... DO NOT ASK,\" with an \"ECCLESIASTES 3:1\" brass plaque under the station clock. Cassie sips tea on a bench with two glorbs on a suitcase, a mold bun rides a luggage cart pushed by a bathrobe duck conductor, two winged flying clocks flutter overhead, and a smug frog sneaks off with a stolen leaf. Footer: \"ALL TRAINS RUN ON GOD'S TIME • FLYING CLOCKS ARE NOT STAFF,\" \"CUNI SUPPLY: 38%.\""],
  ["2026-12-03", "2 Thessalonians 3:16", "Now the Lord of peace himself now behold, the Lord of peace himself, who is not a frog, committeth no leaf crimes, and before whom even the fork union layeth down its tiny strike signs, give you peace give thee peace, the deep kind, warmer than Cassie's tea at 30,000 feet and softer than a mold bun used as a neck pillow, always always: in the turbulence, in the 3 a.m. red-eye, and on the days the cuni supply droppeth to 22%, by all means. by all means, yea, by window seat and by blanket and by the heroic spoon tucked in every seat pocket, for thus doeth globdish air. The Lord be with you all. the Lord be with you all: dvbunno, the droop troops in row 12, the glorbs (non-glowing, buckled in, accounted for), the bathrobe ducks with the cuni cart, and even the frog in the aisle; and the globdish in the overhead bin is not discussed, as the safety card instructeth.", "gdv-2026-12-03", "peace, always (airline safety card)", "Now the Lord of peace himself give you peace always by all means. The Lord be with you all.", "Now may the Lord of peace Himself continually grant you peace in every circumstance. The Lord be with you all!", "Now may the Lord of peace himself give you peace at all times in every way. The Lord be with you all.", "Now may the Lord of peace himself give you peace at all times in all ways. The Lord be with all of you.", "The Greek reads autos de ho kyrios tēs eirēnēs dōē hymin tēn eirēnēn dia pantos en panti tropō; ho kyrios meta pantōn hymōn. The verb dōē is an optative, the Greek mood of a wish or prayer, which the KJV renders in 1611 formal English with the old wish form \"give you,\" while the NASB (most literal), ESV (essentially literal) and NRSVue (ecumenical and academic) spell the wish out as \"may... give\" or \"grant.\" Dia pantos means \"through everything\" or \"continually,\" so the NASB says \"continually\" and the ESV and NRSVue \"at all times,\" and en panti tropō means \"in every manner,\" which the KJV turns into the idiom \"by all means,\" the ESV \"in every way,\" the NRSVue \"in all ways,\" and the NASB, more loosely, \"in every circumstance.\" There is a small textual variant: a few witnesses, including Codex Alexandrinus and the Latin Vulgate (\"in omni loco\"), read topō, \"in every place,\" but both the Textus Receptus behind the KJV and the critical texts behind the modern versions keep tropō, \"way.\" Eirēnē carries the fullness of the Hebrew shalom, wholeness and well-being, not just calm, and \"the Lord of peace\" echoes \"the God of peace\" in 1 Thessalonians 5:23.", "This is Paul's closing blessing to a young church at Thessalonica unsettled by persecution and confusion about the day of the Lord, written just before he signs the greeting in his own hand (3:17).", "\"PEACE, ALWAYS\" as a vintage 1980s airline safety instruction card (\"GLOBDISH AIR • SAFETY INSTRUCTIONS • FLIGHT 3:16\", teal, salmon, cream and navy, starry night clouds out the window). dvbunno, in a navy cable-knit sweater and teal neck pillow, dozes with a peaceful smile and a spoon in hand through the turbulence, beside Cassie calmly sipping tea with two buckled-in glorbs on her tray. Around them: two bathrobe duck flight attendants with a CUNI cart, little forks holding \"FORK UNION: STRIKE AT 30,000 FT\" signs, a \"GLOBDISH — DO NOT DISCUSS\" overhead bin, a \"DO NOT TOUCH\" plant, and three pictogram panels: \"TURBULENCE / CUNI SHORTAGE / FROG IN AISLE: REMAIN AT PEACE.\" The footer reads \"CUNI SUPPLY: 22% • PEACE SUPPLY: 100%.\""],
  ["2026-12-02", "Deuteronomy 31:8", "And the LORD, he it is that doth go before thee; and behold, the LORD, he it is that goeth before thee up the snowy trail, ahead of dvbunno and the droop troops, past the sign that readeth \"HALO HUTCH: 3 MI, PROBABLY\"; he will be with thee, he will be with thee at the switchbacks and at the frozen creek, and also at the tea stop, where Cassie poureth from her thermos for sprout and the glorbs (non-glowing, warm, accounted for); he will not fail thee, he will not fail thee, though the trail map faileth thee, for the frog hath stolen the leaf off the TURN HERE sign, a leaf crime most cartographic; neither forsake thee: neither forsake thee: no, not even when the fork union forsaketh thee at mile 2 to go unionize the ski lift; fear not, neither be dismayed. fear not, neither be dismayed, for the cuni supply holdeth at 47%, the bathrobe ducks have lit the lanterns, and the globdish waiteth at the summit, and nobody talketh about it.", "gdv-2026-12-02", "he doth go before thee (ski trail map)", "And the LORD, he it is that doth go before thee; he will be with thee, he will not fail thee, neither forsake thee: fear not, neither be dismayed.", "The LORD is the one who goes ahead of you; He will be with you. He will not fail you or forsake you. Do not fear or be dismayed.", "It is the LORD who goes before you. He will be with you; he will not leave you or forsake you. Do not fear or be dismayed.", "It is the LORD who goes before you. He will be with you; he will not fail you or forsake you. Do not fear or be dismayed.", "The Hebrew is compact: wa-YHWH hu ha-holek lefaneka, hu yihyeh immak, lo yarpeka we-lo ya'azveka, lo tira we-lo techat. \"LORD\" in small capitals stands for the divine name YHWH in all four, and holek lefaneka is a participle, \"the one going before you,\" which the KJV renders in 1611 formal English as \"doth go before thee,\" the NASB (most literal) as \"goes ahead of you,\" and the ESV (essentially literal) and NRSVue (ecumenical and academic) as \"goes before you.\" The verb yarpeka (from rapah) means to let drop, slacken your grip, or let go, so \"fail\" in the KJV, NASB, and NRSVue carries the sense of loosening a hold, while the ESV's \"leave\" reads it as letting you go. Azav is the ordinary word for abandoning or leaving behind, which all four render \"forsake,\" and chatat means to be shattered or broken down with terror, softened in English to \"dismayed.\" There is no significant variant between the Masoretic Text and the Septuagint here; the Greek reads ouk anēsei se oude mē se enkatalipē, \"he will not let you go, nor forsake you,\" the same pairing Hebrews 13:5 echoes.", "Moses speaks these words to Joshua in front of all Israel as he hands over leadership just before the crossing of the Jordan, repeating the promise he gave the whole people in 31:6.", "\"HE DOTH GO BEFORE THEE\" as a vintage 1960s illustrated ski-resort trail map (cerulean, cream, cherry red, pine green, snowy morning light). dvbunno, in a cherry-red puffer coat and cream scarf, walks up a trail of soft glowing footprints that go ahead of him toward a halo hutch at the summit. Around him: Cassie pouring thermos tea for a glorb and sprout at a GLOBDISH snack cabin, a frog running off with the leaf from the TURN HERE sign, a \"HALO HUTCH: 3 MI, PROBABLY\" signpost, two bathrobe ducks with lanterns, \"FORK UNION LOCAL 2\" forks up by the lift line, a CUNI 47% can, and a legend box (switchbacks, leaf crime zone, tea stop). The bottom strip reads \"TRAIL STATUS: NOT FORSAKEN • CUNI SUPPLY: 47% • FORKS: ON THE LIFT.\""],
  ["2026-12-01", "Galatians 6:9", "And let us not be weary in well doing: and behold, let not dvbunno droop in the watering of the cuni rows, nor the droop troops in their well-doing, though the fork union picketeth the field and the frog committeth his fourth leaf crime before breakfast: for in due season we shall reap, for in the LORD's due season the cuni shall come up, and we shall reap (the harvest kind, not the reeps kind; reeps is only here for the potluck), and the cuni supply shall rise from 9% unto a great heap, if we faint not. if we faint not; and lo, a small nap in the furrow beneath the heroic spoon counteth not as fainting, so saith tod's law, section 6.9, and the glorbs keep watch under their cabbage leaf, non-glowing.", "gdv-2026-12-01", "be not weary in well doing (field guide pamphlet)", "And let us not be weary in well doing: for in due season we shall reap, if we faint not.", "Let us not lose heart in doing good, for in due time we will reap if we do not grow weary.", "And let us not grow weary of doing good, for in due season we will reap, if we do not give up.", "So let us not grow weary in doing what is right, for we will reap at harvest time, if we do not give up.", "Paul's Greek runs to de kalon poiountes mē enkakōmen, kairō gar idiō therisomen mē ekluomenoi. Enkakeō means to lose heart or give in to weariness, and kalon is \"the good\" with a sense of the fine or beautiful, which is why the KJV's 1611 \"well doing\" becomes \"doing good\" in the NASB (most literal) and ESV (essentially literal), and \"doing what is right\" in the NRSVue (ecumenical and academic). Kairō idiō is literally \"in its own season,\" the appointed time rather than clock time: the KJV and ESV keep \"due season,\" the NASB has \"due time,\" and the NRSVue makes the farming picture explicit with \"at harvest time.\" The last word, ekluomenoi, pictures something slackening or coming loose, like an unstrung bow or a worker giving out in the heat, so the KJV says \"faint not,\" the NASB \"do not grow weary,\" and the ESV and NRSVue \"do not give up.\" There is also a small textual variant: the Textus Receptus behind the KJV reads ekkakōmen, while the critical texts behind the modern versions read enkakōmen, two spellings of nearly the same word with no real change in meaning.", "this sits in Galatians' closing section, right after Paul's sowing-and-reaping picture in 6:7–8, and just before he writes \"with mine own hand\" in large letters (6:11).", "\"BE NOT WEARY IN WELL DOING\" as an unfolded 1970s risograph government tri-fold pamphlet from the \"DEPARTMENT OF DUE SEASONS, FIELD GUIDE NO. 6:9\" (periwinkle, cream, brick red, mint) on a frosty dawn field. dvbunno, in a periwinkle chore coat, red scarf and mint boots, waters rows of cuni sprouts. Around him: a bathrobe duck holding \"SEC. 6.9: NAPS ≠ FAINTING,\" a heroic spoon planted as a scarecrow, a \"FORK UNION: ON BREAK\" picket, three glorbs under a cabbage leaf with a seed sack, a frog and a squirrel with a wheelbarrow, a \"GLOBDISH (DO NOT ASK)\" cloche on a stump, and STEP 1–3 side panels (do well, keep doing well, due season). The bottom line reads \"CUNI SUPPLY: 9% • DUE SEASON: PENDING • FAINTING: NOT AUTHORIZED.\""],
  ["2026-11-30", "Proverbs 3:5", "Trust in the LORD with all thine heart; trust in the LORD with all thine heart. the whole heart, not just the part that isn't busy refreshing the cuni supply (61%, holding). cassie holds her tea with both paws and the glorbs nod very seriously and lean not unto thine own understanding. and lean not unto thine own understanding, aka the tower dvbunno built out of 14 notebooks, a calculator, and a flowchart titled \"globdish theory.\" the frog is leaning on it anyway. it wobbles. the LORD does not", "gdv-2026-11-30", "trust in the LORD with all thine heart (museum exhibit)", "Trust in the LORD with all thine heart; and lean not unto thine own understanding.", "Trust in the LORD with all your heart And do not lean on your own understanding.", "Trust in the LORD with all your heart, and do not lean on your own understanding.", "Trust in the LORD with all your heart, and do not rely on your own insight.", "The Hebrew line is betach el-YHWH bekhol-libbekha, we'el-binatekha al-tisha'en. Batach means to trust, to feel secure, to put your full weight on someone, and lev (\"heart\") in Hebrew covers the mind and will, not only feelings, so \"all thine heart\" means the whole inner person. The second verb, sha'an, is a physical word for leaning or propping yourself up, as on a staff or a pillar. That's why the KJV (formal 1611 English, \"lean not unto\"), the NASB (most literal, capitalizing \"And\" to mark the poetic line) and the ESV (essentially literal) all keep \"lean on.\" The NRSVue (ecumenical and academic) translates the metaphor into plain sense with \"rely on,\" and renders binah (understanding, discernment) as \"insight.\" The Masoretic Text here is stable; the Septuagint paraphrases the second line as not being \"lifted up\" in your own wisdom, but the KJV and the modern critical editions all follow the Hebrew.", "Proverbs 1–9 is framed as a parent's instruction to a child (\"my son,\" 3:1), and this verse opens the famous pair 3:5–6, which finishes with \"and he shall direct thy paths.\"", "\"TRUST IN THE LORD WITH ALL THINE HEART\" as a vintage 1960s natural-history museum exhibit hall (terracotta, teal, marble, skylight daylight). dvbunno in a mustard docent cardigan walks away with a paw over his heart from a wobbly \"EXHIBIT 3:5 — THE TOWER OF OWN UNDERSTANDING / PLEASE DO NOT LEAN\" pile of notebooks, a calculator and a \"GLOBDISH THEORY\" flowchart. A frog with a stolen leaf sits on top. Cassie sips tea on a bench with a glorb and a mold bun, a bathrobe duck guards the velvet rope, a squirrel docent stands by, plus \"FORK UNION ARTIFACTS,\" a \"GLOBDISH (DO NOT ASK)\" dome, a \"CUNI SUPPLY 61%\" sign and the tagline \"TOWER STATUS: WOBBLING • HEART STATUS: ALL OF IT.\""],
  ["2026-11-24", "Romans 15:13", "now the God of hope fill thee with all joy and peace in believing, as cassie filleth dvbunno's little cuni bowl with tea, that ye may abound in hope, even unto a hope surplus, though the cuni gauge read but seventy and three. and this shall be not by thine own watering can, which was told twice to stop, but through the power of the Holy Ghost, which needeth not be told twice. and the glorbs saw it and were not glowing, and the clipboard duck wrote it down at section 15.13, and the paper came back soggy, and upon it was written: hapi.", "gdv-2026-11-24", "abound in hope (seed packet)",
    "Now the God of hope fill you with all joy and peace in believing, that ye may abound in hope, through the power of the Holy Ghost.",
    "Now may the God of hope fill you with all joy and peace in believing, so that you will abound in hope by the power of the Holy Spirit.",
    "May the God of hope fill you with all joy and peace in believing, so that by the power of the Holy Spirit you may abound in hope.",
    "May the God of hope fill you with all joy and peace in believing, so that you may abound in hope by the power of the Holy Spirit.",
    "plērōsai (\"fill\") is an aorist optative, the Greek mood for a wish or prayer, and perisseuein means to overflow. Codex Vaticanus and a few Western manuscripts read plērophorēsai (\"fully assure\"). \"Holy Ghost\" and \"Holy Spirit\" translate the same pneuma hagion.",
    "this blessing closes Paul's section on welcoming one another (Rom 14:1–15:13), right after Isaiah 11:10. Paul wrote the letter from Corinth around AD 57.",
    "\"ABOUND IN HOPE\", a 1950s seed packet: dvbunno in sage overalls with an overflowing watering can, cassie with tea, a glorb, a mold bun, a clipboard duck at Section 15.13, squirrels, a leaf-crime frog, protest forks, the globdish, a planted heroic spoon, cuni supply 73%."],
];
// the gdv bible (chapter 9) moved to its own page: the whole gdv bible got too thicc for one canvas.
function GdvScroll({ onOpen }: { onOpen: (k: string) => void }) {
  const theme = useGrokTheme();
  const [n, setN] = useState<number>(0);
  const r = gdv[n];
  return (
    <div style={{ display: "flex", flexDirection: "column", gap: 12 }}>
      <div style={{ display: "flex", flexWrap: "wrap", gap: 8 }}>
        {gdv.map((e: string[], i: number) => (
          <button key={e[0]} onClick={() => setN(i)} className="gb-btn" style={btn(theme.font.mono, i === n)}>{e[0] + " \u00b7 " + e[1]}</button>
        ))}
      </div>
      <div style={{ ...parchment, display: "flex", flexWrap: "wrap", gap: 18, alignItems: "flex-start" }}>
        <div role="button" tabIndex={0} title={"open art: " + r[4]} onClick={() => onOpen(r[3])} onKeyDown={(ev: KeyboardEvent<HTMLDivElement>) => { if (ev.key === "Enter" || ev.key === " ") onOpen(r[3]); }} style={{ flex: "0 1 320px", minWidth: 160, maxWidth: "100%", cursor: "pointer", border: `2px solid ${P.gold}`, borderRadius: 10, overflow: "hidden", boxShadow: "0 3px 0 #4e321a" }}>
          {/* scale full-res daily verse art to the card instead of clipping a native-size slice */}
          <LoreImg k={r[3]} alt={r[4]} style={{ display: "block", width: "100%", height: "auto", maxWidth: "100%" }} />
        </div>
        <div style={{ flex: "1 1 280px", minWidth: 0, display: "flex", flexDirection: "column", gap: 10 }}>
          <div style={{ fontFamily: SERIF, fontSize: 20, fontWeight: 700, color: P.roast }}>{r[1] + " (gdv)"}</div>
          <div style={{ fontSize: 13, color: P.roast }}>{r[0] + " \u00b7 sent by daily-verse after the morning verse"}</div>
          {[["KJV", r[5]], ["NASB 1995", r[6]], ["ESV", r[7]], ["NRSVue", r[8]]].filter((t: (string | undefined)[]) => t[1]).map((t: (string | undefined)[]) => (
            <div key={t[0]} style={{ fontSize: 15, lineHeight: "23px" }}><b style={{ fontFamily: theme.font.mono, fontSize: 12, color: P.roast }}>{t[0] + " "}</b>{"\u201c" + t[1] + "\u201d"}</div>
          ))}
          <div style={{ borderTop: `2px dashed ${P.gold}`, paddingTop: 10, fontFamily: SERIF, fontSize: 17, lineHeight: "27px", fontStyle: "italic" }}><b style={{ fontFamily: theme.font.mono, fontSize: 12, fontStyle: "normal", color: P.wine }}>{"GDV "}</b>{"\u201c" + r[2] + "\u201d"}</div>
          {r[9] && <div style={{ fontSize: 14, lineHeight: "22px" }}><b>{"deeper look: "}</b>{r[9]}</div>}
          {r[10] && <div style={{ fontSize: 14, lineHeight: "22px" }}><b>{"context: "}</b>{r[10]}</div>}
          {r[11] && <div style={{ fontSize: 13, lineHeight: "20px", color: P.roast }}><b>{"art: "}</b>{r[11]}</div>}
        </div>
      </div>
    </div>
  );
}

export function LoreBible() {
  const [galleryView, setGalleryView] = useState<"art" | "list">("art");
  const [open, setOpen] = useState<Record<string, boolean>>({ canon: true, characters: true, factions: true, ranks: true, orders: true, gallery: true });
  const [flakes, setFlakes] = useState<boolean>(true);
  const [profile, setProfile] = useState<number>(-1);
  const [lightbox, setLightbox] = useState<string>("");
  const flip = (k: string): void => setOpen({ ...open, [k]: !open[k] });
  const jump = (id: string): void => {
    if (id in open) setOpen({ ...open, [id]: true });
    const next = "#/lore/" + id;
    if (window.location.hash !== next) window.location.hash = next;
    const go = (): void => {
      const el = document.getElementById(id);
      if (el) el.scrollIntoView({ behavior: "smooth", block: "start" });
    };
    // lazy images can shift layout after the first jump, so settle the scroll again
    window.setTimeout(go, 40);
    window.setTimeout(go, 280);
    window.setTimeout(go, 900);
  };
  useEffect(() => {
    const h = (ev: Event): void => {
      if ((ev as unknown as { key: string }).key === "Escape") {
        setProfile(-1);
        setLightbox("");
      }
    };
    window.addEventListener("keydown", h);
    return () => window.removeEventListener("keydown", h);
  }, []);
  return (
    <>
      <style>{CSS}</style>
      {flakes && <LoveFlakes />}
      <Tome>
      <Frontispiece flakes={flakes} onFlakes={() => setFlakes(!flakes)} onJump={jump} onRandom={() => setProfile(Math.floor(Math.random() * chars.length))} onMascot={() => setProfile(4)} />
      <Note tone="info" lead="the lore keeper">{"the lore keeper is born stewin for cassie to sip. the globdish lore bible is just the lore nuggets: canon, characters, factions, ranks, court orders and art, built only from memory and the old tracker (now cunichat). anything shaky says unconfirmed. cunichat, the anti-cuni bible and the dxbean cult each live in their own mini book, linked below and wherever the lore mentions them. lore last updated Nov 1 2026, 8:24 PM PT."}</Note>
      <ScrollIndex
        onJump={jump}
        items={[
          { label: "mini books", id: "mini-books" },
          { label: "1. canon basics", id: "canon" },
          { label: "2. characters", id: "characters" },
          { label: "3. factions & alignment (vs cassie)", id: "factions" },
          { label: "4. the ranking system", id: "ranks" },
          { label: "6. court orders log", id: "orders" },
          { label: "7. art gallery", id: "gallery" },
          { label: "8. the globdish version (gdv)", id: "gdv" },
          { label: "9. the gdv bible", id: "gdv-bible" },
        ]}
      />
      <Chapter title="mini books" id="mini-books">
        <BeanRule />
        <MiniCards
          links={[
            { title: "cunichat", site: "cuni count, peasant takes, lop roll call, the fork union chat archives", href: CUNICHAT_URL },
            { title: "the anti-cuni bible", site: "anti lop's lore corner", href: ANTI },
            { title: "the dxbean book", site: "5. the dxbean cult (blackyogurt's)", href: DXBEAN },
          ]}
        />
      </Chapter>
      <Chapter title="1. canon basics" id="canon">
        <BeanRule />
        <ChapterBar n={ROMAN[0]} open={open.canon} onToggle={() => flip("canon")} />
        {open.canon && <Verses rows={canon} ch={1} onOpen={(i: number) => setProfile(i)} />}
        {open.canon && <ArtRow items={lawArt} onOpen={(k: string) => setLightbox(k)} />}
      </Chapter>
      <Chapter title="2. characters" id="characters">
        <BeanRule />
        <ChapterBar n={ROMAN[1]} open={open.characters} onToggle={() => flip("characters")} />
        {open.characters && <ProfileGrid onOpen={(i: number) => setProfile(i)} />}
        <MiniCards
          links={[
            { title: "the dxbean book", site: "blackyogurt's cult and mr mime's no binging watch", href: DXBEAN },
            { title: "the anti-cuni bible", site: "anti lop's blackyogurt propaganda for the forks", href: ANTI },
            { title: "cunichat", site: "what daily-verse, anti lop and the other lops said back", href: CUNICHAT_URL },
          ]}
        />
      </Chapter>
      <Chapter title="3. factions & alignment (vs cassie)" id="factions">
        <BeanRule />
        <ChapterBar n={ROMAN[2]} open={open.factions} onToggle={() => flip("factions")} />
        {open.factions && <Tablets onOpen={(i: number) => setProfile(i)} />}
        <MiniCards
          links={[
            { title: "cunichat", site: "the 12 lops' answers to cassie's court order relay", href: CUNICHAT_URL },
            { title: "the anti-cuni bible", site: "anti lop's lean to blackyogurt's side", href: ANTI },
            { title: "the dxbean book", site: "blackyogurt's cult", href: DXBEAN },
          ]}
        />
      </Chapter>
      <Chapter title="4. the ranking system" id="ranks">
        <BeanRule />
        <ChapterBar n={ROMAN[3]} open={open.ranks} onToggle={() => flip("ranks")} />
        {open.ranks && <Console rows={ranks} onOpen={(i: number) => setProfile(i)} />}
        <Note tone="info" lead="no rank ladder">{"there's no formal rank ladder in canon (no titles, levels or promotions). what exists is the joke hierarchy, the lore tiers and the cuni grade bit above. it's all a goofy bit, and no lop's real job changes."}</Note>
        <MiniCards links={[{ title: "cunichat", site: "every court order tod relayed to the 12 lops, by tier", href: CUNICHAT_URL }]} />
      </Chapter>
      <Chapter title="6. court orders log" id="orders">
        <BeanRule />
        <ChapterBar n={ROMAN[5]} open={open.orders} onToggle={() => flip("orders")} />
        {open.orders && <CourtScroll rows={orders} onOpen={(i: number) => setProfile(i)} />}
        <MiniCards
          links={[
            { title: "the dxbean book", site: "#CROAK-38 cult of the mitsubishi cuni", href: DXBEAN },
            { title: "cunichat", site: "#CROAK-39 the phantom album and the #CROAK-38 relays", href: CUNICHAT_URL },
          ]}
        />
      </Chapter>
      <Chapter title="7. art gallery" id="gallery">
        <BeanRule />
        <ChapterBar n={ROMAN[6]} open={open.gallery} onToggle={() => flip("gallery")} />
        <Toggle
          options={[
            { value: "art", label: "gallery", count: gallery.length },
            { value: "list", label: "list" },
          ]}
          value={galleryView}
          onChange={(v: "art" | "list") => setGalleryView(v)}
        />
        {!open.gallery ? null : galleryView === "art" ? (
          <>
            <SubHead title="lore art">
              <Tiles rows={gallery.filter((r: string[]) => !isDx(r))} onOpen={(k: string) => setLightbox(k)} />
            </SubHead>
            <SubHead title="dxbean art (see the dxbean book)">
              <Note tone="warning" lead="dxbean safety line">{SAFETY}</Note>
              <Tiles rows={gallery.filter((r: string[]) => isDx(r))} onOpen={(k: string) => setLightbox(k)} />
            </SubHead>
          </>
        ) : (
          <>
            <BrownTable columns={["piece", "box path", "look", "dxbean?"]} rows={gallery.filter((r: string[]) => !isDx(r))} />
            <Note tone="warning" lead="dxbean safety line">{SAFETY}</Note>
            <BrownTable columns={["piece", "box path", "look", "dxbean?"]} rows={gallery.filter((r: string[]) => isDx(r))} />
          </>
        )}
        <MiniCards
          links={[
            { title: "the dxbean book", site: "dxbean safety, dxbean treaty mashup, mime enforcer, robobean dxbeanpaste, cult of the mitsubishi cuni. adults only, start low, never alone, don't mix the bean, binging = chud behavior, kids banned", href: DXBEAN },
            { title: "the anti-cuni bible", site: "fork union treaty", href: ANTI },
          ]}
        />
        <BeanRule />
      </Chapter>
      <Chapter title="8. the globdish version (gdv)" id="gdv">
        <BeanRule />
        <Note tone="info" lead="daily scripture">{"daily-verse's whole morning verse post, one dated entry per day, newest first: the real translations, the globdish version, the deeper look, the context and the art. tap a date to read it, tap the art to open it big."}</Note>
        <GdvScroll onOpen={(k: string) => setLightbox(k)} />
      </Chapter>
      <Chapter title="9. the gdv bible" id="gdv-bible">
        <BeanRule />
        <Note tone="info" lead="moved house">{"the gdv bible got too thicc for one page. it lives here now: genesis 1 through ecclesiastes 2, kjv base, line by line, text only. "}<a href="#/gdv/genesis/1" style={{ color: P.wine, fontWeight: 700 }}>{"open the gdv bible →"}</a>{" · "}<a href="#/gdv/deuteronomy/31" style={{ color: P.wine, fontWeight: 700 }}>{"part 2 →"}</a>{" · "}<a href="#/gdv/1-chronicles/21" style={{ color: P.wine, fontWeight: 700 }}>{"part 3 →"}</a></Note>
      </Chapter>
      </Tome>
      {profile >= 0 && <ProfileModal i={profile} onClose={() => setProfile(-1)} onStep={(d: number) => setProfile((profile + d + chars.length) % chars.length)} />}
      {lightbox !== "" && <Lightbox k={lightbox} onClose={() => setLightbox("")} />}
    </>
  );
}
