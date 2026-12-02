# static-web-example

A small React app used for the Lab 10 DevOps CI/CD pipeline.

- `buildspec.yml`: tells AWS CodeBuild how to install, build, and package the site
- `npm run build`: produces the static files in `build/`, which CodePipeline deploys to S3
