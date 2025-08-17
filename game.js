class Game {
    constructor() {
        this.canvas = document.getElementById('gameCanvas');
        this.ctx = this.canvas.getContext('2d');
        this.scoreElement = document.getElementById('score');
        
        // Set up responsive canvas
        this.setupCanvas();
        
        // Game state
        this.score = 0;
        this.gameRunning = true;
        
        // Initialize game objects
        this.player = new Player(100, 400);
        this.platforms = this.createLevel();
        this.collectibles = this.createCollectibles();
        
        // Controls
        this.keys = {
            left: false,
            right: false,
            jump: false
        };
        
        // Touch controls
        this.setupControls();
        
        // Start game loop
        this.gameLoop();
    }
    
    setupCanvas() {
        const container = document.getElementById('gameContainer');
        const aspectRatio = 16 / 9;
        
        // Calculate optimal canvas size for mobile
        let width = Math.min(window.innerWidth - 20, 800);
        let height = width / aspectRatio;
        
        if (height > window.innerHeight - 100) {
            height = window.innerHeight - 100;
            width = height * aspectRatio;
        }
        
        this.canvas.width = width;
        this.canvas.height = height;
        
        // Store game dimensions
        this.width = width;
        this.height = height;
    }
    
    setupControls() {
        // Touch controls
        const leftBtn = document.getElementById('leftBtn');
        const rightBtn = document.getElementById('rightBtn');
        const jumpBtn = document.getElementById('jumpBtn');
        
        // Left button
        leftBtn.addEventListener('touchstart', (e) => {
            e.preventDefault();
            this.keys.left = true;
        });
        leftBtn.addEventListener('touchend', (e) => {
            e.preventDefault();
            this.keys.left = false;
        });
        leftBtn.addEventListener('mousedown', (e) => {
            e.preventDefault();
            this.keys.left = true;
        });
        leftBtn.addEventListener('mouseup', (e) => {
            e.preventDefault();
            this.keys.left = false;
        });
        
        // Right button
        rightBtn.addEventListener('touchstart', (e) => {
            e.preventDefault();
            this.keys.right = true;
        });
        rightBtn.addEventListener('touchend', (e) => {
            e.preventDefault();
            this.keys.right = false;
        });
        rightBtn.addEventListener('mousedown', (e) => {
            e.preventDefault();
            this.keys.right = true;
        });
        rightBtn.addEventListener('mouseup', (e) => {
            e.preventDefault();
            this.keys.right = false;
        });
        
        // Jump button
        jumpBtn.addEventListener('touchstart', (e) => {
            e.preventDefault();
            this.keys.jump = true;
        });
        jumpBtn.addEventListener('touchend', (e) => {
            e.preventDefault();
            this.keys.jump = false;
        });
        jumpBtn.addEventListener('mousedown', (e) => {
            e.preventDefault();
            this.keys.jump = true;
        });
        jumpBtn.addEventListener('mouseup', (e) => {
            e.preventDefault();
            this.keys.jump = false;
        });
        
        // Keyboard controls (for desktop testing)
        window.addEventListener('keydown', (e) => {
            switch(e.key) {
                case 'ArrowLeft':
                case 'a':
                case 'A':
                    this.keys.left = true;
                    break;
                case 'ArrowRight':
                case 'd':
                case 'D':
                    this.keys.right = true;
                    break;
                case 'ArrowUp':
                case ' ':
                case 'w':
                case 'W':
                    this.keys.jump = true;
                    break;
            }
        });
        
        window.addEventListener('keyup', (e) => {
            switch(e.key) {
                case 'ArrowLeft':
                case 'a':
                case 'A':
                    this.keys.left = false;
                    break;
                case 'ArrowRight':
                case 'd':
                case 'D':
                    this.keys.right = false;
                    break;
                case 'ArrowUp':
                case ' ':
                case 'w':
                case 'W':
                    this.keys.jump = false;
                    break;
            }
        });
        
        // Prevent context menu on touch
        this.canvas.addEventListener('contextmenu', (e) => e.preventDefault());
    }
    
    createLevel() {
        const platforms = [
            // Ground platforms
            new Platform(0, this.height - 40, this.width, 40, '#228B22'),
            
            // Medium floating platforms
            new Platform(200, this.height - 150, 150, 20, '#8B4513'),
            new Platform(400, this.height - 250, 150, 20, '#8B4513'),
            new Platform(600, this.height - 180, 120, 20, '#8B4513'),
            new Platform(100, this.height - 320, 100, 20, '#8B4513'),
            new Platform(300, this.height - 400, 120, 20, '#8B4513'),
            new Platform(550, this.height - 350, 100, 20, '#8B4513'),
            
            // Higher platforms
            new Platform(150, this.height - 500, 100, 20, '#8B4513'),
            new Platform(400, this.height - 550, 150, 20, '#8B4513'),
            
            // Small challenging platforms
            new Platform(250, this.height - 100, 60, 15, '#CD853F'),
            new Platform(500, this.height - 120, 50, 15, '#CD853F'),
            new Platform(650, this.height - 80, 40, 15, '#CD853F'),
            new Platform(50, this.height - 200, 45, 15, '#CD853F'),
            new Platform(350, this.height - 180, 55, 15, '#CD853F'),
            new Platform(480, this.height - 320, 40, 15, '#CD853F'),
            new Platform(200, this.height - 280, 50, 15, '#CD853F'),
            new Platform(80, this.height - 450, 45, 15, '#CD853F'),
            new Platform(520, this.height - 480, 40, 15, '#CD853F'),
            new Platform(320, this.height - 520, 50, 15, '#CD853F'),
            
            // Tiny stepping stone platforms
            new Platform(160, this.height - 380, 30, 12, '#DEB887'),
            new Platform(420, this.height - 380, 35, 12, '#DEB887'),
            new Platform(280, this.height - 300, 30, 12, '#DEB887'),
            new Platform(580, this.height - 420, 35, 12, '#DEB887'),
            new Platform(120, this.height - 550, 30, 12, '#DEB887'),
            new Platform(600, this.height - 280, 30, 12, '#DEB887'),
        ];
        
        return platforms;
    }
    
    createCollectibles() {
        const collectibles = [
            new Collectible(250, this.height - 200),
            new Collectible(450, this.height - 300),
            new Collectible(650, this.height - 230),
            new Collectible(150, this.height - 370),
            new Collectible(350, this.height - 450),
            new Collectible(600, this.height - 400),
            new Collectible(200, this.height - 550),
            new Collectible(500, this.height - 600),
        ];
        
        return collectibles;
    }
    
    update() {
        if (!this.gameRunning) return;
        
        // Update player
        this.player.update(this.keys, this.platforms);
        
        // Check collectible collection
        for (let i = this.collectibles.length - 1; i >= 0; i--) {
            const collectible = this.collectibles[i];
            if (this.player.collidesWith(collectible)) {
                this.collectibles.splice(i, 1);
                this.score += 10;
                this.scoreElement.textContent = `Score: ${this.score}`;
            }
        }
        
        // Check if player falls off screen
        if (this.player.y > this.height + 100) {
            this.resetPlayer();
        }
        
        // Win condition
        if (this.collectibles.length === 0) {
            this.scoreElement.textContent = `Score: ${this.score} - You Win!`;
        }
    }
    
    resetPlayer() {
        this.player.x = 100;
        this.player.y = 400;
        this.player.velocityX = 0;
        this.player.velocityY = 0;
    }
    
    render() {
        // Clear canvas
        this.ctx.fillStyle = '#87CEEB';
        this.ctx.fillRect(0, 0, this.width, this.height);
        
        // Draw clouds
        this.drawClouds();
        
        // Draw platforms
        this.platforms.forEach(platform => platform.draw(this.ctx));
        
        // Draw collectibles
        this.collectibles.forEach(collectible => collectible.draw(this.ctx));
        
        // Draw player
        this.player.draw(this.ctx);
    }
    
    drawClouds() {
        this.ctx.fillStyle = 'rgba(255, 255, 255, 0.8)';
        
        // Simple cloud shapes
        this.drawCloud(100, 80, 40);
        this.drawCloud(300, 60, 35);
        this.drawCloud(500, 100, 45);
        this.drawCloud(650, 70, 30);
    }
    
    drawCloud(x, y, size) {
        this.ctx.beginPath();
        this.ctx.arc(x, y, size * 0.5, 0, Math.PI * 2);
        this.ctx.arc(x + size * 0.3, y, size * 0.7, 0, Math.PI * 2);
        this.ctx.arc(x + size * 0.6, y, size * 0.5, 0, Math.PI * 2);
        this.ctx.arc(x - size * 0.3, y, size * 0.6, 0, Math.PI * 2);
        this.ctx.fill();
    }
    
    gameLoop() {
        this.update();
        this.render();
        requestAnimationFrame(() => this.gameLoop());
    }
}

class Player {
    constructor(x, y) {
        this.x = x;
        this.y = y;
        this.width = 24;
        this.height = 32;
        this.velocityX = 0;
        this.velocityY = 0;
        this.speed = 5;
        this.jumpPower = 15;
        this.gravity = 0.8;
        this.onGround = false;
        this.direction = 1; // 1 for right, -1 for left
        this.animationTime = 0;
        this.isJumping = false;
    }
    
    update(keys, platforms) {
        // Update animation timer
        this.animationTime += 0.2;
        
        // Horizontal movement
        if (keys.left) {
            this.velocityX = -this.speed;
            this.direction = -1;
        } else if (keys.right) {
            this.velocityX = this.speed;
            this.direction = 1;
        } else {
            this.velocityX *= 0.8; // Friction
        }
        
        // Jumping
        if (keys.jump && this.onGround) {
            this.velocityY = -this.jumpPower;
            this.onGround = false;
            this.isJumping = true;
        }
        
        // Apply gravity
        this.velocityY += this.gravity;
        
        // Update position
        this.x += this.velocityX;
        this.y += this.velocityY;
        
        // Reset ground state
        this.onGround = false;
        
        // Collision detection with platforms
        for (const platform of platforms) {
            if (this.collidesWith(platform)) {
                // Top collision (landing on platform)
                if (this.velocityY > 0 && this.y < platform.y) {
                    this.y = platform.y - this.height;
                    this.velocityY = 0;
                    this.onGround = true;
                    this.isJumping = false;
                }
                // Bottom collision (hitting platform from below)
                else if (this.velocityY < 0 && this.y > platform.y) {
                    this.y = platform.y + platform.height;
                    this.velocityY = 0;
                }
                // Side collisions
                else if (this.velocityX > 0 && this.x < platform.x) {
                    this.x = platform.x - this.width;
                    this.velocityX = 0;
                } else if (this.velocityX < 0 && this.x > platform.x) {
                    this.x = platform.x + platform.width;
                    this.velocityX = 0;
                }
            }
        }
        
        // Keep player in bounds horizontally
        if (this.x < 0) this.x = 0;
        if (this.x + this.width > game.width) this.x = game.width - this.width;
    }
    
    collidesWith(other) {
        return this.x < other.x + other.width &&
               this.x + this.width > other.x &&
               this.y < other.y + other.height &&
               this.y + this.height > other.y;
    }
    
    draw(ctx) {
        ctx.save();
        
        // Flip character based on direction
        if (this.direction < 0) {
            ctx.scale(-1, 1);
            ctx.translate(-(this.x + this.width), 0);
        } else {
            ctx.translate(this.x, 0);
        }
        
        const centerX = this.direction < 0 ? 0 : this.x;
        const y = this.y;
        
        // Character colors
        const skinColor = '#FFDBAC';
        const shirtColor = '#FF6B6B';
        const pantsColor = '#4169E1';
        const shoeColor = '#8B4513';
        const hairColor = '#654321';
        
        // Head
        ctx.fillStyle = skinColor;
        ctx.fillRect(centerX + 6, y + 2, 12, 10);
        ctx.beginPath();
        ctx.arc(centerX + 12, y + 7, 6, 0, Math.PI * 2);
        ctx.fill();
        
        // Hair
        ctx.fillStyle = hairColor;
        ctx.fillRect(centerX + 5, y + 1, 14, 6);
        ctx.beginPath();
        ctx.arc(centerX + 12, y + 4, 7, Math.PI, 2 * Math.PI);
        ctx.fill();
        
        // Eyes
        ctx.fillStyle = 'white';
        ctx.fillRect(centerX + 8, y + 5, 2, 2);
        ctx.fillRect(centerX + 14, y + 5, 2, 2);
        
        ctx.fillStyle = 'black';
        ctx.fillRect(centerX + 9, y + 6, 1, 1);
        ctx.fillRect(centerX + 15, y + 6, 1, 1);
        
        // Nose (tiny dot)
        ctx.fillStyle = '#CD853F';
        ctx.fillRect(centerX + 12, y + 8, 1, 1);
        
        // Mouth
        ctx.fillStyle = 'black';
        if (this.isJumping) {
            // Surprised mouth when jumping
            ctx.beginPath();
            ctx.arc(centerX + 12, y + 10, 1, 0, Math.PI * 2);
            ctx.fill();
        } else {
            // Happy smile
            ctx.fillRect(centerX + 10, y + 10, 4, 1);
        }
        
        // Body (shirt)
        ctx.fillStyle = shirtColor;
        ctx.fillRect(centerX + 7, y + 12, 10, 12);
        
        // Arms
        ctx.fillStyle = skinColor;
        if (Math.abs(this.velocityX) > 0.5) {
            // Moving arms animation
            const armSwing = Math.sin(this.animationTime) * 2;
            ctx.fillRect(centerX + 3, y + 14 + armSwing, 4, 8);
            ctx.fillRect(centerX + 17, y + 14 - armSwing, 4, 8);
        } else {
            // Stationary arms
            ctx.fillRect(centerX + 3, y + 14, 4, 8);
            ctx.fillRect(centerX + 17, y + 14, 4, 8);
        }
        
        // Hands
        ctx.fillStyle = skinColor;
        ctx.beginPath();
        ctx.arc(centerX + 5, y + 22, 2, 0, Math.PI * 2);
        ctx.arc(centerX + 19, y + 22, 2, 0, Math.PI * 2);
        ctx.fill();
        
        // Pants
        ctx.fillStyle = pantsColor;
        ctx.fillRect(centerX + 7, y + 24, 10, 6);
        
        // Legs
        ctx.fillStyle = skinColor;
        if (Math.abs(this.velocityX) > 0.5 && this.onGround) {
            // Walking animation
            const legSwing = Math.sin(this.animationTime + Math.PI) * 1;
            ctx.fillRect(centerX + 8, y + 30 + legSwing, 3, 6);
            ctx.fillRect(centerX + 13, y + 30 - legSwing, 3, 6);
        } else {
            // Stationary legs
            ctx.fillRect(centerX + 8, y + 30, 3, 6);
            ctx.fillRect(centerX + 13, y + 30, 3, 6);
        }
        
        // Shoes
        ctx.fillStyle = shoeColor;
        ctx.fillRect(centerX + 6, y + 36, 5, 3);
        ctx.fillRect(centerX + 13, y + 36, 5, 3);
        
        // Add a little belt
        ctx.fillStyle = '#8B4513';
        ctx.fillRect(centerX + 7, y + 24, 10, 1);
        
        // Belt buckle
        ctx.fillStyle = '#FFD700';
        ctx.fillRect(centerX + 11, y + 23, 2, 2);
        
        ctx.restore();
    }
}

class Platform {
    constructor(x, y, width, height, color = '#8B4513') {
        this.x = x;
        this.y = y;
        this.width = width;
        this.height = height;
        this.color = color;
    }
    
    draw(ctx) {
        ctx.fillStyle = this.color;
        ctx.fillRect(this.x, this.y, this.width, this.height);
        
        // Add simple texture
        ctx.fillStyle = 'rgba(0, 0, 0, 0.1)';
        ctx.fillRect(this.x, this.y + this.height - 2, this.width, 2);
    }
}

class Collectible {
    constructor(x, y) {
        this.x = x;
        this.y = y;
        this.width = 20;
        this.height = 20;
        this.color = '#FFD700';
        this.rotation = 0;
    }
    
    draw(ctx) {
        ctx.save();
        ctx.translate(this.x + this.width / 2, this.y + this.height / 2);
        ctx.rotate(this.rotation);
        
        // Draw star shape
        ctx.fillStyle = this.color;
        ctx.beginPath();
        for (let i = 0; i < 5; i++) {
            const angle = (i * Math.PI * 2) / 5;
            const x = Math.cos(angle) * 10;
            const y = Math.sin(angle) * 10;
            if (i === 0) {
                ctx.moveTo(x, y);
            } else {
                ctx.lineTo(x, y);
            }
            
            const innerAngle = ((i + 0.5) * Math.PI * 2) / 5;
            const innerX = Math.cos(innerAngle) * 5;
            const innerY = Math.sin(innerAngle) * 5;
            ctx.lineTo(innerX, innerY);
        }
        ctx.closePath();
        ctx.fill();
        
        // Add sparkle effect
        ctx.strokeStyle = '#FFF8DC';
        ctx.lineWidth = 2;
        ctx.stroke();
        
        ctx.restore();
        
        this.rotation += 0.1;
    }
}

// Handle window resize
window.addEventListener('resize', () => {
    if (window.game) {
        window.game.setupCanvas();
    }
});

// Start the game when page loads
window.addEventListener('load', () => {
    window.game = new Game();
});
