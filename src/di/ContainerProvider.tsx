import { ReactNode, createContext, useContext, useState } from 'react';
import { AppContainer, createContainer } from './container';

const ContainerContext = createContext<AppContainer | null>(null);

interface ContainerProviderProps {
  readonly children: ReactNode;
}

export function ContainerProvider({ children }: ContainerProviderProps) {
  const [container] = useState<AppContainer>(createContainer);
  return <ContainerContext.Provider value={container}>{children}</ContainerContext.Provider>;
}

export const useContainer = (): AppContainer => {
  const container = useContext(ContainerContext);
  if (container === null) {
    throw new Error('ContainerProvider is missing');
  }
  return container;
};
