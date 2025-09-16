"use client"

import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { ArrowRight, Users, CheckCircle, Globe, Facebook, Search, MessageSquare, Mail } from "lucide-react"
import { submitContactForm } from "./actions/contact"
import { useState } from "react"

export default function HomePage() {
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [submitMessage, setSubmitMessage] = useState<{ type: "success" | "error"; text: string } | null>(null)

  const scrollToContact = () => {
    document.getElementById("contact")?.scrollIntoView({ behavior: "smooth" })
  }

  const scrollToAbout = () => {
    document.getElementById("why-choose-us")?.scrollIntoView({ behavior: "smooth" })
  }

  const handleSubmit = async (formData: FormData) => {
    setIsSubmitting(true)
    setSubmitMessage(null)

    const result = await submitContactForm(formData)

    if (result.success) {
      setSubmitMessage({ type: "success", text: result.message || "Message sent successfully!" })
      const form = document.getElementById("contact-form") as HTMLFormElement
      form?.reset()
    } else {
      setSubmitMessage({ type: "error", text: result.error || "Something went wrong" })
    }

    setIsSubmitting(false)
  }

  return (
    <div className="min-h-screen bg-background">
      {/* Navigation */}
      <nav className="sticky top-0 z-50 bg-background/80 backdrop-blur-md border-b border-border">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            <div className="font-manrope font-bold text-2xl text-foreground">Enter</div>
            <div className="hidden md:flex items-center space-x-8">
              <a href="#services" className="text-muted-foreground hover:text-foreground transition-colors">
                Služby
              </a>
              <button onClick={scrollToAbout} className="text-muted-foreground hover:text-foreground transition-colors">
                O nás
              </button>
              <a href="#contact" className="text-muted-foreground hover:text-foreground transition-colors">
                Kontakt
              </a>
            </div>
            <Button onClick={scrollToContact} className="bg-primary text-primary-foreground hover:bg-primary/90">
              Mám záujem
            </Button>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="pt-20 pb-32 px-6 lg:px-8 relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-primary/5 via-transparent to-accent/5"></div>
        <div className="absolute top-20 left-10 w-72 h-72 bg-primary/10 rounded-full blur-3xl animate-pulse"></div>
        <div className="absolute bottom-10 right-10 w-96 h-96 bg-accent/10 rounded-full blur-3xl animate-pulse delay-1000"></div>

        <div className="max-w-7xl mx-auto relative z-10">
          <div className="text-center max-w-4xl mx-auto">
            <h1 className="font-manrope font-bold text-5xl md:text-7xl lg:text-8xl text-foreground mb-8 text-balance animate-fade-in">
              Vstúpte do online sveta jednoducho
            </h1>
            <p className="text-xl md:text-2xl text-muted-foreground mb-12 text-pretty leading-relaxed animate-fade-in">
              Tvoríme digitálne zážitky, ktoré posúvajú biznis, budujú značku a spájajú vás so zákazníkmi.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center animate-fade-in-delay-2">
              <Button
                onClick={scrollToContact}
                size="lg"
                className="bg-primary text-primary-foreground hover:bg-primary/90 text-lg px-8 py-6 transform hover:scale-105 transition-all duration-300 shadow-lg hover:shadow-xl"
              >
                Mám záujem
                <ArrowRight className="ml-2 h-5 w-5" />
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* Services Section */}
      <section id="services" className="py-24 px-6 lg:px-8 bg-muted/30 relative">
        <div className="absolute top-10 right-20 w-4 h-4 bg-primary/20 rounded-full animate-bounce delay-300"></div>
        <div className="absolute bottom-20 left-16 w-6 h-6 bg-accent/20 rounded-full animate-bounce delay-700"></div>

        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-20">
            <h2 className="font-manrope font-bold text-4xl md:text-5xl text-foreground mb-6 text-balance">
              Naše služby
            </h2>
            <p className="text-xl text-muted-foreground max-w-2xl mx-auto text-pretty">
              Kompletné marketingové riešenia, ktoré zviditeľnia vašu značku a prinášajú merateľné výsledky.
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            <Card className="bg-card border-border hover:shadow-xl transition-all duration-500 hover:-translate-y-2 group">
              <CardContent className="p-8">
                <div className="bg-primary/10 w-12 h-12 rounded-lg flex items-center justify-center mb-6 group-hover:bg-primary/20 transition-colors duration-300">
                  <Search className="h-6 w-6 text-primary group-hover:scale-110 transition-transform duration-300" />
                </div>
                <h3 className="font-manrope font-semibold text-xl mb-4 text-card-foreground">
                  Optimalizácia Google Business profilu
                </h3>
                <p className="text-muted-foreground leading-relaxed">
                  Zvýšte lokálnu viditeľnosť a prilákajte viac zákazníkov vďaka profesionálne spravovanému profilu na
                  Googli.
                </p>
              </CardContent>
            </Card>

            <Card className="bg-card border-border hover:shadow-xl transition-all duration-500 hover:-translate-y-2 group">
              <CardContent className="p-8">
                <div className="bg-primary/10 w-12 h-12 rounded-lg flex items-center justify-center mb-6 group-hover:bg-primary/20 transition-colors duration-300">
                  <Globe className="h-6 w-6 text-primary group-hover:scale-110 transition-transform duration-300" />
                </div>
                <h3 className="font-manrope font-semibold text-xl mb-4 text-card-foreground">Tvorba webstránok</h3>
                <p className="text-muted-foreground leading-relaxed">
                  Moderné a responzívne weby, ktoré z návštevníkov robia zákazníkov a dokonale reprezentujú vašu značku.
                </p>
              </CardContent>
            </Card>

            <Card className="bg-card border-border hover:shadow-xl transition-all duration-500 hover:-translate-y-2 group">
              <CardContent className="p-8">
                <div className="bg-primary/10 w-12 h-12 rounded-lg flex items-center justify-center mb-6 group-hover:bg-primary/20 transition-colors duration-300">
                  <Facebook className="h-6 w-6 text-primary group-hover:scale-110 transition-transform duration-300" />
                </div>
                <h3 className="font-manrope font-semibold text-xl mb-4 text-card-foreground">Správa Facebook reklám</h3>
                <p className="text-muted-foreground leading-relaxed">
                  Cielené kampane na Facebooku, ktoré privádzajú relevantnú návštevnosť a zvyšujú návratnosť investícií.
                </p>
              </CardContent>
            </Card>

            <Card className="bg-card border-border hover:shadow-xl transition-all duration-500 hover:-translate-y-2 group">
              <CardContent className="p-8">
                <div className="bg-primary/10 w-12 h-12 rounded-lg flex items-center justify-center mb-6 group-hover:bg-primary/20 transition-colors duration-300">
                  <MessageSquare className="h-6 w-6 text-primary group-hover:scale-110 transition-transform duration-300" />
                </div>
                <h3 className="font-manrope font-semibold text-xl mb-4 text-card-foreground">
                  Správa sociálnych sietí
                </h3>
                <p className="text-muted-foreground leading-relaxed">
                  Obsah a stratégie, ktoré budujú povedomie o značke a zapájajú vaše publikum.
                </p>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-24 px-6 lg:px-8 relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-r from-transparent via-primary/5 to-transparent"></div>

        <div className="max-w-7xl mx-auto relative z-10">
          <div className="grid md:grid-cols-3 gap-12 text-center">
            <div className="group">
              <div className="font-manrope font-bold text-5xl md:text-6xl text-primary mb-4 group-hover:scale-110 transition-transform duration-300">
                25+
              </div>
              <p className="text-xl text-muted-foreground">dokončených projektov</p>
            </div>
            <div className="group">
              <div className="font-manrope font-bold text-5xl md:text-6xl text-primary mb-4 group-hover:scale-110 transition-transform duration-300">
                96%
              </div>
              <p className="text-xl text-muted-foreground">spokojnosť klientov</p>
            </div>
            <div className="group">
              <div className="font-manrope font-bold text-5xl md:text-6xl text-primary mb-4 group-hover:scale-110 transition-transform duration-300">
                2.1x
              </div>
              <p className="text-xl text-muted-foreground">priemerný nárast návratnosti investícií</p>
            </div>
          </div>
        </div>
      </section>

      {/* Why Choose Us */}
      <section id="why-choose-us" className="py-24 px-6 lg:px-8 bg-muted/30">
        <div className="max-w-7xl mx-auto">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <div>
              <h2 className="font-manrope font-bold text-4xl md:text-5xl text-foreground mb-8 text-balance">
                Prečo si vyberať Enter
              </h2>
              <div className="space-y-6">
                <div className="flex items-start gap-4">
                  <CheckCircle className="h-6 w-6 text-primary mt-1 flex-shrink-0" />
                  <div>
                    <h3 className="font-semibold text-lg mb-2">Premyslená stratégia</h3>
                    <p className="text-muted-foreground leading-relaxed">
                      Každá kampaň stojí na dôkladnom prieskume trhu a dátach.
                    </p>
                  </div>
                </div>
                <div className="flex items-start gap-4">
                  <CheckCircle className="h-6 w-6 text-primary mt-1 flex-shrink-0" />
                  <div>
                    <h3 className="font-semibold text-lg mb-2">Kompletný tím odborníkov</h3>
                    <p className="text-muted-foreground leading-relaxed">
                      Od stratégie po realizáciu – všetko zvládneme pod jednou strechou.
                    </p>
                  </div>
                </div>
              </div>
            </div>
            <div className="bg-gradient-to-br from-primary/5 to-accent/5 rounded-2xl p-12 text-center relative overflow-hidden">
              <div className="absolute top-0 right-0 w-32 h-32 bg-primary/10 rounded-full blur-2xl animate-pulse"></div>
              <Users className="h-16 w-16 text-primary mx-auto mb-6 relative z-10" />
              <h3 className="font-manrope font-bold text-2xl mb-4 relative z-10">Pripravený na rast?</h3>
              <p className="text-muted-foreground mb-8 leading-relaxed relative z-10">
                Spoločne zistíme, ako môžeme posunúť váš marketing na vyššiu úroveň.
              </p>
              <Button
                onClick={scrollToContact}
                className="bg-primary text-primary-foreground hover:bg-primary/90 transform hover:scale-105 transition-all duration-300 relative z-10"
              >
                Naplánujte si hovor
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="py-24 px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="font-manrope font-bold text-4xl md:text-5xl text-foreground mb-6 text-balance">
              Kontaktujte nás
            </h2>
            <p className="text-xl text-muted-foreground max-w-2xl mx-auto text-pretty">
              Pripravení sme začať váš projekt. Napíšte nám a spoločne vytvoríme niečo výnimočné.
            </p>
          </div>

          <div className="max-w-2xl mx-auto">
            <Card className="bg-card border-border">
              <CardContent className="p-12 text-center">
                <div className="bg-primary/10 w-16 h-16 rounded-lg flex items-center justify-center mx-auto mb-6">
                  <Mail className="h-8 w-8 text-primary" />
                </div>
                <h3 className="font-manrope font-semibold text-2xl text-foreground mb-4">Kontaktujte nás</h3>
                <p className="text-muted-foreground mb-8 leading-relaxed">
                  Máte otázky alebo chcete začať projekt? Napíšte nám na email a ozveme sa vám do 24 hodín.
                </p>
                <div className="space-y-4">
                  <div className="text-2xl font-semibold text-primary">kontakt@entermedia.sk</div>
                  <div className="text-muted-foreground">+421 950 434 118</div>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-border bg-muted/30">
        <div className="max-w-7xl mx-auto px-6 lg:px-8 py-12">
          <div className="grid md:grid-cols-4 gap-8">
            <div className="md:col-span-2">
              <div className="font-manrope font-bold text-2xl text-foreground mb-4">Enter</div>
              <p className="text-muted-foreground leading-relaxed max-w-md">Digitálne riešenia, ktoré rastú s vami.</p>
            </div>
            <div>
              <h4 className="font-semibold text-foreground mb-4">Služby</h4>
              <ul className="space-y-2 text-muted-foreground">
                <li>
                  <a href="#" className="hover:text-foreground transition-colors">
                    Optimalizácia Google Business profilu
                  </a>
                </li>
                <li>
                  <a href="#" className="hover:text-foreground transition-colors">
                    Tvorba webstránok
                  </a>
                </li>
                <li>
                  <a href="#" className="hover:text-foreground transition-colors">
                    Facebook reklamy
                  </a>
                </li>
                <li>
                  <a href="#" className="hover:text-foreground transition-colors">
                    Maažment sociálnych medií
                  </a>
                </li>
              </ul>
            </div>
            <div>
              <h4 className="font-semibold text-foreground mb-4">Kontakt</h4>
              <ul className="space-y-2 text-muted-foreground">
                <li>kontakt@entermedia</li>
                <li>+421 950 434 118</li>
                <li>Žilina, Slovensko</li>
              </ul>
            </div>
          </div>
          <div className="border-t border-border mt-12 pt-8 text-center text-muted-foreground">
            <p>&copy; 2024 EnterMedia. All rights reserved.</p>
          </div>
        </div>
      </footer>
    </div>
  )
}
