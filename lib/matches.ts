import type { Match } from "@/lib/types"
import { db } from "@/lib/db"
import { generateOneLineRecord } from "@/lib/record-utils"

// Get all matches
export async function getMatches(): Promise<Match[]> {
  try {
    const matches = await db.match.findMany({
      orderBy: {
        createdAt: "desc",
      },
    })

    return matches
  } catch (error) {
    console.error("Failed to fetch matches:", error)
    return []
  }
}

// Get a single match by ID
export async function getMatch(id: string): Promise<Match | null> {
  try {
    const match = await db.match.findUnique({
      where: { id },
    })

    return match
  } catch (error) {
    console.error(`Failed to fetch match with ID ${id}:`, error)
    return null
  }
}

// Create a new match
export async function createMatch(data: Omit<Match, "id">): Promise<Match> {
  try {
    const match = await db.match.create({
      data,
    })

    return match
  } catch (error) {
    console.error("Failed to create match:", error)
    throw new Error("Failed to create match")
  }
}

// Update an existing match
export async function updateMatch(id: string, data: Partial<Match>): Promise<Match> {
  try {
    const match = await db.match.update({
      where: { id },
      data,
    })

    return match
  } catch (error) {
    console.error(`Failed to update match with ID ${id}:`, error)
    throw new Error("Failed to update match")
  }
}

// Delete a match
export async function deleteMatch(id: string): Promise<boolean> {
  try {
    await db.match.delete({
      where: { id },
    })

    return true
  } catch (error) {
    console.error(`Failed to delete match with ID ${id}:`, error)
    return false
  }
}

// Format match data for export to Singular.Live
export function formatMatchForExport(matches: Match[]): string {
  const matchesObject: Record<string, any> = {}

  matches.forEach((match) => {
    matchesObject[match.name] = {
      tipoGara: match.tipoGara,
      nomeCampionato: match.nomeCampionato,
      numeroRound: match.numeroRound,
      durataRound: match.durataRound,
      // Red Corner
      nomeRedCorner: match.nomeRedCorner,
      ringnameRedCorner: match.ringnameRedCorner,
      recordRedCorner: match.recordRedCorner,
      oneLineRecordRedCorner: generateOneLineRecord(
        match.vittorieRedCorner,
        match.sconfitteRedCorner,
        match.pareggiRedCorner,
        match.koRedCorner
      ),
      vittorieRedCorner: match.vittorieRedCorner,
      sconfitteRedCorner: match.sconfitteRedCorner,
      pareggiRedCorner: match.pareggiRedCorner,
      koRedCorner: match.koRedCorner,
      cittaRedCorner: match.cittaRedCorner,
      nazionalitaRedCorner: match.nazionalitaRedCorner,
      svgRedCorner: match.svgRedCorner,
      etàRedCorner: match.etàRedCorner,
      pesoRedCorner: match.pesoRedCorner,
      altezzaRedCorner: match.altezzaRedCorner,
      guardiaRedCorner: match.guardiaRedCorner,
      // Blue Corner
      nomeBlueCorner: match.nomeBlueCorner,
      ringnameBlueCorner: match.ringnameBlueCorner,
      recordBlueCorner: match.recordBlueCorner,
      oneLineRecordBlueCorner: generateOneLineRecord(
        match.vittorieBlueCorner,
        match.sconfitteBlueCorner,
        match.pareggiBlueCorner,
        match.koBlueCorner
      ),
      vittorieBlueCorner: match.vittorieBlueCorner,
      sconfitteBlueCorner: match.sconfitteBlueCorner,
      pareggiBlueCorner: match.pareggiBlueCorner,
      koBlueCorner: match.koBlueCorner,
      cittaBlueCorner: match.cittaBlueCorner,
      nazionalitaBlueCorner: match.nazionalitaBlueCorner,
      svgBlueCorner: match.svgBlueCorner,
      etàBlueCorner: match.etàBlueCorner,
      pesoBlueCorner: match.pesoBlueCorner,
      altezzaBlueCorner: match.altezzaBlueCorner,
      guardiaBlueCorner: match.guardiaBlueCorner,
    }
  })

  return `const CompetitionsLookupTable = ${JSON.stringify(matchesObject, null, 2)}`
}

