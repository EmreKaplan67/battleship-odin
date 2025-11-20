import { Helpers } from '../utils/helpers.js';

export const AIFactory = {
    /**
     * Create AI player
     * @param {number} boardSize - Board size
     * @returns {Object} AI object
     */
    createAI(boardSize) {
        return {
            boardSize,
            hits: [],
            targets: [],
            huntMode: false,
            
            /**
             * Get next target for AI attack
             * @param {Array} playerBoard - Player's board
             * @param {Array} computerShots - Computer's shot history
             * @returns {Object|null} Target coordinates or null
             */
            getNextTarget(playerBoard, computerShots) {
                if (!this.huntMode || this.hits.length === 0) {
                    return null;
                }

                // Generate targets around all hits
                const potentialTargets = [];
                
                this.hits.forEach(hit => {
                    const adjacentCells = [
                        { row: hit.row - 1, col: hit.col },
                        { row: hit.row + 1, col: hit.col },
                        { row: hit.row, col: hit.col - 1 },
                        { row: hit.row, col: hit.col + 1 }
                    ];
                    
                    adjacentCells.forEach(target => {
                        if (this.isValidTarget(target, playerBoard, computerShots)) {
                            potentialTargets.push(target);
                        }
                    });
                });

                if (potentialTargets.length === 0) {
                    return null;
                }

                // Prioritize targets that continue the pattern
                const prioritizedTargets = this.prioritizeTargets(potentialTargets);
                return prioritizedTargets[Math.floor(Math.random() * prioritizedTargets.length)];
            },

            /**
             * Check if a target is valid for attack
             * @param {Object} target - Target coordinates
             * @param {Array} playerBoard - Player's board
             * @param {Array} computerShots - Computer's shot history
             * @returns {boolean} True if target is valid
             */
            isValidTarget(target, playerBoard, computerShots) {
                return target.row >= 0 && 
                       target.row < this.boardSize &&
                       target.col >= 0 && 
                       target.col < this.boardSize &&
                       computerShots[target.row][target.col] === null;
            },

            /**
             * Prioritize targets based on hit patterns
             * @param {Array} targets - Potential targets
             * @returns {Array} Prioritized targets
             */
            prioritizeTargets(targets) {
                // Simple prioritization: prefer targets that align with existing hits
                const prioritized = [];
                
                this.hits.forEach(hit => {
                    targets.forEach(target => {
                        // Check if target is in line with hit
                        if (target.row === hit.row || target.col === hit.col) {
                            if (!prioritized.some(t => t.row === target.row && t.col === target.col)) {
                                prioritized.push(target);
                            }
                        }
                    });
                });

                // Add any remaining targets
                targets.forEach(target => {
                    if (!prioritized.some(t => t.row === target.row && t.col === target.col)) {
                        prioritized.push(target);
                    }
                });

                return prioritized;
            },

            /**
             * Register a hit for the AI
             * @param {Object} hit - Hit coordinates
             */
            registerHit(hit) {
                this.hits.push(hit);
                this.huntMode = true;
            },

            /**
             * Reset AI state
             */
            reset() {
                this.hits = [];
                this.targets = [];
                this.huntMode = false;
            },

            /**
             * Check if ship is sunk and reset hunt mode if needed
             * @param {Array} playerShips - Player's ships
             */
            checkShipSunk(playerShips) {
                const sunkShip = playerShips.find(ship => 
                    ship.hits === ship.positions.length && ship.hits > 0
                );
                
                if (sunkShip) {
                    this.reset();
                }
            }
        };
    }
};
