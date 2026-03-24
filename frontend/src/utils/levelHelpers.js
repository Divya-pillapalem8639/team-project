export const levelToNumber  = l => ({ Beginner:1, Intermediate:2, Advanced:3 }[l] || 0)
export const levelToPercent = l => ({ Beginner:33, Intermediate:66, Advanced:100 }[l] || 0)
export const levelColor     = l => ({ Beginner:'#3fb950', Intermediate:'#d29922', Advanced:'#4f8ef7' }[l] || '#8b949e')