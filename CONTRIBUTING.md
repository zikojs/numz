# Contributing to Numz

Thank you for your interest in contributing to **Numz**!

Numz is an ecosystem of JavaScript libraries for numerical computing, mathematical operations, and data manipulation. Contributions of all kinds are welcome, including bug fixes, new features, documentation improvements, tests, and performance optimizations.

## Getting Started

### Prerequisites

- [Node.js](https://nodejs.org/)
- [pnpm](https://pnpm.io/)

### Clone the Repository

```bash
git clone https://github.com/zikojs/numz.git
cd numz
```

Install dependencies:

```bash
pnpm install
```

## Development

Before making changes, explore the project structure and the package you intend to work on.

Run the available development scripts using:

```bash
pnpm run
```

Use the scripts defined in the relevant package or at the repository root to build, test, and validate your changes.

## Types of Contributions

### Bug Reports

If you encounter a bug, open an issue and include:

- A clear description of the problem.
- Steps to reproduce it.
- Expected behavior.
- Actual behavior.
- A minimal code example, when possible.
- Relevant environment information.

### Feature Requests

Before implementing a major feature, open an issue to discuss its purpose and proposed API.

A good feature proposal should explain:

- The problem it solves.
- Why it belongs in Numz.
- How the proposed API could work.
- Any relevant use cases or examples.

### Code Contributions

When submitting code:

- Follow the existing project structure and coding conventions.
- Keep implementations focused and maintainable.
- Prefer simple, reusable solutions.
- Avoid unnecessary dependencies.
- Preserve existing behavior unless a change is intentional.
- Consider performance, numerical accuracy, and edge cases.
- Add or update tests for your changes.

### Mathematical and Numerical Contributions

Numz focuses on numerical computing, so mathematical correctness is particularly important.

When implementing mathematical operations:

- Clearly define the expected behavior.
- Handle edge cases such as zero, negative values, infinities, and `NaN` where relevant.
- Consider floating-point precision and numerical stability.
- Include representative examples and tests.
- Reference mathematical definitions or algorithms when useful.

For operations involving nested data structures, consider compatibility with Numz's existing functional utilities and Extended Array Programming approach.

## Testing

Run the relevant test suite before submitting your changes.

```bash
pnpm test
```

If the repository provides package-specific test commands, use those as well.

When adding a feature, include tests covering:

- Typical usage.
- Boundary conditions.
- Invalid inputs, where applicable.
- Expected return values.
- Regression cases for previously reported bugs.

Make sure your changes do not break existing functionality.

## Documentation

Documentation is an important part of Numz.

When contributing a new feature or changing an existing API:

- Update the relevant documentation.
- Include practical JavaScript examples.
- Document parameters and return values.
- Explain important limitations or edge cases.
- Keep examples consistent with the actual implementation.

Avoid documenting behavior that is not implemented or tested.

## Pull Requests

Before opening a pull request:

1. Make sure your changes are focused on a specific issue or feature.
2. Run the relevant tests.
3. Review your changes for unnecessary modifications.
4. Update documentation when needed.
5. Ensure that the code follows the existing conventions.

When creating a pull request, provide:

- A descriptive title.
- A summary of the changes.
- The motivation behind the changes.
- Relevant issue references.
- Testing information.

Keep pull requests focused and reasonably sized whenever possible.

## Commit Messages

Write clear and descriptive commit messages.

Examples:

```text
feat: add complex number operations
fix: handle empty arrays in mapfun
docs: improve numerical utilities guide
test: add edge cases for matrix operations
refactor: simplify array transformations
```

## Questions and Discussions

If you are unsure about an implementation or proposed API, open an issue before investing time in a large change.

For bugs, feature proposals, and general discussions, use the project's GitHub repository.

## Code of Conduct

Be respectful, constructive, and welcoming.

Contributions should encourage collaboration and help make Numz a better ecosystem for everyone.

---

Thank you for helping improve Numz!
