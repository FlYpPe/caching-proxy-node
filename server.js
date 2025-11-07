import express from 'express';
export default class CachingServer {

  constructor (port, origin) {
    this.app = express();
    this.port = port;
    this.origin = origin;
  }

  start(){
    this.app.get('/', (req, res) => {
      res.send("Hello from caching-proxy");
    });
    this.app.listen(this.port, () => {
      console.log(`caching-proxy server running on port: ${this.port}`)
    })
  }
}