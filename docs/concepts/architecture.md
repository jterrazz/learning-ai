# Architecture

The service starts at `src/index.ts`. The container in `src/di/` binds the application ports to the HTTP server, the intelligence provider and the in-memory repositories. The domain owns the account and transaction types.
