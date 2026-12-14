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
and status codes, router filters, configuration, and mounting an API on the different web
services and exposing it with a vhost. Readers are developers who
know HTTP and are new to Enonic.

Out of scope: authentication and access control (the API is open to everyone; see "Authentication is left out" below),
serving static assets and building a user interface, GraphQL (covered by the GraphQL API tutorial at
https://developer.enonic.com/learn/building-a-graphql-api), and server-sent events and WebSockets. Library and platform
details belong to the reference documentation, which chapters link to instead of repeating.

## Vocabulary

- A function that handles a request is an "HTTP function", never a "controller". It is exported under the uppercase name
  of its HTTP method, such as `GET`.
- An API declared with a descriptor in `src/main/resources/apis/` is a "universal API" on first mention and "the API" after
  that. Do not call it a "service"; HTTP services are the XP 7 concept it replaces.
- The web endpoint has four "services": `/api`, `/site`, `/webapp` and `/admin`. Do not call them "engines".
- "Endpoint" is reserved for XP's web endpoint and management endpoint. Call what the reader builds an "API", and a
  single method and path in it a "route".

## API naming

The tutorial follows and teaches Enonic's naming standard for universal APIs:

- Lowercase letters, digits and hyphens only.
- The name describes what the API offers within the app, never the app itself.
- A version is `-v<major>` at the end of the name (`notes-v2`), or `v<major>` alone when the app is a single API. No minor
  or patch versions.
- An unversioned name counts as version 1. A published name is never renamed or reused.

The tutorial's API is `notes`, unversioned. Its routes are relative to the API URL and do not repeat the name: the
collection is the API root and a single note is `/{id}`. A `notes-v2` API, in the same app or another, is explained in the
mounting chapter but not built.

## Vhosts are a deployment concern

Vhosts, the app configuration file and vhost context values are set per XP instance by whoever deploys the app, not by
the app. The tutorial still has the reader configure them in the sandbox, because they change what the code sees: the
public path in `req.path` and the context attributes. Keep that framing: say what the deployment decides and what the
developer has to handle, and never present sandbox configuration as part of the app.

## How the repository is built

- The app starts as a copy of `starter-ts` and must stay reproducible from it: every difference between the starter and
  this repository is something a chapter tells the reader to do. When `starter-ts` changes, bring the change in here.
- `src/main/resources/` holds the finished app. `samples/<chapter>/` holds the API implementation as it stands at the end
  of each chapter, with `// tag::name[]` regions that the chapter's tasks include one by one, plus the sandbox
  configuration files. Each chapter ends with "The complete file", which includes the whole sample with `tags=**`.
- The samples and the final implementation are the same building blocks in different combinations. When changing a
  route, a filter or a helper, change it in every sample from the chapter that introduces it onwards, and in `src/`.
  `samples/mounting/notes.ts` without its tag lines must be identical to `src/main/resources/apis/notes/notes.ts`.
- The API builds its `Location` header from `req.path`, which is correct on every mount and behind a vhost. `apiUrl()`
  is shown in `webapp/webapp.ts`, where code outside the API links to it.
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

## Verified behavior on XP 8.1.4

Each of these was observed while the app was built in a sandbox with XP 8.1.4, Router library 4.0.1 and CLI 4.1.4.

- **`req.path` is the full path**, such as `/api/com.example.tutorial.rest:notes/1`, with a trailing slash removed.
  `req.rawPath` keeps the trailing slash and `req.contextPath` is the API's mount path. Behind a vhost, `req.path` is the
  public path.
- **The router matches relative to the API URL.** `'/?'` matches the API root with and without a trailing slash; `''`
  matches only without.
- **The router answers 404, not 405,** when the path matches a route registered for another method. XP itself answers 405
  only when the function has no export for the method and no `all` export.
- **The body is only a string for non-form content types.** `curl -d` without `Content-Type: application/json` sends a
  form, and `req.body` is then undefined. Repeated query parameters arrive as an array.
- **An uncaught exception becomes a 500** with the error message in a JSON body.
- **The management mount does not work with the router.** On port 4848 `req.contextPath` is `/api/<app>:<api>` while
  the path is `/<app>:<api>`, so no route matches.
- **A webapp descriptor alone mounts the API.** No `webapp.ts` is needed.
- **`apiUrl()` behind a vhost needs the API location declared**, with
  `+mapping.<name>.context.portal.apiBaseUrl.<app>\:<api>+`. Without it, the URL it returns does not exist on that host.
- **`enonic dev` picked up the `build.gradle` changes** without a restart. The chapters still tell the reader to
  restart it, as the Site Framework tutorial does, because that is safe either way.
- **`req.getHeader()` ignores case.**
- **App configuration is read from `<app-name>.cfg`** in the sandbox's `home/config/` folder and is available as
  `app.config`. XP restarts the app when the file changes. A vhost's `context.<key>` values are attributes of the
  request context, read with `get().attributes` from `/lib/xp/context`.
- **`apiUrl()` called from `webapp.ts` returns the contextual URL**, `+/webapp/<app>/_/<app>:<api>+`.
- **XP answers `OPTIONS` itself** with an `Allow` header when the function has no `OPTIONS` or `all` export, and adds no
  CORS headers.

## Authentication is left out

The tutorial had an access control chapter, which was removed in December 2026 because XP 8.1.4 has no simple way for
a client such as `curl` to authenticate against the web endpoint. Authentication is meant to return as a chapter or a
tutorial of its own once XP 8.2 is out. What was observed on 8.1.4, for whoever picks that up:

- A request refused by `allow` gets a JSON 401. A 401 or 403 returned by the function for an anonymous request is
  replaced by the HTML login page of the vhost's default ID provider, and headers set by filters are dropped. Without
  vhosts enabled, that is every request to `localhost`. A vhost with `idProvider.system = enabled` leaves the response
  alone.
- Basic auth is only accepted on the management endpoint, not on the web endpoint.
- A service account token (`Authorization: Bearer`, an RS256 JWT with `kid`, `sub`, `iat` and `exp`) is accepted on the
  web endpoint where the system ID provider is the default, and ignored where it is only `enabled`. A token is valid
  for 30 seconds by default, so a client signs one per request.
- Posting `{"action":"login","user":"…","password":"…"}` to `+/_/idprovider/system+` gives a session cookie. This request
  is not documented and must not be used in the tutorial.
- The master branch of the standard ID provider app accepts Basic auth on the web endpoint. This was read in the
  source, not run.

## Build and verification

- `enonic dev` builds, deploys and watches the app in the linked sandbox.
- `enonic project build` runs the full build. `npm run check` runs type checking and linting, and `npm test` runs Jest.
- To test the steps, create a sandbox, scaffold `starter-ts`, and follow every chapter, running the requests each chapter
  ends with and `npm run check` after each chapter that adds code.

## Must-know rules even without the skill

- Every page in `docs/menu.json` has real content; add new pages to the menu.
- A section landing page is `docs/topic.adoc` with children in `docs/topic/`; no `index.adoc` in subdirectories.
- Wrap identifiers containing `_` in `+...+` outside source blocks.
- Use relative `<<path#,Label>>` links and never a `^` suffix, except on links to the reader's local XP (`{xp-url}`), which open in a new tab so the reader stays in the tutorial.
- Only `.adoc` and `.json` files under `docs/` stay out of the published site; everything else becomes a page or a media item.
