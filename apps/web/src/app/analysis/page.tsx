'use client'

import { useTranslation } from '@/hooks/useTranslation'
import { Card } from '@/components/ui/Card'
import { Button } from '@/components/ui/Button'

export default function AssetAnalysisPage() {
  const { t } = useTranslation()

  return (
    <div className="min-h-screen bg-gray-950 py-8">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-white">{t('analysis.title')}</h1>
          <p className="mt-2 text-gray-400">{t('analysis.demo')}</p>
        </div>

        {/* 资产概览 */}
        <div className="mb-8 grid grid-cols-1 gap-6 md:grid-cols-3">
          <Card className="p-6">
            <div className="mb-4 flex items-center justify-between">
              <h3 className="text-lg font-semibold text-white">{t('dashboard.totalValue')}</h3>
              <span className="text-2xl">💰</span>
            </div>
            <p className="mb-2 text-3xl font-bold text-white">$12,458.32</p>
            <p className="text-sm text-green-400">+5.2% (24h)</p>
          </Card>

          <Card className="p-6">
            <div className="mb-4 flex items-center justify-between">
              <h3 className="text-lg font-semibold text-white">{t('analysis.totalProfit')}</h3>
              <span className="text-2xl">📊</span>
            </div>
            <p className="mb-2 text-3xl font-bold text-green-400">+$1,234.56</p>
            <p className="text-sm text-gray-400">{t('analysis.annualizedReturn')}: 18.5%</p>
          </Card>

          <Card className="p-6">
            <div className="mb-4 flex items-center justify-between">
              <h3 className="text-lg font-semibold text-white">{t('analysis.riskRating')}</h3>
              <span className="text-2xl">🛡️</span>
            </div>
            <p className="mb-2 text-3xl font-bold text-yellow-400">{t('analysis.lowMedium')}</p>
            <p className="text-sm text-gray-400">{t('analysis.openRisks')}</p>
          </Card>
        </div>

        {/* 盈亏分析 */}
        <Card className="mb-8 p-6">
          <h2 className="mb-6 text-xl font-bold text-white">{t('dashboard.profitTab')}</h2>

          <div className="space-y-4">
            {/* 持仓盈亏 */}
            <div className="flex items-center justify-between rounded-lg bg-gray-800 p-4">
              <div>
                <p className="font-medium text-white">{t('analysis.unrealized')}</p>
                <p className="mt-1 text-sm text-gray-400">{t('analysis.unrealizedHint')}</p>
              </div>
              <div className="text-right">
                <p className="text-xl font-bold text-green-400">+$856.32</p>
                <p className="text-sm text-gray-400">+7.4%</p>
              </div>
            </div>

            {/* 历史交易盈亏 */}
            <div className="flex items-center justify-between rounded-lg bg-gray-800 p-4">
              <div>
                <p className="font-medium text-white">{t('analysis.realized')}</p>
                <p className="mt-1 text-sm text-gray-400">{t('analysis.realizedHint')}</p>
              </div>
              <div className="text-right">
                <p className="text-xl font-bold text-green-400">+$378.24</p>
                <p className="text-sm text-gray-400">{t('analysis.winRate')}: 68%</p>
              </div>
            </div>

            {/* DeFi 收益 */}
            <div className="flex items-center justify-between rounded-lg bg-gray-800 p-4">
              <div>
                <p className="font-medium text-white">{t('analysis.defiReturns')}</p>
                <p className="mt-1 text-sm text-gray-400">{t('analysis.defiHint')}</p>
              </div>
              <div className="text-right">
                <p className="text-xl font-bold text-green-400">+$124.56</p>
                <p className="text-sm text-gray-400">{t('analysis.annualized')}: 15.2%</p>
              </div>
            </div>
          </div>
        </Card>

        {/* 风险诊断 */}
        <Card className="mb-8 p-6">
          <h2 className="mb-6 text-xl font-bold text-white">{t('dashboard.riskTab')}</h2>

          <div className="space-y-4">
            {/* 高危代币警告 */}
            <div className="rounded-lg border border-red-500/30 bg-red-500/10 p-4">
              <div className="flex items-start gap-3">
                <span className="text-2xl">⚠️</span>
                <div className="flex-1">
                  <div className="mb-2 flex items-center justify-between">
                    <h3 className="font-semibold text-white">{t('analysis.riskyToken')}</h3>
                    <span className="rounded bg-red-500 px-2 py-1 text-xs text-white">
                      {t('analysis.highRisk')}
                    </span>
                  </div>
                  <p className="mb-3 text-sm text-gray-300">{t('analysis.tokenHint')}</p>
                  <Button variant="outline" size="sm">
                    {t('analysis.review')}
                  </Button>
                </div>
              </div>
            </div>

            {/* 无限授权警告 */}
            <div className="rounded-lg border border-yellow-500/30 bg-yellow-500/10 p-4">
              <div className="flex items-start gap-3">
                <span className="text-2xl">⚡</span>
                <div className="flex-1">
                  <div className="mb-2 flex items-center justify-between">
                    <h3 className="font-semibold text-white">{t('analysis.unlimitedApproval')}</h3>
                    <span className="rounded bg-yellow-500 px-2 py-1 text-xs text-white">
                      {t('analysis.mediumRisk')}
                    </span>
                  </div>
                  <p className="mb-3 text-sm text-gray-300">{t('analysis.approvalHint')}</p>
                  <Button variant="outline" size="sm">
                    {t('analysis.viewDetails')}
                  </Button>
                </div>
              </div>
            </div>

            {/* 安全提示 */}
            <div className="rounded-lg border border-green-500/30 bg-green-500/10 p-4">
              <div className="flex items-start gap-3">
                <span className="text-2xl">✅</span>
                <div className="flex-1">
                  <h3 className="mb-2 font-semibold text-white">{t('analysis.assetSafety')}</h3>
                  <p className="text-sm text-gray-300">{t('analysis.assetSafetyHint')}</p>
                </div>
              </div>
            </div>
          </div>
        </Card>

        {/* 收益优化建议 */}
        <Card className="p-6">
          <h2 className="mb-6 text-xl font-bold text-white">{t('analysis.yieldSuggestions')}</h2>

          <div className="space-y-4">
            {/* 建议1 */}
            <div className="rounded-lg bg-gray-800 p-4">
              <div className="flex items-start gap-3">
                <span className="text-2xl">💡</span>
                <div className="flex-1">
                  <h3 className="mb-2 font-semibold text-white">{t('analysis.idleAssets')}</h3>
                  <p className="mb-3 text-sm text-gray-300">{t('analysis.idleHint')}</p>
                  <div className="flex items-center gap-3">
                    <Button size="sm">{t('strategy.execute')}</Button>
                    <Button variant="outline" size="sm">
                      {t('analysis.viewDetails')}
                    </Button>
                  </div>
                </div>
              </div>
            </div>

            {/* 建议2 */}
            <div className="rounded-lg bg-gray-800 p-4">
              <div className="flex items-start gap-3">
                <span className="text-2xl">💡</span>
                <div className="flex-1">
                  <h3 className="mb-2 font-semibold text-white">{t('analysis.liquidity')}</h3>
                  <p className="mb-3 text-sm text-gray-300">{t('analysis.liquidityHint')}</p>
                  <div className="flex items-center gap-3">
                    <Button size="sm">{t('strategy.execute')}</Button>
                    <Button variant="outline" size="sm">
                      {t('analysis.viewDetails')}
                    </Button>
                  </div>
                </div>
              </div>
            </div>

            {/* 建议3 */}
            <div className="rounded-lg bg-gray-800 p-4">
              <div className="flex items-start gap-3">
                <span className="text-2xl">💡</span>
                <div className="flex-1">
                  <h3 className="mb-2 font-semibold text-white">{t('analysis.rebalance')}</h3>
                  <p className="mb-3 text-sm text-gray-300">{t('analysis.rebalanceHint')}</p>
                  <div className="flex items-center gap-3">
                    <Button size="sm">{t('analysis.viewPlan')}</Button>
                    <Button variant="outline" size="sm">
                      {t('analysis.dismiss')}
                    </Button>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </Card>
      </div>
    </div>
  )
}
