# Manual Playwright Test Workflow

This GitHub Actions workflow is designed to run Playwright tests across **4 shards in parallel**, improving test suite performance and enabling parallel execution on a `self-hosted` runner using the official Playwright container.

## Workflow Overview

### Trigger
The workflow is manually triggered via the `workflow_dispatch` event.

```yaml
on:
  workflow_dispatch: # Manual trigger only
```

### Jobs

#### `run-playwright-tests`

This job uses a matrix strategy to split Playwright test execution into 4 shards:

```yaml
matrix:
  shard: [1/4, 2/4, 3/4, 4/4]
```

Each matrix job:
- Uses the official `mcr.microsoft.com/playwright:v1.49.0-jammy` container.
- Installs dependencies.
- Runs a portion of the test suite with `npx playwright test --shard=...`.
- Uploads a report specific to the shard.

#### `merge-reports`

This job depends on all shards completing (`needs: run-playwright-tests`). It downloads all test artifacts, merges them using `npx playwright merge-reports`, and uploads a final HTML report.

---

## How to Modify the Matrix

The matrix is currently defined as:

```yaml
matrix:
  shard: [1/4, 2/4, 3/4, 4/4]
```

To **change the number of shards**, update the matrix array with the desired split. For example:

**To run in 2 shards:**
```yaml
matrix:
  shard: [1/2, 2/2]
```

**To run in 6 shards:**
```yaml
matrix:
  shard: [1/6, 2/6, 3/6, 4/6, 5/6, 6/6]
```


> Make sure your self-hosted runner pool can support the number of shards in parallel.

---
## Notes

- Each shard runs in isolation on its own GitHub runner.
- Setting `continue-on-error: true` ensures test failures don't block other shards or the merge step.
- Ideal for large test suites that benefit from parallel execution.
---
