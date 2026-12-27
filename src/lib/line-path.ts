const ROOM = 40;
const REACH = 110;

export function linePath(vertical: boolean, at = 0, offset = 0) {
  const p = (along: number, side = 0) => (vertical ? `${ROOM + side} ${along}` : `${along} ${ROOM + side}`);
  if (!offset) return `M${p(-10)}L${p(9999)}`;
  const half = REACH / 2;
  return (
    `M${p(-999)}L${p(at - REACH)}` +
    `C${p(at - half)} ${p(at - half, offset)} ${p(at, offset)}` +
    `S${p(at + half)} ${p(at + REACH)}L${p(9999)}`
  );
}
