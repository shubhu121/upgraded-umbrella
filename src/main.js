import * as THREE from 'three';
import { createScene } from './scene/scene.js';
import { createCamera, createControls } from './scene/camera.js';
import { createRenderer } from './scene/renderer.js';
import { createLighting } from './lighting/lighting.js';

// Furniture
import { createRoom } from './objects/Room.js';
import { createSofa } from './objects/Sofa.js';
import { createCoffeeTable } from './objects/CoffeeTable.js';
import { createBookshelf } from './objects/Bookshelf.js';
import { createPlant } from './objects/Plant.js';
import { createRug } from './objects/Rug.js';
import { createTVUnit } from './objects/TVUnit.js';
import { createCeilingLight } from './objects/CeilingLight.js';
import { createWallFrame } from './objects/WallFrame.js';

// Animation
import { CartoonEpisode } from './animations/CartoonEpisode.js';

/**
 * Main application
 */
class VoxelLivingRoom {
    constructor() {
        this.canvas = document.getElementById('canvas');
        this.loadingScreen = document.getElementById('loading');

        this.init();
        this.setupFurniture();
        this.setupAnimation();
        this.animate();

        // Hide loading screen
        setTimeout(() => {
            this.loadingScreen.classList.add('hidden');
        }, 1000);
    }

    init() {
        // Create scene
        this.scene = createScene();

        // Create camera
        const aspect = window.innerWidth / window.innerHeight;
        this.camera = createCamera(aspect);

        // Create renderer
        this.renderer = createRenderer(this.canvas);
        this.renderer.setSize(window.innerWidth, window.innerHeight);
        this.renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));

        // Create controls
        this.controls = createControls(this.camera, this.canvas);

        // Create lighting
        this.lights = createLighting(this.scene);

        // Handle window resize
        window.addEventListener('resize', () => this.onResize());

        // Track time
        this.clock = new THREE.Clock();
        this.lastTime = 0;
    }

    setupFurniture() {
        // Add room
        const room = createRoom();
        this.scene.add(room);

        // Add furniture
        const sofa = createSofa();
        this.scene.add(sofa);

        const coffeeTable = createCoffeeTable();
        this.scene.add(coffeeTable);

        const bookshelf = createBookshelf();
        this.scene.add(bookshelf);

        const plant = createPlant();
        this.scene.add(plant);

        const rug = createRug();
        this.scene.add(rug);

        // Add TV unit (save reference for texture updates)
        this.tvUnit = createTVUnit();
        this.scene.add(this.tvUnit);

        // Add ceiling lights
        const light1 = createCeilingLight(new THREE.Vector3(-3, 6, 0));
        const light2 = createCeilingLight(new THREE.Vector3(3, 6, 2));
        this.scene.add(light1);
        this.scene.add(light2);

        // Add wall frames
        const frame1 = createWallFrame(0xff6b6b);
        frame1.position.set(-7, 4, -7.8);
        this.scene.add(frame1);

        const frame2 = createWallFrame(0x4ecdc4);
        frame2.position.set(7, 4, -7.8);
        this.scene.add(frame2);

        const frame3 = createWallFrame(0xffe66d);
        frame3.position.set(-9.8, 4, 2);
        frame3.rotation.y = Math.PI / 2;
        this.scene.add(frame3);
    }

    setupAnimation() {
        // Create cartoon episode
        this.cartoon = new CartoonEpisode();

        // Apply texture to TV screen
        const screen = this.tvUnit.userData.screen;
        if (screen) {
            screen.material.map = this.cartoon.getTexture();
            screen.material.emissive = new THREE.Color(0x222222);
            screen.material.emissiveIntensity = 0.8;
            screen.material.needsUpdate = true;
        }
    }

    animate() {
        requestAnimationFrame(() => this.animate());

        const time = this.clock.getElapsedTime() * 1000;
        const deltaTime = time - this.lastTime;
        this.lastTime = time;

        // Update cartoon animation
        if (this.cartoon) {
            this.cartoon.update(deltaTime);
        }

        // Update controls
        if (this.controls) {
            this.controls.update();
        }

        // Render scene
        this.renderer.render(this.scene, this.camera);
    }

    onResize() {
        const width = window.innerWidth;
        const height = window.innerHeight;

        this.camera.aspect = width / height;
        this.camera.updateProjectionMatrix();

        this.renderer.setSize(width, height);
        this.renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    }
}

// Start the application
new VoxelLivingRoom();
