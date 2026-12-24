# @brazier/react

## 1.0.0

### Major Changes

- [`04d81cb`](https://github.com/brazier-tech/brazier-js/commit/04d81cbb2591fe0d11d2fc6804385a0ebd2685db) Thanks [@just1po1nt0](https://github.com/just1po1nt0)! - This first stable release of `@brazier/client` and `@brazier/react` introduces a TypeScript-first frontend ecosystem designed to simplify interaction with applications built using the [Brazier server application](https://github.com/brazier-tech/brazier).
  
  The packages provide a unified approach to communicating with Brazier-powered APIs, combining a configurable HTTP client with React integration and asynchronous server-state management.
  
  The ecosystem is designed around modularity and type safety. Each package has a clearly defined responsibility, allowing developers to use the HTTP client independently or combine it with the React bindings for a more integrated development experience.
  
  
  A lightweight, extensible HTTP client built on the native Fetch API, providing a consistent interface for communicating with HTTP and HTTPS APIs.
  
  
  - **HTTP methods:** Dedicated methods for `GET`, `POST`, `PUT`, `PATCH`, `DELETE`, `HEAD` and `OPTIONS` requests, alongside a generic `request()` method.
  - **Centralised configuration:** Configure a base URL, default headers, credentials and a custom Fetch implementation.
  - **URL construction:** Resolve endpoint paths against a configured base URL and conveniently append query parameters.
  - **Request serialisation:** Automatically serialise JSON request bodies and configure their content type.
  - **Response parsing:** Support automatic content-type detection and explicit parsing as JSON, text, Blob, ArrayBuffer or FormData.
  - **Normalised responses:** Return a consistent `BrazierResponse<T>` containing response data, status information, headers, URL and redirect information.
  - **Error handling:** Provide dedicated error classes for HTTP failures, network failures and response parsing failures.
  - **Interceptors:** Introduce request, response and error interceptors, with support for asynchronous processing, registration and removal.
  - **Request cancellation:** Preserve Fetch's native `AbortSignal` support.
  - **TypeScript support:** Provide generic response types and strongly typed configuration and request options.
  
  
  React bindings for `@brazier/client`, integrating the configured HTTP client with TanStack Query to simplify asynchronous data retrieval and modification.
  
  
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
  
  
  - `@brazier/client` remains independent of React and can be used in any compatible JavaScript or TypeScript environment with Fetch support.
  - `@brazier/react` requires React and TanStack Query and builds upon `@brazier/client`.
  - Both packages distribute compiled JavaScript and TypeScript declaration files.
  - Both packages are published as ES modules.
  
  
  The ecosystem builds upon the native Fetch API and [TanStack Query](https://tanstack.com/query/latest), integrating their existing capabilities into a consistent interface for Brazier-powered applications.
  
  For installation instructions, usage examples and API documentation, see the individual package READMEs and the [brazier-js repository](https://github.com/brazier-tech/brazier-js).

### Patch Changes

- Updated dependencies [[`04d81cb`](https://github.com/brazier-tech/brazier-js/commit/04d81cbb2591fe0d11d2fc6804385a0ebd2685db)]:
  - @brazier/client@1.0.0
