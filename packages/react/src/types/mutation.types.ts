import type { QueryKey, UseMutationOptions, UseBaseMutationResult, UseMutationResult } from "@tanstack/react-query";
import type { BrazierClient, BrazierResponse } from "@brazier/client";

/**
 * Query keys to invalidate after a successful mutation.
 */
export type BrazierInvalidation<TVariables, TData> = readonly QueryKey[] | ((variables: TVariables, data: TData) => readonly QueryKey[]);


/**
 * Request function used by an inline {@link useBrazierMutation} configuration.
 *
 * @typeParam TData - Expected response-body type.
 * @typeParam TVariables - Variables supplied to the mutation.
 *
 * @param client - Configured Brazier HTTP client.
 * @param variables - Variables supplied when executing the mutation.
 * @returns Normalised HTTP response containing the mutation result.
 */
export type BrazierMutationFunction<TData, TVariables> = (client: BrazierClient, variables: TVariables) => Promise<BrazierResponse<TData>>;

/**
 * Options for executing a mutation using an inline request function.
 *
 * Extends TanStack Query's `UseMutationOptions`, with `mutationFn` adapted
 * to receive the configured {@link BrazierClient}.
 *
 * The returned mutation data exposes the response body's `data` property.
 *
 * @typeParam TData - Mutation response-body type.
 * @typeParam TVariables - Variables required to execute the mutation.
 * @typeParam TError - Error type.
 * @typeParam TOnMutateResult - Data returned by the `onMutate` callback.
 */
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
 * Result returned by {@link useBrazierMutation}.
 *
 * Exposes TanStack Query's mutation state and methods, including `mutate`
 * and `mutateAsync`.
 *
 * @typeParam TData - Mutation response-body type.
 * @typeParam TVariables - Variables accepted by the mutation.
 * @typeParam TError - Error type.
 * @typeParam TOnMutateResult - Data returned by the `onMutate` callback.
 */
export type UseBrazierMutationResult<TData = unknown, TVariables = void, TError = Error, TOnMutateResult = unknown> = UseMutationResult<TData, TError, TVariables, TOnMutateResult>