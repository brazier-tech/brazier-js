import { createContext } from "react";

import type { BrazierClient } from "@brazier/client";

/**
 * React context holding the client provided by the nearest `BrazierProvider`.
 */
export const BrazierClientContext = createContext<BrazierClient | null>(null);

BrazierClientContext.displayName = "BrazierClientContext";