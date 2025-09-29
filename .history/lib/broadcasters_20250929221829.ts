export interface Broadcaster {
  id: string
  name: string
  logo: string
}

export const broadcasters: Broadcaster[] = [
  {
    id: "dazn",
    name: "DAZN",
    logo: `<?xml version="1.0" encoding="UTF-8"?>
<svg id="Livello_1" xmlns="http://www.w3.org/2000/svg" version="1.1" viewBox="0 0 674.3 200">
  <!-- Generator: Adobe Illustrator 29.8.1, SVG Export Plug-In . SVG Version: 2.1.1 Build 2)  -->
  <defs>
    <style>
      .st0 {
        fill: #fff;
      }
    </style>
  </defs>
  <path class="st0" d="M53.3,165.5h35.5c1.2,0,2,0,2.5-.5l.5-3v-5c0-1.2-.2-2.3-.8-2.5-.2-.5-1-.7-2.5-.7l.5.2h-22.5l23.5-33.5.7-1.2.3-1.3v-6.5c0-1,0-2-.8-2.5l-2.5-.5h-34.7c-1.2,0-2,.2-2.5.7l-.5,2.8v5c0,1.2,0,2.5.5,2.7.5.5,1.2.8,2.5.8h21.3l-23.5,33.5c-.7.8-1,1.5-1,2.3v6.2c0,1.2.3,2,.7,2.5.5.2,1.3.5,2.8.5Z"/>
  <path class="st0" d="M147,108.5h-5.5c-1.5,0-2.5.2-2.8.7-.5.2-.7,1.2-.7,2.5v30l-15.8-30c-.7-1.5-1.5-2.5-2-2.5-.5-.5-1.8-.7-3.2-.7h-5c-1.2,0-2.5.2-2.7.7-.5.2-.8,1.2-.8,2.5v50.8c0,1.2.3,2,.8,2.5l2.5.5h5.7c1.2,0,2.3,0,2.5-.5.7-.5.7-1.2.7-2.5v-30.3l16,30.5c.7,1.2,1.2,2.2,2,2.5.5.5,1.5.5,3.2.5h5c1.2,0,2.3,0,2.5-.5.5-.5.7-1.2.7-2.5v-51.3c0-1,0-2-.5-2.5.2.1-2.6-.4-2.6-.4Z"/>
  <path class="st0" d="M106.8,91.5h8.3l1-.5.5-1,.7-1.8,2.5-8.7h19.2l2.7,8.7c0,.7.5,1.2.7,1.8l.5,1,1,.3h9c1.5,0,2.3-.5,2.3-1.8v-.7l-.2-.8h.3l-17-51c-.2-1.2-.8-2-1.2-2.5l-2.5-.3h-9.2c-1,0-1.8,0-2.3.5s-1,1-1.2,2.2l-17,51-.2,1.5c-.2,1.4.6,2.1,2.1,2.1ZM129.5,47.5l6.8,21.5h-13.3l6.5-21.5Z"/>
  <path class="st0" d="M53.5,91.5h18.5c8.7,0,14.8-3.7,18-11.3l1.5-5,.5-6.8v-11l-.5-7.2c-.2-1.8-.7-3.2-1.5-5-1.7-3.5-4.4-6.4-7.8-8.3-3.2-2-7.5-2.7-12.5-2.7h-16.2c-1.5,0-2.5,0-2.7.5-.5.5-.8,1.3-.8,2.5v51.2c0,1.2.3,2,.8,2.5.4.3,1.2.6,2.7.6ZM63.2,45h6.5c3,0,5.3,1,6.8,3,1.2,1.8,2,4.8,2,8.8v11.7l-.5,5.5c-.3,1.5-.7,2.8-1.5,3.8l-2.5,2c-1.4.4-2.8.6-4.3.5h-6.5s0-35.3,0-35.3Z"/>
  <path class="st0" d="M0,0v88.5l11.5,11.5L0,111.5v88.5h674.3V0H0ZM187.5,82.5l-14,13.8c-2,2-2,5.5,0,7.5v-.2l14,14v70H12.5v-70l14-13.8c2-2,2-5.5,0-7.5l-14-13.8V12.5h175v70ZM661.8,187.5H200v-76l-11.5-11.5,11.5-11.5V12.5h461.8v175Z"/>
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
