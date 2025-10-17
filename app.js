import { ParticlesScene } from './scenes/particles.js';
import { GeometryScene } from './scenes/geometry.js';
import { Cube3DScene } from './scenes/cube3d.js';
import { WavesScene } from './scenes/waves.js';
import { TextScene } from './scenes/text.js';

class App {
    constructor() {
        this.currentScene = null;
        this.scenes = {};
        this.isLoading = true;
        
        this.init();
    }

    async init() {
        this.setupScenes();
        this.setupNavigation();
        this.setupMobileMenu();
        this.handleResize();
        
        await this.waitForLoad();
        
        this.hideLoadingScreen();
        this.activateScene('particles');
    }

    setupScenes() {
        this.scenes = {
            particles: new ParticlesScene('particles-canvas'),
            geometry: new GeometryScene('geometry-canvas'),
            cube3d: new Cube3DScene('cube3d-container'),
            waves: new WavesScene('waves-canvas'),
            text: new TextScene('text-canvas')
        };
    }

    setupNavigation() {
        const navButtons = document.querySelectorAll('.nav-btn');
        
        navButtons.forEach(btn => {
            btn.addEventListener('click', (e) => {
                const sceneName = e.target.dataset.scene;
                this.switchScene(sceneName);
                
                navButtons.forEach(b => b.classList.remove('active'));
                e.target.classList.add('active');
                
                if (window.innerWidth <= 980) {
                    document.querySelector('.nav-items').classList.remove('open');
                }
            });
        });
    }

    setupMobileMenu() {
        const menuToggle = document.querySelector('.menu-toggle');
        const navItems = document.querySelector('.nav-items');
        
        menuToggle.addEventListener('click', () => {
            navItems.classList.toggle('open');
        });

        document.addEventListener('click', (e) => {
            if (!e.target.closest('.nav-menu')) {
                navItems.classList.remove('open');
            }
        });
    }

    switchScene(sceneName) {
        if (this.currentScene === sceneName) return;

        const sceneElements = document.querySelectorAll('.scene');
        sceneElements.forEach(scene => scene.classList.remove('active'));

        const newScene = document.getElementById(`${sceneName}-scene`);
        if (newScene) {
            newScene.classList.add('active');
        }

        if (this.currentScene && this.scenes[this.currentScene]) {
            this.scenes[this.currentScene].pause();
        }

        if (this.scenes[sceneName]) {
            this.scenes[sceneName].start();
        }

        this.currentScene = sceneName;
    }

    activateScene(sceneName) {
        if (this.scenes[sceneName]) {
            this.scenes[sceneName].start();
            this.currentScene = sceneName;
        }
    }

    handleResize() {
        window.addEventListener('resize', () => {
            Object.values(this.scenes).forEach(scene => {
                if (scene.resize) {
                    scene.resize();
                }
            });
        });
    }

    async waitForLoad() {
        return new Promise(resolve => {
            if (document.readyState === 'complete') {
                setTimeout(resolve, 500);
            } else {
                window.addEventListener('load', () => {
                    setTimeout(resolve, 500);
                });
            }
        });
    }

    hideLoadingScreen() {
        const loadingScreen = document.querySelector('.loading-screen');
        loadingScreen.classList.add('hidden');
        setTimeout(() => {
            loadingScreen.style.display = 'none';
        }, 500);
    }
}

if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', () => {
        new App();
    });
} else {
    new App();
}
