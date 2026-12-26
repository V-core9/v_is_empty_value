const randoms_tdl = [
  //! Random Custom Things [ errors, types, etc. ]
  //? Error - Should detect it as something else than empty
  {
    uid: 'TI:032',
    input: new Error(),
    expect: false,
    nestExpect: false
  }
]

module.exports = randoms_tdl
