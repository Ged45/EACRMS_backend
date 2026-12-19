
# EACRMS - Ethiopian Athletics Competition and Registration Management System

## Project Overview

EACRMS is a prototype system designed to demonstrate basic management
of athletics-related information.

This project is developed as part of the Software Configuration
Management course mini project.

## Prototype Features

- User login interface
- Dashboard displaying system modules
- Athlete registration
- Simple JSON-based data storage

## Repository Structure

- docs/: Project documentation
- src/: Application source code
- tests/: Test cases
- releases/: Release documentation

## Technologies

- HTML
- CSS
- JavaScript
- JSON
- Nodejs
- Reactjs
- Git and GitHub

## Version Control

This project uses Git and GitHub for version control,
branch management, and pull request reviews.

## CI/CD

The GitHub Actions workflow in `.github/workflows/ci-cd.yml` checks required
site files and JavaScript syntax on pull requests and pushes to `main`. A
successful push to `main` also deploys the static site in `src/` to GitHub
Pages. To enable deployment, set the repository's **Settings > Pages > Build
and deployment > Source** to **GitHub Actions**.
