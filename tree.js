let scene, camera, renderer, tree, star, lights = [];

const container = document.getElementById("tree-container");

scene = new THREE.Scene();

camera = new THREE.PerspectiveCamera(
    45,
    container.clientWidth / container.clientHeight,
    0.1,
    100
);
camera.position.set(0, 1.5, 6);

renderer = new THREE.WebGLRenderer({ alpha: true, antialias: true });
renderer.setSize(container.clientWidth, container.clientHeight);
renderer.setPixelRatio(window.devicePixelRatio);
container.appendChild(renderer.domElement);

/* Tree */
tree = new THREE.Mesh(
    new THREE.ConeGeometry(1.6, 3.5, 32),
    new THREE.MeshStandardMaterial({
        color: 0x0f8a3b,
        metalness: 0.6,
        roughness: 0.3
    })
);
scene.add(tree);

/* Star topper */
star = new THREE.Mesh(
    new THREE.OctahedronGeometry(0.3),
    new THREE.MeshStandardMaterial({
        color: 0xffd700,
        emissive: 0xffd700,
        emissiveIntensity: 1
    })
);
star.position.y = 2;
scene.add(star);

/* Lights */
scene.add(new THREE.AmbientLight(0xffffff, 0.8));

const point = new THREE.PointLight(0xffffff, 1);
point.position.set(3, 3, 3);
scene.add(point);

/* Blinking bulbs */
for (let i = 0; i < 25; i++) {
    const bulb = new THREE.Mesh(
        new THREE.SphereGeometry(0.07),
        new THREE.MeshStandardMaterial({
            emissive: Math.random() * 0xffffff
        })
    );
    bulb.position.set(
        Math.sin(i) * 1.1,
        Math.random() * 1.5,
        Math.cos(i) * 1.1
    );
    lights.push(bulb);
    scene.add(bulb);
}

function animate() {
    requestAnimationFrame(animate);
    tree.rotation.y += 0.003;
    star.rotation.y += 0.05;
    lights.forEach(l => l.material.emissiveIntensity = Math.random());
    renderer.render(scene, camera);
}
animate();

/* Responsive */
window.addEventListener("resize", () => {
    camera.aspect = container.clientWidth / container.clientHeight;
    camera.updateProjectionMatrix();
    renderer.setSize(container.clientWidth, container.clientHeight);
});

/* Change color */
window.setTreeColor = (c) => {
    const colors = {
        green: 0x0f8a3b,
        gold: 0xffd700,
        pink: 0xff69b4
    };
    tree.material.color.setHex(colors[c]);
};
