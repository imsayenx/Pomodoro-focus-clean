import { ComponentProps } from 'react';
import { Ionicons } from '@expo/vector-icons';
import { TimerMode } from '../../domain/entities/TimerMode';
import { TimerStatus } from '../../domain/entities/TimerStatus';

type IconName = ComponentProps<typeof Ionicons>['name'];

export interface ModePresentation {
  readonly label: string;
  readonly shortLabel: string;
  readonly tagline: string;
  readonly icon: IconName;
}

export const MODE_PRESENTATION: Readonly<Record<TimerMode, ModePresentation>> = {
  [TimerMode.Focus]: {
    label: 'Enfoque',
    shortLabel: 'Enfoque',
    tagline: 'Una sola tarea, cero distracciones',
    icon: 'flame',
  },
  [TimerMode.ShortBreak]: {
    label: 'Descanso corto',
    shortLabel: 'Corto',
    tagline: 'Estira, respira, toma agua',
    icon: 'cafe',
  },
  [TimerMode.LongBreak]: {
    label: 'Descanso largo',
    shortLabel: 'Largo',
    tagline: 'Te lo ganaste: desconéctate un rato',
    icon: 'leaf',
  },
};

export const STATUS_LABELS: Readonly<Record<TimerStatus, string>> = {
  [TimerStatus.Idle]: 'Listo',
  [TimerStatus.Running]: 'En curso',
  [TimerStatus.Paused]: 'En pausa',
  [TimerStatus.Completed]: '¡Completado!',
};
