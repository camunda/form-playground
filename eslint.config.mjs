import { defineConfig, globalIgnores } from 'eslint/config';
import bpmnIoPlugin from 'eslint-plugin-bpmn-io';

export default defineConfig([
  globalIgnores([ '**/public/', '**/dist/', 'coverage/', 'tasks/.linked-dependencies/' ]),
  {
    files: [ '*.{js,mjs}', 'example/*.js', 'tasks/**/*.mjs' ],
    extends: bpmnIoPlugin.configs.node
  },
  {
    files: [ 'src/**/*.js', 'example/src/**/*.js', 'test/**/*.js' ],
    extends: bpmnIoPlugin.configs.browser
  },
  {
    files: [ 'test/**/*.js' ],
    extends: bpmnIoPlugin.configs.mocha
  }
]);
