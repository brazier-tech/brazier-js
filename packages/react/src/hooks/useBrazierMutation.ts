import { useMutation, useQueryClient, type QueryKey, type UseMutationOptions, type UseMutationResult } from "@tanstack/react-query";
import type { BrazierResponse } from "@brazier/client";

import type { BrazierMutationDefinition } from "../endpoints/mutation.js";
import type { BrazierInvalidation } from "../types/mutation.types.js";
import type { UseBrazierMutationOptions } from "../types/mutation.types.js";
import { useBrazierClient } from "./useBrazierClient.js";

/**
 * Mutation options accepted when using a resusable endpoint definition.
 */
export type BrazierMutationEndpointOptions<TData, TVariables = void, TError = Error, TOnMutateResult = unknown> =
Omit<UseMutationOptions<TData, TError, TVariables, TOnMutateResult>, "mutationFn"> & {
    /**
     * Override the endpoint's default invalidation behaviour for this hook.
     */
    invalidateQueries?: BrazierInvalidation<TVariables, TData>;
}

/**
 * Executes a mutation using the client from context and unwraps response data.
 * @remarks Optionsal query invalidation runs after a successful mutation.
 */
export function useBrazierMutation<TVariables, TData, TError, TOnMutateResult = unknown>(source: BrazierMutationDefinition<TVariables, TData>, endpointOptions?: BrazierMutationEndpointOptions<TData, TVariables, TError, TOnMutateResult>): UseMutationResult<TData, TError, TVariables, TOnMutateResult>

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
