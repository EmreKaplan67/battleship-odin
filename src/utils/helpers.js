export const Helpers = {
    /**
     * Create an empty game board
     * @param {number} size - Board size
     * @returns {Array} 2D array representing empty board
     */
    createEmptyBoard(size) {
        return Array(size).fill(null).map(() => Array(size).fill(null));
    },

    /**
     * Get ship positions based on starting coordinates and orientation
     * @param {number} row - Starting row
     * @param {number} col - Starting column
     * @param {number} size - Ship size
     * @param {string} orientation - 'horizontal' or 'vertical'
     * @returns {Array} Array of position objects
     */
    getShipPositions(row, col, size, orientation) {
        const positions = [];
        for (let i = 0; i < size; i++) {
            if (orientation === 'horizontal') {
                positions.push({ row, col: col + i });
            } else {
                positions.push({ row: row + i, col });
            }
        }
        return positions;
    },

    /**
     * Check if ship placement is valid
     * @param {Array} positions - Ship positions
     * @param {number} boardSize - Board size
     * @param {Array} board - Current board state
     * @returns {boolean} True if placement is valid
     */
    isValidPlacement(positions, boardSize, board) {
        return positions.every(pos => 
            pos.row >= 0 && pos.row < boardSize &&
            pos.col >= 0 && pos.col < boardSize &&
            !board[pos.row][pos.col]
        );
    },

    /**
     * Count hits on a board
     * @param {Array} board - Game board
     * @param {Array} shots - Shot positions
     * @returns {number} Number of hits
     */
    countHits(board, shots) {
        let hits = 0;
        for (let row = 0; row < board.length; row++) {
            for (let col = 0; col < board[row].length; col++) {
                if (shots[row][col] && board[row][col]) {
                    hits++;
                }
            }
        }
        return hits;
    },

    /**
     * Count total shots
     * @param {Array} shots - Shot positions
     * @returns {number} Total number of shots
     */
    countTotalShots(shots) {
        let total = 0;
        for (let row = 0; row < shots.length; row++) {
            for (let col = 0; col < shots[row].length; col++) {
                if (shots[row][col] !== null) {
                    total++;
                }
            }
        }
        return total;
    },

    /**
     * Calculate accuracy percentage
     * @param {number} hits - Number of hits
     * @param {number} totalShots - Total shots taken
     * @returns {number} Accuracy percentage
     */
    calculateAccuracy(hits, totalShots) {
        return totalShots > 0 ? Math.round((hits / totalShots) * 100) : 0;
    }
};
