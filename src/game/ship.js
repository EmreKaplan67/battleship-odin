export const ShipFactory = {
    /**
     * Create a ship object
     * @param {string} type - Ship type
     * @param {number} size - Ship size
     * @returns {Object} Ship object
     */
    createShip(type, size) {
        return {
            type,
            size,
            placed: false,
            positions: [],
            hits: 0
        };
    },

    /**
     * Create all ships for the game
     * @returns {Object} Object with all ship types
     */
    createAllShips() {
        return {
            carrier: this.createShip('carrier', 5),
            battleship: this.createShip('battleship', 4),
            cruiser: this.createShip('cruiser', 3),
            submarine: this.createShip('submarine', 3),
            destroyer: this.createShip('destroyer', 2)
        };
    },

    /**
     * Place a ship on the board
     * @param {Object} ship - Ship object
     * @param {Array} positions - Ship positions
     * @returns {Object} Updated ship object
     */
    placeShip(ship, positions) {
        return {
            ...ship,
            placed: true,
            positions,
            hits: 0
        };
    },

    /**
     * Check if a ship is sunk
     * @param {Object} ship - Ship object
     * @returns {boolean} True if ship is sunk
     */
    isShipSunk(ship) {
        return ship.hits === ship.positions.length;
    },

    /**
     * Register a hit on a ship
     * @param {Object} ship - Ship object
     * @returns {Object} Updated ship object
     */
    hitShip(ship) {
        return {
            ...ship,
            hits: ship.hits + 1
        };
    }
};
