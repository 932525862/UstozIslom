import { useState } from "react";
import { Button } from "@/components/ui/button";
import { VideoOrderModal } from "@/components/VideoOrderModal";
import { CourseEnrollModal } from "@/components/CourseEnrollModal";
import { SuccessModal } from "@/components/SuccessModal";
import { Sparkles, Video, GraduationCap, Play } from "lucide-react";
import heroImage from "@/assets/banerai.png";
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from "@/components/ui/carousel";

const Index = () => {
  const [isVideoOrderOpen, setIsVideoOrderOpen] = useState(false);
  const [isCourseEnrollOpen, setIsCourseEnrollOpen] = useState(false);
  const [isSuccessOpen, setIsSuccessOpen] = useState(false);

  return (
    <div className="min-h-screen bg-gradient-bg">
      {/* Hero Section */}
      <section className="relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-b from-primary/20 to-transparent" />
        <div className="container mx-auto px-4 py-12 md:py-20">
          <div className="text-center mb-12">
            <h1 className="text-4xl md:text-6xl font-bold mb-6 bg-gradient-primary bg-clip-text text-transparent animate-fade-in">
              AI Video Yaratish Xizmati
            </h1>
            <p className="text-xl md:text-2xl text-muted-foreground max-w-3xl mx-auto">
              Sun'iy intellekt yordamida qiziqarli va emotsiyaga boy videolar
              yarating
            </p>
          </div>

          {/* Video Showcase */}
          <div className="max-w-5xl mx-auto mb-12">
            <div className="relative rounded-2xl overflow-hidden shadow-glow">
              <img
                src={heroImage}
                alt="AI Video Creation"
                className="w-full h-auto"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-background/80 to-transparent" />
            </div>
          </div>

          {/* Instagram Videos Carousel */}
          <div className="max-w-6xl mx-auto mb-12">
            <Carousel className="w-full">
              <CarouselContent className="-ml-4">
                {[
                  "https://www.instagram.com/p/DQyFT2hDIIT/",
                  "https://www.instagram.com/p/DP5TylsjLFo/",
                  "https://www.instagram.com/p/DPnyPlDjC-o/",
                  "https://www.instagram.com/p/DPVa4blkQwP/",
                  "https://www.instagram.com/p/DO-DYzJCDsG/",
                  "https://www.instagram.com/p/DO8ZVI3DO-o/",
                  "https://www.instagram.com/p/DOxJluuiNJt/",
                  "https://www.instagram.com/p/DOxIQzHiDpT/",
                  "https://www.instagram.com/p/DOX_zTBjG8g/",
                ].map((link, i) => (
                  <CarouselItem
                    key={i}
                    className="pl-4 md:basis-1/2 lg:basis-1/3"
                  >
                    <div className="aspect-[9/16] bg-secondary/50 rounded-2xl overflow-hidden border border-border shadow-card hover:shadow-glow">
                      <iframe
                        src={`${link}embed`}
                        className="w-full h-full rounded-2xl"
                        frameBorder="0"
                        allowFullScreen
                      ></iframe>
                    </div>
                  </CarouselItem>
                ))}
              </CarouselContent>
              <CarouselPrevious className="hidden md:flex -left-12 bg-secondary/80 backdrop-blur-sm border-accent/50 hover:bg-accent/20" />
              <CarouselNext className="hidden md:flex -right-12 bg-secondary/80 backdrop-blur-sm border-accent/50 hover:bg-accent/20" />
            </Carousel>
          </div>

          {/* CTA Section */}
          <div className="max-w-4xl mx-auto relative">
            <div className="absolute inset-0 bg-gradient-primary opacity-20 blur-3xl rounded-full" />
            <div className="relative bg-card/30 backdrop-blur-xl rounded-3xl p-8 md:p-12 border border-accent/30 shadow-glow">
              <div className="flex flex-col md:flex-row items-center gap-8">
                <div className="flex-shrink-0 relative">
                  <div className="absolute inset-0 bg-gradient-accent opacity-50 blur-2xl rounded-full" />
                  <div className="relative w-24 h-24 rounded-2xl bg-gradient-primary flex items-center justify-center shadow-glow transform rotate-6 hover:rotate-0 transition-transform">
                    <Sparkles className="w-12 h-12 text-white" />
                  </div>
                </div>
                <div className="flex-1 text-center md:text-left space-y-6">
                  <div>
                    <h3 className="text-2xl md:text-3xl font-bold mb-3 bg-gradient-primary bg-clip-text text-transparent">
                      Video Buyurtma Qilish
                    </h3>
                    <p className="text-base md:text-lg text-muted-foreground leading-relaxed">
                      🎬 AI yordamida rasmni jonlantirish xizmati!<br/> 📸 Rasm
                      yuboring — biz uni harakatlantirib, jonlantirib va hatto
                      gapirtirib beramiz! 💫 Narxlar:<br/>  🖼 Rasmni jonlantirish — 30
                      000 so‘mdan 50 000 so‘mgacha<br/>  🗣 Gapirtirish xizmati:<br/>  • 8
                      soniyagacha — 80 000 so‘m <br/> • 16 soniyagacha — 120 000 so‘m<br/> 
                      • 24 soniyagacha — 150 000 so‘m <br/> • 32 soniyagacha — 200 000
                      so‘m<br/>  • 40 soniyagacha — 230 000 so‘m <br/>  • 1 daqiqalik video —
                      300 000 so‘m+ <br/> 📈 Video davomiyligi oshgani sayin narx ham
                      mos ravishda o‘zgaradi. <br/> 💳 To‘lov uchun: 9860 3566 3968
                      2430 — Allanazarova Sevara <br/> 🌍 Xorijdagilar uchun: TBC Bank
                      (shu plastik kartaga ulangan) <br/> 📞 Bog‘lanish uchun: +998 88
                      679 00 68
                    </p>
                  </div>
                  <Button
                    onClick={() => setIsVideoOrderOpen(true)}
                    size="lg"
                    className="bg-gradient-primary hover:opacity-90 transition-all shadow-glow hover:shadow-[0_0_50px_rgba(168,85,247,0.4)] text-lg px-8 py-6 rounded-xl"
                  >
                    <Video className="w-5 h-5 mr-2" />
                    Ariza qoldirish
                  </Button>
                </div>
              </div>

              {/* Decorative elements */}
              <div className="absolute top-4 right-4 w-20 h-20 bg-accent/10 rounded-full blur-xl" />
              <div className="absolute bottom-4 left-4 w-16 h-16 bg-primary/10 rounded-full blur-xl" />
            </div>
          </div>
        </div>
      </section>

      {/* Course Section */}
      <section className="py-20 relative">
        <div className="absolute inset-0 bg-gradient-to-b from-transparent via-primary/5 to-transparent" />
        <div className="container mx-auto px-4 relative">
          <div className="max-w-4xl mx-auto">
            <div className="text-center mb-12">
              <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-gradient-accent mb-6 shadow-glow">
                <GraduationCap className="w-8 h-8 text-white" />
              </div>
              <h2 className="text-3xl md:text-5xl font-bold mb-6 bg-gradient-primary bg-clip-text text-transparent">
                Kursga yozilish
              </h2>
              <p className="text-lg md:text-xl text-muted-foreground mb-8 leading-relaxed">
                Endilikda siz ham hudi shunday videolarni tez, sifatli va qisqa
                mudatda yasashni o'rganishni va qo'shimcha daromadga chiqishni
                hohlasangiz kursimizga yoziling
              </p>
            </div>

            <div className="bg-card/50 backdrop-blur-sm rounded-2xl p-8 md:p-12 border border-border shadow-card">
              <div className="grid md:grid-cols-3 gap-6 mb-8">
                <div className="text-center p-6 rounded-xl bg-secondary/50 border border-border">
                  <div className="text-3xl font-bold text-accent mb-2">Tez</div>
                  <p className="text-sm text-muted-foreground">
                    Qisqa mudatda o'rganing
                  </p>
                </div>
                <div className="text-center p-6 rounded-xl bg-secondary/50 border border-border">
                  <div className="text-3xl font-bold text-accent mb-2">
                    Sifatli
                  </div>
                  <p className="text-sm text-muted-foreground">
                    Professional darajada
                  </p>
                </div>
                <div className="text-center p-6 rounded-xl bg-secondary/50 border border-border">
                  <div className="text-3xl font-bold text-accent mb-2">
                    Foydali
                  </div>
                  <p className="text-sm text-muted-foreground">
                    Qo'shimcha daromad
                  </p>
                </div>
              </div>

              <div className="text-center">
                <Button
                  onClick={() => setIsCourseEnrollOpen(true)}
                  size="lg"
                  className="bg-gradient-accent hover:opacity-90 transition-opacity shadow-glow text-lg px-12"
                >
                  Kursga yozilish
                </Button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Modals */}
      <VideoOrderModal
        isOpen={isVideoOrderOpen}
        onClose={() => setIsVideoOrderOpen(false)}
      />
      <CourseEnrollModal
        isOpen={isCourseEnrollOpen}
        onClose={() => setIsCourseEnrollOpen(false)}
        onSuccess={() => setIsSuccessOpen(true)}
      />
      <SuccessModal
        isOpen={isSuccessOpen}
        onClose={() => setIsSuccessOpen(false)}
      />
    </div>
  );
};

export default Index;
