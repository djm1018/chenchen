export class TextScene {
    constructor(canvasId) {
        this.canvas = document.getElementById(canvasId);
        this.ctx = this.canvas.getContext('2d');
        this.animationId = null;
        this.points = [];
        this.time = 0;

        this.textConfig = {
            message: 'Creative Animations',
            font: 'bold 120px "Poppins", "Noto Sans SC", sans-serif',
            gap: 10,
            threshold: 210
        };

        this.resize();
        this.createTextPoints();
        this.initInteraction();
    }

    createTextPoints() {
        const { width, height } = this.canvas;
        this.ctx.clearRect(0, 0, width, height);

        this.ctx.fillStyle = '#ffffff';
        this.ctx.textAlign = 'center';
        this.ctx.textBaseline = 'middle';
        this.ctx.font = this.textConfig.font;

        const lines = ['Creative', 'Animations'];
        const lineHeight = 130;

        lines.forEach((line, index) => {
            const y = height / 2 + (index - 0.5) * lineHeight;
            this.ctx.fillText(line, width / 2, y);
        });

        const imageData = this.ctx.getImageData(0, 0, width, height);
        const buffer = imageData.data;
        const gap = this.textConfig.gap;

        this.points = [];
        for (let y = 0; y < height; y += gap) {
            for (let x = 0; x < width; x += gap) {
                const index = (x + y * width) * 4;
                if (buffer[index + 3] > this.textConfig.threshold) {
                    this.points.push({
                        x,
                        y,
                        originX: x,
                        originY: y,
                        velocityX: 0,
                        velocityY: 0
                    });
                }
            }
        }

        this.ctx.clearRect(0, 0, width, height);
    }

    initInteraction() {
        this.mouse = { x: 0, y: 0, radius: 120, active: false };

        this.canvas.addEventListener('mousemove', (e) => {
            const rect = this.canvas.getBoundingClientRect();
            this.mouse.x = e.clientX - rect.left;
            this.mouse.y = e.clientY - rect.top;
            this.mouse.active = true;
        });

        this.canvas.addEventListener('mouseleave', () => {
            this.mouse.active = false;
        });

        this.canvas.addEventListener('click', () => {
            this.points.forEach(point => {
                point.velocityX = (Math.random() - 0.5) * 6;
                point.velocityY = (Math.random() - 0.5) * 6;
            });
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
        this.time += 0.02;

        this.ctx.clearRect(0, 0, this.canvas.width, this.canvas.height);

        this.points.forEach(point => {
            const dx = this.mouse.x - point.x;
            const dy = this.mouse.y - point.y;
            const distance = Math.sqrt(dx * dx + dy * dy);
            const forceDirectionX = dx / distance;
            const forceDirectionY = dy / distance;

            const force = (this.mouse.radius - distance) / this.mouse.radius;

            if (this.mouse.active && distance < this.mouse.radius) {
                const maxForce = 6.5;
                const finalForce = Math.max(-maxForce, Math.min(maxForce, force * 2));
                point.velocityX -= forceDirectionX * finalForce;
                point.velocityY -= forceDirectionY * finalForce;
            }

            const smoothness = 0.05;
            point.velocityX += (point.originX - point.x) * smoothness;
            point.velocityY += (point.originY - point.y) * smoothness;
            point.velocityX *= 0.92;
            point.velocityY *= 0.92;

            point.x += point.velocityX;
            point.y += point.velocityY;

            const size = 2 + Math.sin(this.time + point.originX * 0.01) * 1.2;
            const alpha = 0.7 + Math.sin(this.time * 2 + point.originY * 0.01) * 0.3;

            this.ctx.beginPath();
            this.ctx.fillStyle = `rgba(0, 229, 255, ${alpha})`;
            this.ctx.arc(point.x, point.y, size, 0, Math.PI * 2);
            this.ctx.fill();
        });

        this.drawGlowingAccent();
    }

    drawGlowingAccent() {
        const gradient = this.ctx.createRadialGradient(
            this.canvas.width / 2,
            this.canvas.height / 2,
            0,
            this.canvas.width / 2,
            this.canvas.height / 2,
            Math.max(this.canvas.width, this.canvas.height) / 2
        );

        const hue = (this.time * 20) % 360;
        gradient.addColorStop(0, `hsla(${hue}, 80%, 60%, 0.15)`);
        gradient.addColorStop(1, 'rgba(0, 0, 0, 0)');

        this.ctx.fillStyle = gradient;
        this.ctx.fillRect(0, 0, this.canvas.width, this.canvas.height);
    }

    resize() {
        this.canvas.width = this.canvas.offsetWidth;
        this.canvas.height = this.canvas.offsetHeight;
        this.createTextPoints();
    }
}
