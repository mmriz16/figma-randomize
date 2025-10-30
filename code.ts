// This file runs in the Figma plugin sandbox
// Type declarations for Figma plugin API
declare const figma: any;
declare const __html__: string;

figma.showUI(__html__, { width: 320, height: 250 });

interface ShuffleMessage {
  type: 'shuffle';
  rows: number;
  cols: number;
}

interface AutoDetectMessage {
  type: 'autoDetect';
}

interface ResultMessage {
  type: 'result';
  message: {
    success: boolean;
    text: string;
  };
}

// Function to shuffle array
function shuffleArray<T>(array: T[]): T[] {
  const shuffled = [...array];
  for (let i = shuffled.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [shuffled[i], shuffled[j]] = [shuffled[j], shuffled[i]];
  }
  return shuffled;
}

// Function to calculate grid position
function getGridPosition(
  index: number,
  cols: number,
  cellWidth: number,
  cellHeight: number,
  spacing: number = 20,
  originX: number = 0,
  originY: number = 0
) {
  const row = Math.floor(index / cols);
  const col = index % cols;
  
  return {
    x: originX + col * (cellWidth + spacing),
    y: originY + row * (cellHeight + spacing)
  };
}

// Main shuffle function
function shuffleGrid(rows: number, cols: number): { success: boolean; text: string } {
  const selection = figma.currentPage.selection;
  const totalFrames = rows * cols;
  
  if (selection.length === 0) {
    return {
      success: false,
      text: 'Please select frames to shuffle.'
    };
  }
  
  // Filter only frames
  const frames = selection.filter((node: any) => node.type === 'FRAME');
  
  if (frames.length === 0) {
    return {
      success: false,
      text: 'Please select frames only (not other elements).'
    };
  }
  
  // If we have fewer frames than grid size, suggest better grid
  if (frames.length < totalFrames) {
    // Calculate the best grid size for available frames
    const availableFrames = frames.length;
    
    // Special handling for common frame counts
    let suggestedRows = Math.ceil(Math.sqrt(availableFrames));
    let suggestedCols = Math.ceil(availableFrames / suggestedRows);
    
    // For 3060 frames, suggest 60×51 or 51×60
    if (availableFrames === 3060) {
      suggestedRows = 60;
      suggestedCols = 51;
    }
    
    return {
      success: false,
      text: `You have ${availableFrames} frames, but grid is set to ${totalFrames} (${rows}×${cols}). Click "Auto-detect Grid Size" to get optimal grid (${suggestedRows}×${suggestedCols}), or manually set grid to ${suggestedRows}×${suggestedCols}.`
    };
  }
  
  // If we have more frames than needed, use only the first ones
  const framesToUse = frames.slice(0, totalFrames);
  
  // Store original positions and sizes
  const originalData = framesToUse.map((frame: any) => ({
    frame: frame,
    originalX: frame.x,
    originalY: frame.y,
    width: frame.width,
    height: frame.height
  }));
  
  // Calculate grid origin and cell size
  const originX = originalData.reduce((min, d) => Math.min(min, d.originalX), Number.POSITIVE_INFINITY);
  const originY = originalData.reduce((min, d) => Math.min(min, d.originalY), Number.POSITIVE_INFINITY);
  const maxWidth = originalData.reduce((max, d) => Math.max(max, d.width), 0);
  const maxHeight = originalData.reduce((max, d) => Math.max(max, d.height), 0);
  
  // Shuffle the frames
  const shuffledFrames = shuffleArray(originalData);
  
  // Calculate new positions in grid
  const spacing = 20; // 20px spacing between frames
  
  for (let i = 0; i < shuffledFrames.length; i++) {
    const data = shuffledFrames[i] as any;
    const position = getGridPosition(i, cols, maxWidth, maxHeight, spacing, originX, originY);
    // Random jitter within the cell, ensuring the frame stays inside the cell
    const jitterMaxX = Math.max(0, maxWidth - data.width);
    const jitterMaxY = Math.max(0, maxHeight - data.height);
    const jitterX = jitterMaxX > 0 ? Math.random() * jitterMaxX : 0;
    const jitterY = jitterMaxY > 0 ? Math.random() * jitterMaxY : 0;
    data.frame.x = position.x + jitterX;
    data.frame.y = position.y + jitterY;
  }
  
  return {
    success: true,
    text: `Successfully shuffled ${framesToUse.length} frames in ${rows}×${cols} grid!`
  };
}

// Auto-detect optimal grid size
function autoDetectGridSize(): { rows: number; cols: number; total: number } {
  const selection = figma.currentPage.selection;
  const frames = selection.filter((node: any) => node.type === 'FRAME');
  
  if (frames.length === 0) {
    return { rows: 3, cols: 3, total: 9 };
  }
  
  const totalFrames = frames.length;
  
  // Special handling for 3060 frames
  if (totalFrames === 3060) {
    return {
      rows: 60,
      cols: 51,
      total: 3060
    };
  }
  
  // For other frame counts, find the best grid that's close to square
  let bestRows = Math.ceil(Math.sqrt(totalFrames));
  let bestCols = Math.ceil(totalFrames / bestRows);
  
  // Try to find a more square-like grid
  const factors = [];
  for (let i = 1; i <= Math.sqrt(totalFrames); i++) {
    if (totalFrames % i === 0) {
      factors.push([i, totalFrames / i]);
    }
  }
  
  if (factors.length > 0) {
    // Find the most square-like factor pair
    let bestDiff = Infinity;
    for (const [rows, cols] of factors) {
      const diff = Math.abs(rows - cols);
      if (diff < bestDiff) {
        bestDiff = diff;
        bestRows = rows;
        bestCols = cols;
      }
    }
  }
  
  return {
    rows: bestRows,
    cols: bestCols,
    total: totalFrames
  };
}

// Listen for messages from UI
figma.ui.onmessage = (msg: ShuffleMessage | AutoDetectMessage) => {
  if (msg.type === 'shuffle') {
    const result = shuffleGrid(msg.rows, msg.cols);
    
    const response: ResultMessage = {
      type: 'result',
      message: result
    };
    
    figma.ui.postMessage(response);
  } else if (msg.type === 'autoDetect') {
    const gridInfo = autoDetectGridSize();
    
    const response = {
      type: 'autoDetectResult',
      message: gridInfo
    };
    
    figma.ui.postMessage(response);
  }
};