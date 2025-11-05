This project is a caching proxy to return cached responses to duplicated request

command to start the cache proxy:

  caching-proxy --port <number> --origin <url>
    --port: is the port where the proxy will run
    --origin: server url where request will be forwarded
 
If the user makes a request to http://localhost:3000/products
the proxy will forward the request to http://domain.com/products
then return the response to the client including headers:
    headers {
      ...,
      X-Cache: HIT ( if the response is from the cache ) ||
               MISS ( if the response is from the origin server)
    }
and cache the response.

If the same request is made again the proxy will return the cached response istead of forwarding to the server again.

The proxy will also have a command to clear the cache.

command to reset cache:

  caching-proxy --clear-cache