// Import Three.js modules
import * as THREE from 'three';


// Get a reference to the canvas element
const container = document.querySelector(".plane-geometry");

// Create a scene
const scene = new THREE.Scene();
scene.rotation.set(Math.PI / 2, 0, Math.PI / 2);


// Create a camera
// Create a camera
const cameraWidth = container.clientWidth;
const cameraHeight = container.clientHeight;
const camera = new THREE.PerspectiveCamera(50, cameraWidth / cameraHeight, 3, 20);
camera.position.set(0.006326344926145008, 0.2591439361238423, 9.996639655290808);
camera.rotation.set(-0.025917300170359512, 0.0006326345348140046, 0.000016399850167887482);



// Create a renderer and set its size to match the canvas
const renderer = new THREE.WebGLRenderer();
renderer.setSize(cameraWidth, cameraHeight);
renderer.setClearColor(0x151515);
container.appendChild(renderer.domElement);

// Create the texture loader
const textureLoader = new THREE.TextureLoader();

textureLoader.load('assets/img/terrain1.png', function (texture) {

    // Hide the source image by setting the display to none;
  

    // Create the Wireframe material with the terrain texture
    const wireframeMaterial = new THREE.MeshBasicMaterial({
        map: texture, // Use the same texture for all planes
        opacity: 0.09,
        wireframe: true,
        transparent: true,
    });

    const frontPlaneGeometry = new THREE.PlaneGeometry(20, 20, 100, 100); // Adjust the size as needed
    const middlePlaneGeometry = new THREE.PlaneGeometry(20, 20, 100, 100); // Adjust the size as needed
    const endPlaneGeometry = new THREE.PlaneGeometry(20, 20, 100, 100); // Adjust the size as ne2ded


    // Create the Wireframe materials for each plane with different colors

    const frontPlaneMaterial = new THREE.MeshBasicMaterial({
        color: new THREE.Color("rgb(226, 136, 0)"), // Color for the original plane
        opacity: 1,
        wireframe: true,
        transparent: true,
        opacity: 0.05,
    });

    const middlePlaneMaterial = new THREE.MeshBasicMaterial({
        color: new THREE.Color("rgb(226, 136, 0)"), // Color for the top plane (blue)
        opacity: 1,
        wireframe: true,
        transparent: true,
        opacity: 0.05,
    });

    const endPlaneMaterial = new THREE.MeshBasicMaterial({
        color: new THREE.Color("rgb(226, 136, 0)"), // Color for the bottom plane (red)
        opacity: 1,
        wireframe: true,
        transparent: true,
        opacity: 0.05,
    });

    // Create a group to hold all the panels
    const panelGroup = new THREE.Group();

    // Create Meshes for each plane with their respective materials
let frontPlane = new THREE.Mesh(frontPlaneGeometry, frontPlaneMaterial);
let middlePlane = new THREE.Mesh(middlePlaneGeometry, middlePlaneMaterial);
let endPlane = new THREE.Mesh(endPlaneGeometry, endPlaneMaterial);

frontPlane.position.x = 0;
middlePlane.position.x = frontPlane.position.x - frontPlaneGeometry.parameters.width;
endPlane.position.x = middlePlane.position.x - middlePlaneGeometry.parameters.width;


// Rotate planes to make their front face the camera and bottom edge align with the ground
frontPlane.rotation.set(THREE.MathUtils.degToRad(180), 0, 0);
middlePlane.rotation.set(THREE.MathUtils.degToRad(180), 0, 0);
endPlane.rotation.set(THREE.MathUtils.degToRad(180), 0, 0);

    // Add all three planes to the panelGroup
    panelGroup.add(frontPlane, middlePlane, endPlane);

    // Add all three planes to the scene
    scene.add(panelGroup);

    // Access the pixel data of the terrain.png
    const image = texture.image;
    const canvas = document.createElement('canvas');
    canvas.width = image.width;
    canvas.height = image.height;
    const ctx = canvas.getContext('2d');
    ctx.drawImage(image, 0, 0);
    const imageData = ctx.getImageData(0, 0, canvas.width, canvas.height);

    // Displace the vertices based on pixel values for all panels
    panelGroup.children.forEach(panel => {
        const vertices = panel.geometry.attributes.position.array;
        const scale = 1.2; // Increase scale to make the mountains taller

        for (let i = 0; i < vertices.length; i += 3) {
            const x = vertices[i];
            const y = vertices[i + 1];
            const pixelX = Math.floor((x + 10) / 40 * canvas.width);
            const pixelY = Math.floor((y + 10) / 40 * canvas.height);
            const pixelIndex = (pixelY * canvas.width + pixelX) * 4; // 4 Channels of color (Red, Green, Blue, Alpha);
            const displacement = (imageData.data[pixelIndex] / 255 - 1) * scale;
            vertices[i + 2] = displacement;
        }

        panel.geometry.computeVertexNormals();
    });

    function movePlanes(planeSpeed) {
        const threshold = 2 * middlePlaneGeometry.parameters.width;
    
        if (frontPlane.position.x >= threshold) {
            // Adjust the position of the frontPlane to be right behind the endPlane
            frontPlane.position.x = endPlane.position.x - middlePlaneGeometry.parameters.width;
    
            // Swap references for cycling behavior
            const temp = frontPlane;
            frontPlane = middlePlane;
            middlePlane = endPlane;
            endPlane = temp;
    
            // Rearrange order in the panelGroup children array.
            panelGroup.children[0] = frontPlane;
            panelGroup.children[1] = middlePlane;
            panelGroup.children[2] = endPlane;
        }
    }

    const animate = () => {
        requestAnimationFrame(animate);

        const planeSpeed = 0.012; // Define a speed for the planes
        panelGroup.children.forEach(panel => {
            panel.position.x += planeSpeed;
        });

        movePlanes(planeSpeed);

        renderer.render(scene, camera);
    };

    animate();
});

// Add error handling for image loading
textureLoader.load('assets/img/terrain.png', function (texture) {
    // Image loaded successfully, continue with processing.
}, undefined, function (error) {
    console.error('Error loading image:', error);
});

function handleResize() {
    renderer.setSize(container.clientWidth, container.clientHeight);
    camera.aspect = container.clientWidth / container.clientHeight;
    camera.updateProjectionMatrix();
}

window.addEventListener('resize', handleResize);