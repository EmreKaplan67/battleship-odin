import { GameFactory } from '../../src/game/gameFactory.js';

describe('GameFactory', () => {
    describe('createGame', () => {
        test('should create a game with correct initial state', () => {
            const game = GameFactory.createGame(8);
            
            expect(game.boardSize).toBe(8);
            expect(game.gameStarted).toBe(false);
            expect(game.playerTurn).toBe(true);
            expect(game.selectedShip).toBeNull();
            expect(game.shipOrientation).toBe('horizontal');
        });

        test('should create game with default board size', () => {
            const game = GameFactory.createGame();
            expect(game.boardSize).toBe(8);
        });

        test('should initialize empty boards and ships', () => {
            const game = GameFactory.createGame(8);
            
            expect(game.playerBoard.grid).toHaveLength(8);
            expect(game.computerBoard.grid).toHaveLength(8);
            expect(game.playerShots).toHaveLength(8);
            expect(game.computerShots).toHaveLength(8);
            expect(game.playerShipPositions).toEqual([]);
            expect(game.computerShipPositions).toEqual([]);
        });

        test('should create all ship types', () => {
            const game = GameFactory.createGame();
            
            expect(game.ships).toHaveProperty('carrier');
            expect(game.ships).toHaveProperty('battleship');
            expect(game.ships).toHaveProperty('cruiser');
            expect(game.ships).toHaveProperty('submarine');
            expect(game.ships).toHaveProperty('destroyer');
        });
    });

    describe('startGame', () => {
        test('should start the game and place computer ships', () => {
            const game = GameFactory.createGame(8);
            game.startGame();
            
            expect(game.gameStarted).toBe(true);
            expect(game.computerShipPositions).toHaveLength(5);
        });
    });

    describe('resetGame', () => {
        test('should reset game to initial state', () => {
            const game = GameFactory.createGame(8);
            game.startGame();
            game.playerShots[0][0] = true;
            game.selectedShip = 'carrier';
            
            game.resetGame();
            
            expect(game.gameStarted).toBe(false);
            expect(game.playerTurn).toBe(true);
            expect(game.selectedShip).toBeNull();
            expect(game.playerShipPositions).toEqual([]);
            expect(game.computerShipPositions).toEqual([]);
        });
    });

    describe('placePlayerShip', () => {
        test('should place ship successfully', () => {
            const game = GameFactory.createGame(8);
            const result = game.placePlayerShip(2, 3, 'destroyer', 'horizontal');
            
            expect(result).toBe(true);
            expect(game.ships.destroyer.placed).toBe(true);
            expect(game.playerBoard.grid[2][3]).toBe('destroyer');
            expect(game.playerBoard.grid[2][4]).toBe('destroyer');
        });

        test('should return false if game has started', () => {
            const game = GameFactory.createGame(8);
            game.gameStarted = true;
            
            const result = game.placePlayerShip(2, 3, 'destroyer', 'horizontal');
            expect(result).toBe(false);
        });

        test('should return false for invalid ship type', () => {
            const game = GameFactory.createGame(8);
            const result = game.placePlayerShip(2, 3, 'invalid', 'horizontal');
            expect(result).toBe(false);
        });
    });

    describe('playerAttack', () => {
        test('should return hit result', () => {
            const game = GameFactory.createGame(8);
            game.gameStarted = true;
            game.computerBoard.grid[2][3] = 'carrier';
            
            const result = game.playerAttack(2, 3);
            
            expect(result.success).toBe(true);
            expect(result.isHit).toBe(true);
            expect(result.playerTurn).toBe(true);
            expect(game.playerShots[2][3]).toBe(true);
        });

        test('should return miss result', () => {
            const game = GameFactory.createGame(8);
            game.gameStarted = true;
            
            const result = game.playerAttack(0, 0);
            
            expect(result.success).toBe(true);
            expect(result.isHit).toBe(false);
            expect(result.playerTurn).toBe(false);
        });

        test('should return false for invalid attack', () => {
            const game = GameFactory.createGame(8);
            game.gameStarted = true;
            game.playerShots[2][3] = true;
            
            const result = game.playerAttack(2, 3);
            expect(result.success).toBe(false);
        });
    });

    describe('computerAttack', () => {
        test('should return attack result when game started and not player turn', () => {
            const game = GameFactory.createGame(8);
            game.gameStarted = true;
            game.playerTurn = false; // Computer's turn
            game.playerBoard.grid[3][4] = 'battleship';
            
            const result = game.computerAttack();
            
            expect(result.success).toBe(true);
            expect(result).toHaveProperty('isHit');
            expect(result).toHaveProperty('row');
            expect(result).toHaveProperty('col');
        });

        test('should return false if game not started', () => {
            const game = GameFactory.createGame(8);
            const result = game.computerAttack();
            expect(result.success).toBe(false);
        });

        test('should return false if player turn', () => {
            const game = GameFactory.createGame(8);
            game.gameStarted = true;
            game.playerTurn = true; // Player's turn
            const result = game.computerAttack();
            expect(result.success).toBe(false);
        });
    });

    describe('checkWinCondition', () => {
        test('should return player loss when no player ships (empty array)', () => {
            const game = GameFactory.createGame(8);
            game.playerShipPositions = [];
            game.computerShipPositions = [];
            
            const result = game.checkWinCondition();
            expect(result.playerWon).toBe(false);
        });

        test('should return player loss when all player ships sunk', () => {
            const game = GameFactory.createGame(8);
            game.playerShipPositions = [
                { type: 'destroyer', hits: 2, positions: [{}, {}] }
            ];
            game.computerShipPositions = [];
            
            const result = game.checkWinCondition();
            expect(result.playerWon).toBe(false);
        });

        test('should return player win when all computer ships sunk and player has ships', () => {
            const game = GameFactory.createGame(8);
            game.playerShipPositions = [
                { type: 'carrier', hits: 0, positions: Array(5).fill({}) }
            ];
            game.computerShipPositions = [
                { type: 'destroyer', hits: 2, positions: [{}, {}] }
            ];
            
            const result = game.checkWinCondition();
            expect(result.playerWon).toBe(true);
        });

        test('should return null when game continues', () => {
            const game = GameFactory.createGame(8);
            game.playerShipPositions = [
                { type: 'carrier', hits: 2, positions: Array(5).fill({}) }
            ];
            game.computerShipPositions = [
                { type: 'destroyer', hits: 1, positions: [{}, {}] }
            ];
            
            const result = game.checkWinCondition();
            expect(result).toBeNull();
        });
    });

    describe('allShipsPlaced', () => {
        test('should return true when all ships placed', () => {
            const game = GameFactory.createGame(8);
            Object.values(game.ships).forEach(ship => {
                ship.placed = true;
            });
            
            expect(game.allShipsPlaced()).toBe(true);
        });

        test('should return false when some ships not placed', () => {
            const game = GameFactory.createGame(8);
            game.ships.carrier.placed = true;
            game.ships.battleship.placed = true;
            
            expect(game.allShipsPlaced()).toBe(false);
        });
    });

    describe('selectShip', () => {
        test('should select ship successfully', () => {
            const game = GameFactory.createGame(8);
            const result = game.selectShip('carrier');
            
            expect(result).toBe(true);
            expect(game.selectedShip).toBe('carrier');
        });

        test('should return false for invalid ship type', () => {
            const game = GameFactory.createGame(8);
            const result = game.selectShip('invalid');
            expect(result).toBe(false);
        });
    });

    describe('rotateShip', () => {
        test('should rotate from horizontal to vertical', () => {
            const game = GameFactory.createGame(8);
            game.shipOrientation = 'horizontal';
            game.rotateShip();
            expect(game.shipOrientation).toBe('vertical');
        });

        test('should rotate from vertical to horizontal', () => {
            const game = GameFactory.createGame(8);
            game.shipOrientation = 'vertical';
            game.rotateShip();
            expect(game.shipOrientation).toBe('horizontal');
        });
    });
});
