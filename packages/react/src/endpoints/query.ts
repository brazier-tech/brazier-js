import type { QueryKey } from "@tanstack/react-query";
import type { BrazierClient, BrazierResponse } from "@brazier/client";

/**
 * Query key dependent on the endpoint's parameters
 */
export type BrazierEndpointQueryKey<TParams> = QueryKey | ((params: TParams) => QueryKey);

export interface BrazierQueryDefinitionOptions<TParams, TData> {
    /**
     * Cache key, or a function that derives it from endpoint parameters.
     */
    queryKey: BrazierEndpointQueryKey<TParams>;
    /**
     * Request implementation shared by all consumers of this endpoint.
     * @param client An instance of `BrazierClient`.
     * @param params URL paramteres.
     * @param signal Asynchronous operation's abort signal.
     * @returns The normalised result of the request to endpoint.
     */
    request: (client: BrazierClient, params: TParams, signal?: AbortSignal) => Promise<BrazierResponse<TData>>
}

export interface BrazierQueryDefinition<TParams, TData> {
    readonly kind: "brazier-query";
    readonly queryKey: BrazierEndpointQueryKey<TParams>;
    readonly request: BrazierQueryDefinitionOptions<TParams, TData>["request"];
}

/**
 * Creates an immutable, reusable query endpoint definition.
 *
 * The returned definition can be passed to {@link useBrazierQuery}. Its request function receives the configured Brazier client, endpoint parameters, and an optional cancellation signal.
 *
 * @typeParam TParams - Parameters required by the endpoint. Defaults to `void`.
 * @typeParam TData - Response-body type. Defaults to `unknown`.
 *
 * @param definition - Query key and request implementation.
 *
 * @returns An immutable query endpoint definition.
 *
 * @example
 * const usersQuery = defineQuery({
 *     queryKey: ["users"],
 *     request: (client) => client.get<User[]>("/users")
 * });
 *
 * @example
 * const userQuery = defineQuery({
 *     queryKey: (params: { id: number }) => ["users", params.id],
 *     request: (client, params) =>
 *         client.get<User>(`/users/${params.id}`)
 * });
 */
export function defineQuery<TParams = void, TData = unknown>(definition: BrazierQueryDefinitionOptions<TParams, TData>): BrazierQueryDefinition<TParams, TData> {
    return Object.freeze({
        kind: "brazier-query" as const,
        ...definition
    });
}