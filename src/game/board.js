import { Helpers } from '../utils/helpers.js';

export const BoardFactory = {
    /**
     * Create a game board
     * @param {number} size - Board size
     * @returns {Object} Board object
     */
    createBoard(size) {
        return {
            size,
            grid: Helpers.createEmptyBoard(size),
            ships: []
        };
    },

    /**
     * Place a ship on the board
     * @param {Object} board - Board object
     * @param {Object} ship - Ship object
     * @param {number} row - Starting row
     * @param {number} col - Starting column
     * @param {string} orientation - Ship orientation
     * @returns {boolean} True if ship was placed successfully
     */
    placeShip(board, ship, row, col, orientation) {
        const positions = Helpers.getShipPositions(row, col, ship.size, orientation);
        
        if (!Helpers.isValidPlacement(positions, board.size, board.grid)) {
            return false;
        }

        // Mark ship positions on grid
        positions.forEach(pos => {
            board.grid[pos.row][pos.col] = ship.type;
        });

        // Add ship to board's ships array
        board.ships.push({
            ...ship,
            positions,
            placed: true
        });

        return true;
    },

    /**
     * Check if all ships are placed
     * @param {Object} board - Board object
     * @returns {boolean} True if all ships are placed
     */
    allShipsPlaced(board) {
        return board.ships.every(ship => ship.placed);
    },

    /**
     * Reset the board
     * @param {Object} board - Board object
     */
    resetBoard(board) {
        board.grid = Helpers.createEmptyBoard(board.size);
        board.ships = [];
    },

    /**
     * Check if all ships on board are sunk
     * @param {Object} board - Board object
     * @returns {boolean} True if all ships are sunk
     */
    allShipsSunk(board) {
        return board.ships.every(ship => ship.hits === ship.positions.length);
    }
};
