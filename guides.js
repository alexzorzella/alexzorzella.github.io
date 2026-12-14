import * as THREE from 'three';

let scene;
let loader;
let camera;
let renderer;
let visual;
let cover;

let texture_paths =
[
	"./public/guide_covers/economics_cover.png",
	"./public/guide_covers/math_of_computer_science_cover.jpg",
	"./public/guide_covers/networking_cover.png",
	"./public/guide_covers/networking_packed_ii_cover.png",
	"./public/guide_covers/operating_systems_cover.png",
	"./public/guide_covers/operating_systems_ii_cover.png",
	"./public/guide_covers/physics_cover.jpg",
	"./public/guide_covers/probability.png",
	"./public/guide_covers/statistics_cover.jpg",
]

let texture_cache = { };

function main() {
    loader = new THREE.TextureLoader();

    texture_paths.forEach((texture_src) => {
        const texture = loader.loadAsync(texture_src);
        texture.colorSpace = THREE.SRGBColorSpace;

        const split_path = texture_src.split("/");
        const key = split_path[split_path.length - 1];

        texture_cache[key] = texture;
    });

    console.log(texture_cache);

    scene = new THREE.Scene();

    const canvas_parent = document.getElementById('canvas-parent')
    const width = canvas_parent.clientWidth;
    const height = canvas_parent.clientHeight;

    camera = new THREE.PerspectiveCamera(50, width / height, 0.1, 1000);

    scene.background = new THREE.Color(0xffefd5);

    const dirLight1 = new THREE.DirectionalLight(0xffffff, 3);
    dirLight1.position.set( 1, 1, 1 );
    scene.add( dirLight1 );

    const dirLight2 = new THREE.DirectionalLight(0x002288, 3);
    dirLight2.position.set( - 1, - 1, - 1 );
    scene.add( dirLight2 );

    const ambientLight = new THREE.AmbientLight(0x555555);
    scene.add( ambientLight );

    renderer = new THREE.WebGLRenderer({antialias: true});
    renderer.setSize(width, height);
    canvas_parent.appendChild(renderer.domElement);

    window.addEventListener('resize', () => onWindowResize(camera, renderer, canvas_parent));

    camera.position.set(0, 0.7, 3);
    camera.rotation.set(-0.2, 0, 0);

    const object_width = 1350;
    const object_height = 2000;
    const aspect_ratio = object_width / object_height;

    visual = createBox(scene, new THREE.Color(0xffffff), null, (aspect_ratio * 2), 2, 0.005, 0, 0, 0);
    cover = createBox(scene, null, "./public/guide_covers/operating_systems_cover.png", (aspect_ratio * 2), 2, 0.005, 0, 0, 0.0001, visual);
    visual.rotation.set(-30 * (3.14 / 180), 0, 0);
    rotateVisual();

    function animate(time) {
        renderer.render(scene, camera);
    }

    renderer.setAnimationLoop(animate);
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

const axis = new THREE.Vector3(0, 1, 0);

function rotateVisual() {
    requestAnimationFrame(rotateVisual);

    // visual.rotation.y += 0.01
    // const rotation = visual.rotation.y + 0.01;
    visual.rotateOnAxis(axis, 0.01);

    renderer.render(scene, camera);
}

function onWindowResize(camera, renderer, canvas_parent) {
    camera.aspect = canvas_parent.clientWidth / canvas_parent.clientHeight;
    camera.updateProjectionMatrix();

    renderer.setSize(canvas_parent.clientWidth, canvas_parent.clientHeight);
}

async function updateCover(texture_src) {
    const split_path = texture_src.split("/");
    const key = split_path[split_path.length - 1];

    const texture = texture_cache[key]

    console.log(texture);

    // const texture = texture_cache[key];
    //
    // if(texture == null) {
    //     console.log(`Texture cache doesn't contain ${key}`);
    //     return;
    // }

    cover.material.map = texture.texture;
}

window.updateCover = updateCover;

main();