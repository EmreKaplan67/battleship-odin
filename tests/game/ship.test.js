import { ShipFactory } from '../../src/game/ship.js';

describe('ShipFactory', () => {
    describe('createShip', () => {
        test('should create a ship with correct properties', () => {
            const ship = ShipFactory.createShip('carrier', 5);
            
            expect(ship.type).toBe('carrier');
            expect(ship.size).toBe(5);
            expect(ship.placed).toBe(false);
            expect(ship.positions).toEqual([]);
            expect(ship.hits).toBe(0);
        });

        test('should create different ship types', () => {
            const carrier = ShipFactory.createShip('carrier', 5);
            const destroyer = ShipFactory.createShip('destroyer', 2);
            
            expect(carrier.type).toBe('carrier');
            expect(carrier.size).toBe(5);
            expect(destroyer.type).toBe('destroyer');
            expect(destroyer.size).toBe(2);
        });
    });

    describe('createAllShips', () => {
        test('should create all required ship types', () => {
            const ships = ShipFactory.createAllShips();
            
            expect(ships).toHaveProperty('carrier');
            expect(ships).toHaveProperty('battleship');
            expect(ships).toHaveProperty('cruiser');
            expect(ships).toHaveProperty('submarine');
            expect(ships).toHaveProperty('destroyer');
        });

        test('should create ships with correct sizes', () => {
            const ships = ShipFactory.createAllShips();
            
            expect(ships.carrier.size).toBe(5);
            expect(ships.battleship.size).toBe(4);
            expect(ships.cruiser.size).toBe(3);
            expect(ships.submarine.size).toBe(3);
            expect(ships.destroyer.size).toBe(2);
        });

        test('should initialize all ships as not placed', () => {
            const ships = ShipFactory.createAllShips();
            
            Object.values(ships).forEach(ship => {
                expect(ship.placed).toBe(false);
                expect(ship.positions).toEqual([]);
                expect(ship.hits).toBe(0);
            });
        });
    });

    describe('placeShip', () => {
        test('should place ship with positions', () => {
            const ship = ShipFactory.createShip('carrier', 5);
            const positions = [
                { row: 2, col: 3 },
                { row: 2, col: 4 },
                { row: 2, col: 5 },
                { row: 2, col: 6 },
                { row: 2, col: 7 }
            ];
            
            const placedShip = ShipFactory.placeShip(ship, positions);
            
            expect(placedShip.placed).toBe(true);
            expect(placedShip.positions).toEqual(positions);
            expect(placedShip.type).toBe('carrier');
        });
    });

    describe('isShipSunk', () => {
        test('should return false for ship with no hits', () => {
            const ship = ShipFactory.createShip('carrier', 5);
            ship.positions = [
                { row: 2, col: 3 },
                { row: 2, col: 4 },
                { row: 2, col: 5 },
                { row: 2, col: 6 },
                { row: 2, col: 7 }
            ];
            
            expect(ShipFactory.isShipSunk(ship)).toBe(false);
        });

        test('should return false for partially hit ship', () => {
            const ship = ShipFactory.createShip('destroyer', 2);
            ship.positions = [
                { row: 1, col: 1 },
                { row: 1, col: 2 }
            ];
            ship.hits = 1;
            
            expect(ShipFactory.isShipSunk(ship)).toBe(false);
        });

        test('should return true for fully hit ship', () => {
            const ship = ShipFactory.createShip('destroyer', 2);
            ship.positions = [
                { row: 1, col: 1 },
                { row: 1, col: 2 }
            ];
            ship.hits = 2;
            
            expect(ShipFactory.isShipSunk(ship)).toBe(true);
        });
    });

    describe('hitShip', () => {
        test('should increment ship hits', () => {
            const ship = ShipFactory.createShip('carrier', 5);
            ship.hits = 2;
            
            const hitShip = ShipFactory.hitShip(ship);
            
            expect(hitShip.hits).toBe(3);
            expect(hitShip.type).toBe('carrier');
        });

        test('should handle ship with 0 hits', () => {
            const ship = ShipFactory.createShip('destroyer', 2);
            
            const hitShip = ShipFactory.hitShip(ship);
            
            expect(hitShip.hits).toBe(1);
        });

        test('should not modify original ship', () => {
            const ship = ShipFactory.createShip('battleship', 4);
            ship.hits = 1;
            
            const hitShip = ShipFactory.hitShip(ship);
            
            expect(ship.hits).toBe(1);
            expect(hitShip.hits).toBe(2);
        });
    });
});
