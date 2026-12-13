import * as THREE from 'three';

let visual;
let camera;
let renderer;
let scene;

function main() {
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

    const initial_camera_x = 0;
    const initial_camera_y = 0;
    const initial_camera_z = 3;

    camera.position.set(initial_camera_x, initial_camera_y, initial_camera_z);

    const object_width = 1350;
    const object_height = 2000;
    const aspect_ratio = object_width / object_height;

    visual = createBox(scene, new THREE.Color(0x1b93de), null, (aspect_ratio * 2), 2, 0.005, 0, 0, 0);
    visual.rotation.set(-15 * (3.14 / 180), 0, 0);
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

function rotateVisual() {
    requestAnimationFrame(rotateVisual);

    visual.rotation.y += 0.01

    renderer.render(scene, camera);
}

function onWindowResize(camera, renderer, canvas_parent) {
    camera.aspect = canvas_parent.clientWidth / canvas_parent.clientHeight;
    camera.updateProjectionMatrix();

    renderer.setSize(canvas_parent.clientWidth, canvas_parent.clientHeight);
}

main();