import * as THREE from 'three';

import { MapControls } from 'three/addons/controls/MapControls.js';
import { GLTFLoader } from 'three/addons/loaders/GLTFLoader.js';

const DATA = {
__DATA__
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
    //
    // frame.add(glass)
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