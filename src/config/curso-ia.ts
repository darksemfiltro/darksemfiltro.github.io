/**
 * Metadados da aula-mãe do curso "IA para Criadores".
 *
 * O curso inteiro é um vídeo único no canal. Cada módulo em
 * `src/content/docs/cursos/ia-para-criadores/` aponta para um trecho dele
 * através do campo `videoStart` (em segundos), e os capítulos abaixo são a
 * mesma lista usada na descrição publicada no YouTube.
 */

export const COURSE_VIDEO = {
  id: 'yPKpP2Jp3Ys',
  url: 'https://www.youtube.com/watch?v=yPKpP2Jp3Ys',
  title: 'Curso COMPLETO de IA Para Criadores de Canais Dark (100% GRÁTIS)',
  publishedAt: '2026-08-30',
  durationSeconds: 13663,
  durationLabel: '3h47',
} as const;

/** Converte segundos em `h:mm:ss` (ou `m:ss` abaixo de uma hora). */
export function formatTimestamp(seconds: number): string {
  const h = Math.floor(seconds / 3600);
  const m = Math.floor((seconds % 3600) / 60);
  const s = Math.floor(seconds % 60);
  const mm = h > 0 ? String(m).padStart(2, '0') : String(m);
  return `${h > 0 ? `${h}:` : ''}${mm}:${String(s).padStart(2, '0')}`;
}

/** Link direto para um minuto específico da aula. */
export function videoTimeLink(seconds: number): string {
  return `${COURSE_VIDEO.url}&t=${Math.floor(seconds)}s`;
}
