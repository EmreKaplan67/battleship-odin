import { Helpers } from '../utils/helpers.js';
import { ShipFactory } from './ship.js';
import { BoardFactory } from './board.js';
import { AIFactory } from './ai.js';

export const GameFactory = {
    /**
     * Create a new game instance
     * @param {number} boardSize - Size of the game board
     * @returns {Object} Game instance
     */
    createGame(boardSize = 8) {
        const game = {
            boardSize,
            gameStarted: false,
            playerTurn: true,
            
            // Game boards
            playerBoard: BoardFactory.createBoard(boardSize),
            computerBoard: BoardFactory.createBoard(boardSize),
            playerShots: Helpers.createEmptyBoard(boardSize),
            computerShots: Helpers.createEmptyBoard(boardSize),
            
            // Ships
            ships: ShipFactory.createAllShips(),
            playerShipPositions: [],
            computerShipPositions: [],
            
            // AI
            ai: AIFactory.createAI(boardSize),
            
            // Current selection
            selectedShip: null,
            shipOrientation: 'horizontal',
            
            /**
             * Start the game
             */
            startGame() {
                this.gameStarted = true;
                this.placeComputerShips();
            },

            /**
             * Reset the game
             */
            resetGame() {
                this.gameStarted = false;
                this.playerTurn = true;
                
                // Reset boards
                this.playerBoard = BoardFactory.createBoard(this.boardSize);
                this.computerBoard = BoardFactory.createBoard(this.boardSize);
                this.playerShots = Helpers.createEmptyBoard(this.boardSize);
                this.computerShots = Helpers.createEmptyBoard(this.boardSize);
                
                // Reset ships
                this.ships = ShipFactory.createAllShips();
                this.playerShipPositions = [];
                this.computerShipPositions = [];
                
                // Reset AI
                this.ai.reset();
                
                // Reset selection
                this.selectedShip = null;
                this.shipOrientation = 'horizontal';
            },

            /**
             * Place computer ships randomly
             */
            placeComputerShips() {
                const shipTypes = Object.keys(this.ships);
                
                shipTypes.forEach(shipType => {
                    let placed = false;
                    while (!placed) {
                        const row = Math.floor(Math.random() * this.boardSize);
                        const col = Math.floor(Math.random() * this.boardSize);
                        const orientation = Math.random() > 0.5 ? 'horizontal' : 'vertical';
                        const ship = this.ships[shipType];
                        
                        const positions = Helpers.getShipPositions(row, col, ship.size, orientation);
                        
                        if (Helpers.isValidPlacement(positions, this.boardSize, this.computerBoard.grid)) {
                            positions.forEach(pos => {
                                this.computerBoard.grid[pos.row][pos.col] = shipType;
                            });
                            
                            this.computerShipPositions.push({
                                type: shipType,
                                positions,
                                hits: 0
                            });
                            
                            placed = true;
                        }
                    }
                });
            },

            /**
             * Place a ship for the player
             * @param {number} row - Row coordinate
             * @param {number} col - Column coordinate
             * @param {string} shipType - Ship type
             * @param {string} orientation - Ship orientation
             * @returns {boolean} True if ship was placed successfully
             */
            placePlayerShip(row, col, shipType, orientation) {
                if (this.gameStarted || !this.ships[shipType] || this.ships[shipType].placed) {
                    return false;
                }

                const ship = this.ships[shipType];
                const positions = Helpers.getShipPositions(row, col, ship.size, orientation);
                
                if (!Helpers.isValidPlacement(positions, this.boardSize, this.playerBoard.grid)) {
                    return false;
                }

                // Place ship on board
                positions.forEach(pos => {
                    this.playerBoard.grid[pos.row][pos.col] = shipType;
                });

                // Store ship positions
                this.playerShipPositions.push({
                    type: shipType,
                    positions,
                    hits: 0
                });

                // Mark ship as placed
                this.ships[shipType].placed = true;

                return true;
            },

            /**
             * Player attacks computer board
             * @param {number} row - Row coordinate
             * @param {number} col - Column coordinate
             * @returns {Object} Attack result
             */
            playerAttack(row, col) {
                if (!this.gameStarted || !this.playerTurn || this.playerShots[row][col] !== null) {
                    return { success: false, message: 'Invalid attack' };
                }

                this.playerShots[row][col] = true;
                const isHit = this.computerBoard.grid[row][col] !== null;

                if (isHit) {
                    // Update computer ship hits
                    const ship = this.computerShipPositions.find(s => 
                        s.positions.some(pos => pos.row === row && pos.col === col)
                    );
                    if (ship) {
                        ship.hits++;
                    }
                    
                    // Player gets another turn on hit
                    return { success: true, isHit, playerTurn: true };
                } else {
                    this.playerTurn = false;
                    return { success: true, isHit: false, playerTurn: false };
                }
            },

            /**
             * Computer attacks player board
             * @returns {Object} Attack result
             */
            computerAttack() {
                if (!this.gameStarted || this.playerTurn) {
                    return { success: false };
                }

                let row, col;
                
                // Try to get smart target first
                const smartTarget = this.ai.getNextTarget(this.playerBoard.grid, this.computerShots);
                if (smartTarget) {
                    row = smartTarget.row;
                    col = smartTarget.col;
                } else {
                    // Random attack
                    do {
                        row = Math.floor(Math.random() * this.boardSize);
                        col = Math.floor(Math.random() * this.boardSize);
                    } while (this.computerShots[row][col] !== null);
                }

                this.computerShots[row][col] = true;
                const isHit = this.playerBoard.grid[row][col] !== null;

                if (isHit) {
                    this.ai.registerHit({ row, col });
                    
                    // Update player ship hits
                    const ship = this.playerShipPositions.find(s => 
                        s.positions.some(pos => pos.row === row && pos.col === col)
                    );
                    if (ship) {
                        ship.hits++;
                    }
                    
                    // Check if ship was sunk and reset AI if needed
                    this.ai.checkShipSunk(this.playerShipPositions);
                    
                    // Computer gets another turn on hit
                    return { success: true, isHit, playerTurn: false, computerTurn: true, row, col };
                } else {
                    this.playerTurn = true;
                    return { success: true, isHit: false, playerTurn: true, row, col };
                }
            },

            /**
             * Check if game is over
             * @returns {Object|null} Game over result or null if game continues
             */
            checkWinCondition() {
                const playerShipsSunk = this.playerShipPositions.every(ship => 
                    ship.hits === ship.positions.length
                );
                
                const computerShipsSunk = this.computerShipPositions.every(ship => 
                    ship.hits === ship.positions.length
                );

                if (playerShipsSunk) {
                    this.gameStarted = false;
                    return { playerWon: false };
                }
                
                if (computerShipsSunk) {
                    this.gameStarted = false;
                    return { playerWon: true };
                }
                
                return null;
            },

            /**
             * Get current game statistics
             * @returns {Object} Game statistics
             */
            getStats() {
                const playerHits = Helpers.countHits(this.computerBoard.grid, this.playerShots);
                const computerHits = Helpers.countHits(this.playerBoard.grid, this.computerShots);
                const totalPlayerShots = Helpers.countTotalShots(this.playerShots);
                const accuracy = Helpers.calculateAccuracy(playerHits, totalPlayerShots);
                
                const playerShipsRemaining = this.playerShipPositions.filter(ship => 
                    ship.hits < ship.positions.length
                ).length;
                
                const computerShipsRemaining = this.computerShipPositions.filter(ship => 
                    ship.hits < ship.positions.length
                ).length;

                return {
                    playerHits,
                    computerHits,
                    playerShipsRemaining,
                    computerShipsRemaining,
                    accuracy
                };
            },

            /**
             * Reset player's ship choices
             */
            resetPlayerChoices() {
                if (this.gameStarted) return false;

                // Clear player board
                this.playerBoard = BoardFactory.createBoard(this.boardSize);
                this.playerShipPositions = [];

                // Reset all ships to unplaced state
                Object.keys(this.ships).forEach(shipType => {
                    this.ships[shipType].placed = false;
                });

                // Clear selected ship
                this.selectedShip = null;
                this.shipOrientation = 'horizontal';

                return true;
            },

            /**
             * Check if all ships are placed
             * @returns {boolean} True if all ships are placed
             */
            allShipsPlaced() {
                return Object.values(this.ships).every(ship => ship.placed);
            },

            /**
             * Select a ship for placement
             * @param {string} shipType - Ship type to select
             * @returns {boolean} True if ship was selected successfully
             */
            selectShip(shipType) {
                if (this.gameStarted || !this.ships[shipType] || this.ships[shipType].placed) {
                    return false;
                }

                this.selectedShip = shipType;
                return true;
            },

            /**
             * Rotate ship orientation
             */
            rotateShip() {
                this.shipOrientation = this.shipOrientation === 'horizontal' ? 'vertical' : 'horizontal';
            },

            /**
             * Get ship preview positions
             * @param {number} row - Row coordinate
             * @param {number} col - Column coordinate
             * @returns {Array} Ship positions
             */
            getShipPreviewPositions(row, col) {
                if (!this.selectedShip) return [];

                const ship = this.ships[this.selectedShip];
                return Helpers.getShipPositions(row, col, ship.size, this.shipOrientation);
            },

            /**
             * Check if ship preview is valid
             * @param {number} row - Row coordinate
             * @param {number} col - Column coordinate
             * @returns {boolean} True if placement is valid
             */
            isShipPreviewValid(row, col) {
                if (!this.selectedShip) return false;

                const positions = this.getShipPreviewPositions(row, col);
                return Helpers.isValidPlacement(positions, this.boardSize, this.playerBoard.grid);
            }
        };

        return game;
    }
};
