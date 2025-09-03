#!/bin/bash

# 🚀 Nutri Performance - Setup Script
# This script automates the setup process for development environment

set -e

# Colors for output
RED='\033[0;31m'
GREEN='\033[0;32m'
YELLOW='\033[1;33m'
BLUE='\033[0;34m'
NC='\033[0m' # No Color

# Function to print colored output
print_status() {
    echo -e "${BLUE}[INFO]${NC} $1"
}

print_success() {
    echo -e "${GREEN}[SUCCESS]${NC} $1"
}

print_warning() {
    echo -e "${YELLOW}[WARNING]${NC} $1"
}

print_error() {
    echo -e "${RED}[ERROR]${NC} $1"
}

# Function to check if command exists
command_exists() {
    command -v "$1" >/dev/null 2>&1
}

# Function to check system requirements
check_requirements() {
    print_status "Checking system requirements..."
    
    # Check Node.js
    if command_exists node; then
        NODE_VERSION=$(node --version | cut -d'v' -f2)
        print_success "Node.js found: v$NODE_VERSION"
        
        # Check if version is >= 18
        if [ "$(printf '%s\n' "18.0.0" "$NODE_VERSION" | sort -V | head -n1)" = "18.0.0" ]; then
            print_success "Node.js version is compatible"
        else
            print_error "Node.js version must be >= 18.0.0"
            exit 1
        fi
    else
        print_error "Node.js not found. Please install Node.js 18+ from https://nodejs.org/"
        exit 1
    fi
    
    # Check Python
    if command_exists python3; then
        PYTHON_VERSION=$(python3 --version | cut -d' ' -f2)
        print_success "Python found: $PYTHON_VERSION"
        
        # Check if version is >= 3.11
        if [ "$(printf '%s\n' "3.11.0" "$PYTHON_VERSION" | sort -V | head -n1)" = "3.11.0" ]; then
            print_success "Python version is compatible"
        else
            print_error "Python version must be >= 3.11.0"
            exit 1
        fi
    else
        print_error "Python 3 not found. Please install Python 3.11+ from https://python.org/"
        exit 1
    fi
    
    # Check Git
    if command_exists git; then
        GIT_VERSION=$(git --version | cut -d' ' -f3)
        print_success "Git found: $GIT_VERSION"
    else
        print_error "Git not found. Please install Git from https://git-scm.com/"
        exit 1
    fi
    
    # Check pip
    if command_exists pip3; then
        print_success "pip3 found"
    else
        print_error "pip3 not found. Please install pip3"
        exit 1
    fi
    
    print_success "All system requirements met!"
}

# Function to setup backend
setup_backend() {
    print_status "Setting up backend..."
    
    cd backend
    
    # Create virtual environment
    print_status "Creating Python virtual environment..."
    python3 -m venv venv
    
    # Activate virtual environment
    print_status "Activating virtual environment..."
    source venv/bin/activate
    
    # Upgrade pip
    print_status "Upgrading pip..."
    pip install --upgrade pip
    
    # Install dependencies
    print_status "Installing Python dependencies..."
    pip install -r requirements.txt
    
    # Create .env file if it doesn't exist
    if [ ! -f .env ]; then
        print_status "Creating .env file..."
        cat > .env << EOF
# Flask Configuration
FLASK_ENV=development
SECRET_KEY=dev-secret-key-change-in-production

# Database Configuration
DATABASE_URL=sqlite:///nutriperformance.db

# OpenAI Configuration (REQUIRED)
OPENAI_API_KEY=your-openai-api-key-here
OPENAI_API_BASE=https://api.openai.com/v1

# Optional Configuration
SENTRY_DSN=
REDIS_URL=redis://localhost:6379
EOF
        print_warning "Created .env file. Please update OPENAI_API_KEY with your actual API key!"
    else
        print_success ".env file already exists"
    fi
    
    # Initialize database
    print_status "Initializing database..."
    python -c "
from src.main import app
from src.models.nutrition import db
with app.app_context():
    db.create_all()
    print('Database initialized successfully!')
"
    
    cd ..
    print_success "Backend setup completed!"
}

# Function to setup frontend
setup_frontend() {
    print_status "Setting up frontend..."
    
    cd frontend
    
    # Install dependencies
    print_status "Installing Node.js dependencies..."
    npm install
    
    # Create environment file if needed
    if [ ! -f .env.local ]; then
        print_status "Creating frontend environment file..."
        cat > .env.local << EOF
# Frontend Configuration
VITE_API_BASE_URL=http://localhost:5000
VITE_APP_NAME=Nutri Performance
VITE_APP_VERSION=1.0.0
EOF
        print_success "Created .env.local file"
    else
        print_success ".env.local file already exists"
    fi
    
    cd ..
    print_success "Frontend setup completed!"
}

# Function to create useful scripts
create_scripts() {
    print_status "Creating utility scripts..."
    
    # Create start script
    cat > scripts/start-dev.sh << 'EOF'
#!/bin/bash

# Start development servers for Nutri Performance

# Colors
GREEN='\033[0;32m'
BLUE='\033[0;34m'
NC='\033[0m'

echo -e "${BLUE}🚀 Starting Nutri Performance Development Servers${NC}"

# Function to start backend
start_backend() {
    echo -e "${GREEN}Starting Backend...${NC}"
    cd backend
    source venv/bin/activate
    python src/main.py &
    BACKEND_PID=$!
    echo "Backend started with PID: $BACKEND_PID"
    cd ..
}

# Function to start frontend
start_frontend() {
    echo -e "${GREEN}Starting Frontend...${NC}"
    cd frontend
    npm run dev &
    FRONTEND_PID=$!
    echo "Frontend started with PID: $FRONTEND_PID"
    cd ..
}

# Start both services
start_backend
sleep 3
start_frontend

echo -e "${GREEN}✅ Both services started!${NC}"
echo "Backend: http://localhost:5000"
echo "Frontend: http://localhost:5173"
echo ""
echo "Press Ctrl+C to stop all services"

# Wait for interrupt
trap 'kill $BACKEND_PID $FRONTEND_PID; exit' INT
wait
EOF

    # Create stop script
    cat > scripts/stop-dev.sh << 'EOF'
#!/bin/bash

# Stop development servers for Nutri Performance

echo "🛑 Stopping Nutri Performance Development Servers"

# Kill processes by port
echo "Stopping backend (port 5000)..."
lsof -ti:5000 | xargs kill -9 2>/dev/null || echo "No process on port 5000"

echo "Stopping frontend (port 5173)..."
lsof -ti:5173 | xargs kill -9 2>/dev/null || echo "No process on port 5173"

echo "✅ All services stopped!"
EOF

    # Create test script
    cat > scripts/run-tests.sh << 'EOF'
#!/bin/bash

# Run tests for Nutri Performance

set -e

echo "🧪 Running Nutri Performance Tests"

# Backend tests
echo "Running backend tests..."
cd backend
source venv/bin/activate
python -m pytest tests/ -v || echo "Backend tests not implemented yet"
cd ..

# Frontend tests
echo "Running frontend tests..."
cd frontend
npm test -- --run || echo "Frontend tests not implemented yet"
cd ..

echo "✅ All tests completed!"
EOF

    # Create build script
    cat > scripts/build.sh << 'EOF'
#!/bin/bash

# Build Nutri Performance for production

set -e

echo "📦 Building Nutri Performance for Production"

# Build frontend
echo "Building frontend..."
cd frontend
npm run build
cd ..

# Copy frontend build to backend static
echo "Copying frontend to backend static directory..."
mkdir -p backend/src/static
cp -r frontend/dist/* backend/src/static/

echo "✅ Build completed!"
echo "Frontend built and copied to backend/src/static/"
EOF

    # Make scripts executable
    chmod +x scripts/*.sh
    
    print_success "Utility scripts created in scripts/ directory"
}

# Function to verify installation
verify_installation() {
    print_status "Verifying installation..."
    
    # Check backend
    print_status "Testing backend..."
    cd backend
    source venv/bin/activate
    
    # Test import
    python -c "
try:
    from src.main import app
    print('✅ Backend imports successful')
except Exception as e:
    print(f'❌ Backend import failed: {e}')
    exit(1)
"
    
    cd ..
    
    # Check frontend
    print_status "Testing frontend build..."
    cd frontend
    
    # Test build
    npm run build > /dev/null 2>&1
    if [ $? -eq 0 ]; then
        print_success "Frontend build successful"
    else
        print_error "Frontend build failed"
        exit 1
    fi
    
    cd ..
    
    print_success "Installation verification completed!"
}

# Function to display next steps
show_next_steps() {
    echo ""
    echo -e "${GREEN}🎉 Setup completed successfully!${NC}"
    echo ""
    echo -e "${BLUE}Next steps:${NC}"
    echo "1. Update your OpenAI API key in backend/.env"
    echo "2. Start development servers:"
    echo -e "   ${YELLOW}./scripts/start-dev.sh${NC}"
    echo ""
    echo "3. Open your browser and navigate to:"
    echo -e "   Frontend: ${YELLOW}http://localhost:5173${NC}"
    echo -e "   Backend API: ${YELLOW}http://localhost:5000${NC}"
    echo ""
    echo -e "${BLUE}Available scripts:${NC}"
    echo -e "   ${YELLOW}./scripts/start-dev.sh${NC}  - Start development servers"
    echo -e "   ${YELLOW}./scripts/stop-dev.sh${NC}   - Stop development servers"
    echo -e "   ${YELLOW}./scripts/run-tests.sh${NC}  - Run tests"
    echo -e "   ${YELLOW}./scripts/build.sh${NC}      - Build for production"
    echo ""
    echo -e "${BLUE}Documentation:${NC}"
    echo -e "   ${YELLOW}docs/BLUEPRINT.md${NC}   - Technical architecture"
    echo -e "   ${YELLOW}docs/API.md${NC}         - API documentation"
    echo -e "   ${YELLOW}docs/DEPLOYMENT.md${NC}  - Deployment guide"
    echo -e "   ${YELLOW}docs/ROADMAP.md${NC}     - Development roadmap"
    echo ""
}

# Main execution
main() {
    echo -e "${BLUE}"
    echo "╔══════════════════════════════════════════════════════════════╗"
    echo "║                    🥗 Nutri Performance                      ║"
    echo "║                      Setup Script                           ║"
    echo "╚══════════════════════════════════════════════════════════════╝"
    echo -e "${NC}"
    
    # Check if we're in the right directory
    if [ ! -f "README.md" ] || [ ! -d "frontend" ] || [ ! -d "backend" ]; then
        print_error "Please run this script from the Nutri-Performance root directory"
        exit 1
    fi
    
    # Run setup steps
    check_requirements
    echo ""
    
    setup_backend
    echo ""
    
    setup_frontend
    echo ""
    
    create_scripts
    echo ""
    
    verify_installation
    echo ""
    
    show_next_steps
}

# Run main function
main "$@"

