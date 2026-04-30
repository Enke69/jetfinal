/**
 * Гарчиг яг хоёр үг (whitespace-ээр тусгаарлагдсан) бол \n-ээр мөр шилжүүлнэ.
 * @param {string} [text]
 */
export function titleWithLineBreakIfTwoWords(text) {
  const parts = String(text ?? "")
    .trim()
    .split(/\s+/)
    .filter(Boolean);
  return parts.length === 2 ? `${parts[0]}\n${parts[1]}` : String(text ?? "");
}
