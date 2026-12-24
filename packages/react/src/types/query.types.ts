import type { QueryKey, UseMutationOptions, UseBaseMutationResult, UseMutationResult, UseQueryOptions, UseQueryResult } from "@tanstack/react-query";
import type { BrazierClient, BrazierResponse } from "@brazier/client";


/**
 * Request function used by an inline {@link useBrazierQuery} configuration.
 *
 * Receives the configured client and optional cancellation signal.
 *
 * @typeParam TQueryFnData - Expected response-body type.
 *
 * @param client - Configured Brazier HTTP client.
 * @param signal - Optional cancellation signal supplied by TanStack Query.
 * @returns Normalised HTTP response containing the query data.
 */
export type BrazierQueryFunction<TQueryFnData> = (client: BrazierClient, signal?: AbortSignal) => Promise<BrazierResponse<TQueryFnData>>;

/**
 * Options for executing a query using an inline request function.
 *
 * Extends TanStack Query's `UseQueryOptions`, with `queryFn` adapted to
 * receive the configured {@link BrazierClient}.
 *
 * The returned query data exposes the response body's `data` property
 * instead of the complete {@link BrazierResponse}.
 *
 * @typeParam TQueryFnData - Raw response-body type.
 * @typeParam TError - Error type.
 * @typeParam TData - Data exposed by the query.
 * @typeParam TQueryKey - Type of the query cache key.
 */
export type UseBrazierQueryOptions<TQueryFnData = unknown, TError = Error, TData = TQueryFnData, TQueryKey extends QueryKey = QueryKey> = 
Omit<UseQueryOptions<TQueryFnData, TError, TData, TQueryKey>, "queryKey" | "queryFn"> &
{
    /**
     * Stable cache key for TanStack Query.
     */
    queryKey: TQueryKey;
    /**
     * Request function.
     * @remarks Response body is exposed as query data.
     */
    queryFn: BrazierQueryFunction<TQueryFnData>
}

/**
 * Result returned by {@link useBrazierQuery}.
 *
 * Exposes the standard TanStack Query state and methods, with data typed
 * according to the query's selected response data.
 *
 * @typeParam TData - Data exposed by the query.
 * @typeParam TError - Error type.
 */
export type UseBrazierQueryResult<TData = unknown, TError = Error> = UseQueryResult<TData, TError>