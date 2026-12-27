# Tests

Run all tests with `npm test`.

## lib/engine.test.ts (cost engine)

- computes current cost from list prices
- prices cache reads and writes
- applies batch discount to the waiting share only
- does not double-count levers
- keeps the required quality tier
- never recommends a dearer model
- uses the long prompt price
- rejects an unknown model

## lib/intake.test.ts (LLM output validation)

- accepts a valid line
- rejects an unknown model
- rejects text that is not JSON

## lib/share.test.ts (share link)

- round-trips workload lines and drops extra fields
- rejects invalid data
