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
});
