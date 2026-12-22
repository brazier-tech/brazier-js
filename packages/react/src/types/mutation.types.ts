import type { QueryKey, UseMutationOptions, UseBaseMutationResult, UseMutationResult } from "@tanstack/react-query";
import type { BrazierClient, BrazierResponse } from "@brazier/client";

/**
 * Query keys to invalidate after a successful mutation.
 */
export type BrazierInvalidation<TVariables, TData> = readonly QueryKey[] | ((variables: TVariables, data: TData) => readonly QueryKey[]);


/**
 * Mutation function that receives the configured Brazier `client`.
 */
export type BrazierMutationFunction<TData, TVariables> = (client: BrazierClient, variables: TVariables) => Promise<BrazierResponse<TData>>;

export type UseBrazierMutationOptions<TData = unknown, TVariables = void, TError = Error, TOnMutateResult = unknown> = 
Omit<UseMutationOptions<TData, TError, TVariables, TOnMutateResult>, "mutationFn"> &
{
    /**
     * Given mutation function.
     * @remarks The response body is exposed as mutation data.
     */
    mutationFn: BrazierMutationFunction<TData, TVariables>;
    /**
     * Query keys to invalidate after a successful mutation.
     */
    invalidateQueries?: BrazierInvalidation<TVariables, TData>;
};

/**
 * `UseBrazierMutation` results
 */
export type UseBrazierMutationResult<TData = unknown, TVariables = void, TError = Error, TOnMutateResult = unknown> = UseMutationResult<TData, TError, TVariables, TOnMutateResult>