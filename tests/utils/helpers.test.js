import { Helpers } from '../../src/utils/helpers.js';

describe('Helpers', () => {
    describe('createEmptyBoard', () => {
        test('should create an empty board of specified size', () => {
            const board = Helpers.createEmptyBoard(3);
            expect(board).toHaveLength(3);
            expect(board[0]).toHaveLength(3);
            
            board.forEach(row => {
                row.forEach(cell => {
                    expect(cell).toBeNull();
                });
            });
        });

        test('should create board with default size 8', () => {
            const board = Helpers.createEmptyBoard();
            expect(board).toHaveLength(8);
            expect(board[0]).toHaveLength(8);
        });
    });

    describe('getShipPositions', () => {
        test('should return horizontal positions correctly', () => {
            const positions = Helpers.getShipPositions(2, 3, 4, 'horizontal');
            expect(positions).toEqual([
                { row: 2, col: 3 },
                { row: 2, col: 4 },
                { row: 2, col: 5 },
                { row: 2, col: 6 }
            ]);
        });

        test('should return vertical positions correctly', () => {
            const positions = Helpers.getShipPositions(1, 2, 3, 'vertical');
            expect(positions).toEqual([
                { row: 1, col: 2 },
                { row: 2, col: 2 },
                { row: 3, col: 2 }
            ]);
        });

        test('should handle size 1 ship', () => {
            const positions = Helpers.getShipPositions(5, 5, 1, 'horizontal');
            expect(positions).toEqual([{ row: 5, col: 5 }]);
        });
    });

    describe('isValidPlacement', () => {
        test('should return true for valid placement within bounds', () => {
            const positions = [
                { row: 2, col: 2 },
                { row: 2, col: 3 },
                { row: 2, col: 4 }
            ];
            const board = Helpers.createEmptyBoard(8);
            
            expect(Helpers.isValidPlacement(positions, 8, board)).toBe(true);
        });

        test('should return false for placement out of bounds', () => {
            const positions = [
                { row: -1, col: 2 },
                { row: 0, col: 2 }
            ];
            const board = Helpers.createEmptyBoard(8);
            
            expect(Helpers.isValidPlacement(positions, 8, board)).toBe(false);
        });

        test('should return false for placement on occupied cell', () => {
            const board = Helpers.createEmptyBoard(8);
            board[2][3] = 'carrier';
            
            const positions = [
                { row: 2, col: 2 },
                { row: 2, col: 3 },
                { row: 2, col: 4 }
            ];
            
            expect(Helpers.isValidPlacement(positions, 8, board)).toBe(false);
        });
    });

    describe('countHits', () => {
        test('should count hits correctly', () => {
            const board = [
                [null, 'carrier', null],
                ['battleship', null, 'cruiser'],
                [null, null, null]
            ];
            
            const shots = [
                [true, true, false],
                [false, true, true],
                [false, false, false]
            ];
            
            // Only counts where both shots[row][col] AND board[row][col] are truthy
            expect(Helpers.countHits(board, shots)).toBe(2); // (0,1) and (1,2)
        });

        test('should return 0 for no hits', () => {
            const board = [
                [null, 'carrier', null],
                ['battleship', null, 'cruiser'],
                [null, null, null]
            ];
            
            const shots = [
                [false, false, false],
                [false, false, false],
                [false, false, false]
            ];
            
            expect(Helpers.countHits(board, shots)).toBe(0);
        });
    });

    describe('countTotalShots', () => {
        test('should count total shots correctly', () => {
            const shots = [
                [true, false, true],
                [false, true, false],
                [true, true, false]
            ];
            
            expect(Helpers.countTotalShots(shots)).toBe(9); // 9 non-null values (5 true + 4 false)
        });

        test('should return 0 for no shots', () => {
            const shots = [
                [null, null, null],
                [null, null, null],
                [null, null, null]
            ];
            
            expect(Helpers.countTotalShots(shots)).toBe(0);
        });

        test('should handle mixed null and boolean values', () => {
            const shots = [
                [true, null, true],
                [null, false, null],
                [true, null, null]
            ];
            
            expect(Helpers.countTotalShots(shots)).toBe(4); // counts all non-null values
        });
    });

    describe('calculateAccuracy', () => {
        test('should calculate accuracy correctly', () => {
            expect(Helpers.calculateAccuracy(5, 10)).toBe(50);
            expect(Helpers.calculateAccuracy(3, 4)).toBe(75);
            expect(Helpers.calculateAccuracy(1, 1)).toBe(100);
        });

        test('should return 0 when no shots taken', () => {
            expect(Helpers.calculateAccuracy(0, 0)).toBe(0);
            expect(Helpers.calculateAccuracy(5, 0)).toBe(0);
        });

        test('should handle edge cases', () => {
            expect(Helpers.calculateAccuracy(0, 5)).toBe(0);
            expect(Helpers.calculateAccuracy(1, 3)).toBe(33);
        });
    });
});
