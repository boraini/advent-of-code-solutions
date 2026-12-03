import fs from "node:fs/promises"

async function readInput(filename) {
    const contents = await fs.readFile(filename, { encoding: "utf-8"})
    return contents.split("\n").filter(l => l.length > 0).map(l => Number.parseInt(l))
}

function count(numbers) {
    const map = new Map()

    // Count occurrences of each number
    for (const number of numbers) {
        const cnt = map.get(number) ?? 0
        map.set(number, cnt + 1)
    }

    return map
}

function solveMostCommon(numbers) {
    const map = count(numbers)

    return [...map.entries()]
      // Sort by descending count
      .sort((a, b) => b[1] - a[1])
      // Take first 3
      .slice(0, 3)
      // Multiply the numbers themselves
      .reduce((product, ent) => product * ent[0], 1)
}

function solveLeastCommon(numbers) {
    const map = count(numbers)

    return [...map.entries()]
      // Sort by ascending count
      .sort((a, b) => a[1] - b[1])
      // Take first 3
      .slice(0, 3)
      // Multiply the numbers themselves
      .reduce((product, ent) => product * ent[0], 1)
}

const input = await readInput(process.argv[2])
console.log(`Most Common 3: ${solveMostCommon(input)}`)
console.log(`Least Common 3: ${solveLeastCommon(input)}`)