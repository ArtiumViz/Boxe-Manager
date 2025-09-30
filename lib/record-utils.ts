/**
 * Utility functions for formatting boxing records
 */

/**
 * Generates a one-line record string in the format "29-5-2 (10 KO)"
 * If any field is empty or null, uses a dash as placeholder
 * @param wins - Number of wins
 * @param losses - Number of losses  
 * @param draws - Number of draws
 * @param ko - Number of KO wins
 * @returns Formatted record string
 */
export function generateOneLineRecord(
    wins: number | null | undefined,
    losses: number | null | undefined,
    draws: number | null | undefined,
    ko: number | null | undefined
): string {
    // Considera null, undefined, 0, e stringhe vuote come valori vuoti
    const winsStr = (wins !== null && wins !== undefined && wins !== 0) ? wins.toString() : "-"
    const lossesStr = (losses !== null && losses !== undefined && losses !== 0) ? losses.toString() : "-"
    const drawsStr = (draws !== null && draws !== undefined && draws !== 0) ? draws.toString() : "-"
    const koStr = (ko !== null && ko !== undefined && ko !== 0) ? ko.toString() : "-"
    
    return `${winsStr}-${lossesStr}-${drawsStr} (${koStr} KO)`
}
