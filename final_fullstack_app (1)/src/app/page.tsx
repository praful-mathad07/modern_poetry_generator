'use client'

import { useState } from 'react'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select'
import { Textarea } from '@/components/ui/textarea'
import { Badge } from '@/components/ui/badge'
import { Separator } from '@/components/ui/separator'
import { Download, Sparkles, Languages, Palette } from 'lucide-react'
import { useToast } from '@/hooks/use-toast'

interface GeneratedPoetry {
  text: string
  language: string
  theme: string
}

export default function Home() {
  const [selectedLanguage, setSelectedLanguage] = useState('hindi')
  const [theme, setTheme] = useState('romance')
  const [customPrompt, setCustomPrompt] = useState('')
  const [isGenerating, setIsGenerating] = useState(false)
  const [generatedPoetry, setGeneratedPoetry] = useState<GeneratedPoetry | null>(null)
  const { toast } = useToast()

  const languages = [
    { value: 'hindi', label: 'हिन्दी', flag: '🇮🇳' },
    { value: 'english', label: 'English', flag: '🇬🇧' },
    { value: 'kannada', label: 'ಕನ್ನಡ', flag: '🇮🇳' },
    { value: 'marathi', label: 'मराठी', flag: '🇮🇳' }
  ]

  const themes = [
    { value: 'romance', label: 'रोमांस (Romance)', color: 'bg-pink-100 text-pink-800' },
    { value: 'nature', label: 'प्रकृति (Nature)', color: 'bg-green-100 text-green-800' },
    { value: 'spiritual', label: 'आध्यात्मिक (Spiritual)', color: 'bg-purple-100 text-purple-800' },
    { value: 'war', label: 'युद्ध (War)', color: 'bg-red-100 text-red-800' },
    { value: 'devotion', label: 'भक्ति (Devotion)', color: 'bg-orange-100 text-orange-800' },
    { value: 'royalty', label: 'राजशाही (Royalty)', color: 'bg-yellow-100 text-yellow-800' }
  ]

  const generatePoetry = async () => {
    if (!selectedLanguage) {
      toast({
        title: "Language Required",
        description: "Please select a language for poetry generation.",
        variant: "destructive"
      })
      return
    }

    setIsGenerating(true)
    try {
      const response = await fetch('/api/generate-poetry', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          language: selectedLanguage,
          theme: theme,
          customPrompt: customPrompt || undefined
        }),
      })

      if (!response.ok) {
        throw new Error('Failed to generate poetry')
      }

      const data = await response.json()
      setGeneratedPoetry({
        text: data.poetry,
        language: selectedLanguage,
        theme: theme
      })

      toast({
        title: "Poetry Generated!",
        description: "Your medieval poetry has been created successfully.",
      })
    } catch (error) {
      console.error('Error generating poetry:', error)
      toast({
        title: "Generation Failed",
        description: "Unable to generate poetry. Please try again.",
        variant: "destructive"
      })
    } finally {
      setIsGenerating(false)
    }
  }

  const downloadPoetry = () => {
    if (!generatedPoetry) return

    const element = document.createElement('a')
    const file = new Blob([generatedPoetry.text], { type: 'text/plain' })
    element.href = URL.createObjectURL(file)
    element.download = `medieval-poetry-${generatedPoetry.language}-${Date.now()}.txt`
    document.body.appendChild(element)
    element.click()
    document.body.removeChild(element)

    toast({
      title: "Download Started",
      description: "Your poetry is being downloaded.",
    })
  }

  const currentTheme = themes.find(t => t.value === theme)

  return (
    <div className="min-h-screen bg-gradient-to-br from-amber-50 via-orange-50 to-rose-50">
      {/* Decorative Header */}
      <div className="relative overflow-hidden bg-gradient-to-r from-amber-600 to-orange-600 text-white">
        <div className="absolute inset-0 bg-black opacity-20"></div>
        <div className="relative container mx-auto px-4 py-16 text-center">
          <div className="mb-6">
            <div className="inline-flex items-center justify-center w-20 h-20 bg-white/20 rounded-full backdrop-blur-sm mb-4">
              <Sparkles className="w-10 h-10" />
            </div>
          </div>
          <h1 className="text-4xl md:text-6xl font-bold mb-4 bg-clip-text text-transparent bg-gradient-to-r from-yellow-200 to-orange-200">
            Medieval Indian Poetry Generator
          </h1>
          <p className="text-xl text-orange-100 max-w-2xl mx-auto">
            Create beautiful classical poetry in multiple Indian languages with authentic medieval themes
          </p>
        </div>
        {/* Decorative Pattern */}
        <div className="absolute bottom-0 left-0 right-0 h-12 bg-gradient-to-t from-amber-50 to-transparent"></div>
      </div>

      <div className="container mx-auto px-4 py-12 max-w-6xl">
        <div className="grid lg:grid-cols-2 gap-8">
          {/* Left Panel - Controls */}
          <div className="space-y-6">
            {/* Language Selection */}
            <Card className="border-2 border-amber-200 shadow-lg">
              <CardHeader className="bg-gradient-to-r from-amber-100 to-orange-100">
                <CardTitle className="flex items-center gap-2 text-amber-900">
                  <Languages className="w-5 h-5" />
                  Select Language
                </CardTitle>
                <CardDescription>
                  Choose the language for your medieval poetry
                </CardDescription>
              </CardHeader>
              <CardContent className="pt-6">
                <Select value={selectedLanguage} onValueChange={setSelectedLanguage}>
                  <SelectTrigger className="text-lg h-12 border-2 border-amber-200 focus:border-amber-400">
                    <SelectValue placeholder="Select a language" />
                  </SelectTrigger>
                  <SelectContent>
                    {languages.map((lang) => (
                      <SelectItem key={lang.value} value={lang.value} className="text-lg py-3">
                        <div className="flex items-center gap-3">
                          <span className="text-2xl">{lang.flag}</span>
                          <span>{lang.label}</span>
                        </div>
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </CardContent>
            </Card>

            {/* Theme Selection */}
            <Card className="border-2 border-amber-200 shadow-lg">
              <CardHeader className="bg-gradient-to-r from-purple-100 to-pink-100">
                <CardTitle className="flex items-center gap-2 text-purple-900">
                  <Palette className="w-5 h-5" />
                  Select Theme
                </CardTitle>
                <CardDescription>
                  Choose a medieval theme for your poetry
                </CardDescription>
              </CardHeader>
              <CardContent className="pt-6">
                <div className="grid grid-cols-2 gap-3">
                  {themes.map((t) => (
                    <Button
                      key={t.value}
                      variant={theme === t.value ? "default" : "outline"}
                      className={`h-auto p-3 justify-start text-left ${
                        theme === t.value ? 'bg-gradient-to-r from-purple-600 to-pink-600' : 'hover:bg-purple-50'
                      }`}
                      onClick={() => setTheme(t.value)}
                    >
                      <div className="w-full">
                        <div className="font-medium text-sm">{t.label}</div>
                      </div>
                    </Button>
                  ))}
                </div>
                {currentTheme && (
                  <div className="mt-4">
                    <Badge className={currentTheme.color}>
                      Current: {currentTheme.label}
                    </Badge>
                  </div>
                )}
              </CardContent>
            </Card>

            {/* Custom Prompt */}
            <Card className="border-2 border-amber-200 shadow-lg">
              <CardHeader className="bg-gradient-to-r from-green-100 to-emerald-100">
                <CardTitle className="text-green-900">Custom Prompt (Optional)</CardTitle>
                <CardDescription>
                  Add specific details or topics for your poetry
                </CardDescription>
              </CardHeader>
              <CardContent className="pt-6">
                <Textarea
                  placeholder="e.g., A poem about monsoon in Rajasthan, or A verse about Krishna's flute..."
                  value={customPrompt}
                  onChange={(e) => setCustomPrompt(e.target.value)}
                  className="min-h-24 border-2 border-green-200 focus:border-green-400 resize-none"
                />
              </CardContent>
            </Card>

            {/* Generate Button */}
            <Button
              onClick={generatePoetry}
              disabled={isGenerating}
              className="w-full h-14 text-lg font-bold bg-gradient-to-r from-amber-600 to-orange-600 hover:from-amber-700 hover:to-orange-700 text-white shadow-lg"
            >
              {isGenerating ? (
                <div className="flex items-center gap-2">
                  <div className="animate-spin rounded-full h-5 w-5 border-b-2 border-white"></div>
                  Generating Poetry...
                </div>
              ) : (
                <div className="flex items-center gap-2">
                  <Sparkles className="w-5 h-5" />
                  Generate Medieval Poetry
                </div>
              )}
            </Button>
          </div>

          {/* Right Panel - Generated Poetry */}
          <div className="space-y-6">
            <Card className="border-2 border-amber-200 shadow-lg min-h-[400px]">
              <CardHeader className="bg-gradient-to-r from-indigo-100 to-purple-100">
                <CardTitle className="text-indigo-900">Generated Poetry</CardTitle>
                <CardDescription>
                  Your medieval Indian poetry will appear here
                </CardDescription>
              </CardHeader>
              <CardContent className="pt-6">
                {generatedPoetry ? (
                  <div className="space-y-4">
                    <div className="flex items-center justify-between">
                      <div className="flex gap-2">
                        <Badge variant="outline" className="text-sm">
                          {languages.find(l => l.value === generatedPoetry.language)?.flag}
                          {' '}
                          {languages.find(l => l.value === generatedPoetry.language)?.label}
                        </Badge>
                        <Badge className={themes.find(t => t.value === generatedPoetry.theme)?.color}>
                          {themes.find(t => t.value === generatedPoetry.theme)?.label}
                        </Badge>
                      </div>
                      <Button
                        onClick={downloadPoetry}
                        size="sm"
                        variant="outline"
                        className="flex items-center gap-2"
                      >
                        <Download className="w-4 h-4" />
                        Download
                      </Button>
                    </div>
                    <Separator />
                    <div className="p-6 bg-gradient-to-br from-amber-50 to-orange-50 rounded-lg border border-amber-200">
                      <pre className="whitespace-pre-wrap font-serif text-lg leading-relaxed text-amber-900">
                        {generatedPoetry.text}
                      </pre>
                    </div>
                  </div>
                ) : (
                  <div className="flex flex-col items-center justify-center h-64 text-muted-foreground">
                    <Sparkles className="w-12 h-12 mb-4 opacity-50" />
                    <p className="text-center">
                      Select a language and theme, then click generate to create your medieval poetry
                    </p>
                  </div>
                )}
              </CardContent>
            </Card>

            {/* Features Card */}
            <Card className="border-2 border-amber-200 shadow-lg">
              <CardHeader className="bg-gradient-to-r from-yellow-100 to-amber-100">
                <CardTitle className="text-yellow-900">Features</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="grid grid-cols-2 gap-4 text-sm">
                  <div className="flex items-center gap-2">
                    <div className="w-2 h-2 bg-green-500 rounded-full"></div>
                    <span>Multi-language Support</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <div className="w-2 h-2 bg-green-500 rounded-full"></div>
                    <span>Authentic Medieval Themes</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <div className="w-2 h-2 bg-green-500 rounded-full"></div>
                    <span>Easy Download</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <div className="w-2 h-2 bg-green-500 rounded-full"></div>
                    <span>Custom Prompts</span>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </div>
  )
}