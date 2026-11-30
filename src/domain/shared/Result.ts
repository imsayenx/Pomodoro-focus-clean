import { PomodoroError } from '../errors/PomodoroError';

export type Result<T> =
  | { readonly ok: true; readonly value: T }
  | { readonly ok: false; readonly error: PomodoroError };

export const success = <T>(value: T): Result<T> => ({ ok: true, value });

export const failure = <T>(error: PomodoroError): Result<T> => ({ ok: false, error });
