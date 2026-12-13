const INVADER = [
  '00100000100', '00010001000', '00111111100', '01101110110',
  '11111111111', '10111111101', '10100000101', '00011011000',
]

export default function PixelIcon() {
  return (
    <svg className="h-6 w-[33px] fill-accent" viewBox="0 0 11 8" aria-hidden="true" focusable="false" shapeRendering="crispEdges">
      {INVADER.flatMap((row, y) =>
        [...row].map((cell, x) => (cell === '1' ? <rect key={`${x}-${y}`} x={x} y={y} width="1" height="1" /> : null))
      )}
    </svg>
  )
}
