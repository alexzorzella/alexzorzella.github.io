import * as THREE from 'three';

import { MapControls } from 'three/addons/controls/MapControls.js';
import { GLTFLoader } from 'three/addons/loaders/GLTFLoader.js';

const DATA = {
	"34a8b": {title: "public\art\15_panels\7_responsibility.png", date_created: "7 Responsibility", description: "2026/11/30"},
	"478bf": {title: "public\art\15_panels\6_banana_bread_0.png", date_created: "6 Banana Bread 0", description: "2026/11/30"},
	"76bb5": {title: "public\art\15_panels\5_robotics.png", date_created: "5 Robotics", description: "2026/11/30"},
	"72e38": {title: "public\art\15_panels\4_planning.png", date_created: "4 Planning", description: "2026/11/30"},
	"9e42d": {title: "public\art\15_panels\3_common_interest.png", date_created: "3 Common Interest", description: "2026/11/30"},
	"ecf52": {title: "public\art\15_panels\1_hitboxes.png", date_created: "1 Hitboxes", description: "2026/11/30"},
	"5bca7": {title: "public\art\15_panels\0_whole_foods.png", date_created: "0 Whole Foods", description: "2026/11/30"},
	"632d2": {title: "public\art\12_black_and_white_paper\laura_not_fully_inked.png", date_created: "Laura Not Fully Inked", description: "2026/11/30"},
	"1efb7": {title: "public\art\12_black_and_white_paper\friday_night_knockout_cast_sketch.png", date_created: "Friday Night Knockout Cast Sketch", description: "2026/11/30"},
	"9d98e": {title: "public\art\12_black_and_white_paper\fnk_banner_drafts.png", date_created: "Fnk Banner Drafts", description: "2026/11/30"},
	"52450": {title: "public\art\12_black_and_white_paper\codegnat_studios.png", date_created: "Codegnat Studios", description: "2026/11/30"},
	"e19ac": {title: "public\art\12_black_and_white_paper\cameraman.png", date_created: "Cameraman", description: "2026/11/30"},
	"a9e83": {title: "public\art\11_color_paper\bus_stop.png", date_created: "Bus Stop", description: "2026/11/30"},
	"9b8d2": {title: "public\art\12_black_and_white_paper\azusa_smiling.png", date_created: "Azusa Smiling", description: "2026/11/30"},
	"5e600": {title: "public\art\11_color_paper\azusa.png", date_created: "Azusa", description: "2026/11/30"},
	"0ed11": {title: "public\art\40_work_in_progress\swerve.png", date_created: "Swerve", description: "2026/11/23"},
	"c1dbc": {title: "public\art\40_work_in_progress\bus_stop_question.png", date_created: "Bus Stop Question", description: "2026/11/23"},
	"b28b8": {title: "public\art\30_whiteboard\tree.png", date_created: "Tree", description: "2026/11/23"},
	"2828e": {title: "public\art\30_whiteboard\tahoe.png", date_created: "Tahoe", description: "2026/11/23"},
	"81716": {title: "public\art\30_whiteboard\poncho.png", date_created: "Poncho", description: "2026/11/23"},
	"d194e": {title: "public\art\30_whiteboard\plan.png", date_created: "Plan", description: "2026/11/23"},
	"7e21f": {title: "public\art\30_whiteboard\lang.png", date_created: "Lang", description: "2026/11/23"},
	"b34b0": {title: "public\art\30_whiteboard\introspect.png", date_created: "Introspect", description: "2026/11/23"},
	"cf6f8": {title: "public\art\30_whiteboard\bag.png", date_created: "Bag", description: "2026/11/23"},
	"b6299": {title: "public\art\26_study_guide_covers\operating_systems_ii_cover.png", date_created: "Operating Systems Ii Cover", description: "2026/11/23"},
	"d8c6c": {title: "public\art\26_study_guide_covers\operating_systems_cover.png", date_created: "Operating Systems Cover", description: "2026/11/23"},
	"4e36a": {title: "public\art\26_study_guide_covers\networking_cover.png", date_created: "Networking Cover", description: "2026/11/23"},
	"6eba1": {title: "public\art\08_pixel_art\xenomorph_leaping.png", date_created: "Xenomorph Leaping", description: "2026/11/23"},
	"b18d8": {title: "public\art\08_pixel_art\sabrina_carpenter.png", date_created: "Sabrina Carpenter", description: "2026/11/23"},
	"f1486": {title: "public\art\08_pixel_art\sabreama_carpenter.png", date_created: "Sabreama Carpenter", description: "2026/11/23"},
	"9a900": {title: "public\art\05_color\thursday_night_takeout_marie_curries_flavor_cover.png", date_created: "Thursday Night Takeout Marie Curries Flavor Cover", description: "2026/11/23"},
	"0c570": {title: "public\art\05_color\socrates_plugin_logo.png", date_created: "Socrates Plugin Logo", description: "2026/11/23"},
	"e5278": {title: "public\art\05_color\ratman.png", date_created: "Ratman", description: "2026/11/23"},
	"bb296": {title: "public\art\05_color\of_rats_and_men.png", date_created: "of Rats And Men", description: "2026/11/23"},
	"c55ad": {title: "public\art\05_color\momo_sgt_pepper.png", date_created: "Momo Sgt Pepper", description: "2026/11/23"},
	"8b256": {title: "public\art\05_color\labs_cover.png", date_created: "Labs Cover", description: "2026/11/23"},
	"e3bbb": {title: "public\art\05_color\great_catch.png", date_created: "Great Catch", description: "2026/11/23"},
	"5402f": {title: "public\art\05_color\duolingo.png", date_created: "Duolingo", description: "2026/11/23"},
	"269b2": {title: "public\art\05_color\conversation.png", date_created: "Conversation", description: "2026/11/23"},
	"daf5b": {title: "public\art\11_color_paper\check_in_montage.png", date_created: "Check In Montage", description: "2026/11/23"},
	"5733b": {title: "public\art\25_high_quality_sets\artemis_ii.png", date_created: "Artemis Ii", description: "2026/09/17"},
	"4e348": {title: "public\art\20_high_quality_mixes\siiva_6.png", date_created: "Siiva 6", description: "2026/09/17"},
	"9dd73": {title: "public\art\20_high_quality_mixes\siiva_5.png", date_created: "Siiva 5", description: "2026/09/17"},
	"07678": {title: "public\art\20_high_quality_mixes\siiva_3.png", date_created: "Siiva 3", description: "2026/09/17"},
	"6543d": {title: "public\art\20_high_quality_mixes\siiva_2.png", date_created: "Siiva 2", description: "2026/09/17"},
	"30c26": {title: "public\art\20_high_quality_mixes\siiva_0.png", date_created: "Siiva 0", description: "2026/09/17"},
	"c771e": {title: "public\art\10_black_and_white\bike_path.png", date_created: "Bike Path", description: "2026/09/17"},
	"55d37": {title: "public\art\05_color\running_hawaiian_shirt.png", date_created: "Running Hawaiian Shirt", description: "2026/09/17"},
	"37498": {title: "public\art\30_whiteboard\time_travel_cat.png", date_created: "Time Travel Cat", description: "2026/04/03"},
	"5f8cb": {title: "public\art\30_whiteboard\rocco_and_elena_post_time_travel.png", date_created: "Rocco And Elena Post Time Travel", description: "2026/04/03"},
	"8ee9a": {title: "public\art\30_whiteboard\rocco_and_elena.png", date_created: "Rocco And Elena", description: "2026/04/03"},
	"cb2b6": {title: "public\art\30_whiteboard\meowna_lisa.png", date_created: "Meowna Lisa", description: "2026/04/03"},
	"9332c": {title: "public\art\30_whiteboard\legally_blonde_movie_night.png", date_created: "Legally Blonde Movie Night", description: "2026/04/03"},
	"d1d80": {title: "public\art\30_whiteboard\frog_genie_and_tess.png", date_created: "Frog Genie And Tess", description: "2026/04/03"},
	"fa5c8": {title: "public\art\30_whiteboard\bartholomew_and_scranklet.png", date_created: "Bartholomew And Scranklet", description: "2026/04/03"},
	"6d0bc": {title: "public\art\20_high_quality_mixes\siiva_4.png", date_created: "Siiva 4", description: "2026/04/03"},
	"0f87b": {title: "public\art\12_black_and_white_paper\wedding_ring.png", date_created: "Wedding Ring", description: "2026/04/03"},
	"97626": {title: "public\art\12_black_and_white_paper\toaster.png", date_created: "Toaster", description: "2026/04/03"},
	"83217": {title: "public\art\10_black_and_white\taylor.png", date_created: "Taylor", description: "2026/04/03"},
	"04a7e": {title: "public\art\10_black_and_white\snuffler_s_bluff_ratman_at_sign.png", date_created: "Snuffler S Bluff Ratman At Sign", description: "2026/04/03"},
	"88e1c": {title: "public\art\10_black_and_white\snuffler_s_bluff.png", date_created: "Snuffler S Bluff", description: "2026/04/03"},
	"69e3b": {title: "public\art\10_black_and_white\sharkman.png", date_created: "Sharkman", description: "2026/04/03"},
	"702b9": {title: "public\art\12_black_and_white_paper\refrigerator.png", date_created: "Refrigerator", description: "2026/04/03"},
	"8fa85": {title: "public\art\10_black_and_white\ratman_models.png", date_created: "Ratman Models", description: "2026/04/03"},
	"caf89": {title: "public\art\10_black_and_white\ratman_5.png", date_created: "Ratman 5", description: "2026/04/03"},
	"c911d": {title: "public\art\12_black_and_white_paper\ratman_2.png", date_created: "Ratman 2", description: "2026/04/03"},
	"148a1": {title: "public\art\12_black_and_white_paper\ratman_1.png", date_created: "Ratman 1", description: "2026/04/03"},
	"ae665": {title: "public\art\11_color_paper\rat_slayer.png", date_created: "Rat Slayer", description: "2026/04/03"},
	"84e7a": {title: "public\art\10_black_and_white\rat_concept.png", date_created: "Rat Concept", description: "2026/04/03"},
	"d2ee5": {title: "public\art\12_black_and_white_paper\metafight_wisdom_chicken.png", date_created: "Metafight Wisdom Chicken", description: "2026/04/03"},
	"da9d5": {title: "public\art\12_black_and_white_paper\metafight_unused_menu_sprites.png", date_created: "Metafight Unused Menu Sprites", description: "2026/04/03"},
	"8b91c": {title: "public\art\12_black_and_white_paper\metafight_menu_sprites.png", date_created: "Metafight Menu Sprites", description: "2026/04/03"},
	"bb47c": {title: "public\art\12_black_and_white_paper\metafight_menu_art_bandage.png", date_created: "Metafight Menu Art Bandage", description: "2026/04/03"},
	"08f54": {title: "public\art\12_black_and_white_paper\metafight_lightning.png", date_created: "Metafight Lightning", description: "2026/04/03"},
	"5be44": {title: "public\art\12_black_and_white_paper\metafight_bone_zone_master.png", date_created: "Metafight Bone Zone Master", description: "2026/04/03"},
	"01155": {title: "public\art\10_black_and_white\inquiry.png", date_created: "Inquiry", description: "2026/04/03"},
	"1cb16": {title: "public\art\10_black_and_white\iced_tea.png", date_created: "Iced Tea", description: "2026/04/03"},
	"b5e05": {title: "public\art\10_black_and_white\her_cooking.png", date_created: "Her Cooking", description: "2026/04/03"},
	"83001": {title: "public\art\10_black_and_white\gaming_truck.png", date_created: "Gaming Truck", description: "2026/04/03"},
	"9d214": {title: "public\art\10_black_and_white\elesh_morn.png", date_created: "Elesh Morn", description: "2026/04/03"},
	"d75ec": {title: "public\art\11_color_paper\danitha.png", date_created: "Danitha", description: "2026/04/03"},
	"c0048": {title: "public\art\12_black_and_white_paper\court.png", date_created: "Court", description: "2026/04/03"},
	"b0a20": {title: "public\art\10_black_and_white\color_image.png", date_created: "Color Image", description: "2026/04/03"},
	"bcb31": {title: "public\art\10_black_and_white\campfire.png", date_created: "Campfire", description: "2026/04/03"},
	"5fc90": {title: "public\art\10_black_and_white\cameraman_no_1.png", date_created: "Cameraman No 1", description: "2026/04/03"},
	"7b8e4": {title: "public\art\05_color\tashana_first_look.png", date_created: "Tashana First Look", description: "2026/04/03"},
	"a01bf": {title: "public\art\05_color\starlight_serenade.png", date_created: "Starlight Serenade", description: "2026/04/03"},
	"ebb56": {title: "public\art\05_color\square.png", date_created: "Square", description: "2026/04/03"},
	"d6d02": {title: "public\art\05_color\slate_sketches.png", date_created: "Slate Sketches", description: "2026/04/03"},
	"31b9c": {title: "public\art\05_color\lola.png", date_created: "Lola", description: "2026/04/03"},
	"aba22": {title: "public\art\05_color\laura_sketches.png", date_created: "Laura Sketches", description: "2026/04/03"},
	"b98c1": {title: "public\art\05_color\godot_sketches.png", date_created: "Godot Sketches", description: "2026/04/03"},
	"96823": {title: "public\art\05_color\business_casual.png", date_created: "Business Casual", description: "2026/04/03"},
	"02cf4": {title: "public\art\00_illustrations\4_suplex_final.png", date_created: "4 Suplex Final", description: "2026/04/03"},
	"9def6": {title: "public\art\00_illustrations\3_check_in_final.png", date_created: "3 Check In Final", description: "2026/04/03"},
	"9248b": {title: "public\art\00_illustrations\2_nap_final.png", date_created: "2 Nap Final", description: "2026/04/03"},
	"d8d27": {title: "public\art\00_illustrations\1_sunset_drive.png", date_created: "1 Sunset Drive", description: "2026/04/03"},
	"52b52": {title: "public\art\00_illustrations\0_gar.png", date_created: "0 Gar", description: "2026/04/03"},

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

    createObject(scene, null, 'resources/textures/beige_wall.jpg', 14, 8, 1, 0,2, 0)
    createObject(scene, null, 'resources/textures/dark_wood.jpg', 3, 0.7, 0.8, 0, -1.75, 5.7);

    const url = new URL(window.location.href);
    const initial_query = url.searchParams.get("q");

    if(initial_query != null) {
        createFramedPiece(scene, decodeURIComponent(initial_query))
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
   //  createObject(scene, null, 'resources/textures/dark_wood.jpg', 3, 0.7, 0.8, 0, -1.75, 10.7);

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

async function createFramedPiece(scene, artwork_src, scale=2, inner_border=0.25, frame_border=0.1) {
    const query = artwork_src.split("/");
    const artwork_reference_id = query[query.length - 1].replace('.png','');

    const loader = new THREE.TextureLoader();

    const font = new FontFace("imperial", "url(/public/fonts/imperial.woff2)")

    const [artwork_texture, _] = await Promise.all([
            new Promise( (resolve, reject) => {
            const texture = loader.load(artwork_src, () => { resolve(texture) })
        }),
        font.load()
    ])

    const width = artwork_texture.width;
    const height = artwork_texture.height;
    const aspect_ratio = width / height;
    const final_width = scale * aspect_ratio;
    const final_height = scale;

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

    const frame = createObject(scene, new THREE.Color(0xf5eae4), null, frame_width, frame_height, frame_depth, 0, frame_origin_y, frame_origin_z);
    createObject(scene, null, 'resources/textures/dark_wood.jpg', frame_width + frame_border * 2, frame_border, frame_depth + 0.05, 0, frame_height / 2 + frame_border / 2, 0, frame);
    createObject(scene, null, 'resources/textures/dark_wood.jpg', frame_width + frame_border * 2, frame_border, frame_depth + 0.05, 0, -(frame_height / 2 + frame_border / 2), 0, frame);
    createObject(scene, null, 'resources/textures/dark_wood.jpg', frame_border, frame_height, frame_depth + 0.05, -(frame_width / 2 + frame_border / 2), 0, 0, frame);
    createObject(scene, null, 'resources/textures/dark_wood.jpg', frame_border, frame_height, frame_depth + 0.05, frame_width / 2 + frame_border / 2, 0, 0, frame);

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
    // const glass = createObject(scene, null, null, frame_width, frame_height, 0.025, 0, 0, 0.1, frame, glass_material);
    // glass.material.set(glass_material);
}

function createObject(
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