// @vitest-environment jsdom

import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { renderHook, waitFor } from "@testing-library/react";
import type { ReactNode } from "react";
import { describe, expect, it, vi } from "vitest";

import { BrazierClient } from "@brazier/client";
import {
    BrazierProvider,
    defineMutation,
    defineQuery,
    useBrazierClient,
    useBrazierMutation,
    useBrazierQuery,
} from "../packages/react/src/index.js";

function makeClient(fetchMock: typeof fetch) {
    return new BrazierClient({
        baseUrl: "https://example.test/api/",
        fetch: fetchMock,
    });
}

function makeWrapper(client: BrazierClient, queryClient = new QueryClient()) {
    return function Wrapper({ children }: { children: ReactNode }) {
        return (
            <QueryClientProvider client={queryClient}>
                <BrazierProvider client={client}>{children}</BrazierProvider>
            </QueryClientProvider>
        );
    };
}

describe("@brazier/react", () => {
    it("provides the configured client", () => {
        const fetchMock = vi.fn<typeof fetch>();
        const client = makeClient(fetchMock);
        const { result } = renderHook(() => useBrazierClient(), {
            wrapper: makeWrapper(client),
        });

        expect(result.current).toBe(client);
    });

    it("throws when a hook is used without BrazierProvider", () => {
        const fetchMock = vi.fn<typeof fetch>();
        const client = makeClient(fetchMock);

        expect(() =>
            renderHook(() => useBrazierClient())
        ).toThrow("useBrazierClient must be used within a BrazierProvider.");
        expect(client).toBeDefined();
    });

    it("loads query data and unwraps BrazierResponse.data", async () => {
        const fetchMock = vi.fn<typeof fetch>().mockResolvedValue(
            new Response(JSON.stringify([{ id: 1, name: "Ada" }]), {
                status: 200,
                headers: { "Content-Type": "application/json" },
            })
        );
        const client = makeClient(fetchMock);

        const { result } = renderHook(
            () =>
                useBrazierQuery({
                    queryKey: ["users"],
                    queryFn: (brazier, signal) =>
                        brazier.get<Array<{ id: number; name: string }>>(
                            "/users",
                            { signal }
                        ),
                }),
            { wrapper: makeWrapper(client) }
        );

        await waitFor(() => expect(result.current.isSuccess).toBe(true));
        expect(result.current.data).toEqual([{ id: 1, name: "Ada" }]);
        expect(fetchMock).toHaveBeenCalledOnce();
    });

    it("uses a typed endpoint's parameterised query key and request", async () => {
        const fetchMock = vi.fn<typeof fetch>().mockResolvedValue(
            new Response(JSON.stringify({ id: 42, name: "Ada" }), {
                status: 200,
                headers: { "Content-Type": "application/json" },
            })
        );
        const client = makeClient(fetchMock);
        const endpoint = defineQuery<{ id: number }, { id: number; name: string }>({
            queryKey: ({ id }) => ["users", id],
            request: (brazier, { id }, signal) =>
                brazier.get<{ id: number; name: string }>(`/users/${id}`, { signal }),
        });

        const { result } = renderHook(
            () => useBrazierQuery(endpoint, { params: { id: 42 } }),
            { wrapper: makeWrapper(client) }
        );

        await waitFor(() => expect(result.current.isSuccess).toBe(true));
        expect(result.current.data).toEqual({ id: 42, name: "Ada" });
        expect(String(fetchMock.mock.calls[0]?.[0])).toBe(
            "https://example.test/api/users/42"
        );
    });

    it("executes mutations and invalidates only configured query keys", async () => {
        const fetchMock = vi.fn<typeof fetch>()
            .mockResolvedValueOnce(
                new Response(JSON.stringify({ id: 7, name: "Grace" }), {
                    status: 201,
                    headers: { "Content-Type": "application/json" },
                })
            );
        const client = makeClient(fetchMock);
        const queryClient = new QueryClient();
        const invalidateQueries = vi.spyOn(queryClient, "invalidateQueries");
        const endpoint = defineMutation<{ name: string }, { id: number; name: string }>({
            request: (brazier, variables) => brazier.post<{ id: number; name: string }>("/users", variables),
            invalidateQueries: [["users"]],
        });

        const { result } = renderHook(
            () => useBrazierMutation(endpoint),
            { wrapper: makeWrapper(client, queryClient) }
        );

        const data = await result.current.mutateAsync({ name: "Grace" });

        expect(data).toEqual({ id: 7, name: "Grace" });

        await waitFor(() => {
            expect(result.current.data).toEqual({ id: 7, name: "Grace" });
        });
        expect(invalidateQueries).toHaveBeenCalledWith({ queryKey: ["users"] });
        expect(invalidateQueries).toHaveBeenCalledOnce();
    });
});
