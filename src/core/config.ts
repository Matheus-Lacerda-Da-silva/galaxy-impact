export const WIDTH = 480
export const HEIGHT = 720

const pressed = new Set<string>()

window.addEventListener('keydown', (event) => {
  if (event.code.startsWith('Arrow')) event.preventDefault()
  pressed.add(event.code)
})
window.addEventListener('keyup', (event) => pressed.delete(event.code))
window.addEventListener('blur', () => pressed.clear())

export function isDown(...codes: string[]): boolean {
  return codes.some((code) => pressed.has(code))
}