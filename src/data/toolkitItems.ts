import { site } from './site'

export type ToolkitCategory =
  | 'Prop Firms'
  | 'Trading Software'
  | 'Education & Community'
  | 'AI & Productivity'
  | 'Hardware & Desk Setup'

export type ToolkitItem = {
  id: string
  name: string
  category: ToolkitCategory
  useCase: string
  whyUseful: string
  whoItSuits: string
  honestNote: string
  url: string
  isAffiliate: boolean
  affiliateCode?: string
  ctaLabel?: string
}

export const toolkitItems: ToolkitItem[] = [
  {
    id: 'lucid',
    name: 'Lucid',
    category: 'Prop Firms',
    useCase: 'Prop firm. Funded futures. Code DEGENIUS.',
    whyUseful: 'Straightforward evaluation structure for futures traders who already have a defined process.',
    whoItSuits: 'Traders who can read the rulebook first and treat the evaluation as a process test, not a lottery ticket.',
    honestNote: 'Rules, payouts and fees change. Read the current terms on Lucid before you pay. The referral code is DEGENIUS if checkout asks for one. This site does not claim the code auto-applies or that it unlocks a specific percent off.',
    url: site.lucid.url,
    isAffiliate: true,
    affiliateCode: site.lucid.code,
  },
  {
    id: 'bulenox',
    name: 'Bulenox',
    category: 'Prop Firms',
    useCase: 'Another futures evaluation option I keep in the mix for funded-account work.',
    whyUseful: 'Useful as a comparison point when I am weighing evaluation rules, cost and payout conditions.',
    whoItSuits: 'Day traders who already have a plan and want a second firm rather than a first lesson in futures.',
    honestNote: 'No prop firm is a shortcut. Compare drawdown rules and payout terms yourself. Code DEGENIUS if the site asks for a referral code.',
    url: site.bulenox.url,
    isAffiliate: true,
    affiliateCode: site.bulenox.code,
  },
  {
    id: 'vest-markets',
    name: 'Vest Markets',
    category: 'Prop Firms',
    useCase: 'Vest Capital prop firm. Funded accounts across stocks, indices, commodities, FX and crypto. Code SEDEGENIUSLIQUIDITY.',
    whyUseful: 'A comparison point when the account covers more than index futures and you still want to read the rulebook before you pay.',
    whoItSuits: 'Traders who already have a process and will treat a multi-asset firm as a different product from an NQ evaluation.',
    honestNote: 'These are Vest Markets accounts, not a CME futures evaluation. Rules, payouts and fees change. Read the current terms on Vest Markets before you pay. The referral code is SEDEGENIUSLIQUIDITY if checkout asks for one. This site does not claim the code auto-applies or that it unlocks a specific percent off.',
    url: site.vestMarkets.url,
    isAffiliate: true,
    affiliateCode: site.vestMarkets.code,
  },
  {
    id: 'topstep',
    name: 'Topstep',
    category: 'Prop Firms',
    useCase: 'One of the longer-standing funded futures firms I have used as a reference point.',
    whyUseful: 'The Combine-style evaluation is widely documented, which makes it easier to compare against other firms.',
    whoItSuits: 'Traders who want a well-known rule set and are willing to pay for a structured evaluation.',
    honestNote: 'Not an affiliate link. Popular does not mean easy. Read the current Combine rules before you start.',
    url: 'https://www.topstep.com/',
    isAffiliate: false,
  },
  {
    id: 'tradeify',
    name: 'Tradeify',
    category: 'Prop Firms',
    useCase: 'An evaluation firm I have looked at for funded futures accounts.',
    whyUseful: 'Another data point when comparing cost, consistency rules and payout speed.',
    whoItSuits: 'Traders already comparing several firms rather than committing on a social-media recommendation.',
    honestNote: 'Not an affiliate link. Terms move. Confirm the live rulebook on their site.',
    url: 'https://tradeify.co/',
    isAffiliate: false,
  },
  {
    id: 'apex',
    name: 'Apex Trader Funding',
    category: 'Prop Firms',
    useCase: 'A widely used futures evaluation firm I have used as a comparison.',
    whyUseful: 'Frequent promotions and a large trader base make it a common benchmark, for better and worse.',
    whoItSuits: 'Traders who will read trailing-drawdown rules carefully and not treat a sale price as a signal.',
    honestNote: 'Not an affiliate link. Evaluation rules can change quickly. Check the current terms directly.',
    url: 'https://apextraderfunding.com/',
    isAffiliate: false,
  },
  {
    id: 'alpha',
    name: 'Alpha Futures',
    category: 'Prop Firms',
    useCase: 'A UK-based futures evaluation firm I keep on the shortlist.',
    whyUseful: 'Useful to compare a UK firm against US-centric evaluation rules.',
    whoItSuits: 'UK traders who want to read a local firm\'s terms alongside the usual US names.',
    honestNote: 'Not an affiliate link. Confirm current plans, platforms and payout terms on their site.',
    url: 'https://alpha-futures.com/',
    isAffiliate: false,
  },
  {
    id: 'playbit-classroom',
    name: 'PlayBit',
    category: 'Education & Community',
    useCase: 'A trading education Discord server covering futures, day trading, options, stocks and crypto. Their own motto is "Education First, Profit Second." Membership is handled through Whop.',
    whyUseful: 'Structured education in one Discord server is more useful than scattered clips if you actually do the work.',
    whoItSuits: 'Traders who want structured education and are willing to practice, not people looking for a signal service.',
    honestNote: 'Education is not a payout. Results depend on whether you apply the material with discipline. This is an affiliate link.',
    url: site.playbitClassroom.url,
    isAffiliate: true,
    ctaLabel: 'See PlayBit',
  },
  {
    id: 'playbit-bots',
    name: 'PlayBit trading bots',
    category: 'Education & Community',
    useCase: 'A separate PlayBit product for people who want to study automated tools. I list it so it is not confused with the main PlayBit Discord membership.',
    whyUseful: 'Automation can help you observe a process. It does not replace judgement or risk limits.',
    whoItSuits: 'Traders who already understand that a bot is a tool, not an income plan.',
    honestNote: 'This is not a claim that bots produce prop-firm payouts, pass evaluations, or withdraw funded-account profits. Bots are a separate product from the main PlayBit Discord membership. This is an affiliate link.',
    url: site.playbitBots.url,
    isAffiliate: true,
    ctaLabel: 'View PlayBit bots',
  },
  {
    id: 'tradingthings',
    name: 'TradingThings.io',
    category: 'Trading Software',
    useCase: 'My main trading platform. I connect my Rithmic accounts to it, use the free built-in copy trader to run several prop accounts at once, and journal my trades there.',
    whyUseful: 'Trading, copying across accounts and journaling all happen in one place.',
    whoItSuits: 'Futures traders on Rithmic-based prop accounts who manage more than one account.',
    honestNote: 'Not an affiliate link. Check current features and pricing on their site.',
    url: 'https://tradingthings.io/',
    isAffiliate: false,
  },
  {
    id: 'tradingview',
    name: 'TradingView',
    category: 'Trading Software',
    useCase: 'Main charting platform for NQ, and occasional ES or GC, across London and New York sessions.',
    whyUseful: 'Clean charts, replay, and enough indicators without turning the screen into a video game.',
    whoItSuits: 'Day traders who want a serious chart first and extras second.',
    honestNote: 'Not an affiliate link. The free plan covers a lot. Paid plans are optional, not a personality.',
    url: 'https://www.tradingview.com/',
    isAffiliate: false,
  },
  {
    id: 'chatgpt',
    name: 'ChatGPT',
    category: 'AI & Productivity',
    useCase: 'Used for planning content, structuring journal notes and general research.',
    whyUseful: 'A useful drafting partner when I already know what I think.',
    whoItSuits: 'People who will edit the output instead of publishing the first draft.',
    honestNote: 'Not an affiliate link. It does not trade for me and it does not replace a journal.',
    url: 'https://chatgpt.com/',
    isAffiliate: false,
  },
  {
    id: 'claude',
    name: 'Claude',
    category: 'AI & Productivity',
    useCase: 'Used for longer structured writing.',
    whyUseful: 'Helpful for careful edits when the work is already scoped.',
    whoItSuits: 'Builders who stay responsible for what ships.',
    honestNote: 'Not an affiliate link. Treated as a tool, not as the author of the trading decisions.',
    url: 'https://claude.ai/',
    isAffiliate: false,
  },
  {
    id: 'grok-bot-ops',
    name: 'Grok Bot (content and site)',
    category: 'AI & Productivity',
    useCase: 'An AI assistant team that helps run the Degenius Liquidity side: drafting scripts and captions, researching what is moving in trading content, and building and maintaining this website.',
    whyUseful: 'It does the legwork so I can review and approve instead of juggling tools.',
    whoItSuits: 'Solo creators who want help with the busywork but still sign off on everything that goes out.',
    honestNote: 'Not an affiliate link. It helps with the business side. It does not trade for me, and every post and site change is reviewed by me first.',
    url: 'https://x.ai/grok',
    ctaLabel: 'Try Grok',
    isAffiliate: false,
  },
  {
    id: 'grok-bot-analysis',
    name: 'Grok Bot (market analysis)',
    category: 'AI & Productivity',
    useCase: 'A separate AI assistant I use as a second pair of eyes on futures charts and session planning.',
    whyUseful: 'Useful for talking through structure and risk before a session, and reviewing trades after.',
    whoItSuits: 'Traders who already have their own plan and want a sounding board, not signals to copy.',
    honestNote: 'Not an affiliate link and not a signal service. It does not place trades. Every decision and every loss is mine.',
    url: 'https://x.ai/grok',
    ctaLabel: 'Try Grok',
    isAffiliate: false,
  },
  {
    id: 'capcut',
    name: 'CapCut',
    category: 'AI & Productivity',
    useCase: 'Editor for short-form trading clips on TikTok.',
    whyUseful: 'Fast enough for short notes without a production studio.',
    whoItSuits: 'Creators who need a simple cut, caption and export loop.',
    honestNote: 'Not an affiliate link. Fine for short clips. Not a substitute for a real edit if the work gets heavier.',
    url: 'https://www.capcut.com/',
    isAffiliate: false,
  },
  {
    id: 'obs',
    name: 'OBS Studio',
    category: 'AI & Productivity',
    useCase: 'Records screen sessions when I want a clean capture of charts and notes.',
    whyUseful: 'Free, reliable, and boring in the best way.',
    whoItSuits: 'Anyone who needs a local recording tool without a subscription.',
    honestNote: 'Not an affiliate link. Takes a little setup. Worth it once it is set.',
    url: 'https://obsproject.com/',
    isAffiliate: false,
  },
]

export const toolkitCategories: ToolkitCategory[] = [
  'Prop Firms',
  'Trading Software',
  'Education & Community',
  'AI & Productivity',
  'Hardware & Desk Setup',
]

export const toolkitPreviewIds = ['playbit-classroom', 'lucid', 'bulenox'] as const
