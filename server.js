import express from 'express';
import NodeCache from 'node-cache';
import axios from 'axios';
export default class CachingServer {

  constructor (port, origin) {
    this.app = express();
    this.port = port;
    this.origin = origin;
    this.cache = new NodeCache();
  }
  async getHandler(req, res) {
    const url = `${this.origin}${req.url}`;
    let value = this.cache.get( url );
    if (value) {
      res.setHeader('X-Cache', 'HIT');
      return res.status(200).send(value);
    }
    try {
      const response = await axios.get('http://localhost:4000/products');
      const data = response.data;
      this.cache.set( url, data, 10000 );
      res.setHeader('X-Cache', 'MISS');
      return res.status(response.status).send(data);
    } catch (error) {
      return res.status(error.response ? error.response.status : 500).json({
        message: "ERROR from caching-proxy gets handler :(",
        url: `get url: ${url}`
      });
    }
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