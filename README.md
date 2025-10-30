# Figma Grid Shuffle Plugin

A Figma plugin that shuffles frames in a grid layout, perfect for randomizing the arrangement of frames like a 3×3 grid.

## Features

- **Grid Layout Shuffle**: Shuffle frames in any grid size (2×2, 3×3, 4×4, etc.)
- **Smart Positioning**: Automatically calculates grid positions with proper spacing
- **Flexible Grid Size**: Support for any grid size from 2×2 to 10×10
- **Frame Detection**: Only works with frames, ignores other elements
- **Success Feedback**: Shows confirmation when shuffle is complete

## How It Works

1. **Select Frames**: Select exactly the number of frames you want in your grid (e.g., 9 frames for 3×3)
2. **Set Grid Size**: Choose your desired grid size (rows × columns)
3. **Shuffle**: Click "Shuffle Grid" to randomize the positions

## Example

**Before (3×3 grid):**
```
1 2 3
4 5 6
7 8 9
```

**After shuffle:**
```
5 2 1
3 9 4
8 6 7
```

## Usage

1. **Create Frames**: Create the frames you want to shuffle
2. **Select All Frames**: Select all frames you want to include in the grid
3. **Open Plugin**: Go to Plugins → Grid Shuffle
4. **Set Grid Size**: Enter your desired rows and columns
5. **Shuffle**: Click "Shuffle Grid"

## Requirements

- Select exactly the number of frames for your grid (e.g., 9 frames for 3×3)
- All selected elements must be frames
- Frames will be arranged in a new grid with 20px spacing

## Installation

1. Clone this repository
2. Install dependencies: `npm install`
3. Build the plugin: `npm run build`
4. In Figma: Plugins → Development → Import plugin from manifest
5. Select the `manifest.json` file

## File Structure

```
├── manifest.json      # Plugin configuration
├── ui.html           # Plugin user interface
├── code.ts           # Main plugin logic
├── code.js           # Compiled JavaScript
├── tsconfig.json     # TypeScript configuration
├── package.json      # Dependencies
└── README.md         # This file
```

## License

MIT