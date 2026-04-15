import { ArrowRight, Check, Zap, Music, Type, Sparkles, Film, Palette, X, Star, TrendingUp, Users } from "lucide-react";
import { useState, useEffect } from "react";
import { Button } from "@/components/ui/button";

/**
 * Design Philosophy: Simple & Clean (Starter Package)
 * - No complex animations
 * - Basic colors and layout
 * - Clear and straightforward design
 * - Focus on conversion
 */

export default function Home() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [showExamplesModal, setShowExamplesModal] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <div className="min-h-screen bg-background text-foreground">
      {/* Navigation */}
      <nav className={`fixed top-0 right-0 left-0 z-50 transition-all duration-300 ${
        isScrolled ? "bg-background/95 border-b border-border" : "bg-transparent"
      }`}>
        <div className="container flex items-center justify-between h-16">
          <div className="text-2xl font-bold text-foreground">
            Viral Edit Pack
          </div>
          <a 
            href="https://moshahien.gumroad.com/l/viral-edit-pack"
            target="_blank"
            rel="noopener noreferrer"
          >
            <Button className="bg-blue-600 hover:bg-blue-700 text-white border-0">
              احصل على الحزمة
              <ArrowRight className="mr-2 h-4 w-4" />
            </Button>
          </a>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="relative py-16 md:py-24 lg:min-h-screen flex items-center justify-center pt-20 bg-gradient-to-b from-slate-50 to-white dark:from-slate-900 dark:to-slate-800">
        {/* Content */}
        <div className="container relative z-10 grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-12 items-center">
          {/* Left Content */}
          <div className="space-y-6">
            <div className="space-y-4">
              <h1 className="text-3xl sm:text-4xl lg:text-5xl font-bold leading-tight">
                حوّل فيديوهاتك إلى تريند بضغطة واحدة! 🚀
              </h1>
              <p className="text-sm sm:text-base lg:text-lg text-muted-foreground leading-relaxed">
                احصل على الحقيبة المتكاملة لصناع المحتوى: أكثر من 1500 أصل رقمي احترافي لتعديل الفيديوهات بشكل أسرع وجذاب بجودة عالمية.
              </p>
            </div>

            <div className="flex flex-col gap-3 sm:gap-4">
              <a 
                href="https://moshahien.gumroad.com/l/viral-edit-pack"
                target="_blank"
                rel="noopener noreferrer"
                className="w-full"
              >
                <Button className="w-full bg-blue-600 hover:bg-blue-700 text-white text-sm sm:text-base px-4 sm:px-6 py-4 sm:py-5 h-auto border-0">
                  احصل على الحزمة الآن - 4$ فقط
                  <Zap className="mr-2 h-4 w-4" />
                </Button>
              </a>
              <Button 
                onClick={() => setShowExamplesModal(true)}
                className="w-full border-blue-600 text-blue-600 hover:bg-blue-50 dark:hover:bg-blue-950 text-sm sm:text-base px-4 sm:px-6 py-4 sm:py-5 h-auto"
                variant="outline"
              >
                تعرف على المزيد
              </Button>
            </div>

            {/* Stats */}
            <div className="grid grid-cols-3 gap-3 sm:gap-4 pt-4">
              {[
                { value: "1500+", label: "أصل رقمي" },
                { value: "$4", label: "السعر فقط" },
                { value: "∞", label: "استخدام مجاني" }
              ].map((stat, idx) => (
                <div key={idx} className="text-center">
                  <div className="text-2xl sm:text-3xl font-bold text-blue-600">{stat.value}</div>
                  <div className="text-xs sm:text-sm text-muted-foreground">{stat.label}</div>
                </div>
              ))}
            </div>
          </div>

          {/* Right Image */}
          <div className="relative hidden lg:block max-w-md mx-auto">
            <img 
              src="https://d2xsxph8kpxj0f.cloudfront.net/310519663557188778/nwkcrV97LVzU2utQ7CM4jW/features-illustration-BANapuaouWAkUeCLoViH4V.webp"
              alt="Viral Edit Pack Features"
              className="w-full h-auto"
            />
          </div>
        </div>
      </section>

      {/* Problem & Solution Section */}
      <section className="py-16 md:py-24 bg-white dark:bg-slate-800">
        <div className="container">
          <div className="max-w-4xl mx-auto">
            <div className="text-center mb-12">
              <h2 className="text-3xl md:text-4xl font-bold mb-4">لماذا تختار Viral Edit Pack؟</h2>
              <p className="text-lg text-muted-foreground">حل شامل لكل تحديات صناع المحتوى</p>
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              {/* Problem */}
              <div className="p-8 bg-red-50 dark:bg-red-950/20 rounded-lg border-2 border-red-200 dark:border-red-800">
                <div className="flex items-center gap-3 mb-4">
                  <div className="text-3xl">⏱️</div>
                  <h3 className="text-2xl font-bold text-red-700">المشكلة الحقيقية</h3>
                </div>
                <ul className="space-y-3 text-foreground">
                  <li className="flex gap-3">
                    <span className="text-red-600 font-bold">•</span>
                    <span><strong>ساعات ضائعة:</strong> تقضي 5-10 ساعات أسبوعياً في البحث عن أصول احترافية</span>
                  </li>
                  <li className="flex gap-3">
                    <span className="text-red-600 font-bold">•</span>
                    <span><strong>تكاليف مرتفعة:</strong> اشتراكات متعددة للمؤثرات والخطوط والانتقالات</span>
                  </li>
                  <li className="flex gap-3">
                    <span className="text-red-600 font-bold">•</span>
                    <span><strong>جودة غير متسقة:</strong> أصول من مصادر مختلفة لا تتطابق مع رؤيتك</span>
                  </li>
                  <li className="flex gap-3">
                    <span className="text-red-600 font-bold">•</span>
                    <span><strong>تأخير الإنتاج:</strong> تأخر في نشر المحتوى يعني خسارة الفرص</span>
                  </li>
                </ul>
              </div>

              {/* Solution */}
              <div className="p-8 bg-green-50 dark:bg-green-950/20 rounded-lg border-2 border-green-200 dark:border-green-800">
                <div className="flex items-center gap-3 mb-4">
                  <div className="text-3xl">✨</div>
                  <h3 className="text-2xl font-bold text-green-700">الحل الكامل</h3>
                </div>
                <ul className="space-y-3 text-foreground">
                  <li className="flex gap-3">
                    <span className="text-green-600 font-bold">✓</span>
                    <span><strong>توفير الوقت:</strong> 1500+ أصل احترافي جاهز للاستخدام الفوري</span>
                  </li>
                  <li className="flex gap-3">
                    <span className="text-green-600 font-bold">✓</span>
                    <span><strong>اقتصادي:</strong> دفعة واحدة فقط بـ 4$ بدلاً من اشتراكات شهرية</span>
                  </li>
                  <li className="flex gap-3">
                    <span className="text-green-600 font-bold">✓</span>
                    <span><strong>احترافية مضمونة:</strong> جميع الأصول مختارة بعناية ومتناسقة</span>
                  </li>
                  <li className="flex gap-3">
                    <span className="text-green-600 font-bold">✓</span>
                    <span><strong>إنتاج أسرع:</strong> انشر محتوى احترافي كل يوم دون تأخير</span>
                  </li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-16 md:py-24 bg-slate-50 dark:bg-slate-900">
        <div className="container">
          <h2 className="text-3xl md:text-4xl font-bold mb-12 text-center">الميزات الرئيسية</h2>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {[
              { icon: Music, title: "مؤثرات صوتية احترافية", desc: "1000+ مؤثر صوتي عالي الجودة" },
              { icon: Type, title: "خطوط فايرال", desc: "500+ خط عصري وجذاب" },
              { icon: Film, title: "انتقالات سلسة", desc: "300+ انتقال احترافي" },
              { icon: Palette, title: "إعدادات مسبقة", desc: "200+ LUT وإعداد لوني" },
              { icon: Sparkles, title: "مؤثرات بصرية", desc: "400+ مؤثر بصري احترافي" },
              { icon: Zap, title: "استخدام غير محدود", desc: "استخدم الأصول مدى الحياة" }
            ].map((feature, idx) => (
              <div key={idx} className="p-6 bg-white dark:bg-slate-800 rounded-lg border border-border">
                <feature.icon className="h-8 w-8 text-blue-600 mb-4" />
                <h3 className="font-bold mb-2">{feature.title}</h3>
                <p className="text-sm text-muted-foreground">{feature.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 md:py-24 bg-blue-600 text-white">
        <div className="container text-center">
          <h2 className="text-3xl md:text-4xl font-bold mb-6">جاهز لتحويل فيديوهاتك؟</h2>
          <p className="text-lg mb-8 text-blue-100">احصل على الحزمة الآن بسعر خاص محدود الوقت</p>
          <a 
            href="https://moshahien.gumroad.com/l/viral-edit-pack"
            target="_blank"
            rel="noopener noreferrer"
          >
            <Button className="bg-white text-blue-600 hover:bg-blue-50 text-lg px-8 py-6 h-auto border-0">
              احصل على الحزمة الآن - 4$ فقط
              <ArrowRight className="mr-2 h-5 w-5" />
            </Button>
          </a>
        </div>
      </section>

      {/* Examples Modal */}
      {showExamplesModal && (
        <div 
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50"
          onClick={() => setShowExamplesModal(false)}
        >
          <div 
            className="bg-white dark:bg-slate-800 rounded-lg p-6 w-full max-w-2xl max-h-[80vh] overflow-y-auto border border-border"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex justify-between items-center mb-6">
              <h3 className="text-2xl font-bold">أمثلة ناجحة</h3>
              <button 
                onClick={() => setShowExamplesModal(false)}
                className="p-2 hover:bg-slate-100 dark:hover:bg-slate-700 rounded-lg"
              >
                <X className="h-6 w-6" />
              </button>
            </div>

            <div className="space-y-6">
              {[
                {
                  title: "محتوى فايرال على TikTok",
                  description: "باستخدام المؤثرات الصوتية والانتقالات السلسة من الحزمة، حقق هذا الفيديو 2.5 مليون مشاهدة",
                  icon: "🎬",
                  stats: "2.5M مشاهدة"
                },
                {
                  title: "Reels احترافية على Instagram",
                  description: "الخطوط والتأثيرات من الحزمة ساعدت في زيادة التفاعل بنسبة 300%",
                  icon: "📱",
                  stats: "+300% تفاعل"
                },
                {
                  title: "فيديوهات يوتيوب عالية الجودة",
                  description: "المحررون استخدموا LUTs والإعدادات المسبقة لتوفير 10 ساعات عمل أسبوعياً",
                  icon: "🎥",
                  stats: "10 ساعات توفير"
                }
              ].map((example, idx) => (
                <div key={idx} className="p-4 bg-slate-50 dark:bg-slate-700 rounded-lg border border-border">
                  <div className="flex items-start gap-4">
                    <div className="text-4xl">{example.icon}</div>
                    <div className="flex-1">
                      <h4 className="font-bold text-lg mb-2">{example.title}</h4>
                      <p className="text-muted-foreground mb-3">{example.description}</p>
                      <div className="text-sm font-semibold text-blue-600">{example.stats}</div>
                    </div>
                  </div>
                </div>
              ))}
            </div>

            <div className="mt-8 pt-6 border-t border-border">
              <a 
                href="https://moshahien.gumroad.com/l/viral-edit-pack"
                target="_blank"
                rel="noopener noreferrer"
              >
                <Button className="w-full bg-blue-600 hover:bg-blue-700 text-white">
                  احصل على الحزمة الآن
                  <ArrowRight className="mr-2 h-4 w-4" />
                </Button>
              </a>
            </div>
          </div>
        </div>
      )}

      {/* Footer */}
      <footer className="border-t border-border py-12 bg-white dark:bg-slate-800">
        <div className="container">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-8">
            <div>
              <h3 className="font-bold mb-4">عن الحزمة</h3>
              <p className="text-muted-foreground text-sm">مجموعة شاملة من الأصول الرقمية لصناع المحتوى.</p>
            </div>
            <div>
              <h3 className="font-bold mb-4">الميزات</h3>
              <ul className="space-y-2 text-sm text-muted-foreground">
                <li><a href="#" className="hover:text-foreground">مؤثرات صوتية</a></li>
                <li><a href="#" className="hover:text-foreground">خطوط فايرال</a></li>
                <li><a href="#" className="hover:text-foreground">انتقالات</a></li>
              </ul>
            </div>
            <div>
              <h3 className="font-bold mb-4">الدعم</h3>
              <ul className="space-y-2 text-sm text-muted-foreground">
                <li><a href="#" className="hover:text-foreground">الأسئلة الشائعة</a></li>
                <li><a href="#" className="hover:text-foreground">التواصل</a></li>
                <li><a href="#" className="hover:text-foreground">الشروط</a></li>
              </ul>
            </div>
            <div>
              <h3 className="font-bold mb-4">تابعنا</h3>
              <ul className="space-y-2 text-sm text-muted-foreground">
                <li><a href="#" className="hover:text-foreground">تويتر</a></li>
                <li><a href="#" className="hover:text-foreground">إنستغرام</a></li>
                <li><a href="#" className="hover:text-foreground">يوتيوب</a></li>
              </ul>
            </div>
          </div>
          
          <div className="border-t border-border pt-8 text-center text-muted-foreground text-sm">
            <p>© 2026 Viral Edit Pack. جميع الحقوق محفوظة.</p>
          </div>
        </div>
      </footer>
    </div>
  );
}
