import { AIFactory } from '../../src/game/ai.js';

describe('AIFactory', () => {
    let ai;
    let mockPlayerBoard;
    let mockComputerShots;

    beforeEach(() => {
        ai = AIFactory.createAI(8);
        mockPlayerBoard = Array(8).fill(null).map(() => Array(8).fill(null));
        mockComputerShots = Array(8).fill(null).map(() => Array(8).fill(null));
    });

    describe('createAI', () => {
        test('should create AI with correct initial state', () => {
            expect(ai.boardSize).toBe(8);
            expect(ai.hits).toEqual([]);
            expect(ai.targets).toEqual([]);
            expect(ai.huntMode).toBe(false);
        });
    });

    describe('getNextTarget', () => {
        test('should return null when not in hunt mode', () => {
            expect(ai.getNextTarget(mockPlayerBoard, mockComputerShots)).toBeNull();
        });

        test('should return valid target adjacent to hit', () => {
            ai.huntMode = true;
            ai.hits = [{ row: 3, col: 3 }];
            
            const target = ai.getNextTarget(mockPlayerBoard, mockComputerShots);
            
            expect(target).toBeTruthy();
            expect(['row', 'col'].every(key => target.hasOwnProperty(key))).toBe(true);
            
            const isAdjacent = Math.abs(target.row - 3) + Math.abs(target.col - 3) === 1;
            expect(isAdjacent).toBe(true);
        });
    });

    describe('isValidTarget', () => {
        test('should return true for valid target', () => {
            expect(ai.isValidTarget({ row: 3, col: 3 }, mockPlayerBoard, mockComputerShots)).toBe(true);
        });

        test('should return false for out of bounds target', () => {
            expect(ai.isValidTarget({ row: -1, col: 3 }, mockPlayerBoard, mockComputerShots)).toBe(false);
            expect(ai.isValidTarget({ row: 8, col: 3 }, mockPlayerBoard, mockComputerShots)).toBe(false);
        });

        test('should return false for already shot target', () => {
            mockComputerShots[3][3] = true;
            
            expect(ai.isValidTarget({ row: 3, col: 3 }, mockPlayerBoard, mockComputerShots)).toBe(false);
        });
    });

    describe('prioritizeTargets', () => {
        test('should prioritize targets aligned with hits', () => {
            ai.hits = [{ row: 3, col: 3 }];
            
            const targets = [
                { row: 3, col: 2 },
                { row: 5, col: 5 }
            ];
            
            const prioritized = ai.prioritizeTargets(targets);
            expect(prioritized[0]).toEqual({ row: 3, col: 2 });
        });

        test('should remove duplicate targets', () => {
            const targets = [
                { row: 3, col: 2 },
                { row: 3, col: 2 },
                { row: 2, col: 3 }
            ];
            
            const prioritized = ai.prioritizeTargets(targets);
            expect(prioritized).toHaveLength(2);
        });
    });

    describe('registerHit', () => {
        test('should register hit and enable hunt mode', () => {
            const hit = { row: 3, col: 3 };
            
            ai.registerHit(hit);
            
            expect(ai.hits).toContain(hit);
            expect(ai.huntMode).toBe(true);
        });
    });

    describe('reset', () => {
        test('should reset AI to initial state', () => {
            ai.hits = [{ row: 3, col: 3 }];
            ai.huntMode = true;
            
            ai.reset();
            
            expect(ai.hits).toEqual([]);
            expect(ai.targets).toEqual([]);
            expect(ai.huntMode).toBe(false);
            expect(ai.boardSize).toBe(8);
        });
    });

    describe('checkShipSunk', () => {
        test('should reset AI when ship is sunk', () => {
            const playerShips = [
                { type: 'destroyer', hits: 2, positions: [{ row: 3, col: 3 }, { row: 3, col: 4 }] }
            ];
            
            ai.hits = [{ row: 3, col: 3 }];
            ai.huntMode = true;
            
            ai.checkShipSunk(playerShips);
            
            expect(ai.hits).toEqual([]);
            expect(ai.huntMode).toBe(false);
        });
    });
});
