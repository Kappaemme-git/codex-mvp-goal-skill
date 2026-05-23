# GOAL MVP Codex Skill

Install the GOAL MVP skill for Codex.

```sh
npx codex-goal-mvp-skill
```

Then invoke it in Codex with:

```text
/goal MVP build ...
$goal-mvp build ...
Goal MVP: build ...
```

## Global Install

```sh
npm install -g codex-goal-mvp-skill
goal-mvp-skill
```

## Custom Target

```sh
goal-mvp-skill --target ~/.codex/skills/goal-mvp
```

Use `--force` to overwrite an existing installation.

## Publish

```sh
npm login
npm publish --access public
```
