# 🚀 Deployment Guide - Nutri Performance

## 📋 Overview

This guide covers the complete deployment process for the Nutri Performance PWA, from local development to production deployment. The application consists of a React frontend and Flask backend that can be deployed together or separately.

## 🏗️ Architecture Overview

```
┌─────────────────┐    ┌─────────────────┐    ┌─────────────────┐
│   Users/CDN     │    │   Load Balancer │    │   App Servers   │
│                 │◄──►│                 │◄──►│   (Flask)       │
└─────────────────┘    └─────────────────┘    └─────────────────┘
                                                       │
                                              ┌─────────────────┐
                                              │   Database      │
                                              │   (PostgreSQL)  │
                                              └─────────────────┘
```

## 🛠️ Prerequisites

### System Requirements
- **Node.js**: 18.0 or higher
- **Python**: 3.11 or higher
- **Git**: Latest version
- **Docker**: 20.10+ (optional)

### Environment Variables
Create a `.env` file in the backend directory:

```bash
# Backend Environment Variables
FLASK_ENV=production
SECRET_KEY=your-super-secret-key-here
DATABASE_URL=postgresql://user:password@localhost/nutriperformance
OPENAI_API_KEY=your-openai-api-key
OPENAI_API_BASE=https://api.openai.com/v1

# Optional
SENTRY_DSN=your-sentry-dsn
REDIS_URL=redis://localhost:6379
```

## 🏠 Local Development Setup

### 1. Clone Repository
```bash
git clone https://github.com/magnusclement/Nutri-Performance.git
cd Nutri-Performance
```

### 2. Backend Setup
```bash
cd backend

# Create virtual environment
python -m venv venv

# Activate virtual environment
# On Linux/Mac:
source venv/bin/activate
# On Windows:
venv\Scripts\activate

# Install dependencies
pip install -r requirements.txt

# Set environment variables
export OPENAI_API_KEY="your-openai-api-key"
export OPENAI_API_BASE="https://api.openai.com/v1"

# Run database migrations (if any)
python -c "from src.main import app; from src.models.nutrition import db; app.app_context().push(); db.create_all()"

# Start development server
python src/main.py
```

The backend will be available at `http://localhost:5000`

### 3. Frontend Setup
```bash
cd frontend

# Install dependencies
npm install

# Start development server
npm run dev
```

The frontend will be available at `http://localhost:5173`

### 4. Verify Setup
1. Open `http://localhost:5173` in your browser
2. Navigate through the anamnesis form
3. Check that the backend API is responding at `http://localhost:5000/health`

## 🐳 Docker Deployment

### Docker Compose (Recommended for Development)

Create `docker-compose.yml` in the root directory:

```yaml
version: '3.8'

services:
  backend:
    build:
      context: ./backend
      dockerfile: Dockerfile
    ports:
      - "5000:5000"
    environment:
      - FLASK_ENV=production
      - DATABASE_URL=postgresql://postgres:password@db:5432/nutriperformance
      - OPENAI_API_KEY=${OPENAI_API_KEY}
    depends_on:
      - db
    volumes:
      - ./backend:/app
    command: python src/main.py

  frontend:
    build:
      context: ./frontend
      dockerfile: Dockerfile
    ports:
      - "3000:3000"
    depends_on:
      - backend

  db:
    image: postgres:15
    environment:
      - POSTGRES_DB=nutriperformance
      - POSTGRES_USER=postgres
      - POSTGRES_PASSWORD=password
    volumes:
      - postgres_data:/var/lib/postgresql/data
    ports:
      - "5432:5432"

  redis:
    image: redis:7-alpine
    ports:
      - "6379:6379"

volumes:
  postgres_data:
```

### Backend Dockerfile
Create `backend/Dockerfile`:

```dockerfile
FROM python:3.11-slim

WORKDIR /app

# Install system dependencies
RUN apt-get update && apt-get install -y \
    gcc \
    && rm -rf /var/lib/apt/lists/*

# Copy requirements and install Python dependencies
COPY requirements.txt .
RUN pip install --no-cache-dir -r requirements.txt

# Copy application code
COPY . .

# Create non-root user
RUN useradd --create-home --shell /bin/bash app
RUN chown -R app:app /app
USER app

# Expose port
EXPOSE 5000

# Health check
HEALTHCHECK --interval=30s --timeout=30s --start-period=5s --retries=3 \
  CMD curl -f http://localhost:5000/health || exit 1

# Start application
CMD ["python", "src/main.py"]
```

### Frontend Dockerfile
Create `frontend/Dockerfile`:

```dockerfile
# Build stage
FROM node:18-alpine as build

WORKDIR /app

# Copy package files
COPY package*.json ./
RUN npm ci --only=production

# Copy source code and build
COPY . .
RUN npm run build

# Production stage
FROM nginx:alpine

# Copy built files
COPY --from=build /app/dist /usr/share/nginx/html

# Copy nginx configuration
COPY nginx.conf /etc/nginx/nginx.conf

# Expose port
EXPOSE 80

# Start nginx
CMD ["nginx", "-g", "daemon off;"]
```

### Frontend Nginx Configuration
Create `frontend/nginx.conf`:

```nginx
events {
    worker_connections 1024;
}

http {
    include       /etc/nginx/mime.types;
    default_type  application/octet-stream;

    server {
        listen 80;
        server_name localhost;
        root /usr/share/nginx/html;
        index index.html;

        # Enable gzip compression
        gzip on;
        gzip_types text/plain text/css application/json application/javascript text/xml application/xml application/xml+rss text/javascript;

        # Handle client-side routing
        location / {
            try_files $uri $uri/ /index.html;
        }

        # API proxy (if needed)
        location /api {
            proxy_pass http://backend:5000;
            proxy_set_header Host $host;
            proxy_set_header X-Real-IP $remote_addr;
            proxy_set_header X-Forwarded-For $proxy_add_x_forwarded_for;
            proxy_set_header X-Forwarded-Proto $scheme;
        }

        # Security headers
        add_header X-Frame-Options "SAMEORIGIN" always;
        add_header X-XSS-Protection "1; mode=block" always;
        add_header X-Content-Type-Options "nosniff" always;
        add_header Referrer-Policy "no-referrer-when-downgrade" always;
        add_header Content-Security-Policy "default-src 'self' http: https: data: blob: 'unsafe-inline'" always;
    }
}
```

### Run with Docker Compose
```bash
# Build and start all services
docker-compose up --build

# Run in background
docker-compose up -d

# View logs
docker-compose logs -f

# Stop services
docker-compose down
```

## ☁️ Cloud Deployment

### Manus Platform (Recommended)

The application is designed to work seamlessly with Manus deployment platform:

#### Backend Deployment
```bash
# From the backend directory
cd backend

# Deploy to Manus
manus deploy --type flask --name nutriperformance-api
```

#### Frontend Deployment
```bash
# Build the frontend
cd frontend
npm run build

# Deploy to Manus
manus deploy --type static --name nutriperformance-app --dir dist
```

### AWS Deployment

#### Using AWS Elastic Beanstalk

1. **Prepare Backend for EB**
Create `backend/.ebextensions/01_flask.config`:

```yaml
option_settings:
  aws:elasticbeanstalk:container:python:
    WSGIPath: src.main:app
  aws:elasticbeanstalk:application:environment:
    FLASK_ENV: production
    OPENAI_API_KEY: your-openai-api-key
```

2. **Deploy Backend**
```bash
cd backend
zip -r nutriperformance-backend.zip . -x "venv/*" "__pycache__/*" "*.pyc"
# Upload to Elastic Beanstalk via AWS Console
```

3. **Deploy Frontend to S3 + CloudFront**
```bash
cd frontend
npm run build

# Upload to S3
aws s3 sync dist/ s3://your-bucket-name --delete

# Invalidate CloudFront cache
aws cloudfront create-invalidation --distribution-id YOUR_DISTRIBUTION_ID --paths "/*"
```

### Google Cloud Platform

#### Using Cloud Run

1. **Backend Deployment**
```bash
cd backend

# Build and push to Container Registry
gcloud builds submit --tag gcr.io/PROJECT_ID/nutriperformance-backend

# Deploy to Cloud Run
gcloud run deploy nutriperformance-backend \
  --image gcr.io/PROJECT_ID/nutriperformance-backend \
  --platform managed \
  --region us-central1 \
  --allow-unauthenticated \
  --set-env-vars OPENAI_API_KEY=your-key
```

2. **Frontend Deployment**
```bash
cd frontend
npm run build

# Deploy to Firebase Hosting
firebase init hosting
firebase deploy
```

### Heroku Deployment

#### Backend on Heroku

1. **Create Heroku App**
```bash
cd backend
heroku create nutriperformance-api

# Set environment variables
heroku config:set OPENAI_API_KEY=your-openai-api-key
heroku config:set FLASK_ENV=production
```

2. **Create Procfile**
Create `backend/Procfile`:
```
web: python src/main.py
```

3. **Deploy**
```bash
git add .
git commit -m "Deploy to Heroku"
git push heroku main
```

#### Frontend on Netlify

1. **Build and Deploy**
```bash
cd frontend
npm run build

# Deploy to Netlify (via CLI)
netlify deploy --prod --dir=dist
```

2. **Configure Redirects**
Create `frontend/public/_redirects`:
```
/*    /index.html   200
```

## 🗄️ Database Setup

### PostgreSQL (Production)

1. **Install PostgreSQL**
```bash
# Ubuntu/Debian
sudo apt-get install postgresql postgresql-contrib

# macOS
brew install postgresql

# Start service
sudo systemctl start postgresql
```

2. **Create Database**
```sql
-- Connect as postgres user
sudo -u postgres psql

-- Create database and user
CREATE DATABASE nutriperformance;
CREATE USER nutriuser WITH PASSWORD 'secure_password';
GRANT ALL PRIVILEGES ON DATABASE nutriperformance TO nutriuser;
```

3. **Update Connection String**
```bash
export DATABASE_URL="postgresql://nutriuser:secure_password@localhost/nutriperformance"
```

### Database Migrations

Create `backend/migrations/init_db.py`:
```python
from src.main import app
from src.models.nutrition import db

def init_database():
    with app.app_context():
        db.create_all()
        print("Database tables created successfully!")

if __name__ == "__main__":
    init_database()
```

Run migrations:
```bash
cd backend
python migrations/init_db.py
```

## 🔒 Security Configuration

### SSL/TLS Setup

#### Using Let's Encrypt with Nginx

1. **Install Certbot**
```bash
sudo apt-get install certbot python3-certbot-nginx
```

2. **Obtain Certificate**
```bash
sudo certbot --nginx -d yourdomain.com -d www.yourdomain.com
```

3. **Auto-renewal**
```bash
sudo crontab -e
# Add line:
0 12 * * * /usr/bin/certbot renew --quiet
```

### Environment Security

1. **Use Environment Variables**
Never commit sensitive data to version control:

```bash
# .env file (never commit this)
SECRET_KEY=your-super-secret-key-here
DATABASE_URL=postgresql://user:pass@host/db
OPENAI_API_KEY=sk-your-openai-key
```

2. **Secure Headers**
The Flask app includes security headers:

```python
@app.after_request
def after_request(response):
    response.headers['X-Content-Type-Options'] = 'nosniff'
    response.headers['X-Frame-Options'] = 'DENY'
    response.headers['X-XSS-Protection'] = '1; mode=block'
    return response
```

## 📊 Monitoring and Logging

### Application Monitoring

#### Sentry Integration

1. **Install Sentry**
```bash
pip install sentry-sdk[flask]
```

2. **Configure Sentry**
Add to `backend/src/main.py`:

```python
import sentry_sdk
from sentry_sdk.integrations.flask import FlaskIntegration

sentry_sdk.init(
    dsn="YOUR_SENTRY_DSN",
    integrations=[FlaskIntegration()],
    traces_sample_rate=1.0
)
```

#### Health Checks

The application includes health check endpoints:

```python
@app.route('/health')
def health_check():
    return {
        'status': 'healthy',
        'service': 'NutriCoach Backend',
        'timestamp': datetime.utcnow().isoformat()
    }
```

### Log Management

#### Structured Logging

Configure logging in `backend/src/main.py`:

```python
import logging
import sys

# Configure logging
logging.basicConfig(
    level=logging.INFO,
    format='%(asctime)s %(levelname)s %(name)s %(message)s',
    handlers=[
        logging.StreamHandler(sys.stdout),
        logging.FileHandler('app.log')
    ]
)

logger = logging.getLogger(__name__)
```

## 🚀 CI/CD Pipeline

### GitHub Actions

Create `.github/workflows/deploy.yml`:

```yaml
name: Deploy Nutri Performance

on:
  push:
    branches: [main]
  pull_request:
    branches: [main]

jobs:
  test:
    runs-on: ubuntu-latest
    
    steps:
    - uses: actions/checkout@v3
    
    - name: Set up Python
      uses: actions/setup-python@v4
      with:
        python-version: '3.11'
    
    - name: Install backend dependencies
      run: |
        cd backend
        pip install -r requirements.txt
    
    - name: Run backend tests
      run: |
        cd backend
        python -m pytest tests/
    
    - name: Set up Node.js
      uses: actions/setup-node@v3
      with:
        node-version: '18'
    
    - name: Install frontend dependencies
      run: |
        cd frontend
        npm ci
    
    - name: Run frontend tests
      run: |
        cd frontend
        npm test
    
    - name: Build frontend
      run: |
        cd frontend
        npm run build

  deploy:
    needs: test
    runs-on: ubuntu-latest
    if: github.ref == 'refs/heads/main'
    
    steps:
    - uses: actions/checkout@v3
    
    - name: Deploy to production
      run: |
        # Add your deployment commands here
        echo "Deploying to production..."
```

### Deployment Scripts

Create `scripts/deploy.sh`:

```bash
#!/bin/bash

set -e

echo "🚀 Starting deployment..."

# Build frontend
echo "📦 Building frontend..."
cd frontend
npm ci
npm run build
cd ..

# Copy frontend build to backend static
echo "📁 Copying frontend to backend..."
cp -r frontend/dist/* backend/src/static/

# Deploy backend
echo "🔧 Deploying backend..."
cd backend

# Install dependencies
pip install -r requirements.txt

# Run migrations
python migrations/init_db.py

# Start application
echo "✅ Deployment complete!"
```

Make it executable:
```bash
chmod +x scripts/deploy.sh
```

## 🔧 Performance Optimization

### Frontend Optimization

1. **Bundle Analysis**
```bash
cd frontend
npm run build -- --analyze
```

2. **Code Splitting**
Implement lazy loading in React:

```javascript
import { lazy, Suspense } from 'react';

const Dashboard = lazy(() => import('./components/Dashboard'));
const Anamnese = lazy(() => import('./components/Anamnese'));

function App() {
  return (
    <Suspense fallback={<div>Loading...</div>}>
      <Routes>
        <Route path="/" element={<Dashboard />} />
        <Route path="/anamnese" element={<Anamnese />} />
      </Routes>
    </Suspense>
  );
}
```

3. **PWA Optimization**
Ensure service worker is properly configured for caching.

### Backend Optimization

1. **Database Connection Pooling**
```python
from sqlalchemy import create_engine
from sqlalchemy.pool import QueuePool

engine = create_engine(
    DATABASE_URL,
    poolclass=QueuePool,
    pool_size=10,
    max_overflow=20
)
```

2. **Caching with Redis**
```python
import redis
from flask_caching import Cache

cache = Cache(app, config={'CACHE_TYPE': 'redis'})

@cache.memoize(timeout=300)
def get_nutrition_plan(anamnese_id):
    # Expensive operation
    return generate_plan(anamnese_id)
```

## 🧪 Testing in Production

### Smoke Tests

Create `scripts/smoke-test.sh`:

```bash
#!/bin/bash

BASE_URL=${1:-"https://api.nutriperformance.com"}

echo "🧪 Running smoke tests against $BASE_URL"

# Test health endpoint
echo "Testing health endpoint..."
curl -f "$BASE_URL/health" || exit 1

# Test API endpoints
echo "Testing API endpoints..."
curl -f "$BASE_URL/api/test-agent" || exit 1

echo "✅ All smoke tests passed!"
```

### Load Testing

Using Apache Bench:
```bash
# Test API performance
ab -n 1000 -c 10 http://localhost:5000/health

# Test with POST data
ab -n 100 -c 5 -p anamnese.json -T application/json http://localhost:5000/api/anamnese
```

## 🔄 Backup and Recovery

### Database Backup

1. **Automated Backups**
```bash
#!/bin/bash
# backup-db.sh

BACKUP_DIR="/backups"
DATE=$(date +%Y%m%d_%H%M%S)
DB_NAME="nutriperformance"

pg_dump $DB_NAME > "$BACKUP_DIR/nutriperformance_$DATE.sql"

# Keep only last 7 days of backups
find $BACKUP_DIR -name "nutriperformance_*.sql" -mtime +7 -delete
```

2. **Schedule with Cron**
```bash
# Add to crontab
0 2 * * * /path/to/backup-db.sh
```

### Application Data Backup

```bash
#!/bin/bash
# backup-app.sh

# Backup uploaded files
tar -czf "app_data_$(date +%Y%m%d).tar.gz" /app/uploads

# Backup configuration
cp /app/.env "/backups/env_$(date +%Y%m%d).backup"
```

## 🚨 Troubleshooting

### Common Issues

#### 1. CORS Errors
```python
# Ensure CORS is properly configured
from flask_cors import CORS

CORS(app, origins=['http://localhost:5173', 'https://yourdomain.com'])
```

#### 2. Database Connection Issues
```bash
# Check database connectivity
psql -h localhost -U nutriuser -d nutriperformance -c "SELECT 1;"
```

#### 3. OpenAI API Errors
```python
# Add error handling for API calls
try:
    response = openai.ChatCompletion.create(...)
except openai.error.RateLimitError:
    logger.error("OpenAI rate limit exceeded")
    return {"error": "Service temporarily unavailable"}
```

#### 4. Frontend Build Issues
```bash
# Clear cache and reinstall
rm -rf node_modules package-lock.json
npm install
npm run build
```

### Log Analysis

#### Backend Logs
```bash
# View application logs
tail -f backend/app.log

# Search for errors
grep "ERROR" backend/app.log | tail -20
```

#### System Logs
```bash
# View system logs
sudo journalctl -u nginx -f
sudo journalctl -u postgresql -f
```

## 📈 Scaling Considerations

### Horizontal Scaling

1. **Load Balancer Configuration**
```nginx
upstream backend {
    server backend1:5000;
    server backend2:5000;
    server backend3:5000;
}

server {
    location /api {
        proxy_pass http://backend;
    }
}
```

2. **Database Read Replicas**
```python
# Configure read/write splitting
class DatabaseConfig:
    SQLALCHEMY_DATABASE_URI = 'postgresql://user:pass@master/db'
    SQLALCHEMY_BINDS = {
        'read': 'postgresql://user:pass@replica/db'
    }
```

### Vertical Scaling

Monitor resource usage and scale accordingly:

```bash
# Monitor CPU and memory
htop

# Monitor disk usage
df -h

# Monitor database performance
pg_stat_activity
```

## 🎯 Production Checklist

### Pre-deployment
- [ ] Environment variables configured
- [ ] Database migrations run
- [ ] SSL certificates installed
- [ ] Monitoring configured
- [ ] Backup systems in place
- [ ] Load testing completed
- [ ] Security audit performed

### Post-deployment
- [ ] Health checks passing
- [ ] Logs are being generated
- [ ] Monitoring alerts configured
- [ ] Performance metrics baseline established
- [ ] Backup verification completed
- [ ] Documentation updated

---

This deployment guide provides comprehensive instructions for deploying Nutri Performance in various environments. Choose the deployment method that best fits your infrastructure and requirements.

