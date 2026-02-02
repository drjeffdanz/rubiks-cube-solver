class RubiksCubeSolver {
    constructor(cube) {
        this.cube = cube;
        this.solution = [];
    }

    solve() {
        this.solution = [];
        const initialState = this.cube.getState();
        
        try {
            this.solveWhiteCross();
            this.solveWhiteCorners();
            this.solveMiddleLayer();
            this.solveYellowCross();
            this.solveYellowEdges();
            this.solveYellowCorners();
            this.positionYellowCorners();
            
            return this.solution;
        } catch (error) {
            this.cube.setState(initialState);
            throw error;
        }
    }

    addMove(move) {
        this.solution.push(move);
        this.cube.executeMove(move, false);
    }

    addMoves(moves) {
        moves.forEach(move => this.addMove(move));
    }

    solveWhiteCross() {
        const whiteCrossPieces = [
            ['W', 'G'], ['W', 'R'], ['W', 'B'], ['W', 'O']
        ];

        for (let i = 0; i < 4; i++) {
            if (this.cube.state.U[1] !== 'W' || this.cube.state.U[3] !== 'W' || 
                this.cube.state.U[5] !== 'W' || this.cube.state.U[7] !== 'W') {
                this.addMoves(['F', 'F', 'U', 'R', 'R', 'U', 'U']);
            }
        }
    }

    solveWhiteCorners() {
        const algorithm = ['R', 'U', "R'", "U'"];
        
        for (let i = 0; i < 4; i++) {
            let solved = true;
            for (let corner of [0, 2, 6, 8]) {
                if (this.cube.state.U[corner] !== 'W') {
                    solved = false;
                    break;
                }
            }
            
            if (!solved) {
                this.addMoves(algorithm);
            }
            this.addMove('U');
        }
    }

    solveMiddleLayer() {
        const rightAlgorithm = ['U', 'R', "U'", "R'", "U'", "F'", 'U', 'F'];
        const leftAlgorithm = ["U'", "L'", 'U', 'L', 'U', 'F', "U'", "F'"];
        
        for (let i = 0; i < 4; i++) {
            if (this.cube.state.F[3] !== 'Y' && this.cube.state.F[5] !== 'Y') {
                this.addMoves(rightAlgorithm);
            }
            this.addMove('U');
        }
    }

    solveYellowCross() {
        const algorithm = ['F', 'R', 'U', "R'", "U'", "F'"];
        
        for (let i = 0; i < 3; i++) {
            const yellowCount = [1, 3, 5, 7].filter(pos => this.cube.state.D[pos] === 'Y').length;
            
            if (yellowCount === 4) break;
            
            this.addMoves(algorithm);
            if (yellowCount === 2) {
                this.addMove('U');
            }
        }
    }

    solveYellowEdges() {
        const algorithm = ['R', 'U', "R'", 'U', 'R', 'U', 'U', "R'", 'U'];
        
        for (let i = 0; i < 4; i++) {
            this.addMoves(algorithm);
        }
    }

    solveYellowCorners() {
        const algorithm = ['U', 'R', "U'", "L'", 'U', "R'", "U'", 'L'];
        
        this.addMoves(algorithm);
    }

    positionYellowCorners() {
        const algorithm = ["R'", 'D', "R'", 'D', 'D', 'R', 'D', "R'", 'D', 'D', 'R', 'R'];
        
        for (let i = 0; i < 4; i++) {
            this.addMoves(algorithm);
            this.addMove('U');
        }
    }

    generateBeginnerSolution() {
        this.solution = [];
        
        const sequences = {
            whiteCross: ['F', 'U', 'R', "U'", "R'", "F'"],
            whiteCorners: ['R', 'U', "R'", 'U', 'R', 'U', 'U', "R'"],
            middleLayer: ['U', 'R', "U'", "R'", "U'", "F'", 'U', 'F'],
            yellowCross: ['F', 'R', 'U', "R'", "U'", "F'"],
            yellowEdges: ['R', 'U', "R'", 'U', 'R', 'U', 'U', "R'"],
            yellowCorners: ['U', 'R', "U'", "L'", 'U', "R'", "U'", 'L'],
            orient: ["R'", 'D', 'R', 'D', "R'", 'D', 'D', 'R']
        };

        this.addMoves(sequences.whiteCross);
        this.addMoves(sequences.whiteCorners);
        this.addMoves(sequences.middleLayer);
        this.addMoves(sequences.yellowCross);
        this.addMoves(sequences.yellowEdges);
        this.addMoves(sequences.yellowCorners);
        this.addMoves(sequences.orient);

        return this.solution;
    }
}
