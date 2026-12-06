require('./plugins/logger').setAdapter(require('./adapters/logger'));
require('./plugins/json.schema').setAdapter(require('./adapters/json.schema'));
require('./plugins/json.match').setAdapter(require('./adapters/json.match'));
require('./plugins/json.like').setAdapter(require('./adapters/json.like'));
require('./plugins/form.data').setAdapter(require('./adapters/form.data'));

const Spec = require('./models/Spec');
const Fuzz = require('./models/Fuzz');
const E2E = require('./models/E2E');

const helper = require('./helpers/helper');

const mock = require('./exports/mock');
const request = require('./exports/request');
const response = require('./exports/response');
const settings = require('./exports/settings');
const handler = require('./exports/handler');
const state = require('./exports/state');
const stash = require('./exports/stash');
const expect = require('./exports/expect');
const reporter = require('./exports/reporter');
const events = require('./exports/events');
const utils = require('./exports/utils');

const processor = require('./helpers/dataProcessor');

function parse(data) {
  processor.processMaps();
  processor.processTemplates();
  return processor.processData(data);
}

function spec(name, data, opts) {
  return new Spec(name, data, opts);
}

function flow(name) {
  if (typeof name !== 'string' || !name) throw `Invalid flow name`;
  const spec = new Spec();
  spec.flow = name;
  return spec;
}

function fuzz() {
  return new Fuzz();
}

function e2e(name) {
  return new E2E(name);
}

function sleep(ms) {
  return helper.sleep(ms);
}

function clone(value) {
  return utils.clone(value);
}

const constants = {
  override: '@OVERRIDES@',
  template: '@DATA:TEMPLATE@',
};

// keep this a literal of plain identifiers so that Node can detect
// the named exports for `import { spec } from 'pactum'`
module.exports = {
  mock,
  request,
  response,
  settings,
  handler,
  state,
  stash,
  expect,
  reporter,
  events,
  utils,
  spec,
  flow,
  fuzz,
  e2e,
  sleep,
  clone,
  parse,
  constants
};
