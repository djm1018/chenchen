export class Cube3DScene {
    constructor(containerId) {
        this.container = document.getElementById(containerId);
        this.scene = new THREE.Scene();
        this.camera = new THREE.PerspectiveCamera(60, 1, 0.1, 1000);
        this.renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
        this.clock = new THREE.Clock();
        this.cube = null;
        this.sphere = null;
        this.mixer = null;
        this.controls = {
            isDragging: false,
            previousMouse: { x: 0, y: 0 }
        };

        this.setupRenderer();
        this.createLights();
        this.createObjects();
        this.initEvents();
        this.resize();
    }

    setupRenderer() {
        this.renderer.setPixelRatio(window.devicePixelRatio);
        this.renderer.setClearColor(0x0a0f1f, 0.0);
        this.container.appendChild(this.renderer.domElement);
    }

    createLights() {
        const ambientLight = new THREE.AmbientLight(0xffffff, 0.6);
        this.scene.add(ambientLight);

        const pointLight1 = new THREE.PointLight(0x00e5ff, 1, 50);
        pointLight1.position.set(12, 15, 12);
        this.scene.add(pointLight1);

        const pointLight2 = new THREE.PointLight(0xff4dff, 1.2, 50);
        pointLight2.position.set(-12, -10, -12);
        this.scene.add(pointLight2);

        const spotLight = new THREE.SpotLight(0xffffff, 0.8, 80, Math.PI / 6, 0.4, 1.2);
        spotLight.position.set(0, 20, 20);
        this.scene.add(spotLight);
    }

    createObjects() {
        const cubeGeometry = new THREE.BoxGeometry(5, 5, 5, 16, 16, 16);
        const cubeMaterial = new THREE.MeshStandardMaterial({
            color: 0x00e5ff,
            metalness: 0.4,
            roughness: 0.2,
            emissive: 0x001122,
            emissiveIntensity: 0.4,
            wireframe: false
        });
        this.cube = new THREE.Mesh(cubeGeometry, cubeMaterial);
        this.scene.add(this.cube);

        const sphereGeometry = new THREE.SphereGeometry(3.2, 48, 48);
        const sphereMaterial = new THREE.MeshPhysicalMaterial({
            color: 0xff4dff,
            transmission: 0.6,
            opacity: 0.8,
            transparent: true,
            roughness: 0.1,
            metalness: 0.2,
            clearcoat: 0.6,
            clearcoatRoughness: 0.25
        });
        this.sphere = new THREE.Mesh(sphereGeometry, sphereMaterial);
        this.sphere.position.set(0, 0, 0);
        this.scene.add(this.sphere);

        this.cubeGroup = new THREE.Group();
        this.cubeGroup.add(this.cube);
        this.scene.add(this.cubeGroup);

        this.sphereGroup = new THREE.Group();
        this.sphereGroup.add(this.sphere);
        this.scene.add(this.sphereGroup);

        this.camera.position.set(12, 10, 18);
        this.camera.lookAt(0, 0, 0);

        this.createParticles();
    }

    createParticles() {
        const particleCount = 600;
        const positions = new Float32Array(particleCount * 3);
        const colors = new Float32Array(particleCount * 3);

        for (let i = 0; i < particleCount; i++) {
            const radius = 24 + Math.random() * 14;
            const theta = Math.random() * Math.PI * 2;
            const phi = Math.acos(2 * Math.random() - 1);

            const x = radius * Math.sin(phi) * Math.cos(theta);
            const y = radius * Math.sin(phi) * Math.sin(theta);
            const z = radius * Math.cos(phi);

            positions[i * 3] = x;
            positions[i * 3 + 1] = y;
            positions[i * 3 + 2] = z;

            const color = new THREE.Color();
            const hue = (i / particleCount) * 0.6 + 0.4;
            color.setHSL(hue, 0.8, 0.65);

            colors[i * 3] = color.r;
            colors[i * 3 + 1] = color.g;
            colors[i * 3 + 2] = color.b;
        }

        const particleGeometry = new THREE.BufferGeometry();
        particleGeometry.setAttribute('position', new THREE.BufferAttribute(positions, 3));
        particleGeometry.setAttribute('color', new THREE.BufferAttribute(colors, 3));

        const particleMaterial = new THREE.PointsMaterial({
            size: 0.4,
            vertexColors: true,
            transparent: true,
            opacity: 0.8,
            blending: THREE.AdditiveBlending,
            depthWrite: false
        });

        this.particles = new THREE.Points(particleGeometry, particleMaterial);
        this.scene.add(this.particles);
    }

    initEvents() {
        this.container.addEventListener('mousedown', (event) => {
            this.controls.isDragging = true;
            this.controls.previousMouse = { x: event.clientX, y: event.clientY };
        });

        window.addEventListener('mouseup', () => {
            this.controls.isDragging = false;
        });

        window.addEventListener('mousemove', (event) => {
            if (!this.controls.isDragging) return;
            const deltaX = event.clientX - this.controls.previousMouse.x;
            const deltaY = event.clientY - this.controls.previousMouse.y;

            this.controls.previousMouse = { x: event.clientX, y: event.clientY };

            const rotationSpeed = 0.005;
            this.cubeGroup.rotation.y += deltaX * rotationSpeed;
            this.cubeGroup.rotation.x += deltaY * rotationSpeed;
            this.sphereGroup.rotation.y -= deltaX * rotationSpeed * 0.7;
            this.sphereGroup.rotation.x -= deltaY * rotationSpeed * 0.7;
        });

        this.container.addEventListener('touchstart', (event) => {
            if (event.touches.length === 1) {
                this.controls.isDragging = true;
                const touch = event.touches[0];
                this.controls.previousMouse = { x: touch.clientX, y: touch.clientY };
            }
        });

        window.addEventListener('touchend', () => {
            this.controls.isDragging = false;
        });

        window.addEventListener('touchmove', (event) => {
            if (!this.controls.isDragging || event.touches.length !== 1) return;
            const touch = event.touches[0];
            const deltaX = touch.clientX - this.controls.previousMouse.x;
            const deltaY = touch.clientY - this.controls.previousMouse.y;
            this.controls.previousMouse = { x: touch.clientX, y: touch.clientY };

            const rotationSpeed = 0.006;
            this.cubeGroup.rotation.y += deltaX * rotationSpeed;
            this.cubeGroup.rotation.x += deltaY * rotationSpeed;
            this.sphereGroup.rotation.y -= deltaX * rotationSpeed * 0.7;
            this.sphereGroup.rotation.x -= deltaY * rotationSpeed * 0.7;
        });
    }

    start() {
        if (!this.animationId) {
            this.animate();
        }
    }

    pause() {
        if (this.animationId) {
            cancelAnimationFrame(this.animationId);
            this.animationId = null;
        }
    }

    animate() {
        this.animationId = requestAnimationFrame(() => this.animate());
        const elapsed = this.clock.getElapsedTime();

        this.cube.rotation.x += 0.005;
        this.cube.rotation.y += 0.007;
        this.sphere.rotation.x -= 0.004;
        this.sphere.rotation.y -= 0.005;

        if (this.particles) {
            this.particles.rotation.y = elapsed * 0.02;
        }

        this.renderer.render(this.scene, this.camera);
    }

    resize() {
        const width = this.container.clientWidth;
        const height = this.container.clientHeight;
        this.camera.aspect = width / height;
        this.camera.updateProjectionMatrix();
        this.renderer.setSize(width, height);
    }
}
