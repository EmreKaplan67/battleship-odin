export const UIFactory = {
    /**
     * Create UI manager
     * @returns {Object} UI manager object
     */
    createUIManager() {
        return {
            /**
             * Create game boards in DOM
             * @param {number} boardSize - Size of the boards
             */
            createBoards(boardSize) {
                const playerBoardElement = document.getElementById('player-board');
                const computerBoardElement = document.getElementById('computer-board');
                
                playerBoardElement.innerHTML = '';
                computerBoardElement.innerHTML = '';
                
                for (let row = 0; row < boardSize; row++) {
                    for (let col = 0; col < boardSize; col++) {
                        // Create player board cell
                        const playerCell = document.createElement('div');
                        playerCell.className = 'cell';
                        playerCell.dataset.row = row;
                        playerCell.dataset.col = col;
                        playerCell.dataset.board = 'player';
                        playerBoardElement.appendChild(playerCell);
                        
                        // Create computer board cell
                        const computerCell = document.createElement('div');
                        computerCell.className = 'cell';
                        computerCell.dataset.row = row;
                        computerCell.dataset.col = col;
                        computerCell.dataset.board = 'computer';
                        computerBoardElement.appendChild(computerCell);
                    }
                }
            },

            /**
             * Update game statistics display
             * @param {Object} stats - Game statistics
             */
            updateStats(stats) {
                document.getElementById('player-hits').textContent = stats.playerHits;
                document.getElementById('computer-hits').textContent = stats.computerHits;
                document.getElementById('player-ships').textContent = stats.playerShipsRemaining;
                document.getElementById('computer-ships').textContent = stats.computerShipsRemaining;
            },

            /**
             * Show ship preview on board
             * @param {Array} positions - Ship positions
             * @param {boolean} isValid - Whether placement is valid
             */
            showShipPreview(positions, isValid) {
                this.clearShipPreview();
                
                positions.forEach(pos => {
                    const cellElement = document.querySelector(
                        `[data-board="player"][data-row="${pos.row}"][data-col="${pos.col}"]`
                    );
                    if (cellElement) {
                        cellElement.classList.add(isValid ? 'preview-ship' : 'preview-invalid');
                    }
                });
            },

            /**
             * Clear ship preview from board
             */
            clearShipPreview() {
                document.querySelectorAll('.preview-ship, .preview-invalid').forEach(cell => {
                    cell.classList.remove('preview-ship', 'preview-invalid');
                });
            },

            /**
             * Update ship selection UI
             * @param {string} shipType - Selected ship type
             */
            selectShip(shipType) {
                document.querySelectorAll('.ship-item').forEach(item => {
                    item.classList.remove('selected');
                });
                
                if (shipType) {
                    const selectedElement = document.querySelector(`[data-ship="${shipType}"]`);
                    if (selectedElement) {
                        selectedElement.classList.add('selected');
                    }
                }
            },

            /**
             * Mark ship as placed in UI
             * @param {string} shipType - Ship type that was placed
             */
            markShipPlaced(shipType) {
                const shipElement = document.querySelector(`[data-ship="${shipType}"]`);
                if (shipElement) {
                    shipElement.classList.add('placed');
                    const placeButton = shipElement.querySelector('.place-ship-btn');
                    if (placeButton) {
                        placeButton.disabled = true;
                    }
                }
            },

            /**
             * Reset ship placement UI
             */
            resetShipPlacementUI() {
                document.querySelectorAll('.ship-item').forEach(item => {
                    item.classList.remove('placed', 'selected');
                    const placeButton = item.querySelector('.place-ship-btn');
                    if (placeButton) {
                        placeButton.disabled = false;
                    }
                });
            },

            /**
             * Update board cell with ship
             * @param {Array} positions - Ship positions
             * @param {string} shipType - Ship type
             */
            placeShipsOnBoard(positions, shipType) {
                positions.forEach(pos => {
                    const cellElement = document.querySelector(
                        `[data-board="player"][data-row="${pos.row}"][data-col="${pos.col}"]`
                    );
                    if (cellElement) {
                        cellElement.classList.add('ship');
                        cellElement.textContent = shipType[0].toUpperCase();
                    }
                });
            },

            /**
             * Clear all ships from player board
             */
            clearPlayerBoard() {
                const playerCells = document.querySelectorAll('[data-board="player"]');
                playerCells.forEach(cell => {
                    cell.classList.remove('ship');
                    cell.textContent = '';
                });
            },

            /**
             * Show attack result on computer board
             * @param {number} row - Row coordinate
             * @param {number} col - Column coordinate
             * @param {boolean} isHit - True if it was a hit
             */
            showComputerAttackResult(row, col, isHit) {
                const cell = document.querySelector(
                    `[data-board="computer"][data-row="${row}"][data-col="${col}"]`
                );
                if (cell) {
                    if (isHit) {
                        cell.classList.add('hit');
                        cell.textContent = '💥';
                    } else {
                        cell.classList.add('miss');
                        cell.textContent = '💧';
                    }
                }
            },

            /**
             * Show attack result on player board
             * @param {number} row - Row coordinate
             * @param {number} col - Column coordinate
             * @param {boolean} isHit - True if it was a hit
             */
            showPlayerAttackResult(row, col, isHit) {
                const cell = document.querySelector(
                    `[data-board="player"][data-row="${row}"][data-col="${col}"]`
                );
                if (cell) {
                    if (isHit) {
                        cell.classList.add('computer-hit');
                        cell.textContent = '💥';
                    } else {
                        cell.classList.add('computer-miss');
                        cell.textContent = '💧';
                    }
                }
            },

            /**
             * Show game over overlay
             * @param {Object} gameOverData - Game over information
             */
            showGameOver(gameOverData) {
                const overlay = document.getElementById('game-over-overlay');
                const title = document.getElementById('game-over-title');
                const message = document.getElementById('game-over-message');
                const trophyIcon = document.getElementById('trophy-icon');
                
                // Update content
                if (gameOverData.playerWon) {
                    title.textContent = 'Victory! 🎉';
                    message.textContent = 'Congratulations! You sunk all computer ships!';
                    trophyIcon.textContent = '🏆';
                    overlay.classList.add('winner');
                    overlay.classList.remove('loser');
                } else {
                    title.textContent = 'Defeat! 💔';
                    message.textContent = 'The computer sunk all your ships. Try again!';
                    trophyIcon.textContent = '⚓';
                    overlay.classList.add('loser');
                    overlay.classList.remove('winner');
                }
                
                // Update stats
                document.getElementById('final-player-hits').textContent = gameOverData.playerHits;
                document.getElementById('final-computer-hits').textContent = gameOverData.computerHits;
                document.getElementById('final-accuracy').textContent = gameOverData.accuracy + '%';
                
                // Show overlay
                overlay.classList.remove('hidden');
                setTimeout(() => {
                    overlay.classList.add('show');
                }, 50);
            },

            /**
             * Hide game over overlay
             */
            hideGameOver() {
                const overlay = document.getElementById('game-over-overlay');
                overlay.classList.remove('show');
                setTimeout(() => {
                    overlay.classList.add('hidden');
                }, 300);
            },

            /**
             * Toggle ship placement section visibility
             * @param {boolean} show - True to show, false to hide
             */
            toggleShipPlacementSection(show) {
                const section = document.querySelector('.ship-placement-section');
                if (show) {
                    section.classList.remove('hidden');
                } else {
                    section.classList.add('hidden');
                }
            },

            /**
             * Enable/disable ship placement controls
             * @param {boolean} enabled - True to enable, false to disable
             */
            toggleShipPlacementControls(enabled) {
                document.querySelectorAll('.ship-item').forEach(item => {
                    item.style.pointerEvents = enabled ? 'auto' : 'none';
                    item.style.opacity = enabled ? '1' : '0.5';
                });
                document.getElementById('rotate-ship').disabled = !enabled;
                document.getElementById('reset-choices').disabled = !enabled;
            },

            /**
             * Enable/disable start game button
             * @param {boolean} enabled - True to enable, false to disable
             */
            toggleStartGameButton(enabled) {
                document.getElementById('start-game').disabled = !enabled;
            }
        };
    }
};