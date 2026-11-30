import { PomodoroError, PomodoroErrorCode } from '../../domain/errors/PomodoroError';

const MESSAGES: Readonly<Record<PomodoroErrorCode, string>> = {
  [PomodoroErrorCode.AlreadyRunning]: 'El temporizador ya está en marcha.',
  [PomodoroErrorCode.NotRunning]: 'No hay un temporizador activo para pausar.',
  [PomodoroErrorCode.IntervalAlreadyCompleted]: 'Este intervalo ya terminó. Continúa con el siguiente o reinícialo.',
  [PomodoroErrorCode.IntervalNotCompleted]: 'Termina el intervalo actual antes de avanzar.',
  [PomodoroErrorCode.FeedbackUnavailable]: 'No se pudo activar el sonido ni la vibración en este dispositivo.',
  [PomodoroErrorCode.Unknown]: 'Ocurrió un error inesperado. Intenta de nuevo.',
};

export const toErrorMessage = (error: PomodoroError): string => MESSAGES[error.code];
