import { useMutation, useQueryClient, type QueryKey, type UseMutationOptions, type UseMutationResult } from "@tanstack/react-query";
import type { BrazierResponse } from "@brazier/client";

import type { BrazierMutationDefinition } from "../endpoints/mutation.js";
import type { BrazierInvalidation } from "../types/mutation.types.js";
import type { UseBrazierMutationOptions } from "../types/mutation.types.js";
import { useBrazierClient } from "./useBrazierClient.js";

/**
 * Additional TanStack Mutation options accepted when using a reusable
 * {@link BrazierMutationDefinition}.
 *
 * The endpoint's request function is managed by Brazier.
 * Its default invalidation strategy can be overridden using
 * `invalidateQueries`.
 *
 * @typeParam TData - Mutation response-body type.
 * @typeParam TVariables - Variables required by the mutation.
 * @typeParam TError - Error type. Defaults to `Error`.
 * @typeParam TOnMutateResult - Data returned by the `onMutate` callback.
 */
export type BrazierMutationEndpointOptions<TData, TVariables = void, TError = Error, TOnMutateResult = unknown> =
Omit<UseMutationOptions<TData, TError, TVariables, TOnMutateResult>, "mutationFn"> & {
    /**
     * Overrides the endpoint's default cache invalidation strategy.
     *
     * Set to an empty array to disable automatic invalidation.
     */
    invalidateQueries?: BrazierInvalidation<TVariables, TData>;
}

/**
 * Executes a reusable mutation endpoint.
 *
 * Obtains the configured client from {@link BrazierProvider} and executes
 * the endpoint's request function when the mutation is triggered.
 *
 * The response is automatically unwrapped to expose `BrazierResponse.data`.
 * Configured query keys are invalidated after a successful mutation.
 *
 * @typeParam TVariables - Variables accepted by the mutation.
 * @typeParam TData - Mutation response-body type.
 * @typeParam TError - Error type.
 * @typeParam TOnMutateResult - Data returned by the `onMutate` callback.
 *
 * @param source - Reusable mutation definition created using {@link defineMutation}.
 * @param endpointOptions - Optional mutation lifecycle and cache invalidation options.
 *
 * @returns TanStack Mutation result containing the mutation state and methods.
 *
 * @throws {Error} If called outside a {@link BrazierProvider}.
 *
 * @example
 * const mutation = useBrazierMutation(createUser);
 *
 * mutation.mutate({ name: "Ada" });
 */
export function useBrazierMutation<TVariables, TData, TError, TOnMutateResult = unknown>(source: BrazierMutationDefinition<TVariables, TData>, endpointOptions?: BrazierMutationEndpointOptions<TData, TVariables, TError, TOnMutateResult>): UseMutationResult<TData, TError, TVariables, TOnMutateResult>

/**
 * Executes a mutation using an inline request function.
 *
 * The configured client is supplied automatically through
 * {@link BrazierProvider}.
 *
 * Supports TanStack Mutation lifecycle callbacks and optional query
 * invalidation through `invalidateQueries`.
 *
 * @typeParam TVariables - Variables accepted by the mutation.
 * @typeParam TData - Mutation response-body type.
 * @typeParam TError - Error type. Defaults to `Error`.
 * @typeParam TOnMutateResult - Data returned by the `onMutate` callback.
 *
 * @param options - Mutation configuration, including the request function.
 *
 * @returns TanStack Mutation result containing the mutation state and methods.
 *
 * @throws {Error} If called outside a {@link BrazierProvider}.
 *
 * @example
 * const mutation = useBrazierMutation({
 *     mutationFn: (client, variables) =>
 *         client.post<User>("/users", variables),
 *     invalidateQueries: [["users"]]
 * });
 */
export function useBrazierMutation<TVariables, TData, TError = Error, TOnMutateResult = unknown>(options: UseBrazierMutationOptions<TData, TVariables, TError, TOnMutateResult>): UseMutationResult<TData, TError, TVariables, TOnMutateResult>;

export function useBrazierMutation(source: unknown, endpointOptions?: unknown): UseMutationResult<any, any, any, any> {
    const client = useBrazierClient();
    const queryClient = useQueryClient();

    let request: (variables: unknown) => Promise<BrazierResponse<unknown>>;
    let mutationOptions: Record<string, unknown>;
    let invalidation: BrazierInvalidation<unknown, unknown> | undefined;

    if(isBrazierMutationDefinition(source)) {
        const castEndpointOptions = endpointOptions as BrazierMutationEndpointOptions<unknown, unknown, Error, unknown> | undefined

        request = (variables) => source.request(client, variables);
        invalidation = castEndpointOptions?.invalidateQueries ?? source.invalidateQueries;

        const { invalidateQueries: _invalidateQueries, ...rest } = castEndpointOptions ?? {};

        mutationOptions = rest;
    } else {
        const mutationSource = source as UseBrazierMutationOptions<unknown, unknown, Error, unknown>;
        
        request = (variables) => mutationSource.mutationFn(client, variables);
        
        invalidation = mutationSource.invalidateQueries;
        
        const { mutationFn: _mutationFn, invalidateQueries: _invalidateQueries, ...rest } = mutationSource;
        mutationOptions = rest;
    }

    const onSuccess = mutationOptions.onSuccess as UseMutationOptions<unknown, Error, unknown, unknown>["onSuccess"] | undefined;
    delete mutationOptions.onSuccess;

    return useMutation({
        ...mutationOptions,
        mutationFn: async (variables: unknown) => {
            const response = await request(variables);
            return response.data;
        },
        onSuccess: async (data, variables, onMutateResult, context) => {
            const queryKeys = typeof invalidation === "function" ? invalidation(variables, data) : (invalidation ?? []);

            await Promise.all(queryKeys.map((queryKey: QueryKey) => queryClient.invalidateQueries({ queryKey })));

            await onSuccess?.(data, variables, onMutateResult, context);
        }
    } as UseMutationOptions<unknown, Error, unknown, unknown>);
}

/** 
 * Identifies endpoint definitions without treating ordinary options as endpoints.
 * @returns Boolean value whether given `value` matches mutation definition's type.
 */
function isBrazierMutationDefinition(value: unknown): value is BrazierMutationDefinition<unknown, unknown> {
    return typeof value === "object" && value !== null && "kind" in value && value.kind === "brazier-mutation";
}
