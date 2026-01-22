const PARTICLE_COUNT = 7000;
const shapes = ['celal', 'cyber_torus', 'starburst', 'blackhole', 'saturn', 'heart'];

let currentShapeIndex = 0;
let scene, camera, renderer, particleSystem;
let targetPositions = new Float32Array(PARTICLE_COUNT * 3);
let textCoordinates = [];

function initThree() {
    scene = new THREE.Scene();
    camera = new THREE.PerspectiveCamera(75, window.innerWidth / window.innerHeight, 0.1, 1000);
    camera.position.z = 6;

    renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
    renderer.setSize(window.innerWidth, window.innerHeight);
    document.getElementById('canvas-container').appendChild(renderer.domElement);

    const geo = new THREE.BufferGeometry();
    geo.setAttribute('position', new THREE.BufferAttribute(new Float32Array(PARTICLE_COUNT * 3), 3));

    const colors = new Float32Array(PARTICLE_COUNT * 3);
    for (let i = 0; i < PARTICLE_COUNT * 3; i++) colors[i] = Math.random();
    geo.setAttribute('color', new THREE.BufferAttribute(colors, 3));

    const mat = new THREE.PointsMaterial({
        size: 0.04,
        vertexColors: true,
        transparent: true,
        blending: THREE.AdditiveBlending
    });

    particleSystem = new THREE.Points(geo, mat);
    scene.add(particleSystem);

    calculateTargetShape(shapes[0]);
}

function animate() {
    requestAnimationFrame(animate);

    const pos = particleSystem.geometry.attributes.position.array;

    for (let i = 0; i < PARTICLE_COUNT * 3; i++) {
        const diff = targetPositions[i] - pos[i];
        pos[i] += diff * 0.07;

        if (shapes[currentShapeIndex] === 'celal' && i % 3 === 1) {
            pos[i] += Math.sin(Date.now() * 0.01 + i) * 0.008;
        }
    }

    particleSystem.geometry.attributes.position.needsUpdate = true;

    if (shapes[currentShapeIndex] === 'heart') {
        const s = 1 + Math.sin(Date.now() * 0.008) * 0.1;
        particleSystem.scale.set(s, s, s);
    } else {
        particleSystem.scale.lerp(new THREE.Vector3(1, 1, 1), 0.1);
    }

    renderer.render(scene, camera);
}
