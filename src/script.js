import { GameFactory } from './game/gameFactory.js';
import { UIFactory } from './ui/uiFactory.js';
import './style.css';

class BattleshipGame {
    constructor() {
        this.game = GameFactory.createGame(8);
        this.ui = UIFactory.createUIManager();
        
        this.initializeGame();
    }
    
    initializeGame() {
        this.ui.createBoards(this.game.boardSize);
        this.setupEventListeners();
        this.ui.updateStats(this.game.getStats());
    }
    
    setupEventListeners() {
        // Ship selection
        document.querySelectorAll('.ship-item').forEach(item => {
            item.addEventListener('click', (e) => {
                if (this.game.gameStarted) return;
                
                const shipType = item.dataset.ship;
                if (this.game.selectShip(shipType)) {
                    this.ui.selectShip(shipType);
                }
            });
        });
        
        // Orientation controls
        document.getElementById('rotate-ship').addEventListener('click', () => {
            if (!this.game.gameStarted) {
                this.game.rotateShip();
                this.updateShipPreview();
            }
        });
        
        document.getElementById('reset-choices').addEventListener('click', () => {
            this.resetChoices();
        });
        
        // Board interactions
        document.getElementById('player-board').addEventListener('mouseover', (e) => {
            if (e.target.classList.contains('cell') && this.game.selectedShip && !this.game.gameStarted) {
                this.showShipPreview(e.target);
            }
        });
        
        document.getElementById('player-board').addEventListener('mouseout', () => {
            this.ui.clearShipPreview();
        });
        
        document.getElementById('player-board').addEventListener('click', (e) => {
            if (e.target.classList.contains('cell') && this.game.selectedShip && !this.game.gameStarted) {
                this.placeShip(e.target);
            }
        });
        
        document.getElementById('computer-board').addEventListener('click', (e) => {
            if (e.target.classList.contains('cell') && this.game.gameStarted && this.game.playerTurn) {
                this.playerAttack(e.target);
            }
        });
        
        // Control buttons
        document.getElementById('start-game').addEventListener('click', () => {
            this.startGame();
        });
        
        document.getElementById('play-again-btn').addEventListener('click', () => {
            this.ui.hideGameOver();
            this.ui.toggleShipPlacementSection(true);
            this.resetGame();
        });
    }
    
    showShipPreview(cell) {
        const row = parseInt(cell.dataset.row);
        const col = parseInt(cell.dataset.col);
        const positions = this.game.getShipPreviewPositions(row, col);
        const isValid = this.game.isShipPreviewValid(row, col);
        
        this.ui.showShipPreview(positions, isValid);
    }
    
    updateShipPreview() {
        const hoveredCell = document.querySelector('.cell:hover');
        if (hoveredCell && hoveredCell.dataset.board === 'player') {
            this.showShipPreview(hoveredCell);
        }
    }
    
    placeShip(cell) {
        const row = parseInt(cell.dataset.row);
        const col = parseInt(cell.dataset.col);
        
        if (this.game.placePlayerShip(row, col, this.game.selectedShip, this.game.shipOrientation)) {
            // Update UI
            const positions = this.game.getShipPreviewPositions(row, col);
            this.ui.placeShipsOnBoard(positions, this.game.selectedShip);
            this.ui.markShipPlaced(this.game.selectedShip);
            
            // Clear selection
            this.game.selectedShip = null;
            this.ui.selectShip(null);
            
            // Check if all ships are placed
            if (this.game.allShipsPlaced()) {
                this.ui.toggleStartGameButton(true);
            }
        }
    }
    
    startGame() {
        this.game.startGame();
        
        // Hide ship placement section
        this.ui.toggleShipPlacementSection(false);
        
        // Disable ship placement UI
        this.ui.toggleShipPlacementControls(false);
        this.ui.toggleStartGameButton(false);
    }
    
    playerAttack(cell) {
        const row = parseInt(cell.dataset.row);
        const col = parseInt(cell.dataset.col);
        
        const result = this.game.playerAttack(row, col);
        
        if (result.success) {
            this.ui.showComputerAttackResult(row, col, result.isHit);
            this.ui.updateStats(this.game.getStats());
            
            const gameOverResult = this.game.checkWinCondition();
            if (gameOverResult) {
                this.showGameOver(gameOverResult.playerWon);
                return;
            }
            
            if (!result.playerTurn) {
                setTimeout(() => {
                    this.computerAttack();
                }, 1500);
            }
        }
    }
    
    computerAttack() {
        const result = this.game.computerAttack();
        
        if (result.success) {
            this.ui.showPlayerAttackResult(result.row, result.col, result.isHit);
            this.ui.updateStats(this.game.getStats());
            
            const gameOverResult = this.game.checkWinCondition();
            if (gameOverResult) {
                this.showGameOver(gameOverResult.playerWon);
                return;
            }
            
            if (result.computerTurn) {
                setTimeout(() => {
                    this.computerAttack();
                }, 1500);
            }
        }
    }
    
    showGameOver(playerWon) {
        const stats = this.game.getStats();
        this.ui.showGameOver({
            playerWon,
            playerHits: stats.playerHits,
            computerHits: stats.computerHits,
            accuracy: stats.accuracy
        });
    }
    
    resetChoices() {
        if (this.game.resetPlayerChoices()) {
            this.ui.clearPlayerBoard();
            this.ui.resetShipPlacementUI();
            this.ui.toggleStartGameButton(false);
        }
    }
    
    resetGame() {
        this.game.resetGame();
        this.ui.createBoards(this.game.boardSize);
        this.ui.updateStats(this.game.getStats());
        this.ui.resetShipPlacementUI();
        this.ui.toggleStartGameButton(false);
        this.ui.toggleShipPlacementControls(true);
    }
}

// Initialize game when DOM is loaded
document.addEventListener('DOMContentLoaded', () => {
    new BattleshipGame();
});