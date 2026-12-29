# @brazier/react

## 1.0.2

### Patch Changes

- [`86eccc1`](https://github.com/brazier-tech/brazier-js/commit/86eccc13ba63de6a945cfa74267337fbd70d7bd4) Thanks [@just1po1nt0](https://github.com/just1po1nt0)! - In this patch, a default type argument for error in useBrazierQuery was added

## 1.0.1

### Patch Changes

- [`e6a49f2`](https://github.com/brazier-tech/brazier-js/commit/e6a49f2ce294d9b8bc28e51952a4cfb26fcaea24) Thanks [@just1po1nt0](https://github.com/just1po1nt0)! - This patch includes quality of life changes for consumers of `@brazier/react`:
  
  - The changelog is now separate from that of `@brazier/client`.
  - Added an export of `BrazierClient` from `@brazier/client` to make the package usable without the need to separately install the client package.
  - Added JSDoc to `useBrazierQuery` and `defineQuery`.

## 1.0.0

### Major Changes

- [`04d81cb`](https://github.com/brazier-tech/brazier-js/commit/04d81cbb2591fe0d11d2fc6804385a0ebd2685db) Thanks [@just1po1nt0](https://github.com/just1po1nt0)! - This first stable release introduces React bindings for [`@brazier/client`](https://github.com/brazier-tech/brazier-js/tree/main/packages/client), integrating the configured HTTP client with [TanStack Query](https://tanstack.com/query/latest) to simplify asynchronous data retrieval and modification.

  - **BrazierProvider:** Make a configured `BrazierClient` instance accessible throughout a React component tree using React Context.
  - **useBrazierClient:** Access the configured HTTP client directly from descendant components.
  - **useBrazierQuery:** Execute queries using the configured client, with automatic response-data extraction and support for TanStack Query's query options.
  - **useBrazierMutation:** Execute mutations using the configured client, exposing the response data and standard TanStack Query mutation state.
  - **Reusable endpoint definitions:** Introduce `defineQuery()` and `defineMutation()` to separate API definitions from component implementation.
  - **Parameterised query keys:** Derive query cache keys from endpoint parameters, allowing different endpoint requests to be cached independently.
  - **Cache invalidation:** Configure query keys to invalidate after successful mutations, either statically or through a callback receiving mutation variables and response data.
  - **Request cancellation:** Forward TanStack Query's cancellation signals to the underlying HTTP client.
  - **Lifecycle callbacks:** Retain access to TanStack Query's mutation lifecycle callbacks and configuration.
  - **TypeScript inference:** Preserve request variables, response data and query/mutation result types across the public API.

- **Dependencies:** Requires React, TanStack Query and `@brazier/client`.
- **Distribution:** Published as an ES module, including compiled JavaScript and TypeScript declaration files.

For installation instructions, usage examples and API documentation, see the [package README](https://github.com/brazier-tech/brazier-js/tree/main/packages/react).

### Patch Changes

- Updated dependencies:
  - `@brazier/client@1.0.0`
  