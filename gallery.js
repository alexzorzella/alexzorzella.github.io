import * as THREE from 'three';

import { MapControls } from 'three/addons/controls/MapControls.js';
import { GLTFLoader } from 'three/addons/loaders/GLTFLoader.js';

const DATA = {
	"37498": {relative_filepath: "public/art/30_whiteboard/time_travel_cat.png", title: "Laura Baked Pie: Tim Offers to Cut a Slice", date_created: "2026/06/01", description: "Tim and his wife Laura in her original body.", alt_text: "", skip: false, height: 60.0},
	"5f8cb": {relative_filepath: "public/art/30_whiteboard/rocco_and_elena_post_time_travel.png", title: "Rocco and Elena Discuss the Consequences of Time Travel", date_created: "2026/06/01", description: "Rocco and Elena after their time travelling adventure in their Toyota Corolla.", alt_text: "", skip: false, height: 55.0},
	"8ee9a": {relative_filepath: "public/art/30_whiteboard/rocco_and_elena.png", title: "Rocco and Elena Prepare to Time Travel", date_created: "2026/06/01", description: "Rocco and Elena at the very beginning of their time travelling adventure in their Toyota Corolla.", alt_text: "", skip: false, height: 55.0},
	"cb2b6": {relative_filepath: "public/art/30_whiteboard/meowna_lisa.png", title: "Meowna Lisa Likes Hot Chocolate", date_created: "2026/06/01", description: "She likes drinking hot chocolate every once in a while", alt_text: "", skip: false, height: 45.0},
	"9332c": {relative_filepath: "public/art/30_whiteboard/legally_blonde_movie_night.png", title: "Legally Blonde Movie Night", date_created: "2026/06/01", description: "If a machine has good taste in media, does it mean that it's alive?", alt_text: "", skip: false, height: 60.0},
	"d1d80": {relative_filepath: "public/art/30_whiteboard/frog_genie_and_tess.png", title: "There Are Many Ways to Leave the Bone Zone, But It's Best Traversed With Friends and Swim Trunks", date_created: "2026/06/01", description: "Tessa Pacific, holding the baseball summoning bat, and Frogman (Eun Nayar), at the beginning of the Quest To Find the Exit.", alt_text: "", skip: false, height: 50.0},
	"fa5c8": {relative_filepath: "public/art/30_whiteboard/bartholomew_and_scranklet.png", title: "Bartholomew and Scranklet Touring Louvre", date_created: "2026/06/01", description: "Bartholomew (left) and Skranklet (right) pose for a picture (taken by a French passerby) in front of The Louvre before they heist it", alt_text: "", skip: false, height: 50.0},
	"6d0bc": {relative_filepath: "public/art/20_high_quality_mixes/siiva_4.png", title: "SiIVa", date_created: "2026/06/01", description: "Science has proven that there is always a higher quality track than the last. Let t0 and t1 be tracks. Assume it is possible to create a high quality rip h using t0 and t1. Given the Law of High Quality, a high quality track h made from tracks t0 and t1 will have at least quality tq = q(t0)+q(t1) where q(t0) > 0 and q(t1) > 0, thus t > q(t0) and t > q(t1). From Wikipedia (https://en.wikipedia.org/wiki/SiIvaGunner) under Creative Commons Attribution CC-BY-SA 3.0 (https://creativecommons.org/licenses/by-sa/3.0/legalcode)", alt_text: "", skip: false, height: 12.0},
	"9dd73": {relative_filepath: "public/art/20_high_quality_mixes/siiva_5.png", title: "5iIvaGunner's High Quality Hotline", date_created: "2026/06/01", description: "The High Quality Hotline was created in anticipation for the High Quality Shortage. The group responsible were interested in the logistics of the Svalbard Seed Vault and, with subsidy, built the High Quality Vault, a high quality vault that housed all of the highest quality tracks. This list of tracks was posted as a public service announcement during the construction of the vault. From Wikipedia (https://en.wikipedia.org/wiki/SiIvaGunner) under Creative Commons Attribution CC-BY-SA 3.0 (https://creativecommons.org/licenses/by-sa/3.0/legalcode)", alt_text: "", skip: false, height: 12.0},
	"0f87b": {relative_filepath: "public/art/12_black_and_white_paper/wedding_ring.png", title: "Eloise's Wedding Planner", date_created: "2026/06/01", description: "Eloise bought her wedding dress at Lowe's.", alt_text: "", skip: false, height: 20.0},
	"97626": {relative_filepath: "public/art/12_black_and_white_paper/toaster.png", title: "Toaster Alive: Gains Humanity While Persuing Degree", date_created: "2026/06/01", description: "A toaster with a man's soul. He sees through a CCTV camera, has a chainsaw for an arm, and runs everything on ten Intel® Core™ i7-7700 Processors hooked up in parallel. His torso is a car battery. His consciousness requires no computational power to maintain.", alt_text: "", skip: false, height: 27.94},
	"83217": {relative_filepath: "public/art/10_black_and_white/taylor.png", title: "Taylor", date_created: "2026/06/01", description: "Taylor commits many federal crimes on her pet ostrich.", alt_text: "", skip: false, height: 21.59},
	"04a7e": {relative_filepath: "public/art/10_black_and_white/snuffler_s_bluff_ratman_at_sign.png", title: "Snuffler's Bluff National Park", date_created: "2026/06/01", description: "Snuffler's Bluff National Park: privately funded, publicly owned. If you've never been to Snuffler's Bluff, I would highly recommend the drive.", alt_text: "", skip: false, height: 21.59},
	"88e1c": {relative_filepath: "public/art/10_black_and_white/snuffler_s_bluff.png", title: "Snuffler", date_created: "2026/06/01", description: "That's rare, it's just walking by.", alt_text: "", skip: false, height: 21.59},
	"69e3b": {relative_filepath: "public/art/10_black_and_white/sharkman.png", title: "Sharkman", date_created: "2026/06/01", description: "The president of WCO (World Circuit Organization) 2030 shakes hands with a sharkman.", alt_text: "", skip: false, height: 21.59},
	"702b9": {relative_filepath: "public/art/12_black_and_white_paper/refrigerator.png", title: "Some Prototypes of the Living Toater's Body", date_created: "2026/06/01", description: "The first prototypes of the toaster man's mobile features.", alt_text: "", skip: false, height: 27.94},
	"8fa85": {relative_filepath: "public/art/10_black_and_white/ratman_models.png", title: "Ratman Model Catalogue", date_created: "2026/06/01", description: "Funding for the exoskeletons was generously provided by REDACTED.", alt_text: "", skip: false, height: 20.0},
	"caf89": {relative_filepath: "public/art/10_black_and_white/ratman_5.png", title: "Ratman 5", date_created: "2026/06/01", description: "This is not Ratman.", alt_text: "", skip: false, height: -1.0},
	"c911d": {relative_filepath: "public/art/12_black_and_white_paper/ratman_2.png", title: "Ratman MK I", date_created: "2026/06/01", description: "An early prototype: most of the components are not functional.", alt_text: "", skip: false, height: -1.0},
	"148a1": {relative_filepath: "public/art/12_black_and_white_paper/ratman_1.png", title: "Ratman MK II", date_created: "2026/06/01", description: "The earliest functional model. In total, it weighs 1 ton and cost nearly $530,000 to manufacture. Funding was generously provided by REDACTED.", alt_text: "", skip: false, height: -1.0},
	"ae665": {relative_filepath: "public/art/11_color_paper/rat_slayer.png", title: "Rat Slayer", date_created: "2026/06/01", description: "This left-handed sleeper agent is hired by contract. While activated, they are supposedly amoral. They handle supernatural contracts often.", alt_text: "", skip: false, height: -1.0},
	"84e7a": {relative_filepath: "public/art/10_black_and_white/rat_concept.png", title: "Rat Concept", date_created: "2026/06/01", description: "These rats support the arts.", alt_text: "", skip: false, height: -1.0},
	"d2ee5": {relative_filepath: "public/art/12_black_and_white_paper/metafight_wisdom_chicken.png", title: "Wisdom Chicken Listens", date_created: "2026/06/01", description: "Early scene involving the Bone Zone's Wisdom Chicken.", alt_text: "", skip: false, height: -1.0},
	"da9d5": {relative_filepath: "public/art/12_black_and_white_paper/metafight_unused_menu_sprites.png", title: "Unused Metafight Menu Sprites", date_created: "2026/06/01", description: "AP Gaming was discontinued in the United States after a group of Washington students all scored 100% on the exam: they were deemed too powerful.", alt_text: "", skip: false, height: -1.0},
	"8b91c": {relative_filepath: "public/art/12_black_and_white_paper/metafight_menu_sprites.png", title: "Metafight Menu Sprites", date_created: "2026/06/01", description: "The document declares itself as valid LOL", alt_text: "", skip: false, height: -1.0},
	"bb47c": {relative_filepath: "public/art/12_black_and_white_paper/metafight_menu_art_bandage.png", title: "Metafight Menu Art Bandage", date_created: "2026/06/01", description: "Patient 15", alt_text: "", skip: false, height: -1.0},
	"08f54": {relative_filepath: "public/art/12_black_and_white_paper/metafight_lightning.png", title: "Metafight Lightning Splash Image", date_created: "2026/06/01", description: "The Elevator Button is pure concentrated energy. Its surroundings are greatly affected and the laws of nature seemingly diverge from then norm. Caution is required", alt_text: "", skip: false, height: -1.0},
	"5be44": {relative_filepath: "public/art/12_black_and_white_paper/metafight_bone_zone_master.png", title: "Bone Zone Master", date_created: "2026/06/01", description: "The Third Bone Zone Master.", alt_text: "", skip: false, height: -1.0},
	"01155": {relative_filepath: "public/art/10_black_and_white/inquiry.png", title: "Inquiry", date_created: "2026/06/01", description: "Inquiry", alt_text: "", skip: false, height: -1.0},
	"1cb16": {relative_filepath: "public/art/10_black_and_white/iced_tea.png", title: "Iced Tea", date_created: "2026/06/01", description: "Frieren enjoys a timeless activity: lounging while drinking tea.", alt_text: "", skip: false, height: -1.0},
	"b5e05": {relative_filepath: "public/art/10_black_and_white/her_cooking.png", title: "Her Cooking", date_created: "2026/06/01", description: "Don't let the food burn.", alt_text: "", skip: false, height: -1.0},
	"83001": {relative_filepath: "public/art/10_black_and_white/gaming_truck.png", title: "Gaming Truck", date_created: "2026/06/01", description: "Remaster", alt_text: "", skip: false, height: -1.0},
	"9d214": {relative_filepath: "public/art/10_black_and_white/elesh_morn.png", title: "Elesh Morn", date_created: "2026/06/01", description: "She also likes hot chocolate LOL", alt_text: "", skip: false, height: -1.0},
	"d75ec": {relative_filepath: "public/art/11_color_paper/danitha.png", title: "Danitha", date_created: "2026/06/01", description: "Danitha and friends", alt_text: "", skip: false, height: 21.59},
	"c0048": {relative_filepath: "public/art/12_black_and_white_paper/court.png", title: "Court", date_created: "2026/06/01", description: "Plea: 'so far from being guilty it's funny', June's philosophy: 'a law degree reflects the knowledge of the law. The knowledge of the law should thus reflect a degree'", alt_text: "", skip: false, height: -1.0},
	"b0a20": {relative_filepath: "public/art/10_black_and_white/color_image.png", title: "Color Image", date_created: "2026/06/01", description: "It's Terry's hairstyle lol", alt_text: "", skip: false, height: -1.0},
	"daf5b": {relative_filepath: "public/art/11_color_paper/check_in_montage.png", title: "Check-In Montage", date_created: "2026/06/01", description: "The original drawing is over a meter long: this is the cut down version that I used as reference for the digitally-drawn banner.", alt_text: "", skip: false, height: -1.0},
	"bcb31": {relative_filepath: "public/art/10_black_and_white/campfire.png", title: "Campfire", date_created: "2026/06/01", description: "Hello, Bass Fishing. I would like to purchase a fishing rod. Can you point me to your heat resistant section?", alt_text: "", skip: false, height: -1.0},
	"5fc90": {relative_filepath: "public/art/10_black_and_white/cameraman_no_1.png", title: "Cameraman No. 1", date_created: "2026/06/01", description: "Karen Ley is a thirty five year old photographer, journalist, and cameraman.", alt_text: "", skip: false, height: -1.0},
	"7b8e4": {relative_filepath: "public/art/05_color/tashana_first_look.png", title: "Tashana", date_created: "2026/06/01", description: "Tashana Mondrian is a dancer and martial artist that carries a mop on her back.", alt_text: "", skip: false, height: -1.0},
	"a01bf": {relative_filepath: "public/art/05_color/starlight_serenade.png", title: "Starlight Serenade", date_created: "2026/06/01", description: "Slate orders a meal with the Wisdom Chicken (left), June approaches the elevator button (right)", alt_text: "", skip: false, height: -1.0},
	"ebb56": {relative_filepath: "public/art/05_color/square.png", title: "Square", date_created: "2026/06/01", description: "Womanspider began as an ordinary spider, but was bit by a woman and now fights crime using a sword and shield. The haircut was by request", alt_text: "", skip: false, height: -1.0},
	"d6d02": {relative_filepath: "public/art/05_color/slate_sketches.png", title: "Slate Sketches", date_created: "2026/06/01", description: "Founder of the Friday Night Knockout Tournament.", alt_text: "", skip: false, height: -1.0},
	"31b9c": {relative_filepath: "public/art/05_color/lola.png", title: "Lola", date_created: "2026/06/01", description: "Do not feed the... huh?", alt_text: "", skip: false, height: -1.0},
	"aba22": {relative_filepath: "public/art/05_color/laura_sketches.png", title: "Laura Sketches", date_created: "2026/06/01", description: "Laura and acquaintances before her career in the Friday Night Knockout Tournament. Naturally blonde and Canadian, she lives with her parents in Brazil and dyes her hair every week.", alt_text: "", skip: false, height: -1.0},
	"b98c1": {relative_filepath: "public/art/05_color/godot_sketches.png", title: "Godot Sketches", date_created: "2026/06/01", description: "Godot, hailing from Singapore, is a high school student that now finds himself in the body of a chicken.", alt_text: "", skip: false, height: -1.0},
	"96823": {relative_filepath: "public/art/05_color/business_casual.png", title: "Business Casual", date_created: "2026/06/01", description: "Someone wearing a Friday Night Knockout Tournament themed jacket.", alt_text: "", skip: false, height: -1.0},
	"bb296": {relative_filepath: "public/art/05_color/of_rats_and_men.png", title: "Of Rats And Men", date_created: "2026/06/01", description: "The first and second designs for Jerome the rat.", alt_text: "", skip: false, height: -1.0},
	"c55ad": {relative_filepath: "public/art/05_color/momo_sgt_pepper.png", title: "Momo Sgt. Pepper", date_created: "2026/06/01", description: "Momo joins Sgt. Pepper's Lonely Hearts Club Band after meeting the Beatles.", alt_text: "", skip: false, height: -1.0},
	"5402f": {relative_filepath: "public/art/05_color/duolingo.png", title: "Duolingo", date_created: "2026/06/01", description: "Duolingo at the Bob Ross studio.", alt_text: "", skip: false, height: -1.0},
	"269b2": {relative_filepath: "public/art/05_color/conversation.png", title: "Conversation", date_created: "2026/06/01", description: "A casual discussion between Slate and June, the president of the Bone Republic.", alt_text: "", skip: false, height: -1.0},
	"02cf4": {relative_filepath: "public/art/00_illustrations/4_suplex_final.png", title: "Suplex", date_created: "2026/06/01", description: "Slate suplexing Laura.", alt_text: "", skip: false, height: -1.0},
	"9def6": {relative_filepath: "public/art/00_illustrations/3_check_in_final.png", title: "Check-In", date_created: "2026/06/01", description: "A state governmental building repurposed to act as the Friday Night Knockout Tournament office.", alt_text: "", skip: false, height: -1.0},
	"9248b": {relative_filepath: "public/art/00_illustrations/2_nap_final.png", title: "Nap", date_created: "2026/06/01", description: "Rocco and Elena, five years after Rocco takes a position as a cameraman for the Friday Night Knockout Tournament.", alt_text: "", skip: false, height: -1.0},
	"d8d27": {relative_filepath: "public/art/00_illustrations/1_sunset_drive.png", title: "Beautiful Saturday", date_created: "2026/06/01", description: "Pictured from left to right: Unknown Corrupted Individual, Unknown Driver, Unknown Mole Person, June (president of the Bone Republic), and Tim.", alt_text: "", skip: false, height: -1.0},
	"52b52": {relative_filepath: "public/art/00_illustrations/0_gar.png", title: "Gar", date_created: "2026/06/01", description: "The Gar-Man can be found in Crater Lake National Park.", alt_text: "", skip: false, height: 55.0},
	"c771e": {relative_filepath: "public/art/10_black_and_white/bike_path.png", title: "Bike Path", date_created: "2026/06/09", description: "It's all outlined in here, take a look", alt_text: "", skip: false, height: -1.0},
	"55d37": {relative_filepath: "public/art/05_color/running_hawaiian_shirt.png", title: "Running", date_created: "2026/06/10", description: "Always be careful in areas with vampires: bring a friend and prepare your escape.", alt_text: "", skip: false, height: -1.0},
	"e5278": {relative_filepath: "public/art/05_color/ratman.png", title: "Ratman", date_created: "2026/07/16", description: "", alt_text: "", skip: false, height: -1.0},
	"b18d8": {relative_filepath: "public/art/08_pixel_art/sabrina_carpenter.png", title: "Sabrina Carpenter", date_created: "2026/07/16", description: "", alt_text: "", skip: false, height: 25.0},
	"f1486": {relative_filepath: "public/art/08_pixel_art/sabreama_carpenter.png", title: "Sabreama Carpenter", date_created: "2026/07/16", description: "", alt_text: "", skip: false, height: 25.0},
	"5733b": {relative_filepath: "public/art/25_high_quality_sets/artemis_ii.png", title: "Artemis II Mix", date_created: "2026/07/17", description: "", alt_text: "", skip: false, height: 40.0},
	"6543d": {relative_filepath: "public/art/20_high_quality_mixes/siiva_2.png", title: "SiIvaGunner Fans When the Channel Is Ending For the 37th Time", date_created: "2026/07/17", description: "The original soundtrack from SiIvaGunner Fans When the Channel Is Ending for the 37th Time, an unreleased DS game from 2009. The game involves the events leading up to, during, and after a theoretical High Quality Shortage. From Wikipedia (https://en.wikipedia.org/wiki/SiIvaGunner) under Creative Commons Attribution CC-BY-SA 3.0 (https://creativecommons.org/licenses/by-sa/3.0/legalcode)", alt_text: "", skip: false, height: 12.0},
	"4e348": {relative_filepath: "public/art/20_high_quality_mixes/siiva_6.png", title: "SiIva6unner's This Mix Contains a High Concentration of Quality Music", date_created: "2026/07/17", description: "A list in case of emergency, stored in the High Quality Vault in anticipation for the High Quality Shortage. This list contains high grade tracks, and was broadcast during the event. From Wikipedia (https://en.wikipedia.org/wiki/SiIvaGunner) under Creative Commons Attribution CC-BY-SA 3.0 (https://creativecommons.org/licenses/by-sa/3.0/legalcode)", alt_text: "", skip: false, height: 12.0},
	"07678": {relative_filepath: "public/art/20_high_quality_mixes/siiva_3.png", title: "SiIvaGunner's Knights of the Grand Table", date_created: "2026/06/17", description: "A leaked collection of tracks supposedly played during Knights of the Grand Table meetings. The Knights of the Grand Table allegedly are are an alliance and underground union of SiIvaGunner contributors that maintain the quality of the channel high. From Wikipedia (https://en.wikipedia.org/wiki/SiIvaGunner) under Creative Commons Attribution CC-BY-SA 3.0 (https://creativecommons.org/licenses/by-sa/3.0/legalcode)", alt_text: "", skip: false, height: 12.0},
	"30c26": {relative_filepath: "public/art/20_high_quality_mixes/siiva_0.png", title: "SiIvaGunner's Grand Halation", date_created: "2026/06/17", description: "Unreleased", alt_text: "", skip: false, height: 12.0},
	"6eba1": {relative_filepath: "public/art/08_pixel_art/xenomorph_leaping.png", title: "Xenomorph Leaping", date_created: "2026/11/22", description: "", alt_text: "", skip: false, height: -1.0},
	"e3bbb": {relative_filepath: "public/art/05_color/great_catch.png", title: "Great Catch", date_created: "2026/11/22", description: "", alt_text: "", skip: false, height: -1.0},
	"c1dbc": {relative_filepath: "public/art/40_work_in_progress/bus_stop_question.png", title: "Mysterious Figure Offering a Man Water", date_created: "2026/11/22", description: "", alt_text: "", skip: false, height: -1.0},
	"0ed11": {relative_filepath: "public/art/40_work_in_progress/swerve.png", title: "Car Swerving With Lunch Inside", date_created: "2026/11/22", description: "", alt_text: "", skip: false, height: -1.0},
	"0c570": {relative_filepath: "public/art/05_color/socrates_plugin_logo.png", title: "Socrates Plugin Logo", date_created: "2026/11/22", description: "", alt_text: "", skip: false, height: -1.0},
	"9a900": {relative_filepath: "public/art/05_color/thursday_night_takeout_marie_curries_flavor_cover.png", title: "Thursday Night Takeout Marie Curries Flavor Cover", date_created: "2026/11/22", description: "", alt_text: "", skip: false, height: -1.0},
	"4e36a": {relative_filepath: "public/art/26_study_guide_covers/networking_cover.png", title: "Networking Cover", date_created: "2026/11/22", description: "", alt_text: "", skip: false, height: -1.0},
	"b6299": {relative_filepath: "public/art/26_study_guide_covers/operating_systems_ii_cover.png", title: "Operating Systems Finale Guide Cover", date_created: "2026/11/22", description: "", alt_text: "", skip: false, height: -1.0},
	"8b256": {relative_filepath: "public/art/05_color/labs_cover.png", title: "Labs Cover", date_created: "2026/06/17", description: "", alt_text: "", skip: false, height: -1.0},
	"b28b8": {relative_filepath: "public/art/30_whiteboard/tree.png", title: "Aubrey Goes on a Hike", date_created: "2026/11/22", description: "", alt_text: "", skip: false, height: -1.0},
	"2828e": {relative_filepath: "public/art/30_whiteboard/tahoe.png", title: "VP in Charge While Madame President Camping", date_created: "2026/11/22", description: "", alt_text: "", skip: false, height: 50.0},
	"81716": {relative_filepath: "public/art/30_whiteboard/poncho.png", title: "Man Wears Poncho: Temperature Right", date_created: "2026/11/22", description: "", alt_text: "", skip: false, height: 50.0},
	"d194e": {relative_filepath: "public/art/30_whiteboard/plan.png", title: "How to Survive the Robot Apocalypse", date_created: "2026/11/22", description: "You can always try and wait it out, but there's only so much Subway stock to eat.", alt_text: "", skip: false, height: 50.0},
	"7e21f": {relative_filepath: "public/art/30_whiteboard/lang.png", title: "Dr. Lang (M.D. Pending)'s Medicinal Menagerie", date_created: "2026/11/22", description: "", alt_text: "", skip: false, height: 50.0},
	"b34b0": {relative_filepath: "public/art/30_whiteboard/introspect.png", title: "Introspection", date_created: "2026/11/22", description: "", alt_text: "", skip: false, height: 50.0},
	"cf6f8": {relative_filepath: "public/art/30_whiteboard/bag.png", title: "Encounter on a Hike", date_created: "2026/11/22", description: "", alt_text: "", skip: false, height: 50.0},
	"52450": {relative_filepath: "public/art/12_black_and_white_paper/codegnat_studios.png", title: "Codegnat Studios", date_created: "2026/11/26", description: "The original designs for the Codegnat Studios logo", alt_text: "", skip: false, height: -1.0},
	"a9e83": {relative_filepath: "public/art/11_color_paper/bus_stop.png", title: "Bus Stop", date_created: "2026/11/26", description: "", alt_text: "", skip: false, height: -1.0},
	"9d98e": {relative_filepath: "public/art/12_black_and_white_paper/fnk_banner_drafts.png", title: "Friday Night Knockout Banner Drafts", date_created: "2026/11/26", description: "", alt_text: "", skip: false, height: -1.0},
	"632d2": {relative_filepath: "public/art/12_black_and_white_paper/laura_not_fully_inked.png", title: "Laura Not Fully Inked", date_created: "2026/11/28", description: "", alt_text: "", skip: false, height: 32.0},
	"1efb7": {relative_filepath: "public/art/12_black_and_white_paper/friday_night_knockout_cast_sketch.png", title: "Friday Night Knockout Cast Sketch", date_created: "2026/11/28", description: "", alt_text: "", skip: false, height: -1.0},
	"e19ac": {relative_filepath: "public/art/12_black_and_white_paper/cameraman.png", title: "Cameraman", date_created: "2026/11/28", description: "Cameraman enjoys the beach and rolling while hiking", alt_text: "", skip: false, height: -1.0},
	"5e600": {relative_filepath: "public/art/11_color_paper/azusa.png", title: "Azusa", date_created: "2026/11/28", description: "", alt_text: "", skip: false, height: 16.0},
	"34a8b": {relative_filepath: "public/art/15_panels/7_responsibility.png", title: "Responsibility", date_created: "2026/11/25", description: "", alt_text: "", skip: false, height: -1.0},
	"478bf": {relative_filepath: "public/art/15_panels/6_banana_bread_0.png", title: "Banana Bread Week", date_created: "2026/11/25", description: "People baking banana bread gain the ability to see people's thoughts. This is good", alt_text: "", skip: false, height: -1.0},
	"72e38": {relative_filepath: "public/art/15_panels/4_planning.png", title: "Planning", date_created: "2026/11/25", description: "", alt_text: "", skip: false, height: -1.0},
	"9e42d": {relative_filepath: "public/art/15_panels/3_common_interest.png", title: "Common Interest", date_created: "2026/11/25", description: "Smoking is not allowed in Costco", alt_text: "", skip: false, height: -1.0},
	"ecf52": {relative_filepath: "public/art/15_panels/1_hitboxes.png", title: "Hitboxes", date_created: "2026/11/25", description: "A system with seemingly normal behavior might have discrepancies invisible at first glance.", alt_text: "", skip: false, height: -1.0},
	"5bca7": {relative_filepath: "public/art/15_panels/0_whole_foods.png", title: "Whole Foods", date_created: "2026/11/25", description: "'During training, biases may emerge as a result of unprocessed training data. There are many techni...'", alt_text: "", skip: false, height: -1.0},
	"9b8d2": {relative_filepath: "public/art/12_black_and_white_paper/azusa_smiling.png", title: "Azusa Smiling", date_created: "2026/11/28", description: "Azusa is now found and smiling", alt_text: "", skip: false, height: -1.0},
	"10449": {relative_filepath: "public/art/30_whiteboard/conversation_starting.png", title: "Confirmed: Javascript Okay", date_created: "2026/12/02", description: "", alt_text: "", skip: false, height: 80.0},
	"c0f7a": {relative_filepath: "public/art/26_study_guide_covers/operating_systems_cover.png", title: "Operating Systems Guide Cover", date_created: "2026/11/22", description: "", alt_text: "", skip: false, height: -1.0},
	"c5443": {relative_filepath: "public/art/26_study_guide_covers/probability.png", title: "Probability Final Guide Cover", date_created: "2026/12/03", description: "", alt_text: "", skip: false, height: -1.0},
	"61114": {relative_filepath: "public/art/15_panels/season_of_wheat.png", title: "Season of Wheat", date_created: "2026/12/27", description: "", alt_text: "", skip: false, height: -1.0},
	"c5d76": {relative_filepath: "public/art/15_panels/dinner_with_sabrina.png", title: "Dinner With Sabrina", date_created: "2026/12/27", description: "", alt_text: "", skip: false, height: -1.0},
	"0c662": {relative_filepath: "public/art/15_panels/good_loan.png", title: "Good Loan", date_created: "2026/12/27", description: "", alt_text: "", skip: false, height: -1.0},
	"50998": {relative_filepath: "public/art/15_panels/breakfast.png", title: "Breakfast", date_created: "2026/12/27", description: "", alt_text: "", skip: false, height: -1.0},
	"8eac5": {relative_filepath: "public/art/15_panels/at_the_moment.png", title: "At the Moment", date_created: "2026/12/27", description: "", alt_text: "", skip: false, height: -1.0},
	"ec56c": {relative_filepath: "public/art/15_panels/35_mm.png", title: "35 Mm", date_created: "2026/12/27", description: "", alt_text: "", skip: false, height: -1.0},
	"8d539": {relative_filepath: "public/art/15_panels/dinner_drawing.png", title: "Dinner Drawing", date_created: "2026/12/27", description: "", alt_text: "", skip: false, height: -1.0},
	"f3cee": {relative_filepath: "public/art/15_panels/drive_back.png", title: "Drive Back", date_created: "2026/12/27", description: "", alt_text: "", skip: false, height: -1.0},
	"a1a94": {relative_filepath: "public/art/15_panels/prep.png", title: "Prep", date_created: "2026/12/27", description: "", alt_text: "", skip: false, height: -1.0},
	"5a910": {relative_filepath: "public/art/15_panels/breakfast_on_the_mind.png", title: "Breakfast On the Mind", date_created: "2026/12/27", description: "", alt_text: "", skip: false, height: -1.0},

}

/**
 *
 * @param {string} contents
 * @param {CanvasRenderingContext2D} context
 * @param {number} current_y_offset
 * @param {number} font_size
 * @param {number} padding
 */
function wrapText(contents, context, current_y_offset, font_size, padding) {
    let safe_line= "";
    let current_line_index = 0;

    const words = contents.split(" ");

    const canvas_width = context.canvas.width - padding * 2;

    for(const word of words) {
        const current_line = safe_line + (safe_line.length > 0 ? " " : "") + word;

        if(context.measureText(current_line).width > canvas_width) {
            if(context.measureText(word).width > canvas_width) {
                let remaining_word = word;

                for(const character of word) {
                    const current_line = safe_line + character;

                    if(context.measureText(current_line).width > canvas_width) {
                        context.fillText(safe_line, padding, current_y_offset);
                        current_line_index++;
                        current_y_offset += font_size * 1.2;
                        safe_line = remaining_word;
                        break;
                    } else {
                        remaining_word = remaining_word.substring(1);
                        safe_line = current_line;
                    }
                }
            } else {
                context.fillText(safe_line, padding, current_y_offset);
                current_line_index++;
                current_y_offset += font_size * 1.2;
                safe_line = word;
            }
        } else {
            safe_line = current_line;
        }
    }

    context.fillText(safe_line, 40, current_y_offset);

    current_y_offset += font_size * 1.2;

    return current_y_offset;
}

function main() {
    let controls;

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(75, window.innerWidth / window.innerHeight, 0.1, 1000);

    scene.background = new THREE.Color(0xf2e5df);

    const renderer = new THREE.WebGLRenderer({antialias: true});
    renderer.setSize(window.innerWidth, window.innerHeight);
    document.body.appendChild(renderer.domElement);

    controls = new MapControls(camera, renderer.domElement);

    controls.enableDamping = true;
    controls.dampingFactor = 0.05;

    controls.screenSpacePanning = true;

    controls.minDistance = 1;
    controls.maxDistance = 10;

    controls.zoomToCursor = true;

    // controls.maxPolarAngle = Math.PI / 2;

    const initial_camera_y = 1;
    const initial_camera_z = 4;

    controls.target.set(0, initial_camera_y, 0);
    camera.position.set(0, initial_camera_y, initial_camera_z);
    controls.update();

    const dirLight1 = new THREE.DirectionalLight(0xffffff, 3);
    dirLight1.position.set( 1, 1, 1 );
    scene.add( dirLight1 );

    const dirLight2 = new THREE.DirectionalLight(0x002288, 3);
    dirLight2.position.set( - 1, - 1, - 1 );
    scene.add( dirLight2 );

    const ambientLight = new THREE.AmbientLight(0x555555);
    scene.add( ambientLight );

    window.addEventListener('resize', () => onWindowResize(camera, renderer));

    createBox(scene, null, 'resources/textures/beige_wall.jpg', 14, 8, 1, 0,2, 0)
    createBox(scene, null, 'resources/textures/dark_wood.jpg', 3, 0.7, 0.8, 0, -1.75, 5.7);

    const url = new URL(window.location.href);
    const initial_query = url.searchParams.get("q");
    const decoded_query = decodeURIComponent(initial_query)
    const query = decoded_query.split("/")
    const artwork_reference_id = query[query.length - 1]

    if(initial_query != null && DATA[artwork_reference_id] !== undefined) {
        const height = DATA[artwork_reference_id].height
        createFramedPiece(scene, artwork_reference_id, height)
    }

    if(artwork_reference_id === "write_in") {
       const loader = new GLTFLoader();

        loader.load( '/resources/models/folding_table.glb', function ( gltf ) {

          scene.add( gltf.scene );

          gltf.scene.scale.set(2.5, 2.5, 2.5)
          gltf.scene.position.set(0, -2.0, -1.5)

        }, undefined, function ( error ) {

          console.error( error );

        } );
    }

    // const floor_geometry = new THREE.BoxGeometry(10, 0.5, 10);
    // const floor_material = new THREE.MeshBasicMaterial({ color: 0xf2e5df });
    // const floor = new THREE.Mesh(floor_geometry, floor_material);
    // floor.position.set(0, -2, 0)
    // scene.add(floor);

    // const loader = new GLTFLoader();
    //
    //  loader.load( '/resources/models/planter.glb', function ( gltf ) {
    //
    //    scene.add( gltf.scene );
    //
    //    gltf.scene.position.set(0, -1.5, 8.25)
    //
    //  }, undefined, function ( error ) {
    //
    //    console.error( error );
    //
    //  } );
    //
    //  createBox(scene, null, 'resources/textures/dark_wood.jpg', 3, 0.7, 0.8, 0, -1.75, 10.7);

    function animate(time) {
        controls.update();

        renderer.render(scene, camera);
    }

    renderer.setAnimationLoop(animate);
}

function onWindowResize(camera, renderer) {
    camera.aspect = window.innerWidth / window.innerHeight;
    camera.updateProjectionMatrix();

    renderer.setSize( window.innerWidth, window.innerHeight );
}

async function createFramedPiece(scene, artwork_reference_id, height, inner_border=0.25, frame_border=0.1) {
    const loader = new THREE.TextureLoader();

    const font = new FontFace("imperial", "url(/public/fonts/imperial.woff2)")

    const [artwork_texture, _] = await Promise.all([
            new Promise( (resolve, reject) => {
            const texture = loader.load(DATA[artwork_reference_id].relative_filepath, () => { resolve(texture) })
        }),
        font.load()
    ])

    const texture_width = artwork_texture.width;
    const texture_height = artwork_texture.height;

    console.log(height)

    if(height < 0) {
        height = texture_width > texture_height ? 21.59 : 27.94
    }

    console.log(height)

    height /= 20

    console.log(height)

    const aspect_ratio = texture_width / texture_height;
    const final_width = height * aspect_ratio;
    const final_height = height;

    const artwork_geometry = new THREE.PlaneGeometry(final_width, final_height);
    const artwork_material = new THREE.MeshBasicMaterial({ map: artwork_texture });
    const artwork = new THREE.Mesh(artwork_geometry, artwork_material);

    artwork_texture.minFilter = THREE.LinearMipmapNearestFilter;
    artwork_texture.colorSpace = THREE.SRGBColorSpace;

    scene.add(artwork);

    const frame_origin_y = 1
    const frame_origin_z = 0.5

    const frame_width = final_width + inner_border * 2
    const frame_height = final_height + inner_border * 2
    const frame_depth = 0.2

    const frame = createBox(scene, new THREE.Color(0xf5eae4), null, frame_width, frame_height, frame_depth, 0, frame_origin_y, frame_origin_z);
    createBox(scene, null, 'resources/textures/dark_wood.jpg', frame_width + frame_border * 2, frame_border, frame_depth + 0.05, 0, frame_height / 2 + frame_border / 2, 0, frame);
    createBox(scene, null, 'resources/textures/dark_wood.jpg', frame_width + frame_border * 2, frame_border, frame_depth + 0.05, 0, -(frame_height / 2 + frame_border / 2), 0, frame);
    createBox(scene, null, 'resources/textures/dark_wood.jpg', frame_border, frame_height, frame_depth + 0.05, -(frame_width / 2 + frame_border / 2), 0, 0, frame);
    createBox(scene, null, 'resources/textures/dark_wood.jpg', frame_border, frame_height, frame_depth + 0.05, frame_width / 2 + frame_border / 2, 0, 0, frame);

    frame.add(artwork);
    artwork.position.set(0, 0, frame_depth / 2 + 0.01);

    const canvas = document.createElement('canvas');
    const context = canvas.getContext('2d');
    canvas.width = 1000;
    canvas.height = 1410;
    context.fillStyle = "#f5eae4";
    context.fillRect(0, 0, canvas.width, canvas.height);
    context.fillStyle = "#000000";
    context.font = "normal 900 100px imperial";
    const current_offset = wrapText(DATA[artwork_reference_id].title, context, 120, 100, 40);
    context.font = "55px arial";
    wrapText(DATA[artwork_reference_id].description, context, current_offset, 55, 40);

    const info_texture = new THREE.CanvasTexture(canvas);

    const info_width = 1 / 2
    const info_height = 1.41 / 2

    const info_geometry = new THREE.PlaneGeometry(info_width, info_height);
    const info_material = new THREE.MeshBasicMaterial({ map: info_texture });
    const info_object = new THREE.Mesh(info_geometry, info_material);

    scene.add(info_object);
    frame.add(info_object);

    info_object.position.set(frame_width / 2 + info_width / 2 + frame_border + 0.25, -(frame_height / 2 + frame_border) + info_height / 2, 0.01);

    // const glass_material = new THREE.MeshPhysicalMaterial({ roughness: 0, transmission: 1, thickness: 0 });
    // const glass = createBox(scene, null, null, frame_width, frame_height, 0.025, 0, 0, 0.1, frame, glass_material);
    // glass.material.set(glass_material);
    //
    // frame.add(glass)
}

function createBox(
    scene,
    color=null,
    texture_src=null,
    width=1,
    height=1,
    depth=1,
    x=0,
    y=0,
    z=0,
    parent=null,
    material=null) {
    const geometry = new THREE.BoxGeometry(width, height, depth);

    if(material == null) {
        material = new THREE.MeshBasicMaterial();
    }

    if(color != null) {
       material.color = color;
    } else if(texture_src != null) {
        const loader = new THREE.TextureLoader();
        const texture = loader.load(texture_src);
        texture.colorSpace = THREE.SRGBColorSpace;
        material.map = texture;
    }

    const object = new THREE.Mesh(geometry, material);

    scene.add(object);

    if(parent != null) {
        parent.add(object);
    }

    object.position.set(x, y, z);

    return object;
}

main();