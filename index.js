import server from './server.js'

const proxy = new server(3000, 'http://domain.com/products');
proxy.start()