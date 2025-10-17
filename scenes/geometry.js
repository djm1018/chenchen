export class GeometryScene {
    constructor(canvasId) {
        this.canvas = document.getElementById(canvasId);
        this.ctx = this.canvas.getContext('2d');
        this.animationId = null;
        this.time = 0;
        this.kaleidoscopeSegments = 8;
        
        this.resize();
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
        this.time += 0.006;

        this.ctx.fillStyle = 'rgba(10, 15, 31, 0.8)';
        this.ctx.fillRect(0, 0, this.width, this.height);

        this.ctx.save();
        this.ctx.translate(this.centerX, this.centerY);
        
        for (let i = 0; i < this.kaleidoscopeSegments; i++) {
            this.ctx.save();
            this.ctx.rotate((Math.PI * 2 * i) / this.kaleidoscopeSegments);
            
            if (i % 2 === 0) {
                this.ctx.scale(1, -1);
            }
            
            this.drawPattern();
            this.ctx.restore();
        }
        
        this.ctx.restore();
    }

    drawPattern() {
        const layers = 6;
        const maxRadius = Math.min(this.width, this.height) * 0.48;

        for (let layer = 0; layer < layers; layer++) {
            const t = this.time + layer * 0.2;
            const baseRadius = maxRadius * ((layer + 1) / layers);
            const shapes = 4 + layer;

            for (let i = 0; i < shapes; i++) {
                const angle = (Math.PI * 2 * i) / shapes + t;
                const x = Math.cos(angle) * baseRadius;
                const y = Math.sin(angle) * baseRadius;
                
                const rotationSpeed = 0.6;
                const rotation = t * rotationSpeed + layer * 0.4;

                const hue = (this.time * 30 + layer * 45 + i * 20) % 360;
                const color1 = `hsla(${hue}, 90%, 60%, 0.6)`;
                const color2 = `hsla(${(hue + 120) % 360}, 90%, 60%, 0.4)`;

                this.ctx.save();
                this.ctx.translate(x, y);
                this.ctx.rotate(rotation);

                if (layer % 3 === 0) {
                    this.drawPolygon(0, 0, 20 + layer * 5, 3 + (layer % 5), color1);
                } else if (layer % 3 === 1) {
                    this.drawStar(0, 0, 14 + layer * 4, 24 + layer * 5, 5, color2);
                } else {
                    this.drawCircle(0, 0, 12 + layer * 3, color1);
                }

                this.ctx.restore();
            }
        }
    }

    drawPolygon(x, y, radius, sides, color) {
        this.ctx.beginPath();
        for (let i = 0; i < sides; i++) {
            const angle = (Math.PI * 2 * i) / sides - Math.PI / 2;
            const px = x + Math.cos(angle) * radius;
            const py = y + Math.sin(angle) * radius;
            if (i === 0) {
                this.ctx.moveTo(px, py);
            } else {
                this.ctx.lineTo(px, py);
            }
        }
        this.ctx.closePath();
        this.ctx.fillStyle = color;
        this.ctx.fill();
        this.ctx.strokeStyle = 'rgba(255, 255, 255, 0.3)';
        this.ctx.lineWidth = 1;
        this.ctx.stroke();
    }

    drawStar(cx, cy, outerRadius, innerRadius, points, color) {
        this.ctx.beginPath();
        for (let i = 0; i < points * 2; i++) {
            const angle = (Math.PI * i) / points - Math.PI / 2;
            const r = i % 2 === 0 ? outerRadius : innerRadius;
            const x = cx + Math.cos(angle) * r;
            const y = cy + Math.sin(angle) * r;
            if (i === 0) {
                this.ctx.moveTo(x, y);
            } else {
                this.ctx.lineTo(x, y);
            }
        }
        this.ctx.closePath();
        this.ctx.fillStyle = color;
        this.ctx.fill();
        this.ctx.strokeStyle = 'rgba(255, 255, 255, 0.3)';
        this.ctx.lineWidth = 1;
        this.ctx.stroke();
    }

    drawCircle(x, y, radius, color) {
        this.ctx.beginPath();
        this.ctx.arc(x, y, radius, 0, Math.PI * 2);
        this.ctx.fillStyle = color;
        this.ctx.fill();
        this.ctx.strokeStyle = 'rgba(255, 255, 255, 0.3)';
        this.ctx.lineWidth = 1;
        this.ctx.stroke();
    }

    resize() {
        this.width = this.canvas.offsetWidth;
        this.height = this.canvas.offsetHeight;
        this.canvas.width = this.width;
        this.canvas.height = this.height;
        this.centerX = this.width / 2;
        this.centerY = this.height / 2;
    }
}
