import type { ReactElement, ReactNode } from "react";

import type { BrazierClient } from "@brazier/client";

import { BrazierClientContext } from "./context.js";

/**
 * Properties accepted by {@link BrazierProvider}.
 */
export interface BrazierProviderProps {
    /**
     * Configured Brazier client shared with descendant components.
     */
    client: BrazierClient;
    /**
     * React elements rendered inside the provider.
     */
    children: ReactNode;
}

/**
 * Makes an existing `BrazierClient` available to descendant hooks and components.
 * 
 * @param client an instance of `BrazierClient`
 * @param children descendant hooks and components
 * @returns a context provider
 */
export function BrazierProvider({client, children}: BrazierProviderProps): ReactElement {
    return (
        <BrazierClientContext.Provider value={client}>
            {children}
        </BrazierClientContext.Provider>
    )
}