# Contributing to Readwise Reader CLI

Thank you for your interest in contributing! This document provides guidelines and instructions for contributing.

## Development Setup

1. Fork and clone the repository:

```bash
git clone https://github.com/YOUR_USERNAME/readwise-reader-cli.git
cd readwise-reader-cli
```

2. Install dependencies:

```bash
npm install
```

3. Create a `.env` file with your Readwise token (for integration testing):

```bash
cp .env.example .env
# Edit .env and add your token
```

4. Run tests to verify setup:

```bash
npm test
```

## Development Workflow

### Running in Development Mode

```bash
npm run dev -- <command>

# Examples:
npm run dev -- list
npm run dev -- auth
```

### Running Tests

```bash
# Run tests in watch mode
npm test

# Run tests once
npm run test:run

# Run tests with coverage
npm run test:coverage
```

### Building

```bash
npm run build
```

## Pull Request Process

1. **Create a branch** for your feature or fix:

```bash
git checkout -b feature/your-feature-name
```

2. **Make your changes** and ensure:
   - All tests pass (`npm run test:run`)
   - Code builds successfully (`npm run build`)
   - New features have tests

3. **Commit your changes** with a clear message:

```bash
git commit -m "feat: add new feature description"
```

We follow [Conventional Commits](https://www.conventionalcommits.org/):
- `feat:` - New features
- `fix:` - Bug fixes
- `docs:` - Documentation changes
- `test:` - Test additions or fixes
- `refactor:` - Code refactoring

4. **Push and create a Pull Request**:

```bash
git push origin feature/your-feature-name
```

## Code Style

- Use TypeScript for all source code
- Follow existing code patterns and conventions
- Keep functions focused and well-documented
- Write tests for new functionality

## Reporting Issues

When reporting issues, please include:

- Node.js version (`node --version`)
- npm version (`npm --version`)
- Operating system
- Steps to reproduce
- Expected vs actual behavior
- Error messages (if any)

## Questions?

Feel free to open an issue for questions or discussions.
