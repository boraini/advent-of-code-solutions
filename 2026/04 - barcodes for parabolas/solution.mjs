import fs from "node:fs/promises"

async function readInput(filename) {
    const contents = await fs.readFile(filename, { encoding: "utf-8"})
    return contents.split("\n").map(c => c.trim()).filter(c => c.length > 0)
}

function getInstructions(barcode) {
    const colors = new Set(barcode.split("").map(f => f.trim()).filter(f => f.length > 0 && f !== "?"))
    if (colors.size === 0) {
        return ["r"]
    }
    for (let numInstructions = colors.size; numInstructions <= barcode.length; numInstructions++) {
        const instructions = new Array(numInstructions).fill(null)

        let found = true
        for (let i = 0; i < barcode.length; i++) {
            if (barcode[i] === "?") continue
            const iOnInstructions = i % numInstructions

            if (instructions[iOnInstructions] !== null && instructions[iOnInstructions] !== barcode[i]) {
                found = false
                break
            } else {
                instructions[iOnInstructions] = barcode[i] === "?" ? null : barcode[i]
            }
        }

        if (found) {
            return instructions
        }
    }

    console.log("NOT FOUND")
    return []
}

function part1(barcodes) {
    let total = 0
    for (const barcode of barcodes) {
        total += getInstructions(barcode).length
    }
    return total
}

function part2(barcodes) {
    return part1([barcodes.join("")])
}

const input = await readInput(process.argv[2])
console.log(`Part 1: ${part1(input)}`)
console.log(`Part 2: ${part2(input)}`)