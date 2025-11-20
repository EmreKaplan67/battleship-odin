import { BoardFactory } from '../../src/game/board.js';

describe('BoardFactory', () => {
    describe('createBoard', () => {
        test('should create a board with correct properties', () => {
            const board = BoardFactory.createBoard(8);
            
            expect(board.size).toBe(8);
            expect(board.grid).toHaveLength(8);
            expect(board.ships).toEqual([]);
        });

        test('should create empty grid cells', () => {
            const board = BoardFactory.createBoard(3);
            
            board.grid.forEach(row => {
                row.forEach(cell => {
                    expect(cell).toBeNull();
                });
            });
        });
    });

    describe('placeShip', () => {
        test('should place ship successfully horizontally', () => {
            const board = BoardFactory.createBoard(8);
            const ship = {
                type: 'destroyer',
                size: 2,
                placed: false,
                positions: [],
                hits: 0
            };
            
            const result = BoardFactory.placeShip(board, ship, 2, 3, 'horizontal');
            
            expect(result).toBe(true);
            expect(board.grid[2][3]).toBe('destroyer');
            expect(board.grid[2][4]).toBe('destroyer');
            expect(board.ships).toHaveLength(1);
        });

        test('should return false for invalid placement', () => {
            const board = BoardFactory.createBoard(8);
            const ship = {
                type: 'destroyer',
                size: 2,
                placed: false,
                positions: [],
                hits: 0
            };
            
            const result = BoardFactory.placeShip(board, ship, 7, 7, 'horizontal');
            expect(result).toBe(false);
        });
    });

    describe('allShipsPlaced', () => {
        test('should return true when all ships are placed', () => {
            const board = BoardFactory.createBoard(8);
            board.ships = [
                { placed: true },
                { placed: true },
                { placed: true }
            ];
            
            expect(BoardFactory.allShipsPlaced(board)).toBe(true);
        });

        test('should return false when some ships are not placed', () => {
            const board = BoardFactory.createBoard(8);
            board.ships = [
                { placed: true },
                { placed: false },
                { placed: true }
            ];
            
            expect(BoardFactory.allShipsPlaced(board)).toBe(false);
        });
    });

    describe('resetBoard', () => {
        test('should reset board to initial state', () => {
            const board = BoardFactory.createBoard(8);
            
            board.grid[2][3] = 'carrier';
            board.ships = [{ type: 'carrier', placed: true }];
            
            BoardFactory.resetBoard(board);
            
            board.grid.forEach(row => {
                row.forEach(cell => {
                    expect(cell).toBeNull();
                });
            });
            
            expect(board.ships).toEqual([]);
            expect(board.size).toBe(8);
        });
    });

    describe('allShipsSunk', () => {
        test('should return true when all ships are sunk', () => {
            const board = BoardFactory.createBoard(8);
            board.ships = [
                { type: 'carrier', hits: 5, positions: Array(5).fill({}) },
                { type: 'battleship', hits: 4, positions: Array(4).fill({}) }
            ];
            
            expect(BoardFactory.allShipsSunk(board)).toBe(true);
        });

        test('should return false when some ships are not sunk', () => {
            const board = BoardFactory.createBoard(8);
            board.ships = [
                { type: 'carrier', hits: 5, positions: Array(5).fill({}) },
                { type: 'battleship', hits: 2, positions: Array(4).fill({}) }
            ];
            
            expect(BoardFactory.allShipsSunk(board)).toBe(false);
        });
    });
});
