import type { QueryKey, UseMutationOptions, UseBaseMutationResult, UseMutationResult, UseQueryOptions, UseQueryResult } from "@tanstack/react-query";
import type { BrazierClient, BrazierResponse } from "@brazier/client";


/**
 * Query function that receives the configured client and abort signal.
 */
export type BrazierQueryFunction<TQueryFnData> = (client: BrazierClient, signal?: AbortSignal) => Promise<BrazierResponse<TQueryFnData>>;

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
 * Result returned by `useBrazierQuery`.
 */
export type UseBrazierQueryResult<TData = unknown, TError = Error> = UseQueryResult<TData, TError>