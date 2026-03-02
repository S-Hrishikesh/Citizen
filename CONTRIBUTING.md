# Contributing to CitiZen

Thank you for your interest in contributing to the CitiZen Issue Processing System! This document provides guidelines and instructions for contributing.

## Code of Conduct

Be respectful and professional in all interactions. We welcome contributors from all backgrounds.

## Getting Started

1. Fork the repository
2. Clone your fork: `git clone https://github.com/your-username/CitiZen.git`
3. Create a feature branch: `git checkout -b feature/your-feature-name`
4. Set up your development environment (see README.md)

## Development Workflow

### Before Making Changes

1. Ensure your main branch is updated: `git pull origin main`
2. Create a feature branch from main
3. Set up pre-commit hooks (optional)

### Making Changes

1. Write clean, readable code following the project's style guide
2. Add comments for complex logic
3. Keep functions small and focused
4. Follow the existing code structure

### Code Style

- Use 2 spaces for indentation
- Use single quotes for strings
- Add semicolons at end of statements
- Use meaningful variable names
- Max line length: 80 characters

Run linting and formatting:
```bash
npm run lint
npm run prettier:fix
```

### Testing

- Write tests for new features
- Ensure all tests pass: `npm test`
- Maintain or improve code coverage
- Test edge cases and error scenarios

### Commit Messages

Use clear, descriptive commit messages:

```
feat: Add issue filtering by location
fix: Resolve issue status update bug
docs: Update API documentation
refactor: Simplify category retrieval logic
test: Add tests for user registration
```

Format: `type: description`

Types:
- `feat`: New feature
- `fix`: Bug fix
- `docs`: Documentation
- `style`: Code style changes
- `refactor`: Code refactoring
- `test`: Tests
- `chore`: Build or dependency changes

## Pull Request Process

1. Update README.md with relevant changes
2. Update API_DOCUMENTATION.md if API changes
3. Ensure all tests pass
4. Create a pull request with:
   - Clear title describing changes
   - Description of what was changed and why
   - Link to related issues (if any)
   - Screenshots for UI changes (if applicable)

### PR Checklist

- [ ] Code follows style guidelines
- [ ] Tests have been added/updated
- [ ] Documentation has been updated
- [ ] No breaking changes (or documented clearly)
- [ ] All tests pass
- [ ] Commits are squashed (if multiple related commits)

## Reporting Bugs

Use GitHub Issues to report bugs. Include:

1. **Title**: Clear, concise description
2. **Description**: What happened and what should happen
3. **Steps to Reproduce**: How to recreate the issue
4. **Environment**: OS, Node version, MongoDB version
5. **Screenshots**: If applicable
6. **Error messages**: Full stack trace

## Feature Requests

Suggest enhancements via GitHub Issues with:

1. **Clear title** describing the feature
2. **Detailed description** of the functionality
3. **Use cases** explaining the value
4. **Possible implementation** (optional)

## Review Process

- At least one maintainer review is required
- Address all feedback and comments
- Re-request review after making changes

## Merging

Once approved:
1. Rebase on main: `git rebase origin/main`
2. Maintainer will merge the PR

## Project Structure Standards

New files/features should follow this structure:

```
src/
├── models/          # Database schemas
├── routes/          # API route handlers
├── middleware/      # Custom middleware (if added)
├── utils/           # Helper functions (if needed)
└── server.js        # Main server file
```

## Documentation Standards

- Comment complex algorithms
- Document function parameters and returns
- Keep README.md updated
- Update API_DOCUMENTATION.md for endpoint changes
- Add JSDoc comments for public functions

## Database Changes

When modifying database schemas:

1. Update the Model file
2. Create a migration script in `/scripts`
3. Document the changes
4. Test with existing data

## Environment Variables

- Add new env variables to `.env.example`
- Document in README.md
- Use sensible defaults where possible
- Never commit actual `.env` files

## Performance Considerations

- Use database indexes for frequently queried fields
- Implement pagination for large datasets
- Cache frequently accessed data
- Minimize database queries

## Security

- Never log sensitive data
- Validate all user inputs
- Use parameterized queries
- Keep dependencies updated
- Follow OWASP guidelines

## Questions?

- Check existing issues and discussions
- Review API documentation
- Ask in PR comments
- Create a discussion thread

## Recognition

Contributors will be:
- Listed in CONTRIBUTORS.md
- Mentioned in release notes
- Given credit for their work

## License

By contributing, you agree that your contributions will be licensed under the project's MIT License.

---

**Thank you for helping improve CitiZen!** 🎉
