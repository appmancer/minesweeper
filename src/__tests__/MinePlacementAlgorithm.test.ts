import { MinePlacementAlgorithm } from "../MinePlacementAlgorithm";

describe("MinePlacementAlgorithm", () => {
  test("should place correct number of mines on the board", () => {
    // Arrange
    const algorithm = new MinePlacementAlgorithm();
    const gridSize = 10;
    const mineCount = 15;

    // Act
    const board = algorithm.placeMines(gridSize, gridSize, mineCount);

    // Assert
    let actualMineCount = 0;
    for (let row = 0; row < gridSize; row++) {
      for (let col = 0; col < gridSize; col++) {
        if (board[row][col].isMine) {
          actualMineCount++;
        }
      }
    }

    expect(actualMineCount).toBe(mineCount);
  });

  test("should handle edge case when mine count equals total cells", () => {
    // Arrange
    const algorithm = new MinePlacementAlgorithm();
    const rows = 3;
    const cols = 3;
    const totalCells = rows * cols; // 9 cells
    const mineCount = totalCells; // All cells should be mines

    // Act
    const board = algorithm.placeMines(rows, cols, mineCount);

    // Assert
    let actualMineCount = 0;
    for (let row = 0; row < rows; row++) {
      for (let col = 0; col < cols; col++) {
        if (board[row][col].isMine) {
          actualMineCount++;
        }
      }
    }

    expect(actualMineCount).toBe(mineCount);

    // Every cell should be a mine
    for (let row = 0; row < rows; row++) {
      for (let col = 0; col < cols; col++) {
        expect(board[row][col].isMine).toBe(true);
      }
    }
  });

  test("should throw error when mine count exceeds total cells", () => {
    // Arrange
    const algorithm = new MinePlacementAlgorithm();
    const rows = 3;
    const cols = 3;
    const totalCells = rows * cols; // 9 cells
    const mineCount = totalCells + 1; // 10 mines, impossible

    // Act & Assert
    expect(() => {
      algorithm.placeMines(rows, cols, mineCount);
    }).toThrow("Mine count cannot exceed total number of cells");
  });

  test("should validate minimum grid size", () => {
    // Arrange
    const algorithm = new MinePlacementAlgorithm();
    const invalidRows = 0;
    const invalidCols = 0;
    const mineCount = 1;

    // Act & Assert
    expect(() => {
      algorithm.placeMines(invalidRows, invalidCols, mineCount);
    }).toThrow("Grid dimensions must be positive numbers");
  });
});
