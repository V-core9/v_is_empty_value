const staticBase_tdl = require('./test_items/base.static.tdl')
const objects_tdl = require('./test_items/tdl.objects')
const stings_tdl = require('./test_items/tdl.strings')
const numbers_tdl = require('./test_items/tdl.numbers')
const dates_tdl = require('./test_items/tdl.dates')
const booleans_tdl = require('./test_items/tdl.booleans')
const undefined_tdl = require('./test_items/tdl.undefined')
const randoms_tdl = require('./test_items/tdl.randoms')
const promises_tdl = require('./test_items/tdl.promises')
const nestedObjects_tdl = require('./test_items/tdl.nested_objects')

//? Listing of test scenarios
//* input >> Value that will get passed into the function
//* expected >> Expected output of the function [true/false]
//! isEmpty(val) == expected || isNotEmpty(val) == !expected
module.exports = [
  ...staticBase_tdl,
  ...undefined_tdl,
  ...objects_tdl,
  ...stings_tdl,
  ...numbers_tdl,
  ...dates_tdl,
  ...booleans_tdl,
  ...randoms_tdl,
  ...promises_tdl,
  ...nestedObjects_tdl
]
