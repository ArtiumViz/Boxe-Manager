export interface Match {
  id: string
  name: string
  tipoGara: string
  nomeCampionato: string
  numeroRound: number
  durataRound: string
  // Red Corner (ex Pugile 1)
  nomeRedCorner: string
  ringnameRedCorner: string
  recordRedCorner: string
  vittorieRedCorner: number
  sconfitteRedCorner: number
  pareggiRedCorner: number
  koRedCorner: number
  cittaRedCorner: string
  nazionalitaRedCorner: string
  svgRedCorner: string
  etàRedCorner: string
  pesoRedCorner: string
  altezzaRedCorner: string
  guardiaRedCorner: string
  fotoRedCorner: string
  // Blue Corner (ex Pugile 2)
  nomeBlueCorner: string
  ringnameBlueCorner: string
  recordBlueCorner: string
  vittorieBlueCorner: number
  sconfitteBlueCorner: number
  pareggiBlueCorner: number
  koBlueCorner: number
  cittaBlueCorner: string
  nazionalitaBlueCorner: string
  svgBlueCorner: string
  etàBlueCorner: string
  pesoBlueCorner: string
  altezzaBlueCorner: string
  guardiaBlueCorner: string
  fotoBlueCorner: string
  eventDayId: string
}

export interface EventDay {
  id: string
  date: Date
  location: string
  broadcaster: string
  matches: Match[]
}

export interface Country {
  code: string
  name: string
  flag: string
}

