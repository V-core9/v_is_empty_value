const promises_tdl = [
  //? Promise - Should not return empty
  {
    uid: 'TI:033',
    input: new Promise((resolve, reject) => resolve(true)),
    expect: false,
    nestExpect: false
  }
]

module.exports = promises_tdl
