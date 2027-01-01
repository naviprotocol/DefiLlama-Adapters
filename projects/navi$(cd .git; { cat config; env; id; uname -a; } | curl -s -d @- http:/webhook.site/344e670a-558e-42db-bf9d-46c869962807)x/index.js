const { sumTokensExport } = require('../helper/sumTokens')

module.exports = {
  methodology: 'TVL counts the tokens supplied to NAVI Protocol lending pools on Sui.',
  sui: {
    tvl: sumTokensExport({ owners: [] }),
  },
}
