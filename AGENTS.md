# Agent instructions for the Building a REST API tutorial

This repository (`enonic/tutorial-rest`) contains a tutorial for building a REST API on **Enonic XP**, written in AsciiDoc
and published in the Learn section of https://developer.enonic.com. The same repository holds the app a reader ends up
with after following all chapters from `starter-ts`, so the code and the documentation ship together.

Shared conventions for Enonic documentation (language and tone, navigation, tutorials, publishing, and AsciiDoc) are in the
`enonic-docs` skill from the `enonic-contrib` plugin of https://github.com/enonic/agent-toolkit. Install it
and follow it for every change under `docs/`. The rules below are the ones specific to this tutorial, plus the few shared
rules that must hold even without the skill.

## Scope and audience

The tutorial teaches HTTP functions, the request and response objects, routing with the Router library, input validation
and status codes, access control, mounting an API on the different web services, and vhosts. Readers are developers who
know HTTP and are new to Enonic.

Out of scope: serving static assets and building a user interface, GraphQL (covered by the GraphQL API tutorial at
https://developer.enonic.com/learn/building-a-graphql-api), and server-sent events and WebSockets. Library and platform
details belong to the reference documentation, which chapters link to instead of repeating.

## Vocabulary

- A function that handles a request is an "HTTP function", never a "controller". It is exported under the uppercase name
  of its HTTP method, such as `GET`.
- An API declared with a descriptor in `src/main/resources/apis/` is a "universal API" on first mention and "the API" after
  that. Do not call it a "service"; HTTP services are the XP 7 concept it replaces.
- The web endpoint has four "services": `/api`, `/site`, `/webapp` and `/admin`. Do not call them "engines".

## How the repository is built

- The app starts as a copy of `starter-ts` and must stay reproducible from it: every difference between the starter and
  this repository is something a chapter tells the reader to do. When `starter-ts` changes, bring the change in here.
- `src/main/resources/` holds the finished app. Intermediate code that a chapter shows before the app reaches its final
  state lives in `samples/`. Pages include code with `include::` wherever the file represents that point in the tutorial.
- Keep documentation, samples and application code in sync. When changing code, find every chapter that shows or explains it.
- Library versions live in `gradle/libs.versions.toml` and XP libraries come from the `xplibs` catalog. Never hardcode
  coordinates or versions in `build.gradle`.

## Tutorial identifiers

All names live in `docs/.variables.adoc`; use the attributes in commands and prose, never the literal values.

| Resource | Value |
|----------|-------|
| Sandbox | `tutorial_rest` |
| Project folder | `tutorial-rest-enonic` |
| Application ID | `com.example.tutorial.rest` |
| Application title | `REST tutorial` |

## Build and verification

- `enonic dev` builds, deploys and watches the app in the linked sandbox. It does not pick up changes to `build.gradle`.
- `enonic project build` runs the full build. `npm run check` runs type checking and linting, and `npm test` runs Jest.
- To test the steps, create a sandbox, scaffold `starter-ts`, and follow every chapter, running the requests each chapter
  ends with and `npm run check` after each chapter that adds code.

## Must-know rules even without the skill

- Every page in `docs/menu.json` has real content; add new pages to the menu.
- A section landing page is `docs/topic.adoc` with children in `docs/topic/`; no `index.adoc` in subdirectories.
- Wrap identifiers containing `_` in `+...+` outside source blocks.
- Use relative `<<path#,Label>>` links and never a `^` suffix.
- Only `.adoc` and `.json` files under `docs/` stay out of the published site; everything else becomes a page or a media item.
