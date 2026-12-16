import bpmnIoPlugin from 'eslint-plugin-bpmn-io';

const files = {
  ignored: [ '**/public/', '**/dist/', 'coverage/', 'tasks/.linked-dependencies/' ],
  build: [ '*.{js,mjs}', 'example/*.js', 'tasks/**/*.mjs' ],
  browser: [ 'src/**/*.js', 'example/src/**/*.js', 'test/**/*.js' ],
  test: [ 'test/**/*.js' ]
};

export default [
  {
    ignores: files.ignored
  },
  ...bpmnIoPlugin.configs.node.map(config => ({
    ...config,
    files: files.build
  })),
  ...bpmnIoPlugin.configs.browser.map(config => ({
    ...config,
    files: files.browser
  })),
  ...bpmnIoPlugin.configs.mocha.map(config => ({
    ...config,
    files: files.test
  }))
];
