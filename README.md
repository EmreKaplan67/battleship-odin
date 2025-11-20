# Battleship Game

A modern, interactive implementation of the classic Battleship naval strategy game built with vanilla JavaScript, HTML, and CSS.

## 🎮 Features

- **Interactive Gameplay**: Place your ships strategically and attack the enemy fleet
- **Visual Feedback**: Real-time ship placement preview with green (valid) and red (invalid) indicators
- **Smart AI Opponent**: Computer opponent with intelligent targeting and hunting strategies
- **Responsive Design**: Clean, modern UI that works on different screen sizes
- **Game Statistics**: Track hits, misses, and accuracy throughout the game
- **Ship Rotation**: Rotate ships horizontally or vertically for strategic placement
- **Victory/Defeat Screens**: Celebrate wins or learn from defeats with detailed statistics

## 🚀 Quick Start

### Prerequisites
- Node.js (version 14 or higher)
- npm (comes with Node.js)

### Installation

1. Clone the repository:
```bash
git clone https://github.com/EmreKaplan67/battleship-odin.git
cd battleship
```

2. Install dependencies:
```bash
npm install
```

3. Start the development server:
```bash
npm start
```

4. Open your browser and navigate to `http://localhost:3000`

### Running Tests

To run the test suite:
```bash
npm test
```

To run tests in watch mode:
```bash
npm run test:watch
```

## 🎯 How to Play

1. **Place Your Ships**: 
   - Select a ship from the panel (Carrier, Battleship, Cruiser, Submarine, Destroyer)
   - Hover over the player board to see placement preview
   - Green cells indicate valid placement, red cells indicate invalid placement
   - Click to place the ship or use the "Rotate" button to change orientation
   - Place all 5 ships to start the game

2. **Attack the Enemy**:
   - Click on cells in the enemy board to attack
   - Blue water (💧) indicates a miss
   - Explosion (💥) indicates a hit
   - Continue attacking until all enemy ships are sunk

3. **Defend Your Fleet**:
   - The computer will automatically attack your board after your turn
   - Watch as the AI tries to find and sink your ships

4. **Win the Game**:
   - Sink all enemy ships to win
   - If all your ships are sunk, you lose
   - View your final statistics and accuracy

## 🏗️ Project Structure

```
battleship/
├── src/
│   ├── index.html          # Main HTML file
│   ├── style.css           # Styling and responsive design
│   ├── script.js           # Main game controller and event handlers
│   ├── game/               # Game logic modules
│   │   ├── gameFactory.js  # Main game state and logic
│   │   ├── board.js        # Board management
│   │   ├── ship.js         # Ship creation and management
│   │   └── ai.js           # Computer opponent logic
│   ├── ui/                 # User interface components
│   │   └── uiFactory.js    # UI manipulation and DOM management
│   └── utils/              # Utility functions
│       └── helpers.js      # Helper functions for game logic
├── tests/                  # Test suite
│   ├── game/               # Game logic tests
│   ├── ui/                 # UI component tests
│   └── utils/              # Utility function tests
├── package.json            # Project configuration and dependencies
└── README.md               # This file
```

## 🎨 Game Components

### Ships
- **Carrier**: 5 cells
- **Battleship**: 4 cells  
- **Cruiser**: 3 cells
- **Submarine**: 3 cells
- **Destroyer**: 2 cells

### AI Strategy
The computer opponent uses an intelligent strategy:
- Random targeting initially
- Hunt mode when a ship is hit
- Prioritizes adjacent cells to sunk ships
- Avoids previously targeted cells

### UI Features
- **Ship Placement Preview**: Visual feedback for valid/invalid placements
- **Interactive Boards**: Click-to-attack gameplay
- **Statistics Panel**: Real-time game statistics
- **Game Over Screen**: Victory/defeat summary with final stats
- **Responsive Controls**: Ship selection, rotation, and placement

## 🧪 Testing

The project includes a comprehensive test suite covering:
- Game logic and state management
- Ship placement and validation
- AI behavior and targeting
- UI component interactions
- Utility functions

Tests are written using Jest and focus on core functionality without complex DOM mocking.

## 🛠️ Development

### Build Tools
- **Webpack**: Module bundling and development server
- **Babel**: JavaScript transpilation for modern syntax
- **Jest**: Testing framework
- **CSS**: Pure CSS with no preprocessors

### Code Style
- ES6+ JavaScript modules
- Functional programming approach
- Separation of concerns (game logic, UI, utilities)
- Comprehensive error handling
- Clean, maintainable code structure

## 📝 Game Rules

1. Each player places 5 ships on their 8x8 grid
2. Ships cannot overlap or touch each other
3. Players take turns attacking by clicking on enemy grid cells
4. A hit is indicated by an explosion symbol (💥)
5. A miss is indicated by a water symbol (💧)
6. The game ends when all ships of one player are sunk
7. The player with remaining ships wins

## 🎮 Controls

- **Mouse Hover**: Preview ship placement
- **Left Click**: Place ship / Attack enemy
- **Rotate Button**: Change ship orientation
- **Reset Button**: Clear ship placement
- **Start Game Button**: Begin battle after placing ships

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

## 👤 Author

**Emre Kaplan**

- GitHub: EmreKaplan67
- Project: Part of The Odin Project curriculum

## 🙏 Acknowledgments

- The Odin Project for the project specification and learning resources
- Classic Battleship game for the inspiration
- Modern web development community for best practices and tools

---

**Enjoy the game! May the best strategist win!** ⚓🚢
