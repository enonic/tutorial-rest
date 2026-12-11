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
