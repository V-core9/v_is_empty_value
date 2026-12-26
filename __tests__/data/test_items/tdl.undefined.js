const undefined_tdl = [
  //! EMPTY VALUES [undefined/null/''/NaN]
  //? undefined : isEmpty >> true
  {
    uid: 'TI:003',
    input: undefined,
    expect: true,
    nestExpect: true
  }
]

module.exports = undefined_tdl
