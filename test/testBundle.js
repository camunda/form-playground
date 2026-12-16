/* global require -- Provided by webpack for require.context. */

import './globals.js';

const allTests = require.context('.', true, /.spec\.js$/);

allTests.keys().forEach(allTests);