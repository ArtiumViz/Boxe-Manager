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
          .dazn-text { fill: #000; font-family: Arial, sans-serif; font-weight: bold; font-size: 24px; }
          .dazn-bg { fill: #ff6b35; }
        </style>
      </defs>
      <rect class="dazn-bg" width="200" height="60" rx="8"/>
      <text class="dazn-text" x="100" y="38" text-anchor="middle">DAZN</text>
    </svg>`
  },
  {
    id: "rai-sport",
    name: "Rai Sport HD",
    logo: `<svg viewBox="0 0 200 60" xmlns="http://www.w3.org/2000/svg">
      <defs>
        <style>
          .rai-text { fill: #fff; font-family: Arial, sans-serif; font-weight: bold; font-size: 18px; }
          .rai-bg { fill: #0066cc; }
          .rai-accent { fill: #ffcc00; }
        </style>
      </defs>
      <rect class="rai-bg" width="200" height="60" rx="8"/>
      <rect class="rai-accent" x="10" y="10" width="40" height="40" rx="4"/>
      <text class="rai-text" x="70" y="38" text-anchor="start">RAI SPORT HD</text>
    </svg>`
  },
  {
    id: "sky-sport",
    name: "Sky Sport",
    logo: `<svg viewBox="0 0 200 60" xmlns="http://www.w3.org/2000/svg">
      <defs>
        <style>
          .sky-text { fill: #fff; font-family: Arial, sans-serif; font-weight: bold; font-size: 20px; }
          .sky-bg { fill: #0070d2; }
          .sky-accent { fill: #00b4d8; }
        </style>
      </defs>
      <rect class="sky-bg" width="200" height="60" rx="8"/>
      <circle class="sky-accent" cx="30" cy="30" r="15"/>
      <text class="sky-text" x="60" y="38" text-anchor="start">SKY SPORT</text>
    </svg>`
  }
]

export function getBroadcasterById(id: string): Broadcaster | undefined {
  return broadcasters.find(b => b.id === id)
}

export function getBroadcasterByName(name: string): Broadcaster | undefined {
  return broadcasters.find(b => b.name === name)
}
