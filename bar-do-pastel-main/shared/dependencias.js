const path = require('path');
const Module = require('module');

const nodeModules = path.resolve(__dirname, '..', 'backend', 'node_modules');

process.env.NODE_PATH = process.env.NODE_PATH
    ? `${process.env.NODE_PATH}${path.delimiter}${nodeModules}`
    : nodeModules;

Module._initPaths();
