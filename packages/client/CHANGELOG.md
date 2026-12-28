# @brazier/client

## 1.0.0

### Major Changes

- [`04d81cb`](https://github.com/brazier-tech/brazier-js/commit/04d81cbb2591fe0d11d2fc6804385a0ebd2685db) Thanks [@just1po1nt0](https://github.com/just1po1nt0)! - This first stable release introduces a lightweight, extensible HTTP client built on the native Fetch API, providing a consistent interface for communicating with HTTP and HTTPS APIs, including applications built with the [Brazier server application](https://github.com/brazier-tech/brazier).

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

- **Framework independence:** The client has no dependency on React and can be used in any compatible JavaScript or TypeScript environment with Fetch support.
- **Distribution:** Published as an ES module, including compiled JavaScript and TypeScript declaration files.

For installation instructions, usage examples and API documentation, see the [package README](https://github.com/brazier-tech/brazier-js/tree/main/packages/client).
