# PyTorch DNA (pytorch/pytorch)

> Not affiliated with or endorsed by the project. Distilled from its public files; check the sources below before relying on a rule.

## Style
- Lint with lintrunner (config in .lintrunner.toml).
- Python and C++ side by side; C++ kernels live under aten/.

## Naming
- PEP 8 in Python. Operators are declared in native_functions.yaml with snake_case names.

## Errors
- C++ validates user input with TORCH_CHECK(cond, "message"); internal invariants use TORCH_INTERNAL_ASSERT.

## Tests
- Tests import TestCase and run_tests from torch.testing._internal.common_utils.
- self.assertEqual compares tensors with dtype-aware tolerances. New ops get OpInfo entries.

## Commits & PRs
- PR titles start with the area in brackets, e.g. "[inductor] ...". Stack dependent PRs with ghstack.

## Never
- Never use a plain assert to validate user input in C++; use TORCH_CHECK.
- Never compare tensors with == in tests; use assertEqual.

## Sources
- `CONTRIBUTING.md`
- `.lintrunner.toml`
- `torch/testing/_internal/common_utils.py`
- `aten/src/ATen/native/native_functions.yaml`
