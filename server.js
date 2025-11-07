import express from 'express';
export default class CachingServer {

  constructor (port, origin) {
    this.app = express();
    this.port = port;
    this.origin = origin;
  }

  getHandler(req, res) {
    res.status(200).json({
      message: "Hello from caching-proxy gets handler",
      url: `get url: ${this.origin}${req.url}`
    });
  }
  start() {
    this.app.use((req, res, next) => {
      if (req.method === 'GET') {
        return this.getHandler(req, res);
      }
      next();
    })
    this.app.listen(this.port, () => {
      console.log(`caching-proxy server running on port: ${this.port}`)
    })
  }
}