// Cell interface for the minesweeper board
export interface Cell {
  isMine: boolean;
  row: number;
  col: number;
}

// Mine Placement Algorithm for Minesweeper
export class MinePlacementAlgorithm {
  placeMines(rows: number, cols: number, mineCount: number): Cell[][] {
    // Validate grid dimensions
    if (rows <= 0 || cols <= 0) {
      throw new Error("Grid dimensions must be positive numbers");
    }

    // Validate input parameters
    const totalCells = rows * cols;
    if (mineCount > totalCells) {
      throw new Error("Mine count cannot exceed total number of cells");
    }

    // Create empty board
    const board: Cell[][] = [];
    for (let row = 0; row < rows; row++) {
      board[row] = [];
      for (let col = 0; col < cols; col++) {
        board[row][col] = {
          isMine: false,
          row,
          col,
        };
      }
    }

    // Place mines randomly
    let minesPlaced = 0;
    while (minesPlaced < mineCount) {
      const randomRow = Math.floor(Math.random() * rows);
      const randomCol = Math.floor(Math.random() * cols);

      // Only place mine if cell doesn't already have one
      if (!board[randomRow][randomCol].isMine) {
        board[randomRow][randomCol].isMine = true;
        minesPlaced++;
      }
    }

    return board;
  }
}
