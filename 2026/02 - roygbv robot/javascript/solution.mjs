import fs from "node:fs/promises"

async function readInput(filename) {
    const contents = await fs.readFile(filename, { encoding: "utf-8"})
    return contents.split("").map(c => c.trim()).filter(c => c.length > 0)
}

function relativePositions(pathSegment) {
    // Repeating segment of the underlying path configurable. We first index it.
    const steps = pathSegment.split("")
    const relativePos = {}
    for (const [i, pathSymbol] of steps.entries()) {
        relativePos[pathSymbol] = i
    }

    return relativePos
}

function part1(codes, pathSegment) {
    const relativePos = relativePositions(pathSegment)

    let distance = 0
    let currentIndex = 0
    for (const command of codes) {
        const nextIndex = relativePos[command]
        if (currentIndex >= nextIndex) {
            // Wraps around
            distance += pathSegment.length + nextIndex - currentIndex
        } else {
            // Advances forward on one segment
            distance += nextIndex - currentIndex
        }
        currentIndex = nextIndex
    }

    return distance
}

function part2(codes, pathSegment) {
    const relativePos = relativePositions(pathSegment)

    const commandCounts = new Map()
    for (const command of codes) {
        const cnt = commandCounts.get(command) ?? 0
        commandCounts.set(command, cnt + 1)
    }
    console.log(commandCounts)

    let distance = 0
    let currentIndex = 0
    for (let iter = 0; iter < codes.length; iter++) {
        for (let i = pathSegment.length; i > 0; i--) {
            const nextIndex = (currentIndex + i) % pathSegment.length
            const candidateCommand = pathSegment[nextIndex]
            const available = commandCounts.get(candidateCommand)
            if (available > 0) {
                distance += i
                commandCounts.set(candidateCommand, available - 1)
                currentIndex = nextIndex
                break
            }
        }
    }

    return distance
}

const input = await readInput(process.argv[2])
console.log(`Part 1: ${part1(input, "roygbv")}`)
console.log(`Part 2: ${part2(input, "roygbv")}`)
