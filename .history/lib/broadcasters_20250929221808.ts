export interface Broadcaster {
  id: string
  name: string
  logo: string
}

export const broadcasters: Broadcaster[] = [
  {
    id: "dazn",
    name: "DAZN",
    logo: `<svg viewBox="0 0 200 60" xmlns="http://www.w3.org/2000/svg">
      <defs>
        <style>
          .dazn-text { fill: #000; font-family: 'Arial Black', Arial, sans-serif; font-weight: 900; font-size: 28px; letter-spacing: -1px; }
          .dazn-bg { fill: #ff6b35; }
        </style>
      </defs>
      <rect class="dazn-bg" width="200" height="60" rx="12"/>
      <text class="dazn-text" x="100" y="40" text-anchor="middle">DAZN</text>
    </svg>`
  },
  {
    id: "rai-sport",
    name: "Rai Sport HD",
    logo: `<svg viewBox="0 0 200 60" xmlns="http://www.w3.org/2000/svg">
      <defs>
        <style>
          .rai-text { fill: #fff; font-family: Arial, sans-serif; font-weight: bold; font-size: 16px; }
          .rai-bg { fill: #0066cc; }
          .rai-accent { fill: #ffcc00; }
          .rai-r { fill: #fff; font-family: Arial, sans-serif; font-weight: 900; font-size: 24px; }
        </style>
      </defs>
      <rect class="rai-bg" width="200" height="60" rx="8"/>
      <rect class="rai-accent" x="8" y="8" width="44" height="44" rx="6"/>
      <text class="rai-r" x="30" y="35" text-anchor="middle">R</text>
      <text class="rai-text" x="65" y="25" text-anchor="start">RAI SPORT</text>
      <text class="rai-text" x="65" y="42" text-anchor="start">HD</text>
    </svg>`
  },
  {
    id: "sky-sport",
    name: "Sky Sport",
    logo: `<svg viewBox="0 0 200 60" xmlns="http://www.w3.org/2000/svg">
      <defs>
        <style>
          .sky-text { fill: #fff; font-family: Arial, sans-serif; font-weight: bold; font-size: 18px; }
          .sky-bg { fill: #0070d2; }
          .sky-accent { fill: #00b4d8; }
          .sky-s { fill: #fff; font-family: Arial, sans-serif; font-weight: 900; font-size: 20px; }
        </style>
      </defs>
      <rect class="sky-bg" width="200" height="60" rx="8"/>
      <circle class="sky-accent" cx="30" cy="30" r="18"/>
      <text class="sky-s" x="30" y="36" text-anchor="middle">S</text>
      <text class="sky-text" x="60" y="25" text-anchor="start">SKY</text>
      <text class="sky-text" x="60" y="42" text-anchor="start">SPORT</text>
    </svg>`
  }
]

export function getBroadcasterById(id: string): Broadcaster | undefined {
  return broadcasters.find(b => b.id === id)
}

export function getBroadcasterByName(name: string): Broadcaster | undefined {
  return broadcasters.find(b => b.name === name)
}
