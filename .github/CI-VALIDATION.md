# Validation scope and local commands

Feature validation runs on PRs; main and v* tags retain checks. Only superseded PR runs cancel. PHP/calendar/package/WordPress jobs and the separate non-cancelling publication group remain intact, including manual release_tag publication.

## Local entry points

```sh
npm ci
npm test
python3 -m unittest discover -s tests -p "test_*.py" -v
# PHP and disposable WordPress checks: use release.yml, including its MySQL service.
# Never point disposable integration tests at a live site.
```

Feature branches without an open PR use local commands. A local pass does not replace validation of the submitted revision. Main/release publication keeps the workflow's existing authorization and artifact conditions.

CI optimization batch: November 7, 2026. Workflow syntax and focused orchestration/selection checks are separate from complete application, native-platform and research validation.
