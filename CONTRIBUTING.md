# Contributing to Buffet

Thank you for your interest in contributing to Buffet! This document provides guidelines and instructions for contributing.

## Code of Conduct

By participating in this project, you agree to abide by our Code of Conduct. Please be respectful and constructive in all interactions.

## How to Contribute

### Reporting Bugs

1. Check if the bug has already been reported in [Issues](https://github.com/kadharmfn/buffet/issues)
2. If not, create a new issue with:
   - Clear title and description
   - Steps to reproduce
   - Expected vs actual behavior
   - Environment details (OS, Node version, etc.)
   - Screenshots if applicable

### Suggesting Features

1. Check existing feature requests
2. Create a new issue with the `enhancement` label
3. Describe the feature and its use case
4. Explain why it would be valuable

### Claiming an issue

**Comment on the issue first, and wait until it's assigned to you before opening a pull request.** That way two people don't build the same thing, and newcomers get a fair chance at the issues labelled `good first issue`.

- Take one `good first issue` at a time. Once your pull request for it is merged, you're welcome to claim another.
- If you're assigned and plans change, just say so on the issue so someone else can pick it up.
- If there's no activity on an assigned issue for two weeks, it may be reassigned.
- Pull requests for issues that aren't assigned to you may be closed, even if the change is good.
- Typo and small docs fixes don't need an issue; open a pull request directly.

### Pull Requests

1. Comment on the issue and wait until it's assigned to you (see above)
2. Fork the repository and create a feature branch from `main`
3. Make your changes, and update the docs if behaviour changes
4. Check that `npm run build`, `npm run typecheck` and `npm test` pass
5. Open a pull request that links the issue (for example `Closes #12`)

### Development Setup

```bash
# Clone your fork
git clone https://github.com/kadharmfn/buffet.git
cd buffet

# Install dependencies
npm install

# Start development
npm run dev

# Run tests
npm test
```

### Coding Standards

- Use TypeScript for all new code
- Follow the existing code style
- Write meaningful commit messages
- Add tests for new features
- Update documentation as needed

### Commit Message Format

```
type(scope): subject

body

footer
```

Types: `feat`, `fix`, `docs`, `style`, `refactor`, `test`, `chore`

Example:
```
feat(core): add support for dynamic remote loading

Implemented dynamic import mechanism for loading remote apps
at runtime with fallback support.

Closes #123
```

## Questions?

Open an [issue](https://github.com/kadharmfn/buffet/issues) with your question, or comment on the issue you're working on. No question is too small.

Thank you for contributing! 🎉
