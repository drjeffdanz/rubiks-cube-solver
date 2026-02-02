class RubiksCube {
    constructor() {
        this.reset();
    }

    reset() {
        this.state = {
            U: Array(9).fill('W'),
            D: Array(9).fill('Y'),
            F: Array(9).fill('G'),
            B: Array(9).fill('B'),
            L: Array(9).fill('O'),
            R: Array(9).fill('R')
        };
        this.moveHistory = [];
    }

    getState() {
        return JSON.parse(JSON.stringify(this.state));
    }

    setState(state) {
        this.state = JSON.parse(JSON.stringify(state));
    }

    isSolved() {
        for (let face in this.state) {
            const color = this.state[face][0];
            if (!this.state[face].every(c => c === color)) {
                return false;
            }
        }
        return true;
    }

    rotateFace(face) {
        const f = this.state[face];
        this.state[face] = [f[6], f[3], f[0], f[7], f[4], f[1], f[8], f[5], f[2]];
    }

    moveR() {
        this.rotateFace('R');
        const temp = [this.state.U[2], this.state.U[5], this.state.U[8]];
        [this.state.U[2], this.state.U[5], this.state.U[8]] = [this.state.F[2], this.state.F[5], this.state.F[8]];
        [this.state.F[2], this.state.F[5], this.state.F[8]] = [this.state.D[2], this.state.D[5], this.state.D[8]];
        [this.state.D[2], this.state.D[5], this.state.D[8]] = [this.state.B[6], this.state.B[3], this.state.B[0]];
        [this.state.B[6], this.state.B[3], this.state.B[0]] = temp;
    }

    moveL() {
        this.rotateFace('L');
        const temp = [this.state.U[0], this.state.U[3], this.state.U[6]];
        [this.state.U[0], this.state.U[3], this.state.U[6]] = [this.state.B[8], this.state.B[5], this.state.B[2]];
        [this.state.B[8], this.state.B[5], this.state.B[2]] = [this.state.D[0], this.state.D[3], this.state.D[6]];
        [this.state.D[0], this.state.D[3], this.state.D[6]] = [this.state.F[0], this.state.F[3], this.state.F[6]];
        [this.state.F[0], this.state.F[3], this.state.F[6]] = temp;
    }

    moveU() {
        this.rotateFace('U');
        const temp = [this.state.F[0], this.state.F[1], this.state.F[2]];
        [this.state.F[0], this.state.F[1], this.state.F[2]] = [this.state.R[0], this.state.R[1], this.state.R[2]];
        [this.state.R[0], this.state.R[1], this.state.R[2]] = [this.state.B[0], this.state.B[1], this.state.B[2]];
        [this.state.B[0], this.state.B[1], this.state.B[2]] = [this.state.L[0], this.state.L[1], this.state.L[2]];
        [this.state.L[0], this.state.L[1], this.state.L[2]] = temp;
    }

    moveD() {
        this.rotateFace('D');
        const temp = [this.state.F[6], this.state.F[7], this.state.F[8]];
        [this.state.F[6], this.state.F[7], this.state.F[8]] = [this.state.L[6], this.state.L[7], this.state.L[8]];
        [this.state.L[6], this.state.L[7], this.state.L[8]] = [this.state.B[6], this.state.B[7], this.state.B[8]];
        [this.state.B[6], this.state.B[7], this.state.B[8]] = [this.state.R[6], this.state.R[7], this.state.R[8]];
        [this.state.R[6], this.state.R[7], this.state.R[8]] = temp;
    }

    moveF() {
        this.rotateFace('F');
        const temp = [this.state.U[6], this.state.U[7], this.state.U[8]];
        [this.state.U[6], this.state.U[7], this.state.U[8]] = [this.state.L[8], this.state.L[5], this.state.L[2]];
        [this.state.L[8], this.state.L[5], this.state.L[2]] = [this.state.D[2], this.state.D[1], this.state.D[0]];
        [this.state.D[2], this.state.D[1], this.state.D[0]] = [this.state.R[0], this.state.R[3], this.state.R[6]];
        [this.state.R[0], this.state.R[3], this.state.R[6]] = temp;
    }

    moveB() {
        this.rotateFace('B');
        const temp = [this.state.U[0], this.state.U[1], this.state.U[2]];
        [this.state.U[0], this.state.U[1], this.state.U[2]] = [this.state.R[2], this.state.R[5], this.state.R[8]];
        [this.state.R[2], this.state.R[5], this.state.R[8]] = [this.state.D[8], this.state.D[7], this.state.D[6]];
        [this.state.D[8], this.state.D[7], this.state.D[6]] = [this.state.L[6], this.state.L[3], this.state.L[0]];
        [this.state.L[6], this.state.L[3], this.state.L[0]] = temp;
    }

    executeMove(move, recordHistory = true) {
        if (recordHistory) {
            this.moveHistory.push(move);
        }

        const isPrime = move.includes("'");
        const basemove = move.replace("'", "");
        const times = isPrime ? 3 : 1;

        for (let i = 0; i < times; i++) {
            switch(basemove) {
                case 'R': this.moveR(); break;
                case 'L': this.moveL(); break;
                case 'U': this.moveU(); break;
                case 'D': this.moveD(); break;
                case 'F': this.moveF(); break;
                case 'B': this.moveB(); break;
            }
        }
    }

    executeMoves(moves, recordHistory = true) {
        for (let move of moves) {
            this.executeMove(move, recordHistory);
        }
    }

    scramble(numMoves = 20) {
        const moves = ['R', "R'", 'L', "L'", 'U', "U'", 'D', "D'", 'F', "F'", 'B', "B'"];
        const scrambleSequence = [];
        
        for (let i = 0; i < numMoves; i++) {
            const move = moves[Math.floor(Math.random() * moves.length)];
            scrambleSequence.push(move);
            this.executeMove(move, false);
        }
        
        return scrambleSequence;
    }
}

class CubeRenderer {
    constructor(canvas) {
        this.canvas = canvas;
        this.ctx = canvas.getContext('2d');
        this.cube = null;
        this.rotationX = -30;
        this.rotationY = 45;
        this.scale = 1;
        this.isDragging = false;
        this.lastMouseX = 0;
        this.lastMouseY = 0;
        
        this.setupMouseEvents();
        this.resizeCanvas();
        window.addEventListener('resize', () => this.resizeCanvas());
    }

    resizeCanvas() {
        const rect = this.canvas.getBoundingClientRect();
        this.canvas.width = rect.width;
        this.canvas.height = rect.height;
        this.render();
    }

    setupMouseEvents() {
        this.canvas.addEventListener('mousedown', (e) => {
            this.isDragging = true;
            this.lastMouseX = e.clientX;
            this.lastMouseY = e.clientY;
        });

        this.canvas.addEventListener('mousemove', (e) => {
            if (this.isDragging) {
                const deltaX = e.clientX - this.lastMouseX;
                const deltaY = e.clientY - this.lastMouseY;
                
                this.rotationY += deltaX * 0.5;
                this.rotationX -= deltaY * 0.5;
                
                this.lastMouseX = e.clientX;
                this.lastMouseY = e.clientY;
                
                this.render();
            }
        });

        this.canvas.addEventListener('mouseup', () => {
            this.isDragging = false;
        });

        this.canvas.addEventListener('mouseleave', () => {
            this.isDragging = false;
        });
    }

    setCube(cube) {
        this.cube = cube;
        this.render();
    }

    getColorHex(color) {
        const colors = {
            'W': '#FFFFFF',
            'Y': '#FFFF00',
            'G': '#00FF00',
            'B': '#0000FF',
            'O': '#FF8800',
            'R': '#FF0000'
        };
        return colors[color] || '#CCCCCC';
    }

    render() {
        if (!this.cube) return;

        const ctx = this.ctx;
        const width = this.canvas.width;
        const height = this.canvas.height;

        ctx.fillStyle = '#f8f9fa';
        ctx.fillRect(0, 0, width, height);

        const centerX = width / 2;
        const centerY = height / 2;
        const cubeSize = Math.min(width, height) * 0.4;

        this.drawCubeFaces(ctx, centerX, centerY, cubeSize);
    }

    project3D(x, y, z, centerX, centerY, cubeSize) {
        let rotX = this.rotationX * Math.PI / 180;
        let y1 = y * Math.cos(rotX) - z * Math.sin(rotX);
        let z1 = y * Math.sin(rotX) + z * Math.cos(rotX);

        let rotY = this.rotationY * Math.PI / 180;
        let x2 = x * Math.cos(rotY) + z1 * Math.sin(rotY);
        let z2 = -x * Math.sin(rotY) + z1 * Math.cos(rotY);

        const perspective = 4;
        const scale = cubeSize / (perspective + z2);
        
        return {
            x: centerX + x2 * scale,
            y: centerY - y1 * scale,
            z: z2
        };
    }

    drawSticker(ctx, corners, color) {
        ctx.beginPath();
        ctx.moveTo(corners[0].x, corners[0].y);
        for (let i = 1; i < corners.length; i++) {
            ctx.lineTo(corners[i].x, corners[i].y);
        }
        ctx.closePath();
        
        ctx.fillStyle = this.getColorHex(color);
        ctx.fill();
        ctx.strokeStyle = '#000000';
        ctx.lineWidth = 2;
        ctx.stroke();
    }

    drawCubeFaces(ctx, centerX, centerY, cubeSize) {
        const s = 0.9;
        const gap = (1 - s) / 2;
        const faces = [];

        for (let row = 0; row < 3; row++) {
            for (let col = 0; col < 3; col++) {
                const idx = row * 3 + col;
                const x = -1 + col * 2/3 + gap;
                const y = 1 - row * 2/3 - gap;
                
                faces.push({
                    corners: [
                        this.project3D(x, y, 1, centerX, centerY, cubeSize),
                        this.project3D(x + s * 2/3, y, 1, centerX, centerY, cubeSize),
                        this.project3D(x + s * 2/3, y - s * 2/3, 1, centerX, centerY, cubeSize),
                        this.project3D(x, y - s * 2/3, 1, centerX, centerY, cubeSize)
                    ],
                    color: this.cube.state.F[idx]
                });
            }
        }

        for (let row = 0; row < 3; row++) {
            for (let col = 0; col < 3; col++) {
                const idx = row * 3 + col;
                const y = 1 - row * 2/3 - gap;
                const z = 1 - col * 2/3 - gap;
                
                faces.push({
                    corners: [
                        this.project3D(1, y, z, centerX, centerY, cubeSize),
                        this.project3D(1, y, z - s * 2/3, centerX, centerY, cubeSize),
                        this.project3D(1, y - s * 2/3, z - s * 2/3, centerX, centerY, cubeSize),
                        this.project3D(1, y - s * 2/3, z, centerX, centerY, cubeSize)
                    ],
                    color: this.cube.state.R[idx]
                });
            }
        }

        for (let row = 0; row < 3; row++) {
            for (let col = 0; col < 3; col++) {
                const idx = row * 3 + col;
                const x = -1 + col * 2/3 + gap;
                const z = 1 - row * 2/3 - gap;
                
                faces.push({
                    corners: [
                        this.project3D(x, 1, z, centerX, centerY, cubeSize),
                        this.project3D(x + s * 2/3, 1, z, centerX, centerY, cubeSize),
                        this.project3D(x + s * 2/3, 1, z - s * 2/3, centerX, centerY, cubeSize),
                        this.project3D(x, 1, z - s * 2/3, centerX, centerY, cubeSize)
                    ],
                    color: this.cube.state.U[idx]
                });
            }
        }

        faces.sort((a, b) => {
            const avgZA = a.corners.reduce((sum, c) => sum + c.z, 0) / 4;
            const avgZB = b.corners.reduce((sum, c) => sum + c.z, 0) / 4;
            return avgZA - avgZB;
        });

        faces.forEach(face => {
            this.drawSticker(ctx, face.corners, face.color);
        });
    }
}
