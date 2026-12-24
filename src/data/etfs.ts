export type EtfCategory = 'equity' | 'bond' | 'cash';

export interface EtfRow {
  id: string;
  category: EtfCategory;
  usTicker: string;
  usNameZh: string;
  usNameEn: string;
  irishTickers: string;
  listing: string;
  listingEn: string;
  isin?: string;
  ter?: string;
  noteZh: string;
  noteEn: string;
  keywords: string;
}

/** Only the six verified comparison rows requested for this site. */
export const etfRows: EtfRow[] = [
  {
    id: 'vt',
    category: 'equity',
    usTicker: 'VT',
    usNameZh: '全球股市',
    usNameEn: 'Total world equities',
    irishTickers: 'VWRA / VALU',
    listing: 'LSE（USD，累積型）',
    listingEn: 'LSE (USD, Acc)',
    noteZh: '股息預扣稅 30% → 15%、無美國遺產稅 6 萬美元門檻',
    noteEn:
      'US equity dividend withholding 30% → 15%; avoids the US$60,000 US estate-tax threshold',
    keywords: 'VT VWRA VALU 全球股市 world equity',
  },
  {
    id: 'voo',
    category: 'equity',
    usTicker: 'VOO',
    usNameZh: '美國標普 500',
    usNameEn: 'S&P 500',
    irishTickers: 'VUAA',
    listing: 'LSE（USD，累積型）',
    listingEn: 'LSE (USD, Acc)',
    isin: 'IE00BFMXXD54',
    ter: '0.07%',
    noteZh: '股息預扣稅 30% → 15%、無美國遺產稅',
    noteEn:
      'US equity dividend withholding 30% → 15%; no US estate-tax threshold',
    keywords: 'VOO VUAA 標普 S&P 500 IE00BFMXXD54',
  },
  {
    id: 'qqq',
    category: 'equity',
    usTicker: 'QQQ',
    usNameZh: '那斯達克 100',
    usNameEn: 'Nasdaq-100',
    irishTickers: 'CNDX',
    listing: 'LSE（USD，累積型）',
    listingEn: 'LSE (USD, Acc)',
    isin: 'IE00B53SZB19',
    ter: '0.30%',
    noteZh: '股息預扣稅 30% → 15%、無美國遺產稅',
    noteEn:
      'US equity dividend withholding 30% → 15%; no US estate-tax threshold',
    keywords: 'QQQ CNDX 那斯達克 Nasdaq IE00B53SZB19',
  },
  {
    id: 'bndw',
    category: 'bond',
    usTicker: 'BNDW',
    usNameZh: '全球總體債券',
    usNameEn: 'Total world bonds',
    irishTickers: 'AGGU',
    listing: 'LSE（USD，累積型）',
    listingEn: 'LSE (USD, Acc)',
    noteZh: '無美國遺產稅、累積型自動再投入',
    noteEn: 'No US estate-tax threshold; accumulating share class reinvests income',
    keywords: 'BNDW AGGU 全球債券 world bond',
  },
  {
    id: 'bnd',
    category: 'bond',
    usTicker: 'BND',
    usNameZh: '美國總體債券',
    usNameEn: 'US aggregate bonds',
    irishTickers: 'IUAA',
    listing: 'LSE（USD，累積型）',
    listingEn: 'LSE (USD, Acc)',
    isin: 'IE00BYXYYM63',
    ter: '0.25%',
    noteZh: '無美國遺產稅、累積型',
    noteEn: 'No US estate-tax threshold; accumulating share class',
    keywords: 'BND IUAA 美國債券 aggregate IE00BYXYYM63',
  },
  {
    id: 'sgov',
    category: 'cash',
    usTicker: 'SGOV',
    usNameZh: '美國 0-3 月短債',
    usNameEn: 'US 0–3 month Treasuries',
    irishTickers: 'IB01',
    listing: 'LSE（USD，累積型）',
    listingEn: 'LSE (USD, Acc)',
    isin: 'IE00BGSF1X88',
    ter: '0.07%',
    noteZh:
      '美國公債利息免預扣，免像 SGOV 先預扣 30% 再等隔年 QII 退稅',
    noteEn:
      'US Treasury interest is not withheld; unlike SGOV, you do not wait for a later QII refund after 30% withholding',
    keywords: 'SGOV IB01 短債 現金 Treasury QII IE00BGSF1X88',
  },
];

export const etfTableFooterZh =
  '美股 ETF 對非美籍投資人另有 6 萬美元美國遺產稅門檻；在 IBKR 下單愛爾蘭 ETF 時，請務必確認交易所與交易幣別為美元版本。';

export const etfTableFooterEn =
  'US-domiciled ETFs also expose non-US persons to a US$60,000 US estate-tax threshold. When buying Irish ETFs on IBKR, confirm the exchange and that the trading currency is the USD listing.';
