# GitHub Repository Setup Guide

Follow these steps to push your repository to GitHub.

## Quick Start

### 1. Create a New GitHub Repository

1. Go to [github.com](https://github.com) and sign in
2. Click the **+** icon in the top right → **New repository**
3. Fill in the details:
   - **Repository name**: `openai-openrouter-proxy`
   - **Description**: "A proxy server that translates OpenAI API requests to OpenRouter API format"
   - **Visibility**: Choose Public or Private
   - **DO NOT** initialize with README, .gitignore, or license (we already have these)
4. Click **Create repository**

### 2. Push Your Local Repository to GitHub

GitHub will show you commands to run. Use the "push an existing repository" section:

```bash
cd openai-openrouter-proxy

# Add your GitHub repository as remote
git remote add origin https://github.com/YOUR_USERNAME/openai-openrouter-proxy.git

# Push to GitHub
git push -u origin main
```

**Or using SSH:**

```bash
git remote add origin git@github.com:YOUR_USERNAME/openai-openrouter-proxy.git
git push -u origin main
```

### 3. Verify Upload

Visit your repository at: `https://github.com/YOUR_USERNAME/openai-openrouter-proxy`

You should see all your files!

## Repository Structure

Your repository contains:

```
openai-openrouter-proxy/
├── .dockerignore          # Docker ignore rules
├── .env.example           # Example environment variables
├── .gitignore             # Git ignore rules
├── CONTRIBUTING.md        # Contribution guidelines
├── DEPLOYMENT.md          # Deployment instructions
├── Dockerfile             # Docker container definition
├── docker-compose.yml     # Docker Compose configuration
├── LICENSE                # MIT License
├── README.md              # Main documentation
├── example.js             # Node.js usage example
├── example.py             # Python usage example
├── examples/
│   └── curl-examples.md   # cURL examples
├── package.json           # Node.js dependencies
└── server.js              # Main proxy server
```

## Next Steps

### Update Repository Information

Edit these files with your information:

1. **README.md**: Replace `yourusername` in URLs
2. **package.json**: Add your author name
3. **LICENSE**: Add your name/organization (if desired)

### Add Topics/Tags

On your GitHub repository page:
1. Click the ⚙️ gear icon next to "About"
2. Add topics: `openai`, `openrouter`, `proxy`, `api`, `llm`, `ai`, `nodejs`

### Create a Release

```bash
git tag -a v1.0.0 -m "Initial release"
git push origin v1.0.0
```

### Set Up GitHub Pages (Optional)

You can enable GitHub Pages for your documentation:
1. Go to Settings → Pages
2. Select source: `Deploy from a branch`
3. Select branch: `main` and folder: `/ (root)`

## Common Git Commands

```bash
# Check status
git status

# Add files
git add .

# Commit changes
git commit -m "Your message"

# Push to GitHub
git push

# Pull latest changes
git pull

# Create new branch
git checkout -b feature-name

# Switch branches
git checkout main
```

## Updating Your Repository

When you make changes:

```bash
# See what changed
git status

# Add changes
git add .

# Commit with message
git commit -m "Description of changes"

# Push to GitHub
git push
```

## Troubleshooting

### Authentication Issues

If you get authentication errors:

**Option 1: Use Personal Access Token**
1. Go to GitHub Settings → Developer settings → Personal access tokens
2. Generate new token (classic)
3. Use token as password when pushing

**Option 2: Use SSH**
1. [Generate SSH key](https://docs.github.com/en/authentication/connecting-to-github-with-ssh)
2. Add to GitHub account
3. Use SSH URL instead of HTTPS

### Remote Already Exists

If you see "remote origin already exists":

```bash
git remote remove origin
git remote add origin https://github.com/YOUR_USERNAME/openai-openrouter-proxy.git
```

### Different Default Branch

If GitHub uses `master` instead of `main`:

```bash
git branch -M main
git push -u origin main
```

## Making Your Repo Stand Out

1. **Add a badge to README**:
   ```markdown
   ![Node.js](https://img.shields.io/badge/node-%3E%3D14.0.0-brightgreen)
   ![License](https://img.shields.io/badge/license-MIT-blue)
   ```

2. **Create issues templates**: Add `.github/ISSUE_TEMPLATE/`

3. **Add CI/CD**: Create `.github/workflows/test.yml`

4. **Pin repository**: Go to your profile and pin this repo

## Resources

- [GitHub Docs](https://docs.github.com)
- [Git Cheat Sheet](https://education.github.com/git-cheat-sheet-education.pdf)
- [GitHub Skills](https://skills.github.com/)
