function loadImage(file: string) {
  const image = new Image()
  image.src = `${import.meta.env.BASE_URL}assets/sprites/${file}`
  return image
}

export const images = {
  player: loadImage('nave.png'),
  background: loadImage('fundo.png'),
  enemyPurple: loadImage('inimigo-roxo.png'),
  enemyBlue: loadImage('inimigo-azul.png'),
  boss: loadImage('chefe.png'),
}

export function isReady(image: HTMLImageElement) {
  return image.complete && image.naturalWidth > 0
}

