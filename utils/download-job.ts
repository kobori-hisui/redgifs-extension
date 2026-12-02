// Estado de la tarea «Descargar todo». Lo escribe el background (que es quien
// realmente descarga) y lo lee el popup, así cerrar y reabrir el popup no pierde
// ni reinicia nada: el popup solo muestra lo que dice este registro.
export const DOWNLOAD_ALL_JOB_KEY = 'rgDownloadAllJob';

export type DownloadAllJob =
  | { state: 'running'; total: number; startedAt: number }
  | { state: 'done'; total: number; queued: number; failed: number; withoutMetadata: number; finishedAt: number }
  | { state: 'error'; total: number; error: string; finishedAt: number };

export function isDownloadAllJob(value: unknown): value is DownloadAllJob {
  if (typeof value !== 'object' || value === null) return false;
  const state = (value as { state?: unknown }).state;
  return state === 'running' || state === 'done' || state === 'error';
}
