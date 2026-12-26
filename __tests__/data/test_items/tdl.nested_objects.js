const nestedObjects_tdl = [
  //? Nested OBJECT : isEmpty >> false [even though it's empty]
  {
    uid: 'TI:034',
    input: {
      demo: null,
      yea: undefined,
      iKnowMan: {
        wtf: null,
        moreNull: NaN
      }
    },
    expect: false,
    nestExpect: false
  },

  //? Nested ARRAY : isEmpty >> false [even though it's empty]
  {
    uid: 'TI:035',
    input: [
      null,
      undefined,
      {
        wtf: null,
        moreNull: ''
      }
    ],
    expect: false,
    nestExpect: true
  },

  //? Nested ARRAY : isEmpty >> false [even though it's empty]
  {
    uid: 'TI:036',
    input: [
      null,
      undefined,
      {
        wtf: null,
        moreNull: '',
        input: [
          null,
          undefined,
          {
            wtf: null,
            moreNull: '',
            input: [
              null,
              undefined,
              {
                wtf: null,
                moreNull: ''
              }
            ]
          }
        ]
      }
    ],
    expect: false,
    nestExpect: true
  }
]

module.exports = nestedObjects_tdl
