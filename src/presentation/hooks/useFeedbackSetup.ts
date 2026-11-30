import { useEffect, useState } from 'react';
import { useContainer } from '../../di/ContainerProvider';
import { toErrorMessage } from '../mappers/errorMessageMapper';

export type FeedbackSetupState =
  | { readonly phase: 'loading' }
  | { readonly phase: 'ready'; readonly warning: string | null }
  | { readonly phase: 'error'; readonly message: string };

export const useFeedbackSetup = (): FeedbackSetupState => {
  const { initializeFeedback, releaseFeedback } = useContainer();
  const [state, setState] = useState<FeedbackSetupState>({ phase: 'loading' });

  useEffect(() => {
    let active = true;
    initializeFeedback.execute().then((result) => {
      if (!active) {
        return;
      }
      if (!result.ok) {
        setState({ phase: 'error', message: toErrorMessage(result.error) });
        return;
      }
      const warning = result.value.soundAvailable
        ? null
        : 'No se pudo cargar el sonido de alerta. Solo recibirás vibración.';
      setState({ phase: 'ready', warning });
    });
    return () => {
      active = false;
      releaseFeedback.execute();
    };
  }, [initializeFeedback, releaseFeedback]);

  return state;
};
