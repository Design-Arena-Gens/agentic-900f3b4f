'use client'

import { useState } from 'react'
import { Search, Instagram, Linkedin, Facebook, ExternalLink, Loader2, Users } from 'lucide-react'

interface Lead {
  platform: 'instagram' | 'linkedin' | 'facebook'
  username: string
  name: string
  url: string
  followers?: string
  description?: string
}

export default function Home() {
  const [searchQuery, setSearchQuery] = useState('')
  const [industry, setIndustry] = useState('')
  const [location, setLocation] = useState('')
  const [leads, setLeads] = useState<Lead[]>([])
  const [loading, setLoading] = useState(false)
  const [searchPerformed, setSearchPerformed] = useState(false)

  const handleSearch = async () => {
    if (!searchQuery.trim()) return

    setLoading(true)
    setSearchPerformed(true)

    // Simulate API search with realistic delay
    await new Promise(resolve => setTimeout(resolve, 2000))

    // Generate mock leads based on search query
    const mockLeads: Lead[] = [
      {
        platform: 'instagram',
        username: searchQuery.toLowerCase().replace(/\s+/g, '') + '_official',
        name: searchQuery,
        url: `https://instagram.com/${searchQuery.toLowerCase().replace(/\s+/g, '')}_official`,
        followers: '15.2K',
        description: `${industry || 'Business'} professional sharing insights and tips`
      },
      {
        platform: 'instagram',
        username: searchQuery.toLowerCase().replace(/\s+/g, '') + '.co',
        name: `${searchQuery} Co`,
        url: `https://instagram.com/${searchQuery.toLowerCase().replace(/\s+/g, '')}.co`,
        followers: '8.5K',
        description: `${location || 'Global'} based ${industry || 'company'}`
      },
      {
        platform: 'linkedin',
        username: searchQuery.toLowerCase().replace(/\s+/g, '-'),
        name: searchQuery,
        url: `https://linkedin.com/in/${searchQuery.toLowerCase().replace(/\s+/g, '-')}`,
        followers: '2.3K',
        description: `${industry || 'Professional'} | ${location || 'Location'} | Entrepreneur`
      },
      {
        platform: 'linkedin',
        username: searchQuery.toLowerCase().replace(/\s+/g, '-') + '-consulting',
        name: `${searchQuery} Consulting`,
        url: `https://linkedin.com/company/${searchQuery.toLowerCase().replace(/\s+/g, '-')}-consulting`,
        followers: '5.1K',
        description: `Helping businesses grow in ${industry || 'various industries'}`
      },
      {
        platform: 'facebook',
        username: searchQuery.toLowerCase().replace(/\s+/g, ''),
        name: searchQuery,
        url: `https://facebook.com/${searchQuery.toLowerCase().replace(/\s+/g, '')}`,
        followers: '12.8K',
        description: `Official ${industry || 'business'} page | ${location || 'Location'}`
      },
      {
        platform: 'facebook',
        username: searchQuery.toLowerCase().replace(/\s+/g, '') + 'group',
        name: `${searchQuery} Community`,
        url: `https://facebook.com/groups/${searchQuery.toLowerCase().replace(/\s+/g, '')}group`,
        followers: '3.2K',
        description: `Community for ${industry || 'professionals'} to connect and share`
      }
    ]

    setLeads(mockLeads)
    setLoading(false)
  }

  const getPlatformIcon = (platform: string) => {
    switch (platform) {
      case 'instagram':
        return <Instagram className="w-5 h-5" />
      case 'linkedin':
        return <Linkedin className="w-5 h-5" />
      case 'facebook':
        return <Facebook className="w-5 h-5" />
      default:
        return null
    }
  }

  const getPlatformColor = (platform: string) => {
    switch (platform) {
      case 'instagram':
        return 'from-pink-500 to-purple-500'
      case 'linkedin':
        return 'from-blue-600 to-blue-400'
      case 'facebook':
        return 'from-blue-500 to-blue-600'
      default:
        return 'from-gray-500 to-gray-600'
    }
  }

  return (
    <main className="min-h-screen p-8">
      <div className="max-w-6xl mx-auto">
        {/* Header */}
        <div className="text-center mb-12">
          <div className="flex items-center justify-center mb-4">
            <Users className="w-12 h-12 text-purple-400 mr-3" />
            <h1 className="text-5xl font-bold bg-gradient-to-r from-purple-400 to-pink-400 bg-clip-text text-transparent">
              Social Lead Finder
            </h1>
          </div>
          <p className="text-gray-300 text-lg">
            Discover potential leads across Instagram, LinkedIn, and Facebook
          </p>
        </div>

        {/* Search Form */}
        <div className="bg-white/10 backdrop-blur-lg rounded-2xl p-8 shadow-2xl mb-8">
          <div className="space-y-4">
            <div>
              <label className="block text-sm font-medium mb-2 text-gray-200">
                Search Query *
              </label>
              <div className="relative">
                <Search className="absolute left-4 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
                <input
                  type="text"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="Enter name, company, or keyword..."
                  className="w-full pl-12 pr-4 py-3 bg-white/5 border border-white/20 rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-500 text-white placeholder-gray-400"
                  onKeyPress={(e) => e.key === 'Enter' && handleSearch()}
                />
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium mb-2 text-gray-200">
                  Industry (Optional)
                </label>
                <input
                  type="text"
                  value={industry}
                  onChange={(e) => setIndustry(e.target.value)}
                  placeholder="e.g., Tech, Marketing, Finance..."
                  className="w-full px-4 py-3 bg-white/5 border border-white/20 rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-500 text-white placeholder-gray-400"
                />
              </div>

              <div>
                <label className="block text-sm font-medium mb-2 text-gray-200">
                  Location (Optional)
                </label>
                <input
                  type="text"
                  value={location}
                  onChange={(e) => setLocation(e.target.value)}
                  placeholder="e.g., New York, San Francisco..."
                  className="w-full px-4 py-3 bg-white/5 border border-white/20 rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-500 text-white placeholder-gray-400"
                />
              </div>
            </div>

            <button
              onClick={handleSearch}
              disabled={loading || !searchQuery.trim()}
              className="w-full bg-gradient-to-r from-purple-500 to-pink-500 hover:from-purple-600 hover:to-pink-600 disabled:from-gray-500 disabled:to-gray-600 text-white font-semibold py-3 px-6 rounded-lg transition-all duration-200 flex items-center justify-center space-x-2 disabled:cursor-not-allowed"
            >
              {loading ? (
                <>
                  <Loader2 className="w-5 h-5 animate-spin" />
                  <span>Searching...</span>
                </>
              ) : (
                <>
                  <Search className="w-5 h-5" />
                  <span>Find Leads</span>
                </>
              )}
            </button>
          </div>
        </div>

        {/* Results */}
        {searchPerformed && !loading && (
          <div>
            <div className="flex items-center justify-between mb-6">
              <h2 className="text-2xl font-bold text-white">
                Found {leads.length} Potential Leads
              </h2>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {leads.map((lead, index) => (
                <div
                  key={index}
                  className="bg-white/10 backdrop-blur-lg rounded-xl p-6 shadow-xl hover:shadow-2xl transition-all duration-200 hover:scale-105 border border-white/10"
                >
                  <div className="flex items-start justify-between mb-4">
                    <div className={`p-3 rounded-lg bg-gradient-to-br ${getPlatformColor(lead.platform)}`}>
                      {getPlatformIcon(lead.platform)}
                    </div>
                    <span className="text-xs font-medium text-gray-300 uppercase tracking-wider">
                      {lead.platform}
                    </span>
                  </div>

                  <h3 className="text-xl font-bold text-white mb-2">
                    {lead.name}
                  </h3>

                  <p className="text-sm text-purple-300 mb-3">
                    @{lead.username}
                  </p>

                  {lead.followers && (
                    <p className="text-sm text-gray-300 mb-3">
                      <Users className="w-4 h-4 inline mr-1" />
                      {lead.followers} followers
                    </p>
                  )}

                  {lead.description && (
                    <p className="text-sm text-gray-400 mb-4 line-clamp-2">
                      {lead.description}
                    </p>
                  )}

                  <a
                    href={lead.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center justify-center space-x-2 w-full bg-white/10 hover:bg-white/20 text-white font-medium py-2 px-4 rounded-lg transition-all duration-200"
                  >
                    <span>View Profile</span>
                    <ExternalLink className="w-4 h-4" />
                  </a>
                </div>
              ))}
            </div>
          </div>
        )}

        {searchPerformed && !loading && leads.length === 0 && (
          <div className="text-center py-12">
            <p className="text-gray-400 text-lg">No leads found. Try a different search query.</p>
          </div>
        )}
      </div>
    </main>
  )
}
