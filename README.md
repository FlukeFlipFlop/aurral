# Aurral (BASE_PATH fork)

This is a fork of [Aurral](https://github.com/lklynet/aurral) that adds support for serving it under a sub-path such as `/aurral`, set at runtime with `BASE_PATH`. It also includes a fix for the "Add mapping" button (an upstream regression from [#2627](https://github.com/lklynet/aurral/pull/2627)).

Based on upstream v3.4.0. Fork releases are tagged `v<upstream version>-basepath.<n>`; the example below pins the current one.

## Run with Docker Compose

This fork publishes no Docker image, and the upstream image has no `BASE_PATH` support, so build from this repository. Building needs Docker with BuildKit (the `buildx` plugin):

```yaml
services:
  aurral:
    build: https://github.com/FlukeFlipFlop/aurral.git#v3.4.0-basepath.1
    restart: unless-stopped
    ports:
      - "3001:3001"
    environment:
      BASE_PATH: /aurral
    volumes:
      - ./config:/config
```

Aurral then answers at `http://localhost:3001/aurral/`. It refuses to start if `BASE_PATH` is invalid.

## Reverse proxy

Forward the path unchanged. Do not strip it, so `proxy_pass` has no trailing slash or path. Aurral uses a websocket at `/ws`, so pass the upgrade headers.

```nginx
location /aurral/ {
    proxy_pass http://aurral:3001;
    proxy_http_version 1.1;
    proxy_set_header Host $host;
    proxy_set_header Upgrade $http_upgrade;
    proxy_set_header Connection "upgrade";
}
```

Include the path in callback URLs you register elsewhere, such as `OIDC_REDIRECT_URI` and your Spotify app's redirect URI.

## Everything else

See the original project and its docs: https://github.com/lklynet/aurral
