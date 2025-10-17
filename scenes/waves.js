export class WavesScene {
    constructor(canvasId) {
        this.canvas = document.getElementById(canvasId);
        this.ctx = this.canvas.getContext('2d');
        this.animationId = null;
        this.time = 0;
        this.waves = [];
        
        this.resize();
        this.initWaves();
    }

    initWaves() {
        this.waves = [
            {
                amplitude: 80,
                wavelength: 0.006,
                speed: 0.03,
                yOffset: this.height * 0.3,
                color: 'rgba(0, 229, 255, 0.4)',
                lineWidth: 3
            },
            {
                amplitude: 60,
                wavelength: 0.008,
                speed: 0.025,
                yOffset: this.height * 0.45,
                color: 'rgba(100, 200, 255, 0.35)',
                lineWidth: 2.5
            },
            {
                amplitude: 100,
                wavelength: 0.005,
                speed: 0.035,
                yOffset: this.height * 0.6,
                color: 'rgba(255, 77, 255, 0.3)',
                lineWidth: 4
            },
            {
                amplitude: 50,
                wavelength: 0.01,
                speed: 0.02,
                yOffset: this.height * 0.75,
                color: 'rgba(180, 120, 255, 0.25)',
                lineWidth: 2
            }
        ];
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
        this.time += 1;

        const gradient = this.ctx.createLinearGradient(0, 0, 0, this.height);
        gradient.addColorStop(0, 'rgba(10, 15, 31, 1)');
        gradient.addColorStop(0.5, 'rgba(20, 30, 60, 0.9)');
        gradient.addColorStop(1, 'rgba(30, 40, 80, 0.8)');
        this.ctx.fillStyle = gradient;
        this.ctx.fillRect(0, 0, this.width, this.height);

        this.waves.forEach((wave, index) => {
            this.drawWave(wave, index);
        });

        this.drawFluidCircles();
    }

    drawWave(wave, index) {
        this.ctx.beginPath();
        this.ctx.moveTo(0, this.height);

        for (let x = 0; x <= this.width; x += 2) {
            const y = wave.yOffset + 
                      Math.sin((x * wave.wavelength) + (this.time * wave.speed)) * wave.amplitude +
                      Math.sin((x * wave.wavelength * 2) + (this.time * wave.speed * 1.5)) * (wave.amplitude * 0.3);
            
            if (x === 0) {
                this.ctx.moveTo(x, y);
            } else {
                this.ctx.lineTo(x, y);
            }
        }

        this.ctx.lineTo(this.width, this.height);
        this.ctx.lineTo(0, this.height);
        this.ctx.closePath();

        const waveGradient = this.ctx.createLinearGradient(0, wave.yOffset - wave.amplitude, 0, this.height);
        waveGradient.addColorStop(0, wave.color);
        waveGradient.addColorStop(1, 'rgba(0, 0, 0, 0)');
        
        this.ctx.fillStyle = waveGradient;
        this.ctx.fill();

        this.ctx.strokeStyle = wave.color.replace(/[\d.]+\)$/g, '0.7)');
        this.ctx.lineWidth = wave.lineWidth;
        this.ctx.stroke();

        this.drawWaveLine(wave);
    }

    drawWaveLine(wave) {
        this.ctx.beginPath();
        
        for (let x = 0; x <= this.width; x += 1) {
            const y = wave.yOffset + 
                      Math.sin((x * wave.wavelength) + (this.time * wave.speed)) * wave.amplitude +
                      Math.sin((x * wave.wavelength * 2) + (this.time * wave.speed * 1.5)) * (wave.amplitude * 0.3);
            
            if (x === 0) {
                this.ctx.moveTo(x, y);
            } else {
                this.ctx.lineTo(x, y);
            }
        }

        this.ctx.strokeStyle = wave.color.replace(/[\d.]+\)$/g, '0.9)');
        this.ctx.lineWidth = wave.lineWidth;
        this.ctx.shadowBlur = 20;
        this.ctx.shadowColor = wave.color;
        this.ctx.stroke();
        this.ctx.shadowBlur = 0;
    }

    drawFluidCircles() {
        const circleCount = 8;
        
        for (let i = 0; i < circleCount; i++) {
            const angle = (this.time * 0.01) + (i * Math.PI * 2 / circleCount);
            const x = this.width / 2 + Math.cos(angle) * (this.width * 0.25);
            const y = this.height / 2 + Math.sin(angle) * (this.height * 0.15);
            const radius = 30 + Math.sin(this.time * 0.02 + i) * 20;
            
            const gradient = this.ctx.createRadialGradient(x, y, 0, x, y, radius);
            const hue = (this.time + i * 45) % 360;
            gradient.addColorStop(0, `hsla(${hue}, 80%, 60%, 0.4)`);
            gradient.addColorStop(0.7, `hsla(${hue}, 80%, 60%, 0.15)`);
            gradient.addColorStop(1, 'rgba(0, 0, 0, 0)');
            
            this.ctx.beginPath();
            this.ctx.fillStyle = gradient;
            this.ctx.arc(x, y, radius, 0, Math.PI * 2);
            this.ctx.fill();
        }
    }

    resize() {
        this.width = this.canvas.offsetWidth;
        this.height = this.canvas.offsetHeight;
        this.canvas.width = this.width;
        this.canvas.height = this.height;
        this.initWaves();
    }
}
