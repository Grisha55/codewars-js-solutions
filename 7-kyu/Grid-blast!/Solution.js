function fire(x, y) {
    const grid = [
        ["top left", "top middle", "top right"],
        ["middle left", "center", "middle right"],
        ["bottom left", "bottom middle", "bottom right"],
    ];
    return grid[y][x];
}
