import { queryOptions, useQuery, type QueryFunctionContext, type QueryKey, type UseQueryOptions, type UseQueryResult } from "@tanstack/react-query";
import { BrazierClient, type BrazierResponse } from "@brazier/client";

import type { BrazierQueryDefinition } from "../endpoints/query.js";
import { useBrazierClient } from "./useBrazierClient.js";
import type { UseBrazierQueryOptions } from "../types/query.types.js";

/**
 * Query options accepted when using a reusable endpoint definition.
 */
export type BrazierQueryEndpointOptions<TParams, TQueryFnData, TError = Error, TData = TQueryFnData> =
Omit<UseQueryOptions<TQueryFnData, TError, TData, QueryKey>, "queryKey" | "queryFn"> & 
([TParams] extends [void] ? {params?: TParams} : { params: TParams });

type BrazierQueryEndpointArguments<TParams, TQueryFnData, TError, TData> = [TParams] extends [void]
    ? [options?: BrazierQueryEndpointOptions<TParams, TQueryFnData, TError, TData>]
    : [options: BrazierQueryEndpointOptions<TParams, TQueryFnData, TError, TData>];


/**
 * Runs a query using the client from context and unwraps `BrazierResponse.data`
 * @remarks Both inline request functions and reusable `definedQuery` endpoints are supported.
 */
export function useBrazierQuery<TParams, TQueryFnData, TError = Error, TData = TQueryFnData>(source: BrazierQueryDefinition<TParams, TQueryFnData>, ...args: BrazierQueryEndpointArguments<TParams, TQueryFnData, TError, TData>): UseQueryResult<TData, TError>

export function useBrazierQuery<TQueryFnData, TError, TData = TQueryFnData, TQueryKey extends QueryKey = QueryKey>(options: UseBrazierQueryOptions<TQueryFnData, TError, TData, TQueryKey>): UseQueryResult<TData, TError>;

export function useBrazierQuery(source: unknown,rawEndpointOptions?: unknown): UseQueryResult<any, any> {
    const client = useBrazierClient();

    let queryKey: QueryKey;
    let request: (signal?: AbortSignal) => Promise<BrazierResponse<unknown>>;
    let queryOptions: Record<string, unknown>;

    if (isBrazierQueryDefinition(source)) {
        const endpointOptions = rawEndpointOptions as BrazierQueryEndpointOptions<unknown, unknown, any, unknown> | undefined;

        const params = endpointOptions?.params;

        queryKey = typeof source.queryKey === "function" ? source.queryKey(params) : source.queryKey;

        request = (signal) => source.request(client, params, signal);

        const { params: _params, ...rest } = endpointOptions ?? {};
        queryOptions = rest;
        
    } else {
        const querySource = source as UseBrazierQueryOptions<unknown, Error, unknown, QueryKey>;

        queryKey = querySource.queryKey;
        request = (signal) => querySource.queryFn(client, signal);

        const { queryKey: _queryKey, queryFn: _queryFn, ...rest } = querySource;
        queryOptions = rest;
    }

    return useQuery({
        ...queryOptions,
        queryKey,
        queryFn: async ({ signal }: QueryFunctionContext) => {
            const response = await request(signal);
            return response.data;
        }
    } as UseQueryOptions<unknown, Error, unknown, QueryKey>);
}

/** Identifies endpoint definitions without treating ordinary options as endpoints.
 * @returns Boolean value whether given `value` matches query definition's type.
 */
function isBrazierQueryDefinition(value: unknown): value is BrazierQueryDefinition<unknown, unknown> {
    return typeof value === "object" && value !== null && "kind" in value && value.kind === "brazier-query";
}
