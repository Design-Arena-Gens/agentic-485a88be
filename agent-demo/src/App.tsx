import { useState } from 'react'
import './App.css'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs'
import { Code, Database, Globe, Search, Zap, FileCode, GitBranch, Terminal, Brain, Sparkles, CheckCircle } from 'lucide-react'

function App() {
  const [language, setLanguage] = useState<'en' | 'fa'>('fa')

  const translations = {
    fa: {
      title: 'ایجنت‌های هوشمند چه کارهایی می‌کنند؟',
      subtitle: 'کشف قابلیت‌های قدرتمند ایجنت‌های مبتنی بر هوش مصنوعی',
      mainCapabilities: 'قابلیت‌های اصلی',
      examples: 'نمونه‌ها',
      tryDemo: 'امتحان دمو',
      capabilities: {
        coding: {
          title: 'توسعه کد',
          description: 'ایجنت‌ها می‌توانند کد بنویسند، دیباگ کنند و بهینه‌سازی انجام دهند',
          examples: [
            'نوشتن کامپوننت‌های React',
            'ایجاد API‌های RESTful',
            'رفع باگ‌ها و بهینه‌سازی عملکرد',
            'نوشتن تست‌های خودکار'
          ]
        },
        database: {
          title: 'مدیریت پایگاه داده',
          description: 'طراحی، ایجاد و مدیریت پایگاه‌های داده',
          examples: [
            'طراحی اسکیمای دیتابیس',
            'نوشتن کوئری‌های پیچیده SQL',
            'بهینه‌سازی عملکرد دیتابیس',
            'مایگریشن داده‌ها'
          ]
        },
        web: {
          title: 'توسعه وب',
          description: 'ساخت و دیپلوی اپلیکیشن‌های وب کامل',
          examples: [
            'ساخت وب‌سایت‌های ریسپانسیو',
            'ادغام API‌های شخص ثالث',
            'پیاده‌سازی احراز هویت',
            'دیپلوی بر روی کلود'
          ]
        },
        automation: {
          title: 'اتوماسیون',
          description: 'خودکارسازی وظایف تکراری و گردش‌های کاری',
          examples: [
            'اسکریپت‌های اتوماسیون',
            'پردازش داده به صورت دسته‌ای',
            'تست‌های خودکار',
            'یکپارچه‌سازی CI/CD'
          ]
        },
        research: {
          title: 'تحقیق و تحلیل',
          description: 'جستجو، تحلیل و خلاصه‌سازی اطلاعات',
          examples: [
            'تحلیل کدبیس',
            'تحقیق فنی',
            'بررسی مستندات',
            'تحلیل داده‌ها'
          ]
        },
        ai: {
          title: 'یکپارچه‌سازی AI/ML',
          description: 'پیاده‌سازی راه‌حل‌های یادگیری ماشین',
          examples: [
            'آموزش مدل‌های ML',
            'پردازش زبان طبیعی',
            'تحلیل تصویر',
            'سیستم‌های توصیه‌گر'
          ]
        }
      },
      workflow: {
        title: 'گردش کار ایجنت',
        steps: [
          'دریافت درخواست از کاربر',
          'تحلیل و برنامه‌ریزی رویکرد',
          'اجرای وظایف با ابزارها',
          'آزمایش و تأیید نتایج',
          'تکرار تا کامل شدن'
        ]
      },
      benefits: {
        title: 'مزایای استفاده از ایجنت‌ها',
        list: [
          'افزایش بهره‌وری توسعه',
          'کاهش خطاهای انسانی',
          'اتوماسیون وظایف تکراری',
          'کدهای با کیفیت بالا',
          'توسعه سریع‌تر',
          'یادگیری و بهبود مداوم'
        ]
      }
    },
    en: {
      title: 'What Can Agents Do?',
      subtitle: 'Discover the powerful capabilities of AI-powered agents',
      mainCapabilities: 'Main Capabilities',
      examples: 'Examples',
      tryDemo: 'Try Demo',
      capabilities: {
        coding: {
          title: 'Code Development',
          description: 'Agents can write, debug, and optimize code',
          examples: [
            'Write React components',
            'Create RESTful APIs',
            'Fix bugs and optimize performance',
            'Write automated tests'
          ]
        },
        database: {
          title: 'Database Management',
          description: 'Design, create and manage databases',
          examples: [
            'Design database schemas',
            'Write complex SQL queries',
            'Optimize database performance',
            'Data migrations'
          ]
        },
        web: {
          title: 'Web Development',
          description: 'Build and deploy complete web applications',
          examples: [
            'Build responsive websites',
            'Integrate third-party APIs',
            'Implement authentication',
            'Deploy to cloud platforms'
          ]
        },
        automation: {
          title: 'Automation',
          description: 'Automate repetitive tasks and workflows',
          examples: [
            'Automation scripts',
            'Batch data processing',
            'Automated testing',
            'CI/CD integration'
          ]
        },
        research: {
          title: 'Research & Analysis',
          description: 'Search, analyze and summarize information',
          examples: [
            'Codebase analysis',
            'Technical research',
            'Documentation review',
            'Data analysis'
          ]
        },
        ai: {
          title: 'AI/ML Integration',
          description: 'Implement machine learning solutions',
          examples: [
            'Train ML models',
            'Natural language processing',
            'Image analysis',
            'Recommendation systems'
          ]
        }
      },
      workflow: {
        title: 'Agent Workflow',
        steps: [
          'Receive user request',
          'Analyze and plan approach',
          'Execute tasks with tools',
          'Test and verify results',
          'Iterate until complete'
        ]
      },
      benefits: {
        title: 'Benefits of Using Agents',
        list: [
          'Increased development productivity',
          'Reduced human errors',
          'Automate repetitive tasks',
          'High quality code',
          'Faster development',
          'Continuous learning and improvement'
        ]
      }
    }
  }

  const t = translations[language]

  const capabilityIcons = {
    coding: FileCode,
    database: Database,
    web: Globe,
    automation: Zap,
    research: Search,
    ai: Brain
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-purple-50" dir={language === 'fa' ? 'rtl' : 'ltr'}>
      {/* Header */}
      <header className="bg-white shadow-sm border-b">
        <div className="max-w-7xl mx-auto px-4 py-6 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center">
            <div className="flex items-center gap-3">
              <Sparkles className="w-8 h-8 text-blue-600" />
              <h1 className="text-3xl font-bold bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
                {language === 'fa' ? 'ایجنت‌های هوشمند' : 'AI Agents'}
              </h1>
            </div>
            <div className="flex gap-2">
              <Button
                variant={language === 'fa' ? 'default' : 'outline'}
                onClick={() => setLanguage('fa')}
                className={language === 'fa' ? '' : 'text-gray-600'}
              >
                فارسی
              </Button>
              <Button
                variant={language === 'en' ? 'default' : 'outline'}
                onClick={() => setLanguage('en')}
                className={language === 'en' ? '' : 'text-gray-600'}
              >
                English
              </Button>
            </div>
          </div>
        </div>
      </header>

      {/* Hero Section */}
      <section className="max-w-7xl mx-auto px-4 py-12 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="text-4xl font-bold text-gray-900 mb-4">
            {t.title}
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            {t.subtitle}
          </p>
        </div>

        {/* Main Capabilities Grid */}
        <div className="mb-16">
          <h3 className="text-2xl font-bold text-gray-900 mb-8 text-center">
            {t.mainCapabilities}
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {Object.entries(t.capabilities).map(([key, capability]) => {
              const Icon = capabilityIcons[key as keyof typeof capabilityIcons]
              return (
                <Card key={key} className="hover:shadow-lg transition-shadow duration-300 border-2 hover:border-blue-300">
                  <CardHeader>
                    <div className="flex items-center gap-3 mb-2">
                      <div className="p-2 bg-blue-100 rounded-lg">
                        <Icon className="w-6 h-6 text-blue-600" />
                      </div>
                      <CardTitle className="text-xl">{capability.title}</CardTitle>
                    </div>
                    <CardDescription className="text-base">
                      {capability.description}
                    </CardDescription>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-2">
                      <p className="text-sm font-semibold text-gray-700 mb-3">{t.examples}:</p>
                      {capability.examples.map((example, index) => (
                        <div key={index} className="flex items-start gap-2">
                          <CheckCircle className="w-4 h-4 text-green-600 mt-1 flex-shrink-0" />
                          <span className="text-sm text-gray-600">{example}</span>
                        </div>
                      ))}
                    </div>
                  </CardContent>
                </Card>
              )
            })}
          </div>
        </div>

        {/* Workflow Section */}
        <div className="mb-16">
          <Card className="bg-gradient-to-r from-blue-50 to-purple-50 border-2 border-blue-200">
            <CardHeader>
              <CardTitle className="text-2xl flex items-center gap-3">
                <GitBranch className="w-7 h-7 text-blue-600" />
                {t.workflow.title}
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-1 md:grid-cols-5 gap-4">
                {t.workflow.steps.map((step, index) => (
                  <div key={index} className="flex flex-col items-center text-center">
                    <div className="w-12 h-12 bg-blue-600 text-white rounded-full flex items-center justify-center font-bold text-lg mb-3">
                      {index + 1}
                    </div>
                    <p className="text-sm font-medium text-gray-700">{step}</p>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Benefits Section */}
        <div className="mb-16">
          <Card className="bg-gradient-to-r from-green-50 to-blue-50 border-2 border-green-200">
            <CardHeader>
              <CardTitle className="text-2xl flex items-center gap-3">
                <Sparkles className="w-7 h-7 text-green-600" />
                {t.benefits.title}
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                {t.benefits.list.map((benefit, index) => (
                  <div key={index} className="flex items-center gap-3 bg-white p-4 rounded-lg shadow-sm">
                    <CheckCircle className="w-5 h-5 text-green-600 flex-shrink-0" />
                    <span className="text-gray-700">{benefit}</span>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Interactive Demo Section */}
        <div className="mb-16">
          <Card className="border-2 border-purple-200">
            <CardHeader>
              <CardTitle className="text-2xl flex items-center gap-3">
                <Terminal className="w-7 h-7 text-purple-600" />
                {language === 'fa' ? 'نمونه تعاملی' : 'Interactive Demo'}
              </CardTitle>
              <CardDescription className="text-base">
                {language === 'fa' 
                  ? 'ببینید ایجنت‌ها چگونه می‌توانند وظایف مختلف را انجام دهند'
                  : 'See how agents can perform various tasks'}
              </CardDescription>
            </CardHeader>
            <CardContent>
              <Tabs defaultValue="code" className="w-full">
                <TabsList className="grid w-full grid-cols-3 lg:grid-cols-6">
                  <TabsTrigger value="code">
                    <Code className="w-4 h-4 mr-2" />
                    {language === 'fa' ? 'کد' : 'Code'}
                  </TabsTrigger>
                  <TabsTrigger value="api">
                    <Globe className="w-4 h-4 mr-2" />
                    API
                  </TabsTrigger>
                  <TabsTrigger value="db">
                    <Database className="w-4 h-4 mr-2" />
                    {language === 'fa' ? 'دیتابیس' : 'Database'}
                  </TabsTrigger>
                  <TabsTrigger value="test">
                    <CheckCircle className="w-4 h-4 mr-2" />
                    {language === 'fa' ? 'تست' : 'Test'}
                  </TabsTrigger>
                  <TabsTrigger value="deploy">
                    <Zap className="w-4 h-4 mr-2" />
                    {language === 'fa' ? 'دیپلوی' : 'Deploy'}
                  </TabsTrigger>
                  <TabsTrigger value="ai">
                    <Brain className="w-4 h-4 mr-2" />
                    AI
                  </TabsTrigger>
                </TabsList>

                <TabsContent value="code" className="mt-6">
                  <div className="bg-gray-900 text-green-400 p-6 rounded-lg font-mono text-sm">
                    <div className="mb-2">
                      <span className="text-gray-500">{language === 'fa' ? '// ایجنت می‌تواند کامپوننت React بسازد' : '// Agent can create a React component'}</span>
                    </div>
                    <div className="text-blue-400">function</div>{' '}
                    <div className="text-yellow-400 inline">UserCard</div>
                    {'({ user }) {'}
                    <div className="ml-4 mt-2">
                      <span className="text-purple-400">return</span> (
                      <div className="ml-4">
                        {'<div className="card">'}
                        <div className="ml-4">
                          {'<h2>{user.name}</h2>'}
                          <br />
                          {'<p>{user.email}</p>'}
                        </div>
                        {'</div>'}
                      </div>
                      );
                    </div>
                    {'}'}
                  </div>
                  <Badge className="mt-4 bg-green-600">{language === 'fa' ? '✓ کد نوشته شد' : '✓ Code Written'}</Badge>
                </TabsContent>

                <TabsContent value="api" className="mt-6">
                  <div className="bg-gray-900 text-green-400 p-6 rounded-lg font-mono text-sm">
                    <div className="mb-2">
                      <span className="text-gray-500">{language === 'fa' ? '// ایجنت می‌تواند API endpoint بسازد' : '// Agent can create API endpoint'}</span>
                    </div>
                    <div className="text-purple-400">@app.get</div>
                    <div className="text-yellow-400">('/users/{'{user_id}'}')</div>
                    <div className="mt-2">
                      <span className="text-blue-400">async def</span> <span className="text-yellow-400">get_user</span>(user_id: int):
                      <div className="ml-4">
                        user = <span className="text-blue-400">await</span> db.fetch_user(user_id)
                        <br />
                        <span className="text-purple-400">return</span> {'{'}
                        <span className="text-orange-400">"id"</span>: user.id,
                        <br />
                        &nbsp;&nbsp;<span className="text-orange-400">"name"</span>: user.name
                        <br />
                        {'}'}
                      </div>
                    </div>
                  </div>
                  <Badge className="mt-4 bg-green-600">{language === 'fa' ? '✓ API آماده' : '✓ API Ready'}</Badge>
                </TabsContent>

                <TabsContent value="db" className="mt-6">
                  <div className="bg-gray-900 text-green-400 p-6 rounded-lg font-mono text-sm">
                    <div className="mb-2">
                      <span className="text-gray-500">{language === 'fa' ? '-- ایجنت می‌تواند کوئری SQL بنویسد' : '-- Agent can write SQL queries'}</span>
                    </div>
                    <div className="text-purple-400">CREATE TABLE</div> <span className="text-yellow-400">users</span> (
                    <div className="ml-4">
                      id <span className="text-blue-400">SERIAL PRIMARY KEY</span>,
                      <br />
                      name <span className="text-blue-400">VARCHAR(100)</span>,
                      <br />
                      email <span className="text-blue-400">VARCHAR(100) UNIQUE</span>,
                      <br />
                      created_at <span className="text-blue-400">TIMESTAMP DEFAULT NOW()</span>
                    </div>
                    );
                  </div>
                  <Badge className="mt-4 bg-green-600">{language === 'fa' ? '✓ جدول ساخته شد' : '✓ Table Created'}</Badge>
                </TabsContent>

                <TabsContent value="test" className="mt-6">
                  <div className="bg-gray-900 text-green-400 p-6 rounded-lg font-mono text-sm">
                    <div className="mb-2">
                      <span className="text-gray-500">{language === 'fa' ? '// ایجنت می‌تواند تست بنویسد' : '// Agent can write tests'}</span>
                    </div>
                    <div className="text-blue-400">test</div>
                    <div className="text-yellow-400">('user can login', async () =&gt; {'{'}</div>
                    <div className="ml-4">
                      <span className="text-purple-400">const</span> response = <span className="text-blue-400">await</span> login(user);
                      <br />
                      <span className="text-yellow-400">expect</span>(response.status).toBe(<span className="text-orange-400">200</span>);
                      <br />
                      <span className="text-yellow-400">expect</span>(response.token).toBeDefined();
                    </div>
                    {'});'}
                  </div>
                  <Badge className="mt-4 bg-green-600">{language === 'fa' ? '✓ تست‌ها پاس شدند' : '✓ Tests Passed'}</Badge>
                </TabsContent>

                <TabsContent value="deploy" className="mt-6">
                  <div className="bg-gray-900 text-green-400 p-6 rounded-lg font-mono text-sm">
                    <div className="mb-2">
                      <span className="text-gray-500">{language === 'fa' ? '# ایجنت می‌تواند اپلیکیشن را دیپلوی کند' : '# Agent can deploy application'}</span>
                    </div>
                    $ npm run build
                    <br />
                    <span className="text-blue-400">✓</span> Build completed
                    <br />
                    <br />
                    $ vercel deploy --prod
                    <br />
                    <span className="text-blue-400">✓</span> Deployed to production
                    <br />
                    <span className="text-yellow-400">https://your-app.vercel.app</span>
                  </div>
                  <Badge className="mt-4 bg-green-600">{language === 'fa' ? '✓ دیپلوی موفق' : '✓ Deployed Successfully'}</Badge>
                </TabsContent>

                <TabsContent value="ai" className="mt-6">
                  <div className="bg-gray-900 text-green-400 p-6 rounded-lg font-mono text-sm">
                    <div className="mb-2">
                      <span className="text-gray-500">{language === 'fa' ? '// ایجنت می‌تواند AI را یکپارچه کند' : '// Agent can integrate AI'}</span>
                    </div>
                    <div className="text-purple-400">const</div> <span className="text-yellow-400">result</span> = <span className="text-blue-400">await</span> ai.analyze(
                    <div className="ml-4">
                      text: <span className="text-orange-400">"Analyze sentiment..."</span>,
                      <br />
                      model: <span className="text-orange-400">"gpt-4"</span>
                    </div>
                    );
                    <br />
                    <br />
                    console.log(result.sentiment);
                    <br />
                    <span className="text-gray-500">// Output: "positive"</span>
                  </div>
                  <Badge className="mt-4 bg-green-600">{language === 'fa' ? '✓ AI فعال شد' : '✓ AI Integrated'}</Badge>
                </TabsContent>
              </Tabs>
            </CardContent>
          </Card>
        </div>

        {/* Footer CTA */}
        <div className="text-center bg-gradient-to-r from-blue-600 to-purple-600 text-white p-12 rounded-2xl shadow-xl">
          <h3 className="text-3xl font-bold mb-4">
            {language === 'fa' ? 'آماده شروع هستید؟' : 'Ready to Get Started?'}
          </h3>
          <p className="text-xl mb-8 opacity-90">
            {language === 'fa' 
              ? 'از ایجنت‌های هوشمند برای افزایش بهره‌وری خود استفاده کنید'
              : 'Use AI agents to boost your productivity'}
          </p>
          <div className="flex gap-4 justify-center">
            <Button size="lg" variant="secondary" className="text-lg px-8">
              {language === 'fa' ? 'شروع کنید' : 'Get Started'}
            </Button>
            <Button size="lg" variant="outline" className="text-lg px-8 bg-white text-blue-600 hover:bg-gray-100">
              {language === 'fa' ? 'بیشتر بدانید' : 'Learn More'}
            </Button>
          </div>
        </div>
      </section>
    </div>
  )
}

export default App
