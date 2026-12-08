import type { PDFPage } from 'pdf-lib'

export interface Box {
  x: number
  y: number
  width: number
  height: number
}

// Видимая область страницы: CropBox (∩ MediaBox), повёрнутый на /Rotate.
// width/height — как страницу видит читатель, rotation ∈ {0, 90, 180, 270} по часовой.
export interface VisibleFrame {
  box: Box
  rotation: 0 | 90 | 180 | 270
  width: number
  height: number
}

export function normalizeRotation(angle: number): 0 | 90 | 180 | 270 {
  const r = ((Math.round(angle / 90) * 90) % 360 + 360) % 360
  return r as 0 | 90 | 180 | 270
}

function intersect(a: Box, b: Box): Box {
  const x = Math.max(a.x, b.x)
  const y = Math.max(a.y, b.y)
  const w = Math.min(a.x + a.width, b.x + b.width) - x
  const h = Math.min(a.y + a.height, b.y + b.height) - y
  // кривой CropBox вне MediaBox — читалки такой игнорируют, берём MediaBox
  return w > 0 && h > 0 ? { x, y, width: w, height: h } : b
}

// Box из pdf-lib может прийти с отрицательной шириной (перевёрнутые углы) — нормализуем.
function norm(b: Box): Box {
  return {
    x: Math.min(b.x, b.x + b.width),
    y: Math.min(b.y, b.y + b.height),
    width: Math.abs(b.width),
    height: Math.abs(b.height),
  }
}

export function frameOf(box: Box, rotationAngle: number): VisibleFrame {
  const rotation = normalizeRotation(rotationAngle)
  const swap = rotation === 90 || rotation === 270
  return { box, rotation, width: swap ? box.height : box.width, height: swap ? box.width : box.height }
}

export function visibleFrame(page: PDFPage): VisibleFrame {
  const media = norm(page.getMediaBox())
  const box = intersect(norm(page.getCropBox()), media)
  return frameOf(box, page.getRotation().angle)
}

// Точка в видимой системе (0,0 — левый нижний угол того, что видит читатель, y вверх)
// → пользовательские координаты страницы. Рисовать надо с rotate = frame.rotation
// (против часовой в user space), тогда после поворота страницы контент стоит прямо.
export function toUserSpace(frame: VisibleFrame, vx: number, vy: number): { x: number; y: number } {
  const { x, y, width: W, height: H } = frame.box
  switch (frame.rotation) {
    case 90:
      return { x: x + W - vy, y: y + vx }
    case 180:
      return { x: x + W - vx, y: y + H - vy }
    case 270:
      return { x: x + vy, y: y + H - vx }
    default:
      return { x: x + vx, y: y + vy }
  }
}
