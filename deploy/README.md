# Automatic deploys

A push to `main` builds the site and puts it on the server (`.github/workflows/deploy.yml`).
A push to any other branch only builds it. If the build fails, the live site does not change.
There are no tests, so a page that builds but looks wrong will go live.

The server serves `/home/solviq/site/current`, which points at one folder in `/home/solviq/site/releases/`.
The five newest are kept. Nothing needs to be built or pulled on the server.

## Going back to an earlier release

On the server:

    ls /home/solviq/site/releases
    ln -sfn /home/solviq/site/releases/<folder> /home/solviq/site/current

The next push to `main` replaces it, so also revert the bad commit.

## The server side

- `deploy/site-deploy.sh` is installed by hand as `/home/solviq/deploy/site-deploy.sh`. A push does not change the installed copy.
- The deploy key can run that script and nothing else.
- Repository secrets: `DEPLOY_SSH_KEY`, `DEPLOY_KNOWN_HOSTS`, `DEPLOY_TARGET`, and the three `VITE_EMAILJS_*` values the build needs.
