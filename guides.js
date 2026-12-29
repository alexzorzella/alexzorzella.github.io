import * as THREE from 'three';

let scene;
let loader;
let camera;
let renderer;
let cover_back;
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

let texture_colors =
{
	"economics_cover.png": new THREE.Color(0xd7cbd5),
	"math_of_computer_science_cover.jpg": new THREE.Color(0xcc353c),
	"networking_cover.png": new THREE.Color(0xf2e8e3),
	"networking_packed_ii_cover.png": new THREE.Color(0xffffff),
	"operating_systems_cover.png": new THREE.Color(0xf7bfb6),
	"operating_systems_ii_cover.png": new THREE.Color(0xeb877a),
	"physics_cover.jpg": new THREE.Color(0x010101),
	"probability.png": new THREE.Color(0xf5f5f5),
	"statistics_cover.jpg": new THREE.Color(0xabd8eb),
}

let texture_cache = { };

function main() {
    loader = new THREE.TextureLoader();

    texture_paths.forEach((texture_src) => {
        const texture = loader.load(texture_src);
        texture.colorSpace = THREE.SRGBColorSpace;

        const split_path = texture_src.split("/");
        const key = split_path[split_path.length - 1];

        texture_cache[key] = texture;
    });

    scene = new THREE.Scene();

    const canvas_parent = document.getElementById('canvas-parent')
    const width = canvas_parent.clientWidth;
    const height = canvas_parent.clientHeight;

    camera = new THREE.PerspectiveCamera(50, width / height, 0.1, 1000);

    scene.background = new THREE.Color(0xffefd5);

    const dirLight1 = new THREE.DirectionalLight(0xffffff, 1);
    dirLight1.position.set( 1, 1, 1 );
    scene.add( dirLight1 );

    const ambientLight = new THREE.AmbientLight(0xffffff, 3);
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

    const cover_backing_depth = 0.2
    cover_back = createBox(scene, new THREE.Color(0xffffff), null, (aspect_ratio * 2), 2, cover_backing_depth, 0, 0, 0);
    const cover_depth = 0.01
    cover = createBox(scene, null, "./public/guide_covers/operating_systems_cover.png", (aspect_ratio * 2), 2, cover_depth, 0, 0, (cover_backing_depth / 2) + cover_depth, cover_back);
    cover_back.rotation.set(-30 * (3.14 / 180), 0, 0);
    rotateVisual();

    function animate(time) {
        renderer.render(scene, camera);
    }

    renderer.setAnimationLoop(animate);

    updateCover(texture_paths.find(path => path.includes("operating_systems")));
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
        // material = new THREE.MeshBasicMaterial();
        material = new THREE.MeshPhongMaterial();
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

    cover_back.rotateOnAxis(axis, 0.01);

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

    console.log(texture_colors[key]);

    cover_back.material.color = texture_colors[key];
    cover.material.map = texture_cache[key];
}

window.updateCover = updateCover;

main();