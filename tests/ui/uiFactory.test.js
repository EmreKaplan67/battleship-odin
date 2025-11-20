import { UIFactory } from '../../src/ui/uiFactory.js';

// Mock DOM methods with complete properties
global.document = {
    getElementById: jest.fn(() => ({
        innerHTML: '',
        textContent: '',
        disabled: false,
        classList: {
            add: jest.fn(),
            remove: jest.fn()
        },
        appendChild: jest.fn()
    })),
    querySelector: jest.fn(() => ({
        classList: {
            add: jest.fn(),
            remove: jest.fn()
        },
        style: {},
        textContent: '',
        disabled: false,
        querySelector: jest.fn(() => ({ disabled: false }))
    })),
    querySelectorAll: jest.fn(() => [
        {
            classList: {
                add: jest.fn(),
                remove: jest.fn()
            },
            style: {},
            textContent: '',
            disabled: false,
            querySelector: jest.fn(() => ({ disabled: false }))
        }
    ]),
    createElement: jest.fn(() => ({
        className: '',
        dataset: {},
        innerHTML: '',
        textContent: '',
        style: {},
        classList: {
            add: jest.fn(),
            remove: jest.fn()
        },
        appendChild: jest.fn()
    }))
};

describe('UIFactory', () => {
    let ui;

    beforeEach(() => {
        ui = UIFactory.createUIManager();
        jest.clearAllMocks();
    });

    describe('createUIManager', () => {
        test('should create UI manager with essential methods', () => {
            expect(ui).toHaveProperty('createBoards');
            expect(ui).toHaveProperty('updateStats');
            expect(ui).toHaveProperty('showShipPreview');
            expect(ui).toHaveProperty('clearShipPreview');
            expect(ui).toHaveProperty('selectShip');
            expect(ui).toHaveProperty('markShipPlaced');
        });
    });

    describe('createBoards', () => {
        test('should attempt to create boards with specified size', () => {
            ui.createBoards(8);
            
            expect(global.document.getElementById).toHaveBeenCalledWith('player-board');
            expect(global.document.getElementById).toHaveBeenCalledWith('computer-board');
        });
    });

    describe('updateStats', () => {
        test('should attempt to update stat elements', () => {
            const stats = {
                playerHits: 5,
                computerHits: 3,
                playerShipsRemaining: 2,
                computerShipsRemaining: 4
            };
            
            ui.updateStats(stats);
            
            expect(global.document.getElementById).toHaveBeenCalledWith('player-hits');
            expect(global.document.getElementById).toHaveBeenCalledWith('computer-hits');
            expect(global.document.getElementById).toHaveBeenCalledWith('player-ships');
            expect(global.document.getElementById).toHaveBeenCalledWith('computer-ships');
        });
    });

    describe('showShipPreview', () => {
        test('should attempt to show ship preview', () => {
            const positions = [{ row: 2, col: 3 }];
            const mockCell = { classList: { add: jest.fn() } };
            
            global.document.querySelectorAll = jest.fn(() => []);
            global.document.querySelector = jest.fn(() => mockCell);
            
            ui.showShipPreview(positions, true);
            
            expect(global.document.querySelectorAll).toHaveBeenCalledWith('.preview-ship, .preview-invalid');
            expect(global.document.querySelector).toHaveBeenCalledWith('[data-board="player"][data-row="2"][data-col="3"]');
            expect(mockCell.classList.add).toHaveBeenCalledWith('preview-ship');
        });
    });

    describe('clearShipPreview', () => {
        test('should attempt to clear ship preview', () => {
            const mockCell = { classList: { remove: jest.fn() } };
            
            global.document.querySelectorAll = jest.fn(() => [mockCell]);
            
            ui.clearShipPreview();
            
            expect(global.document.querySelectorAll).toHaveBeenCalledWith('.preview-ship, .preview-invalid');
            expect(mockCell.classList.remove).toHaveBeenCalledWith('preview-ship', 'preview-invalid');
        });
    });

    describe('selectShip', () => {
        test('should attempt to select ship', () => {
            const mockShip = { classList: { remove: jest.fn(), add: jest.fn() } };
            
            global.document.querySelectorAll = jest.fn(() => [mockShip]);
            global.document.querySelector = jest.fn(() => mockShip);
            
            ui.selectShip('carrier');
            
            expect(global.document.querySelectorAll).toHaveBeenCalledWith('.ship-item');
            expect(global.document.querySelector).toHaveBeenCalledWith('[data-ship="carrier"]');
            expect(mockShip.classList.add).toHaveBeenCalledWith('selected');
        });
    });

    describe('markShipPlaced', () => {
        test('should attempt to mark ship as placed', () => {
            const mockShip = { 
                classList: { add: jest.fn() },
                querySelector: jest.fn(() => ({ disabled: true }))
            };
            
            global.document.querySelector = jest.fn(() => mockShip);
            
            ui.markShipPlaced('carrier');
            
            expect(global.document.querySelector).toHaveBeenCalledWith('[data-ship="carrier"]');
            expect(mockShip.classList.add).toHaveBeenCalledWith('placed');
        });
    });

    describe('showPlayerAttackResult', () => {
        test('should attempt to show player attack result', () => {
            const mockCell = { 
                classList: { add: jest.fn() },
                textContent: ''
            };
            
            global.document.querySelector = jest.fn(() => mockCell);
            
            ui.showPlayerAttackResult(2, 3, true);
            
            expect(global.document.querySelector).toHaveBeenCalledWith('[data-board="player"][data-row="2"][data-col="3"]');
            expect(mockCell.classList.add).toHaveBeenCalledWith('computer-hit');
            expect(mockCell.textContent).toBe('💥');
        });
    });

    describe('showComputerAttackResult', () => {
        test('should attempt to show computer attack result', () => {
            const mockCell = { 
                classList: { add: jest.fn() },
                textContent: ''
            };
            
            global.document.querySelector = jest.fn(() => mockCell);
            
            ui.showComputerAttackResult(2, 3, false);
            
            expect(global.document.querySelector).toHaveBeenCalledWith('[data-board="computer"][data-row="2"][data-col="3"]');
            expect(mockCell.classList.add).toHaveBeenCalledWith('miss');
            expect(mockCell.textContent).toBe('💧');
        });
    });

    describe('showGameOver', () => {
        test('should attempt to show game over overlay', () => {
            const mockOverlay = { 
                classList: { add: jest.fn(), remove: jest.fn() },
                textContent: ''
            };
            const mockElement = { textContent: '' };
            
            global.document.getElementById = jest.fn((id) => {
                if (id === 'game-over-overlay') return mockOverlay;
                return mockElement;
            });
            
            const gameOverData = {
                playerWon: true,
                playerHits: 10,
                computerHits: 5,
                accuracy: 75
            };
            
            ui.showGameOver(gameOverData);
            
            expect(global.document.getElementById).toHaveBeenCalledWith('game-over-overlay');
            expect(mockOverlay.classList.add).toHaveBeenCalledWith('winner');
        });
    });

    describe('hideGameOver', () => {
        test('should attempt to hide game over overlay', () => {
            const mockOverlay = { 
                classList: { add: jest.fn(), remove: jest.fn() }
            };
            
            global.document.getElementById = jest.fn(() => mockOverlay);
            
            ui.hideGameOver();
            
            expect(global.document.getElementById).toHaveBeenCalledWith('game-over-overlay');
            expect(mockOverlay.classList.remove).toHaveBeenCalledWith('show');
        });
    });

    describe('toggleShipPlacementSection', () => {
        test('should attempt to toggle ship placement section', () => {
            const mockSection = { classList: { add: jest.fn(), remove: jest.fn() } };
            
            global.document.querySelector = jest.fn(() => mockSection);
            
            ui.toggleShipPlacementSection(true);
            
            expect(global.document.querySelector).toHaveBeenCalledWith('.ship-placement-section');
            expect(mockSection.classList.remove).toHaveBeenCalledWith('hidden');
        });
    });

    describe('toggleStartGameButton', () => {
        test('should attempt to toggle start game button', () => {
            const mockButton = { disabled: false };
            
            global.document.getElementById = jest.fn(() => mockButton);
            
            ui.toggleStartGameButton(false);
            
            expect(global.document.getElementById).toHaveBeenCalledWith('start-game');
            expect(mockButton.disabled).toBe(true);
        });
    });
});
