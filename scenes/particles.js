const TWO_PI = Math.PI * 2;

class Particle {
    constructor(x, y, canvasWidth, canvasHeight) {
        this.canvasWidth = canvasWidth;
        this.canvasHeight = canvasHeight;
        this.reset(x, y);
    }

    reset(x = Math.random() * this.canvasWidth, y = Math.random() * this.canvasHeight) {
        this.x = x;
        this.y = y;
        this.speed = 0.2 + Math.random() * 0.6;
        this.angle = Math.random() * TWO_PI;
        this.radius = 1 + Math.random() * 2;
        this.opacity = 0.2 + Math.random() * 0.8;
        this.twinkleSpeed = 0.005 + Math.random() * 0.01;
        this.twinkle = Math.random() * TWO_PI;
    }

    update(mouse) {
        this.twinkle += this.twinkleSpeed;
        this.opacity = 0.15 + Math.abs(Math.sin(this.twinkle)) * 0.85;

        if (mouse.active) {
            const dx = this.x - mouse.x;
            const dy = this.y - mouse.y;
            const dist = Math.sqrt(dx * dx + dy * dy);
            const maxDist = 160;
            if (dist < maxDist) {
                const force = (maxDist - dist) / maxDist;
                const angle = Math.atan2(dy, dx);
                this.x += Math.cos(angle) * force * 4;
                this.y += Math.sin(angle) * force * 4;
            }
        }

        this.x += Math.cos(this.angle) * this.speed;
        this.y += Math.sin(this.angle) * this.speed;

        if (this.x < -10 || this.x > this.canvasWidth + 10 || this.y < -10 || this.y > this.canvasHeight + 10) {
            this.reset();
        }
    }

    draw(ctx) {
        ctx.beginPath();
        ctx.fillStyle = `rgba(0, 229, 255, ${this.opacity})`;
        ctx.shadowBlur = 12;
        ctx.shadowColor = 'rgba(0, 229, 255, 0.5)';
        ctx.arc(this.x, this.y, this.radius, 0, TWO_PI);
        ctx.fill();
        ctx.shadowBlur = 0;
    }
}

export class ParticlesScene {
    constructor(canvasId) {
        this.canvas = document.getElementById(canvasId);
        this.ctx = this.canvas.getContext('2d');
        this.particles = [];
        this.animationId = null;
        this.mouse = { x: 0, y: 0, active: false };
        this.particleCount = 220;
        this.tails = [];

        this.resize();
        this.initParticles();
        this.initEvents();
    }

    initParticles() {
        this.particles = [];
        for (let i = 0; i < this.particleCount; i++) {
            this.particles.push(new Particle(Math.random() * this.width, Math.random() * this.height, this.width, this.height));
        }
    }

    initEvents() {
        this.canvas.addEventListener('mouseenter', () => {
            this.mouse.active = true;
        });

        this.canvas.addEventListener('mouseleave', () => {
            this.mouse.active = false;
        });

        this.canvas.addEventListener('mousemove', (e) => {
            const rect = this.canvas.getBoundingClientRect();
            this.mouse.x = e.clientX - rect.left;
            this.mouse.y = e.clientY - rect.top;
        });

        this.canvas.addEventListener('click', () => {
            for (let i = 0; i < 12; i++) {
                const p = new Particle(this.mouse.x, this.mouse.y, this.width, this.height);
                p.speed = 1 + Math.random() * 1.2;
                this.particles.push(p);
            }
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
        this.ctx.fillStyle = 'rgba(10, 15, 31, 0.35)';
        this.ctx.fillRect(0, 0, this.width, this.height);

        this.drawConnectingLines();

        this.particles.forEach((particle, index) => {
            particle.update(this.mouse);
            particle.draw(this.ctx);

            if (index >= this.particleCount) {
                if (particle.opacity <= 0.1) {
                    this.particles.splice(index, 1);
                }
            }
        });
    }

    drawConnectingLines() {
        const lineDistance = 120;
        this.ctx.lineWidth = 0.6;

        for (let i = 0; i < this.particles.length; i++) {
            for (let j = i + 1; j < this.particles.length; j++) {
                const p1 = this.particles[i];
                const p2 = this.particles[j];

                const dx = p1.x - p2.x;
                const dy = p1.y - p2.y;
                const dist = Math.hypot(dx, dy);

                if (dist < lineDistance) {
                    const alpha = 1 - dist / lineDistance;
                    this.ctx.beginPath();
                    this.ctx.strokeStyle = `rgba(0, 229, 255, ${alpha * 0.25})`;
                    this.ctx.moveTo(p1.x, p1.y);
                    this.ctx.lineTo(p2.x, p2.y);
                    this.ctx.stroke();
                }
            }
        }
    }

    resize() {
        this.width = this.canvas.offsetWidth;
        this.height = this.canvas.offsetHeight;
        this.canvas.width = this.width;
        this.canvas.height = this.height;
        this.initParticles();
    }
}
