/**
 * Utility functions for formatting boxing records
 */

/**
 * Generates a one-line record string in the format "29-5-2 (10 KO)"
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
    const winsNum = wins || 0
    const lossesNum = losses || 0
    const drawsNum = draws || 0
    const koNum = ko || 0
    
    return `${winsNum}-${lossesNum}-${drawsNum} (${koNum} KO)`
}
