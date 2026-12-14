# Building a REST API tutorial

This repository holds the documentation (`docs/`) and the result of the tutorial: the app a reader ends up with after
following all chapters from `starter-ts`.

## Run the finished app

Install the [Enonic CLI](https://developer.enonic.com/start), then run:

```bash
enonic sandbox create demo_rest -t essentials -f
enonic project create com.example.demo.rest -r tutorial-rest -s demo_rest -d demo-rest-enonic -f
cd demo-rest-enonic
enonic dev
```

## Licensing

Copyright 2026 Enonic AS.

- The application code and the code in `samples/` are licensed under the [Apache License 2.0](LICENSE).
- The tutorial text, diagrams and screenshots in `docs/` are licensed under the
  [Creative Commons Attribution 4.0 International license](https://creativecommons.org/licenses/by/4.0/) (CC BY 4.0).
  Code examples shown in the text are licensed under the Apache License 2.0.
- Enonic logos and brand assets, and third-party material shown in screenshots, are not covered by either license.

This follows the licensing of [developer.enonic.com](https://developer.enonic.com/licensing), where the tutorial is
published, and also covers the screenshots.
