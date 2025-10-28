interface FeedCardProps {
  id: string
  type: 'transcript' | 'icebreaker'
  title: string
  description: string
  date?: string
  analysis: any
  created_at: string
}

export default function FeedCard({ type, title, description, date, analysis, created_at }: FeedCardProps) {
  const formatDate = (dateStr: string) => {
    if (!dateStr) return 'Unknown date'
    const date = new Date(dateStr)
    return date.toLocaleDateString('en-US', { 
      year: 'numeric', 
      month: 'short', 
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit'
    })
  }

  const getTypeConfig = () => {
    if (type === 'transcript') {
      return {
        icon: (
          <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
          </svg>
        ),
        bgColor: 'bg-blue-50',
        iconColor: 'text-blue-600',
        borderColor: 'border-blue-200',
        badgeColor: 'bg-blue-100 text-blue-800'
      }
    } else {
      return {
        icon: (
          <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8h2a2 2 0 012 2v6a2 2 0 01-2 2h-2v4l-4-4H9a1.994 1.994 0 01-1.414-.586m0 0L11 14h4a2 2 0 002-2V6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2v4l.586-.586z" />
          </svg>
        ),
        bgColor: 'bg-emerald-50',
        iconColor: 'text-emerald-600',
        borderColor: 'border-emerald-200',
        badgeColor: 'bg-emerald-100 text-emerald-800'
      }
    }
  }

  const config = getTypeConfig()

  return (
    <div className={`bg-white/80 backdrop-blur-sm rounded-2xl shadow-lg border-2 ${config.borderColor} p-6 hover:shadow-xl transition-all duration-200 transform hover:scale-[1.01]`}>
      {/* Header */}
      <div className="flex items-start justify-between mb-6">
        <div className="flex items-start space-x-4">
          <div className={`${config.bgColor} p-3 rounded-xl ${config.iconColor}`}>
            {config.icon}
          </div>
          <div className="flex-1">
            <div className="flex items-center space-x-3 mb-2">
              <h3 className="text-xl font-bold text-gray-900">{title}</h3>
              <span className={`px-3 py-1 rounded-full text-xs font-medium ${config.badgeColor}`}>
                {type === 'transcript' ? 'Transcript Analysis' : 'Icebreaker'}
              </span>
            </div>
            {description && (
              <p className="text-gray-600 font-medium">{description}</p>
            )}
            {date && (
              <p className="text-sm text-gray-500 mt-1">Meeting Date: {date}</p>
            )}
          </div>
        </div>
        <div className="text-right">
          <span className="text-sm text-gray-500">{formatDate(created_at)}</span>
        </div>
      </div>

      {/* Analysis Content */}
      <div className="space-y-4">
        <div className="bg-gradient-to-r from-gray-50 to-gray-100/50 rounded-xl p-5 border border-gray-200">
          <div className="flex items-center mb-3">
            <svg className="w-5 h-5 text-gray-600 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m2.828 9.9a5 5 0 117.072 0l-.548.547A3.374 3.374 0 0014 18.469V19a2 2 0 11-4 0v-.531c0-.895-.356-1.754-.988-2.386l-.548-.547z" />
            </svg>
            <h4 className="font-semibold text-gray-900">AI Analysis</h4>
          </div>
          
          {analysis?.summary ? (
            <div className="prose prose-sm max-w-none">
              <div className="text-gray-700 whitespace-pre-wrap leading-relaxed">
                {analysis.summary}
              </div>
            </div>
          ) : (
            <div className="bg-yellow-50 border border-yellow-200 rounded-lg p-4">
              <div className="flex items-center">
                <svg className="w-5 h-5 text-yellow-600 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
                <p className="text-yellow-800 text-sm font-medium">
                  {typeof analysis === 'string' ? analysis : 'Analysis data format needs attention'}
                </p>
              </div>
            </div>
          )}
        </div>

        {/* Insights */}
        {analysis?.insights && Array.isArray(analysis.insights) && analysis.insights.length > 0 && (
          <div className="bg-blue-50 rounded-xl p-5 border border-blue-200">
            <div className="flex items-center mb-3">
              <svg className="w-5 h-5 text-blue-600 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
              </svg>
              <h4 className="font-semibold text-blue-900">Key Insights</h4>
            </div>
            <ul className="space-y-2">
              {analysis.insights.map((insight: string, index: number) => (
                <li key={index} className="text-sm text-blue-800 flex items-start">
                  <span className="w-2 h-2 bg-blue-500 rounded-full mt-2 mr-3 flex-shrink-0"></span>
                  <span className="leading-relaxed">{insight}</span>
                </li>
              ))}
            </ul>
          </div>
        )}
      </div>
    </div>
  )
}

