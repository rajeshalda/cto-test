# Deployment Guide

This guide covers multiple deployment options for the Cloud Engineer Portfolio website.

## Table of Contents
- [Vercel Deployment](#vercel-deployment)
- [AWS Deployment](#aws-deployment)
- [Azure Deployment](#azure-deployment)
- [GCP Deployment](#gcp-deployment)
- [Docker Deployment](#docker-deployment)
- [Kubernetes Deployment](#kubernetes-deployment)

---

## Vercel Deployment

### Quick Deploy
[![Deploy with Vercel](https://vercel.com/button)](https://vercel.com/new/clone)

### Manual Deployment

1. **Install Vercel CLI**:
```bash
npm install -g vercel
```

2. **Login to Vercel**:
```bash
vercel login
```

3. **Deploy**:
```bash
vercel
```

4. **For production**:
```bash
vercel --prod
```

### GitHub Integration

1. Push your code to GitHub
2. Visit [vercel.com](https://vercel.com)
3. Click "Import Project"
4. Select your repository
5. Vercel will automatically detect Next.js and deploy

---

## AWS Deployment

### Option 1: AWS Amplify

1. **Install Amplify CLI**:
```bash
npm install -g @aws-amplify/cli
```

2. **Initialize Amplify**:
```bash
amplify init
```

3. **Add hosting**:
```bash
amplify add hosting
```

4. **Deploy**:
```bash
amplify publish
```

### Option 2: S3 + CloudFront (Static Export)

1. **Update next.config.ts** to enable static export:
```typescript
const nextConfig = {
  output: 'export',
  images: {
    unoptimized: true,
  },
};
```

2. **Build the project**:
```bash
npm run build
```

3. **Deploy to S3**:
```bash
aws s3 sync out/ s3://your-bucket-name --delete
```

4. **Create CloudFront distribution** pointing to the S3 bucket

5. **Invalidate CloudFront cache**:
```bash
aws cloudfront create-invalidation --distribution-id YOUR_DISTRIBUTION_ID --paths "/*"
```

### Option 3: ECS with Fargate

1. **Build Docker image**:
```bash
docker build -t cloud-portfolio .
```

2. **Tag and push to ECR**:
```bash
aws ecr get-login-password --region us-east-1 | docker login --username AWS --password-stdin YOUR_ACCOUNT_ID.dkr.ecr.us-east-1.amazonaws.com
docker tag cloud-portfolio:latest YOUR_ACCOUNT_ID.dkr.ecr.us-east-1.amazonaws.com/cloud-portfolio:latest
docker push YOUR_ACCOUNT_ID.dkr.ecr.us-east-1.amazonaws.com/cloud-portfolio:latest
```

3. **Create ECS task definition** with the container image

4. **Create Fargate service** and deploy

---

## Azure Deployment

### Option 1: Azure Static Web Apps

1. **Install Azure CLI**:
```bash
curl -sL https://aka.ms/InstallAzureCLIDeb | sudo bash
```

2. **Login to Azure**:
```bash
az login
```

3. **Create Static Web App**:
```bash
az staticwebapp create \
  --name cloud-portfolio \
  --resource-group your-resource-group \
  --source https://github.com/your-username/your-repo \
  --location "East US 2" \
  --branch main \
  --app-location "/" \
  --output-location ".next"
```

### Option 2: Azure App Service

1. **Create App Service**:
```bash
az webapp create \
  --resource-group your-resource-group \
  --plan your-app-service-plan \
  --name cloud-portfolio \
  --runtime "NODE:18-lts"
```

2. **Configure deployment**:
```bash
az webapp deployment source config \
  --name cloud-portfolio \
  --resource-group your-resource-group \
  --repo-url https://github.com/your-username/your-repo \
  --branch main \
  --manual-integration
```

### Option 3: Azure Container Instances

1. **Build and push to Azure Container Registry**:
```bash
az acr build --registry yourregistry --image cloud-portfolio:latest .
```

2. **Deploy to Container Instances**:
```bash
az container create \
  --resource-group your-resource-group \
  --name cloud-portfolio \
  --image yourregistry.azurecr.io/cloud-portfolio:latest \
  --dns-name-label cloud-portfolio \
  --ports 3000
```

---

## GCP Deployment

### Option 1: Cloud Run

1. **Build and push to Container Registry**:
```bash
gcloud builds submit --tag gcr.io/YOUR_PROJECT_ID/cloud-portfolio
```

2. **Deploy to Cloud Run**:
```bash
gcloud run deploy cloud-portfolio \
  --image gcr.io/YOUR_PROJECT_ID/cloud-portfolio \
  --platform managed \
  --region us-central1 \
  --allow-unauthenticated \
  --port 3000
```

### Option 2: App Engine

1. **Create app.yaml**:
```yaml
runtime: nodejs18
instance_class: F2
automatic_scaling:
  max_instances: 3
env_variables:
  NODE_ENV: 'production'
```

2. **Deploy**:
```bash
gcloud app deploy
```

### Option 3: Firebase Hosting

1. **Install Firebase CLI**:
```bash
npm install -g firebase-tools
```

2. **Initialize Firebase**:
```bash
firebase init hosting
```

3. **Build and deploy**:
```bash
npm run build
firebase deploy --only hosting
```

---

## Docker Deployment

### Build Image
```bash
docker build -t cloud-portfolio .
```

### Run Container
```bash
docker run -p 3000:3000 cloud-portfolio
```

### Run with environment variables
```bash
docker run -p 3000:3000 \
  -e NEXT_PUBLIC_SITE_URL=https://yoursite.com \
  cloud-portfolio
```

### Docker Compose
Create `docker-compose.yml`:
```yaml
version: '3.8'
services:
  web:
    build: .
    ports:
      - "3000:3000"
    environment:
      - NODE_ENV=production
      - NEXT_PUBLIC_SITE_URL=https://yoursite.com
    restart: unless-stopped
```

Run:
```bash
docker-compose up -d
```

---

## Kubernetes Deployment

### Create Deployment Manifest

**deployment.yaml**:
```yaml
apiVersion: apps/v1
kind: Deployment
metadata:
  name: cloud-portfolio
  labels:
    app: cloud-portfolio
spec:
  replicas: 3
  selector:
    matchLabels:
      app: cloud-portfolio
  template:
    metadata:
      labels:
        app: cloud-portfolio
    spec:
      containers:
      - name: cloud-portfolio
        image: your-registry/cloud-portfolio:latest
        ports:
        - containerPort: 3000
        env:
        - name: NODE_ENV
          value: "production"
        resources:
          requests:
            memory: "256Mi"
            cpu: "250m"
          limits:
            memory: "512Mi"
            cpu: "500m"
        livenessProbe:
          httpGet:
            path: /
            port: 3000
          initialDelaySeconds: 30
          periodSeconds: 10
        readinessProbe:
          httpGet:
            path: /
            port: 3000
          initialDelaySeconds: 5
          periodSeconds: 5
---
apiVersion: v1
kind: Service
metadata:
  name: cloud-portfolio-service
spec:
  selector:
    app: cloud-portfolio
  ports:
    - protocol: TCP
      port: 80
      targetPort: 3000
  type: LoadBalancer
```

### Deploy to Kubernetes
```bash
kubectl apply -f deployment.yaml
```

### Check deployment status
```bash
kubectl get deployments
kubectl get pods
kubectl get services
```

### Create Ingress (Optional)

**ingress.yaml**:
```yaml
apiVersion: networking.k8s.io/v1
kind: Ingress
metadata:
  name: cloud-portfolio-ingress
  annotations:
    kubernetes.io/ingress.class: nginx
    cert-manager.io/cluster-issuer: letsencrypt-prod
spec:
  tls:
  - hosts:
    - yourportfolio.com
    secretName: portfolio-tls
  rules:
  - host: yourportfolio.com
    http:
      paths:
      - path: /
        pathType: Prefix
        backend:
          service:
            name: cloud-portfolio-service
            port:
              number: 80
```

Deploy:
```bash
kubectl apply -f ingress.yaml
```

---

## Environment Variables

For all deployments, ensure you set the following environment variables:

```env
NODE_ENV=production
NEXT_PUBLIC_SITE_URL=https://yourportfolio.com
NEXT_PUBLIC_GA_ID=your-google-analytics-id (optional)
```

---

## SSL/TLS Configuration

### Using Let's Encrypt (for custom deployments)

1. **Install Certbot**:
```bash
sudo apt-get update
sudo apt-get install certbot
```

2. **Obtain certificate**:
```bash
sudo certbot certonly --standalone -d yourportfolio.com
```

3. **Configure your web server** (Nginx example):
```nginx
server {
    listen 443 ssl http2;
    server_name yourportfolio.com;

    ssl_certificate /etc/letsencrypt/live/yourportfolio.com/fullchain.pem;
    ssl_certificate_key /etc/letsencrypt/live/yourportfolio.com/privkey.pem;

    location / {
        proxy_pass http://localhost:3000;
        proxy_http_version 1.1;
        proxy_set_header Upgrade $http_upgrade;
        proxy_set_header Connection 'upgrade';
        proxy_set_header Host $host;
        proxy_cache_bypass $http_upgrade;
    }
}
```

---

## CI/CD Integration

### GitHub Actions Example

Create `.github/workflows/deploy.yml`:
```yaml
name: Deploy to Production

on:
  push:
    branches: [main]

jobs:
  deploy:
    runs-on: ubuntu-latest
    
    steps:
      - uses: actions/checkout@v3
      
      - name: Setup Node.js
        uses: actions/setup-node@v3
        with:
          node-version: '18'
          
      - name: Install dependencies
        run: npm ci
        
      - name: Build
        run: npm run build
        
      - name: Deploy to Vercel
        uses: amondnet/vercel-action@v20
        with:
          vercel-token: ${{ secrets.VERCEL_TOKEN }}
          vercel-org-id: ${{ secrets.ORG_ID }}
          vercel-project-id: ${{ secrets.PROJECT_ID }}
          vercel-args: '--prod'
```

---

## Monitoring and Analytics

### Add Google Analytics

1. Get your GA4 measurement ID
2. Add to `.env.local`:
```env
NEXT_PUBLIC_GA_ID=G-XXXXXXXXXX
```

3. Update `app/layout.tsx` to include GA script

### Performance Monitoring

Consider adding:
- **Sentry** for error tracking
- **LogRocket** for session replay
- **New Relic** for APM

---

## Post-Deployment Checklist

- [ ] Verify all pages load correctly
- [ ] Test mobile responsiveness
- [ ] Check all navigation links
- [ ] Verify dark mode works
- [ ] Test contact form/links
- [ ] Confirm social media links
- [ ] Test site speed (Google PageSpeed Insights)
- [ ] Set up SSL certificate
- [ ] Configure custom domain
- [ ] Set up monitoring/analytics
- [ ] Test on multiple browsers
- [ ] Set up backup strategy

---

## Troubleshooting

### Build Failures
- Check Node.js version (18+)
- Clear `.next` folder and rebuild
- Verify all dependencies are installed

### Runtime Errors
- Check environment variables
- Review browser console for errors
- Check server logs

### Performance Issues
- Enable caching headers
- Use CDN for static assets
- Optimize images
- Enable compression

---

## Support

For deployment issues or questions, refer to:
- [Next.js Deployment Documentation](https://nextjs.org/docs/deployment)
- Platform-specific documentation
- Project repository issues

---

Built with ❤️ for the cloud
