/** Render above the logical 960x540 canvas when its displayed size warrants it.
 * A 2x ceiling bounds the framebuffer to roughly 2.1 megapixels. Quarter-step
 * quantisation avoids repeated reallocations on tiny layout changes.
 */
export function renderScale(cssWidth: number, deviceRatio: number, reduced: boolean): number {
  if (reduced) return 1;
  if (!Number.isFinite(cssWidth) || !Number.isFinite(deviceRatio) || cssWidth <= 0 || deviceRatio <= 0) return 1;
  return Math.max(1, Math.min(2, Math.round(cssWidth * deviceRatio / 960 * 4) / 4));
}
