# 🤝 Contributing to Nutri Performance

Thank you for your interest in contributing to Nutri Performance! This document provides guidelines and information for contributors.

## 📋 Table of Contents

- [Code of Conduct](#code-of-conduct)
- [Getting Started](#getting-started)
- [Development Setup](#development-setup)
- [Contributing Guidelines](#contributing-guidelines)
- [Pull Request Process](#pull-request-process)
- [Issue Reporting](#issue-reporting)
- [Development Standards](#development-standards)
- [Testing](#testing)
- [Documentation](#documentation)

## 📜 Code of Conduct

This project adheres to a code of conduct that we expect all contributors to follow:

### Our Pledge
- Be respectful and inclusive
- Welcome newcomers and help them learn
- Focus on constructive feedback
- Prioritize the community's well-being

### Unacceptable Behavior
- Harassment or discrimination
- Trolling or insulting comments
- Publishing private information
- Any conduct that would be inappropriate in a professional setting

## 🚀 Getting Started

### Prerequisites
- Node.js 18+
- Python 3.11+
- Git
- Basic knowledge of React and Flask

### Quick Setup
1. Fork the repository
2. Clone your fork: `git clone https://github.com/YOUR_USERNAME/Nutri-Performance.git`
3. Run setup script: `./scripts/setup.sh`
4. Start development: `./scripts/start-dev.sh`

## 🛠️ Development Setup

### Detailed Setup Process

1. **Clone and Setup**
```bash
git clone https://github.com/YOUR_USERNAME/Nutri-Performance.git
cd Nutri-Performance
./scripts/setup.sh
```

2. **Environment Configuration**
```bash
# Backend environment
cd backend
cp .env.example .env
# Edit .env with your OpenAI API key

# Frontend environment
cd frontend
cp .env.local.example .env.local
# Edit if needed
```

3. **Start Development Servers**
```bash
./scripts/start-dev.sh
```

### Development Workflow

1. **Create Feature Branch**
```bash
git checkout -b feature/your-feature-name
```

2. **Make Changes**
- Follow coding standards
- Write tests for new features
- Update documentation

3. **Test Your Changes**
```bash
./scripts/run-tests.sh
```

4. **Commit Changes**
```bash
git add .
git commit -m "feat: add your feature description"
```

5. **Push and Create PR**
```bash
git push origin feature/your-feature-name
```

## 📝 Contributing Guidelines

### Types of Contributions

#### 🐛 Bug Reports
- Use the bug report template
- Include steps to reproduce
- Provide system information
- Add screenshots if applicable

#### ✨ Feature Requests
- Use the feature request template
- Explain the use case
- Describe the proposed solution
- Consider implementation complexity

#### 📚 Documentation
- Fix typos and grammar
- Improve clarity and examples
- Add missing documentation
- Update outdated information

#### 🔧 Code Contributions
- Bug fixes
- New features
- Performance improvements
- Refactoring

### Contribution Areas

#### Frontend (React)
- UI/UX improvements
- New components
- Performance optimization
- Accessibility enhancements

#### Backend (Flask)
- API endpoints
- Database models
- Business logic
- Performance optimization

#### AI/ML
- Nutrition agent improvements
- Algorithm optimization
- New calculation methods
- Data analysis features

#### DevOps
- CI/CD improvements
- Docker configurations
- Deployment scripts
- Monitoring setup

## 🔄 Pull Request Process

### Before Submitting

1. **Check Requirements**
   - [ ] Code follows style guidelines
   - [ ] Tests pass locally
   - [ ] Documentation updated
   - [ ] No merge conflicts

2. **Self Review**
   - [ ] Code is clean and readable
   - [ ] No debugging code left
   - [ ] Comments explain complex logic
   - [ ] Performance considerations addressed

### PR Template

```markdown
## Description
Brief description of changes

## Type of Change
- [ ] Bug fix
- [ ] New feature
- [ ] Breaking change
- [ ] Documentation update

## Testing
- [ ] Unit tests added/updated
- [ ] Integration tests pass
- [ ] Manual testing completed

## Screenshots (if applicable)
Add screenshots for UI changes

## Checklist
- [ ] Code follows style guidelines
- [ ] Self-review completed
- [ ] Documentation updated
- [ ] Tests added/updated
```

### Review Process

1. **Automated Checks**
   - CI/CD pipeline runs
   - Code quality checks
   - Security scans

2. **Manual Review**
   - Code review by maintainers
   - Functionality testing
   - Documentation review

3. **Approval and Merge**
   - At least one approval required
   - All checks must pass
   - Squash and merge preferred

## 🐛 Issue Reporting

### Bug Report Template

```markdown
**Bug Description**
Clear description of the bug

**Steps to Reproduce**
1. Go to '...'
2. Click on '...'
3. See error

**Expected Behavior**
What should happen

**Actual Behavior**
What actually happens

**Environment**
- OS: [e.g., Windows 10]
- Browser: [e.g., Chrome 91]
- Version: [e.g., 1.0.0]

**Additional Context**
Screenshots, logs, etc.
```

### Feature Request Template

```markdown
**Feature Description**
Clear description of the feature

**Problem Statement**
What problem does this solve?

**Proposed Solution**
How should this work?

**Alternatives Considered**
Other solutions you've considered

**Additional Context**
Mockups, examples, etc.
```

## 💻 Development Standards

### Code Style

#### Frontend (React/JavaScript)
```javascript
// Use functional components with hooks
const MyComponent = ({ prop1, prop2 }) => {
  const [state, setState] = useState(initialValue);
  
  // Use descriptive names
  const handleButtonClick = () => {
    // Implementation
  };
  
  return (
    <div className="component-container">
      {/* JSX content */}
    </div>
  );
};

// Export at bottom
export default MyComponent;
```

#### Backend (Python/Flask)
```python
# Follow PEP 8 style guide
from typing import Dict, List, Optional

class NutritionService:
    """Service for nutrition-related operations."""
    
    def calculate_macros(self, weight: float, goal: str) -> Dict[str, float]:
        """Calculate macronutrient requirements.
        
        Args:
            weight: User weight in kg
            goal: Nutrition goal (hipertrofia, definicao, etc.)
            
        Returns:
            Dictionary with macro requirements
        """
        # Implementation
        return {"protein": 0, "carbs": 0, "fat": 0}
```

### Naming Conventions

#### Files and Directories
- **Frontend**: PascalCase for components (`Dashboard.jsx`)
- **Backend**: snake_case for modules (`nutrition_agent.py`)
- **Directories**: kebab-case (`components/ui`)

#### Variables and Functions
- **JavaScript**: camelCase (`userName`, `handleSubmit`)
- **Python**: snake_case (`user_name`, `handle_submit`)
- **Constants**: UPPER_SNAKE_CASE (`API_BASE_URL`)

#### Git Commits
Follow conventional commits:
- `feat:` new features
- `fix:` bug fixes
- `docs:` documentation
- `style:` formatting
- `refactor:` code restructuring
- `test:` adding tests
- `chore:` maintenance

### API Design

#### RESTful Endpoints
```
GET    /api/users           # List users
POST   /api/users           # Create user
GET    /api/users/{id}      # Get user
PUT    /api/users/{id}      # Update user
DELETE /api/users/{id}      # Delete user
```

#### Response Format
```json
{
  "data": { /* response data */ },
  "message": "Success message",
  "status": "success",
  "timestamp": "2024-09-03T00:00:00Z"
}
```

#### Error Format
```json
{
  "error": "Error description",
  "code": "ERROR_CODE",
  "details": "Additional details",
  "timestamp": "2024-09-03T00:00:00Z"
}
```

## 🧪 Testing

### Frontend Testing

#### Unit Tests (Jest + React Testing Library)
```javascript
import { render, screen, fireEvent } from '@testing-library/react';
import Dashboard from './Dashboard';

describe('Dashboard Component', () => {
  test('renders user greeting', () => {
    render(<Dashboard user={{ name: 'João' }} />);
    expect(screen.getByText(/Olá, João/)).toBeInTheDocument();
  });
  
  test('handles navigation click', () => {
    const mockNavigate = jest.fn();
    render(<Dashboard onNavigate={mockNavigate} />);
    
    fireEvent.click(screen.getByText('Anamnese'));
    expect(mockNavigate).toHaveBeenCalledWith('anamnese');
  });
});
```

#### Integration Tests
```javascript
import { render, screen, waitFor } from '@testing-library/react';
import { rest } from 'msw';
import { setupServer } from 'msw/node';
import App from './App';

const server = setupServer(
  rest.get('/api/users/1', (req, res, ctx) => {
    return res(ctx.json({ name: 'João Silva' }));
  })
);

beforeAll(() => server.listen());
afterEach(() => server.resetHandlers());
afterAll(() => server.close());

test('loads and displays user data', async () => {
  render(<App />);
  
  await waitFor(() => {
    expect(screen.getByText('João Silva')).toBeInTheDocument();
  });
});
```

### Backend Testing

#### Unit Tests (pytest)
```python
import pytest
from src.services.nutrition_agent import NutritionAgent

class TestNutritionAgent:
    def setup_method(self):
        self.agent = NutritionAgent()
    
    def test_calculate_bmr_male(self):
        bmr = self.agent.calculate_bmr(75, 175, 28, 'masculino')
        assert bmr > 1500
        assert bmr < 2500
    
    def test_calculate_macros_hipertrofia(self):
        macros = self.agent.calculate_macros(3000, 'hipertrofia', 75)
        assert macros['protein'] > 150
        assert macros['carbs'] > 300
```

#### API Tests
```python
import pytest
from src.main import app

@pytest.fixture
def client():
    app.config['TESTING'] = True
    with app.test_client() as client:
        yield client

def test_health_endpoint(client):
    response = client.get('/health')
    assert response.status_code == 200
    assert response.json['status'] == 'healthy'

def test_create_anamnese(client):
    data = {
        'user_id': 1,
        'nome': 'Test User',
        'idade': 25,
        'peso': 70.0
    }
    response = client.post('/api/anamnese', json=data)
    assert response.status_code == 201
```

### Running Tests

```bash
# Frontend tests
cd frontend
npm test

# Backend tests
cd backend
source venv/bin/activate
pytest

# All tests
./scripts/run-tests.sh
```

## 📚 Documentation

### Code Documentation

#### JSDoc for JavaScript
```javascript
/**
 * Calculate user's daily caloric needs
 * @param {number} weight - User weight in kg
 * @param {number} height - User height in cm
 * @param {number} age - User age in years
 * @param {string} gender - User gender ('masculino' or 'feminino')
 * @param {string} activity - Activity level
 * @returns {number} Daily caloric needs
 */
function calculateCalories(weight, height, age, gender, activity) {
  // Implementation
}
```

#### Docstrings for Python
```python
def calculate_calories(weight: float, height: int, age: int, 
                      gender: str, activity: str) -> float:
    """Calculate user's daily caloric needs.
    
    Args:
        weight: User weight in kg
        height: User height in cm
        age: User age in years
        gender: User gender ('masculino' or 'feminino')
        activity: Activity level
        
    Returns:
        Daily caloric needs in calories
        
    Raises:
        ValueError: If input parameters are invalid
    """
    # Implementation
```

### README Updates

When adding features, update relevant README sections:
- Features list
- Installation instructions
- Usage examples
- API documentation links

### Changelog

Maintain CHANGELOG.md with:
- Version numbers
- Release dates
- Added features
- Bug fixes
- Breaking changes

## 🏆 Recognition

### Contributors

All contributors will be recognized in:
- README.md contributors section
- Release notes
- Project documentation

### Contribution Types

We recognize various contribution types:
- 💻 Code
- 📖 Documentation
- 🐛 Bug reports
- 💡 Ideas
- 🎨 Design
- 🧪 Testing
- 🌍 Translation
- 📢 Outreach

## 📞 Getting Help

### Communication Channels

- **GitHub Issues**: Bug reports and feature requests
- **GitHub Discussions**: General questions and ideas
- **Email**: vendas.magnuspremium@gmail.com

### Mentorship

New contributors can request mentorship:
- Code review guidance
- Architecture explanations
- Best practices training
- Career advice

## 📈 Project Roadmap

See [ROADMAP.md](docs/ROADMAP.md) for:
- Planned features
- Development phases
- Timeline estimates
- Contribution opportunities

## 🙏 Thank You

Thank you for contributing to Nutri Performance! Your efforts help make nutrition coaching more accessible and effective for everyone.

---

**Happy Contributing! 🚀**

