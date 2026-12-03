import { createContext, useContext } from 'react';

export const PhonePortalContext = createContext<HTMLElement | null>(null);

export function usePhonePortalContainer() {
  return useContext(PhonePortalContext);
}
