import server from './server.js'
import { Command, InvalidArgumentError } from 'commander';
function myParseInt(value, dummyPrevious) {
  const parsedValue = parseInt(value, 10);
  if (isNaN(parsedValue)) {
    throw new InvalidArgumentError('Not a number.');
  }
  return parsedValue;
}
const program = new Command();
program
  .option('-p, --port <number>', 'caching port number', myParseInt, 3000)
  .option('-d, --domain <string>', 'domain of the server');
program.parse(process.argv);
console.log(program.opts());
const { port, domain } = program.opts();
const proxy = new server(port, domain);
proxy.start()
