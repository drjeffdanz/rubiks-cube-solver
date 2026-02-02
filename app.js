class RubiksCubeApp {
    constructor() {
        this.cube = new RubiksCube();
        this.canvas = document.getElementById('cubeCanvas');
        this.renderer = new CubeRenderer(this.canvas);
        this.renderer.setCube(this.cube);
        this.moveHistory = [];
        
        this.setupEventListeners();
        this.updateDisplay();
    }

    setupEventListeners() {
        document.getElementById('resetBtn').addEventListener('click', () => {
            this.reset();
        });

        document.getElementById('scrambleBtn').addEventListener('click', () => {
            this.scramble();
        });

        document.getElementById('solveBtn').addEventListener('click', () => {
            this.solve();
        });

        document.querySelectorAll('.move-btn').forEach(btn => {
            btn.addEventListener('click', () => {
                const move = btn.dataset.move;
                this.executeMove(move);
            });
        });

        document.getElementById('clearHistoryBtn').addEventListener('click', () => {
            this.clearHistory();
        });

        document.addEventListener('keydown', (e) => {
            this.handleKeyPress(e);
        });
    }

    handleKeyPress(e) {
        const keyMoves = {
            'r': 'R',
            'l': 'L',
            'u': 'U',
            'd': 'D',
            'f': 'F',
            'b': 'B'
        };

        const key = e.key.toLowerCase();
        if (keyMoves[key]) {
            const move = e.shiftKey ? keyMoves[key] + "'" : keyMoves[key];
            this.executeMove(move);
        }
    }

    reset() {
        this.cube.reset();
        this.moveHistory = [];
        this.renderer.render();
        this.updateDisplay();
        this.clearSolution();
        this.showNotification('Cube reset to solved state');
    }

    scramble() {
        const scrambleSequence = this.cube.scramble(20);
        this.moveHistory = [];
        this.renderer.render();
        this.updateDisplay();
        this.clearSolution();
        
        const scrambleText = scrambleSequence.join(' ');
        this.showNotification(`Scrambled with: ${scrambleText}`);
    }

    executeMove(move) {
        this.cube.executeMove(move, true);
        this.moveHistory.push(move);
        this.renderer.render();
        this.updateHistoryDisplay();
        
        if (this.cube.isSolved()) {
            this.showNotification(' Cube is solved!');
        }
    }

    async solve() {
        if (this.cube.isSolved()) {
            this.showNotification('Cube is already solved!');
            return;
        }

        const solutionBox = document.getElementById('solutionBox');
        const solutionStats = document.getElementById('solutionStats');
        
        solutionBox.innerHTML = '<p style="color: #667eea;">Calculating solution...</p>';
        
        await new Promise(resolve => setTimeout(resolve, 100));

        try {
            const cubeCopy = new RubiksCube();
            cubeCopy.setState(this.cube.getState());
            
            const solver = new RubiksCubeSolver(cubeCopy);
            const solution = solver.generateBeginnerSolution();
            
            this.displaySolution(solution);
            
            const shouldAnimate = confirm('Solution found! Would you like to see it animated?');
            if (shouldAnimate) {
                await this.animateSolution(solution);
            }
            
        } catch (error) {
            solutionBox.innerHTML = '<p style="color: red;">Failed to solve cube. Try scrambling again.</p>';
            console.error('Solving error:', error);
        }
    }

    displaySolution(solution) {
        const solutionBox = document.getElementById('solutionBox');
        const solutionStats = document.getElementById('solutionStats');
        
        if (solution.length === 0) {
            solutionBox.innerHTML = '<p>Cube is already solved!</p>';
            return;
        }

        let formatted = '';
        for (let i = 0; i < solution.length; i++) {
            formatted += solution[i] + ' ';
            if ((i + 1) % 10 === 0) {
                formatted += '\n';
            }
        }

        solutionBox.innerHTML = `<div style="white-space: pre-wrap;">${formatted.trim()}</div>`;
        
        solutionStats.innerHTML = `
            <strong>Solution found!</strong><br>
            Total moves: ${solution.length}<br>
            Algorithm: Beginner's Layer Method
        `;
        solutionStats.classList.add('show');
    }

    async animateSolution(solution) {
        const delay = 300;
        
        for (let move of solution) {
            this.executeMove(move);
            await new Promise(resolve => setTimeout(resolve, delay));
        }
        
        if (this.cube.isSolved()) {
            this.showNotification(' Solution complete! Cube is solved!');
        }
    }

    clearSolution() {
        const solutionBox = document.getElementById('solutionBox');
        const solutionStats = document.getElementById('solutionStats');
        
        solutionBox.innerHTML = '<p class="placeholder">Scramble the cube and click "Solve" to see the solution steps</p>';
        solutionStats.classList.remove('show');
    }

    updateHistoryDisplay() {
        const historyBox = document.getElementById('historyBox');
        
        if (this.moveHistory.length === 0) {
            historyBox.innerHTML = '<p class="placeholder">Your moves will appear here</p>';
            return;
        }

        const lastMoves = this.moveHistory.slice(-20);
        const formatted = lastMoves.map((move, idx) => {
            const moveNum = this.moveHistory.length - lastMoves.length + idx + 1;
            return `<div class="history-entry">${moveNum}. ${move}</div>`;
        }).join('');
        
        historyBox.innerHTML = formatted;
        historyBox.scrollTop = historyBox.scrollHeight;
    }

    clearHistory() {
        this.moveHistory = [];
        this.updateHistoryDisplay();
    }

    updateDisplay() {
        this.updateHistoryDisplay();
    }

    showNotification(message) {
        console.log('Notification:', message);
        
        const toast = document.createElement('div');
        toast.style.cssText = `
            position: fixed;
            top: 20px;
            right: 20px;
            background: #667eea;
            color: white;
            padding: 15px 25px;
            border-radius: 8px;
            box-shadow: 0 5px 15px rgba(0,0,0,0.3);
            z-index: 1000;
            animation: slideIn 0.3s ease;
        `;
        toast.textContent = message;
        document.body.appendChild(toast);
        
        setTimeout(() => {
            toast.style.animation = 'slideOut 0.3s ease';
            setTimeout(() => toast.remove(), 300);
        }, 3000);
    }
}

const style = document.createElement('style');
style.textContent = `
    @keyframes slideIn {
        from {
            transform: translateX(400px);
            opacity: 0;
        }
        to {
            transform: translateX(0);
            opacity: 1;
        }
    }
    
    @keyframes slideOut {
        from {
            transform: translateX(0);
            opacity: 1;
        }
        to {
            transform: translateX(400px);
            opacity: 0;
        }
    }
`;
document.head.appendChild(style);

document.addEventListener('DOMContentLoaded', () => {
    window.app = new RubiksCubeApp();
    console.log('Rubik\'s Cube Solver initialized!');
    console.log('Use keyboard: R, L, U, D, F, B (hold Shift for prime moves)');
});
