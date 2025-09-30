// Test per verificare la logica dei placeholder
const getPlaceholderValue = (value) => {
    if (value === null || value === undefined || value === "") {
        return "-"
    }
    return String(value)
}

// Test cases
const testCases = [
    { input: null, expected: "-" },
    { input: undefined, expected: "-" },
    { input: "", expected: "-" },
    { input: "Alessio Lorusso", expected: "Alessio Lorusso" },
    { input: 30, expected: "30" },
    { input: 0, expected: "0" },
    { input: "   ", expected: "   " }, // Spazi non sono considerati vuoti
]

console.log("🧪 Test Placeholder Logic:")
console.log("=" * 50)

testCases.forEach((testCase, index) => {
    const result = getPlaceholderValue(testCase.input)
    const passed = result === testCase.expected
    console.log(`Test ${index + 1}: ${passed ? '✅' : '❌'}`)
    console.log(`  Input: ${JSON.stringify(testCase.input)}`)
    console.log(`  Expected: ${JSON.stringify(testCase.expected)}`)
    console.log(`  Got: ${JSON.stringify(result)}`)
    console.log()
})

console.log("🎯 Esempio con dati reali:")
const mockMatch = {
    nomeRedCorner: "Alessio Lorusso",
    etàRedCorner: 30,
    pesoRedCorner: null,
    altezzaRedCorner: "",
    guardiaRedCorner: undefined,
    cittaRedCorner: "Milano"
}

console.log("Dati originali:", mockMatch)
console.log("Dati con placeholder:")
Object.keys(mockMatch).forEach(key => {
    console.log(`  ${key}: ${getPlaceholderValue(mockMatch[key])}`)
})
