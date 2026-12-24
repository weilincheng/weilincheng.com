export interface IbkrListing {
  ticker: string;
  usdVenue: string;
  usdCurrency: string;
  otherVenue: string;
  otherCurrency: string;
  noteZh: string;
}

export const ibkrListings: IbkrListing[] = [
  {
    ticker: 'VWRA',
    usdVenue: '倫敦 LSEETF',
    usdCurrency: 'USD',
    otherVenue: '瑞士 EBS',
    otherCurrency: 'CHF',
    noteZh: '名稱雖含 USDA，交易幣別卻是瑞郎',
  },
  {
    ticker: 'VUAA',
    usdVenue: '倫敦 LSEETF',
    usdCurrency: 'USD',
    otherVenue: '德國 Xetra IBIS2 / 義大利 BVME',
    otherCurrency: 'EUR',
    noteZh: '同一代碼在歐洲其他交易所可能以歐元交易',
  },
  {
    ticker: 'CSPX',
    usdVenue: '倫敦 LSEETF',
    usdCurrency: 'USD',
    otherVenue: '荷蘭阿姆斯特丹 AEB',
    otherCurrency: 'EUR',
    noteZh: '阿姆斯特丹掛牌為歐元交易',
  },
  {
    ticker: 'CNDX',
    usdVenue: '倫敦 LSEETF',
    usdCurrency: 'USD',
    otherVenue: '荷蘭阿姆斯特丹 AEB',
    otherCurrency: 'EUR',
    noteZh: '阿姆斯特丹掛牌為歐元交易',
  },
];
