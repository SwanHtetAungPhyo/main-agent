import { Eye } from 'lucide-react'
import type { Message } from '../../types/dashboard'

interface MarkdownDemoProps {
    onAddMessage: (message: Message) => void
}

const MarkdownDemo = ({ onAddMessage }: MarkdownDemoProps) => {
    
    // Dark theme only
    const textSecondary = 'text-zinc-400'
    const hoverBg = 'hover:bg-zinc-800'
    const borderClass = 'border-zinc-800'

    const demoMarkdown = `# 📊 Comprehensive Portfolio Analysis Report

## Executive Summary

Your portfolio demonstrates **strong performance** with balanced risk exposure across multiple sectors. Here's a detailed breakdown of your current position:

### 📈 Performance Metrics

| Metric | Value | Benchmark | Status |
|--------|-------|-----------|--------|
| **Total Return** | +12.5% | +8.2% | ✅ Outperforming |
| **Sharpe Ratio** | 1.34 | 1.12 | ✅ Excellent |
| **Beta** | 0.85 | 1.00 | ✅ Lower Risk |
| **Max Drawdown** | -8.2% | -12.1% | ✅ Controlled |

### 🎯 Asset Allocation

#### Current Allocation
- **Technology**: 35% 📱
- **Healthcare**: 20% 🏥  
- **Financial Services**: 15% 🏦
- **Consumer Goods**: 12% 🛍️
- **Energy**: 10% ⚡
- **Real Estate**: 8% 🏠

#### Recommended Adjustments

> **Action Required**: Consider rebalancing to optimize risk-adjusted returns

1. **Reduce Technology Exposure**
   - Current: 35% → Target: 30%
   - Reason: Overconcentration risk

2. **Increase Defensive Positions**
   - Add 5% to Consumer Staples
   - Add 3% to Utilities

3. **International Diversification**
   - Consider 10% allocation to emerging markets
   - Focus on Asia-Pacific growth opportunities

### 🔍 Risk Analysis

#### Key Risk Factors
- **Concentration Risk**: High tech exposure
- **Interest Rate Sensitivity**: 15% of holdings sensitive to rate changes
- **Currency Exposure**: 12% international holdings

#### Mitigation Strategies
\`\`\`python
# Risk calculation example
portfolio_beta = 0.85
market_volatility = 0.16
portfolio_volatility = portfolio_beta * market_volatility
print(f"Expected Portfolio Volatility: {portfolio_volatility:.1%}")
\`\`\`

### 📊 Sector Performance Analysis

#### Top Performers (YTD)
1. **AAPL** - Apple Inc. (+28.5%) 🍎
2. **MSFT** - Microsoft Corp. (+22.1%) 💻
3. **JNJ** - Johnson & Johnson (+18.7%) 💊

#### Underperformers
1. **XOM** - Exxon Mobil (-5.2%) ⛽
2. **GE** - General Electric (-2.1%) ⚙️

### 🌟 Key Recommendations

#### Immediate Actions (Next 30 Days)
- [ ] Rebalance tech allocation
- [ ] Research emerging market ETFs
- [ ] Review dividend-paying stocks

#### Medium-term Strategy (3-6 Months)
- [ ] Implement systematic rebalancing
- [ ] Consider ESG investments
- [ ] Evaluate international exposure

#### Long-term Goals (1+ Years)
- [ ] Build defensive positions
- [ ] Explore alternative investments
- [ ] Tax-loss harvesting opportunities

---

### 📞 Next Steps

**Schedule a Review**: Contact your financial advisor to discuss these recommendations in detail.

**Risk Disclaimer**: *This analysis is for informational purposes only and should not be considered as financial advice. Past performance does not guarantee future results.*

---

*Report generated on ${new Date().toLocaleDateString()} | Powered by Kinos AI*`

    const handleShowDemo = () => {
        const demoMessage: Message = {
            role: 'assistant',
            content: demoMarkdown,
            timestamp: new Date()
        }
        onAddMessage(demoMessage)
    }

    return (
        <button
            onClick={handleShowDemo}
            className={`flex items-center space-x-2 px-3 py-2 ${borderClass} border rounded-lg ${hoverBg} transition-all text-sm ${textSecondary}`}
            title="Show markdown formatting demo"
        >
            <Eye className="h-4 w-4" />
            <span>Markdown Demo</span>
        </button>
    )
}

export default MarkdownDemo