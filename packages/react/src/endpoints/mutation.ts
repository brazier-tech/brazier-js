import type { Query, QueryKey } from "@tanstack/react-query";
import type { BrazierClient, BrazierResponse } from "@brazier/client";

import type { BrazierInvalidation } from "../types/mutation.types.js";

export interface BrazierMutationDefinitionProps<TVariables, TData> {
    request: (client: BrazierClient, variables: TVariables) => Promise<BrazierResponse<TData>>;
    /**
     * Query keys to invalidate after a successful mutation. A callback can derive keys from the mutation variables and returned response data.
     */
    invalidateQueries?: BrazierInvalidation<TVariables, TData>
}

/**
 * Description of a mutation endpoint.
 */
export interface BrazierMutationDefinition<TVariables, TData> {
    readonly kind: "brazier-mutation";
    readonly request: BrazierMutationDefinitionProps<TVariables, TData>["request"];
    readonly invalidateQueries?: BrazierInvalidation<TVariables, TData>;
}

/**
 * Defines a reusable mutation endpoint.
 * @param definition Request implementation and optional cache invalidation.
 * @returns A mutation endpoint.
 */
export function defineMutation<TVariables = void, TData = unknown>(definition: BrazierMutationDefinitionProps<TVariables, TData>): BrazierMutationDefinition<TVariables, TData> {
    return Object.freeze({
        kind: "brazier-mutation" as const,
        ...definition,
    })
}

/**
 * Type helper for query keys accepted by endpoint invalidation callbacks.
 */
export type BrazierMutationQueryKey = QueryKey;