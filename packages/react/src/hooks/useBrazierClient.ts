import { BrazierClient } from "@brazier/client";
import { useContext } from "react";
import { BrazierClientContext } from "../context/context.js";

/**
 * Get the client supplied bythe nearest `BrazierProvider`
 * @returns An instance of `client`.
 * @throws If called outside `BrazierProvider`.
 */
export const useBrazierClient = (): BrazierClient => {
    const client = useContext(BrazierClientContext);

    if(!client)
        throw new Error("useBrazierClient must be used within a BrazierProvider.");

    return client;
}