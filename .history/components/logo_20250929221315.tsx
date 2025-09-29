import type React from "react"

export function Logo({ className = "", ...props }: React.ComponentProps<"svg">) {
    return (
        <svg
            viewBox="0 0 300 80"
            xmlns="http://www.w3.org/2000/svg"
            className={className}
            {...props}
        >
            <defs>
                <style
                    dangerouslySetInnerHTML={{
                        __html: `
                            .artium-text { 
                                fill: currentColor; 
                                font-family: 'Arial', sans-serif; 
                                font-weight: 700; 
                                font-size: 28px; 
                            }
                            .viz-text { 
                                fill: currentColor; 
                                font-family: 'Arial', sans-serif; 
                                font-weight: 300; 
                                font-size: 28px; 
                            }
                            .sport-text { 
                                fill: currentColor; 
                                font-family: 'Arial', sans-serif; 
                                font-weight: 500; 
                                font-size: 20px; 
                            }
                            .boxing-icon { 
                                fill: #ef4444; 
                            }
                            .boxing-ring { 
                                fill: none; 
                                stroke: #ef4444; 
                                stroke-width: 2; 
                            }
                        `,
                    }}
                />
            </defs>
            
            {/* Boxing Ring Icon */}
            <g transform="translate(10, 15)">
                <circle className="boxing-ring" cx="25" cy="25" r="20"/>
                <circle className="boxing-ring" cx="25" cy="25" r="12"/>
                <rect className="boxing-icon" x="20" y="20" width="10" height="10" rx="2"/>
                <circle className="boxing-icon" cx="25" cy="25" r="3"/>
            </g>
            
            {/* Text */}
            <text className="artium-text" x="70" y="35">ARTIUM</text>
            <text className="viz-text" x="70" y="60">VIZ</text>
            <text className="sport-text" x="150" y="50">SPORT</text>
            
            {/* Boxing Gloves Icon */}
            <g transform="translate(200, 20)">
                <path className="boxing-icon" d="M15 5 C 20 5, 25 10, 25 15 L 25 25 C 25 30, 20 35, 15 35 L 10 35 C 5 35, 0 30, 0 25 L 0 15 C 0 10, 5 5, 10 5 Z"/>
                <path className="boxing-icon" d="M35 5 C 40 5, 45 10, 45 15 L 45 25 C 45 30, 40 35, 35 35 L 30 35 C 25 35, 20 30, 20 25 L 20 15 C 20 10, 25 5, 30 5 Z"/>
            </g>
        </svg>
    )
}

