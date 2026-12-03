import fs from "node:fs/promises"

async function readInput(filename) {
    const contents = await fs.readFile(filename, { encoding: "utf-8"})
    return contents.split("\n").map(c => c.trim()).filter(c => c.length > 0)
}

function part1(grid) {
    const maxWidth = grid[0].length
    const maxHeight = grid.length

    let count = 0
    for (let topLeftY = 0; topLeftY < maxHeight - 1; topLeftY++) {
        for (let topLeftX = 0; topLeftX < maxWidth - 1; topLeftX++) {
            if (grid[topLeftY][topLeftX] !== "#") continue
            const maxSide = Math.min(maxHeight - topLeftY, maxWidth - topLeftX)
            for (let side = 1; side < maxSide; side++) {
                if (
                    grid[topLeftY + side][topLeftX] === "#" &&
                    grid[topLeftY][topLeftX + side] === "#" &&
                    grid[topLeftY + side][topLeftX + side] === "#"
                ) {
                    count++
                }
            }
        }
    }

    return count
}

function part2(grid) {
    const maxWidth = grid[0].length
    const maxHeight = grid.length

    let count = 0
    // For each top left corner
    for (let topLeftY = 0; topLeftY < maxHeight - 1; topLeftY++) {
        for (let topLeftX = 0; topLeftX < maxWidth - 1; topLeftX++) {
            if (grid[topLeftY][topLeftX] !== "#") continue
            const maxDx = maxWidth - topLeftX
            const minDy = -topLeftY
            // For each possible top right corner (top edge always points to top right or is horizontal)
            for (let dx = 1; dx < maxDx; dx++) {
                for (let dy = 0; dy >= minDy; dy--) {
                    const topRightX = topLeftX + dx
                    const topRightY = topLeftY + dy
                    const bottomLeftX = topLeftX - dy
                    const bottomLeftY = topLeftY + dx
                    const bottomRightX = topLeftX + dx - dy
                    const bottomRightY = topLeftY + dx + dy
                    if (
                        bottomLeftX < maxWidth &&
                        bottomLeftY < maxHeight &&
                        bottomRightX < maxWidth &&
                        bottomRightY < maxHeight &&
                        grid[topRightY][topRightX] === "#" &&
                        grid[bottomLeftY][bottomLeftX] === "#" &&
                        grid[bottomRightY][bottomRightX] === "#"
                    ) {
                        count++
                    }
                }
            }
        }
    }

    return count
}

const input = await readInput(process.argv[2])
console.log(`Part 1: ${part1(input)}`)
console.log(`Part 2: ${part2(input)}`)