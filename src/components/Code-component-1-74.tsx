import React, { useState } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from './ui/card';
import { Button } from './ui/button';
import { Input } from './ui/input';
import { Textarea } from './ui/textarea';
import { Badge } from './ui/badge';
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from './ui/accordion';
import { Tabs, TabsContent, TabsList, TabsTrigger } from './ui/tabs';
import BottomNavigation from './BottomNavigation';
import { 
  ArrowLeft, 
  HelpCircle, 
  MessageCircle, 
  Phone, 
  Mail, 
  AlertTriangle,
  Book,
  Search,
  Send,
  CheckCircle,
  Clock,
  ExternalLink,
  Download
} from 'lucide-react';

type Language = 'en' | 'es' | 'fr' | 'pt';

interface SupportPageProps {
  onNavigate: (page: string) => void;
  language: Language;
}

const translations = {
  en: {
    support: "Support & Help",
    faq: "FAQ",
    contact: "Contact",
    resources: "Resources",
    chat: "Chat",
    searchFaq: "Search frequently asked questions...",
    chatbot: "Chatbot",
    emergency: "Emergency",
    vetHotline: "Veterinary Hotline",
    reportIssue: "Report Issue",
    getHelp: "Get Help",
    quickHelp: "Quick Help",
    commonQuestions: "Common Questions",
    emergencyContacts: "Emergency Contacts",
    helplineNumber: "Helpline Number",
    emailSupport: "Email Support",
    liveChat: "Live Chat",
    available247: "Available 24/7",
    businessHours: "Business Hours: 8AM - 6PM",
    responseTime: "Response time: 2-4 hours",
    submitTicket: "Submit Support Ticket",
    yourMessage: "Your Message",
    subject: "Subject",
    priority: "Priority",
    high: "High",
    medium: "Medium",
    low: "Low",
    submit: "Submit",
    downloadGuides: "Download Guides",
    videoTutorials: "Video Tutorials",
    troubleshooting: "Troubleshooting",
    userManual: "User Manual"
  },
  es: {
    support: "Soporte y Ayuda",
    faq: "Preguntas Frecuentes",
    contact: "Contacto",
    resources: "Recursos",
    chat: "Chat",
    searchFaq: "Buscar preguntas frecuentes...",
    chatbot: "Chatbot",
    emergency: "Emergencia",
    vetHotline: "Línea Veterinaria",
    reportIssue: "Reportar Problema",
    getHelp: "Obtener Ayuda",
    quickHelp: "Ayuda Rápida",
    commonQuestions: "Preguntas Comunes",
    emergencyContacts: "Contactos de Emergencia",
    helplineNumber: "Número de Ayuda",
    emailSupport: "Soporte por Email",
    liveChat: "Chat en Vivo",
    available247: "Disponible 24/7",
    businessHours: "Horario: 8AM - 6PM",
    responseTime: "Tiempo de respuesta: 2-4 horas",
    submitTicket: "Enviar Ticket de Soporte",
    yourMessage: "Tu Mensaje",
    subject: "Asunto",
    priority: "Prioridad",
    high: "Alta",
    medium: "Media",
    low: "Baja",
    submit: "Enviar",
    downloadGuides: "Descargar Guías",
    videoTutorials: "Tutoriales en Video",
    troubleshooting: "Solución de Problemas",
    userManual: "Manual de Usuario"
  },
  fr: {
    support: "Support et Aide",
    faq: "FAQ",
    contact: "Contact",
    resources: "Ressources",
    chat: "Chat",
    searchFaq: "Rechercher dans les questions fréquentes...",
    chatbot: "Chatbot",
    emergency: "Urgence",
    vetHotline: "Ligne Vétérinaire",
    reportIssue: "Signaler un Problème",
    getHelp: "Obtenir de l'Aide",
    quickHelp: "Aide Rapide",
    commonQuestions: "Questions Communes",
    emergencyContacts: "Contacts d'Urgence",
    helplineNumber: "Numéro d'Aide",
    emailSupport: "Support Email",
    liveChat: "Chat en Direct",
    available247: "Disponible 24/7",
    businessHours: "Heures: 8H - 18H",
    responseTime: "Temps de réponse: 2-4 heures",
    submitTicket: "Soumettre un Ticket",
    yourMessage: "Votre Message",
    subject: "Sujet",
    priority: "Priorité",
    high: "Haute",
    medium: "Moyenne",
    low: "Basse",
    submit: "Soumettre",
    downloadGuides: "Télécharger Guides",
    videoTutorials: "Tutoriels Vidéo",
    troubleshooting: "Dépannage",
    userManual: "Manuel Utilisateur"
  },
  pt: {
    support: "Suporte e Ajuda",
    faq: "Perguntas Frequentes",
    contact: "Contato",
    resources: "Recursos",
    chat: "Chat",
    searchFaq: "Pesquisar perguntas frequentes...",
    chatbot: "Chatbot",
    emergency: "Emergência",
    vetHotline: "Linha Veterinária",
    reportIssue: "Reportar Problema",
    getHelp: "Obter Ajuda",
    quickHelp: "Ajuda Rápida",
    commonQuestions: "Perguntas Comuns",
    emergencyContacts: "Contatos de Emergência",
    helplineNumber: "Número de Ajuda",
    emailSupport: "Suporte por Email",
    liveChat: "Chat ao Vivo",
    available247: "Disponível 24/7",
    businessHours: "Horário: 8h - 18h",
    responseTime: "Tempo de resposta: 2-4 horas",
    submitTicket: "Enviar Ticket de Suporte",
    yourMessage: "Sua Mensagem",
    subject: "Assunto",
    priority: "Prioridade",
    high: "Alta",
    medium: "Média",
    low: "Baixa",
    submit: "Enviar",
    downloadGuides: "Baixar Guias",
    videoTutorials: "Tutoriais em Vídeo",
    troubleshooting: "Solução de Problemas",
    userManual: "Manual do Usuário"
  }
};

export default function SupportPage({ onNavigate, language }: SupportPageProps) {
  const [activeTab, setActiveTab] = useState('faq');
  const [searchQuery, setSearchQuery] = useState('');
  const [ticketForm, setTicketForm] = useState({
    subject: '',
    message: '',
    priority: 'medium'
  });

  const t = translations[language];

  const faqs = [
    {
      question: "How do I complete a risk assessment?",
      answer: "Navigate to the Risk Assessment page from your dashboard and follow the step-by-step questionnaire. The assessment takes about 10-15 minutes to complete.",
      category: "Assessment"
    },
    {
      question: "What should I do if I receive a high-risk alert?",
      answer: "Immediately implement recommended biosecurity measures, contact your veterinarian, and follow the action guidelines provided in the alert.",
      category: "Alerts"
    },
    {
      question: "How do I update my farm records?",
      answer: "Go to the Compliance page and use the daily/weekly task checklist to update your farm records and maintain compliance.",
      category: "Compliance"
    },
    {
      question: "Can I access training materials offline?",
      answer: "Yes, many training materials are available for offline access. Look for the offline icon on course materials.",
      category: "Training"
    },
    {
      question: "How do I change my notification settings?",
      answer: "Go to Profile & Settings, then navigate to the Settings tab to customize your notification preferences.",
      category: "Settings"
    },
    {
      question: "What happens if I miss daily compliance tasks?",
      answer: "Missing tasks will affect your compliance score. You can catch up on missed tasks, but consistency is important for maintaining good standing.",
      category: "Compliance"
    }
  ];

  const emergencyContacts = [
    {
      name: "Veterinary Emergency Hotline",
      number: "+55 11 9999-8888",
      description: "24/7 emergency veterinary support",
      available: "24/7"
    },
    {
      name: "Disease Control Authority",
      number: "+55 11 3333-4444",
      description: "Report disease outbreaks",
      available: "24/7"
    },
    {
      name: "Farmer Support Center",
      number: "+55 11 5555-6666",
      description: "General farming assistance",
      available: "8AM - 6PM"
    }
  ];

  const handleTicketSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Handle ticket submission
    alert('Support ticket submitted successfully!');
    setTicketForm({ subject: '', message: '', priority: 'medium' });
  };

  const filteredFaqs = faqs.filter(faq => 
    faq.question.toLowerCase().includes(searchQuery.toLowerCase()) ||
    faq.answer.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <div className="min-h-screen bg-background pb-20">
      <header className="bg-white border-b px-4 py-4">
        <div className="flex items-center gap-3 max-w-md mx-auto">
          <Button variant="ghost" size="sm" onClick={() => onNavigate('farmer-dashboard')}>
            <ArrowLeft className="w-4 h-4" />
          </Button>
          <h1 className="text-xl font-semibold">{t.support}</h1>
        </div>
      </header>

      <div className="max-w-md mx-auto">
        {/* Quick Help Section */}
        <div className="p-4 bg-gradient-to-br from-blue-50 to-green-50">
          <Card className="border-0 shadow-lg bg-gradient-to-r from-blue-500 to-green-500 text-white">
            <CardContent className="p-6">
              <h2 className="text-xl font-semibold mb-2">{t.quickHelp}</h2>
              <p className="text-sm opacity-90 mb-4">Get instant assistance for common issues</p>
              <div className="flex gap-2">
                <Button variant="secondary" size="sm" className="flex-1">
                  <MessageCircle className="w-4 h-4 mr-1" />
                  {t.chatbot}
                </Button>
                <Button variant="secondary" size="sm" className="flex-1">
                  <Phone className="w-4 h-4 mr-1" />
                  {t.emergency}
                </Button>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Tabs */}
        <Tabs value={activeTab} onValueChange={setActiveTab} className="px-4">
          <TabsList className="grid w-full grid-cols-4 mb-6">
            <TabsTrigger value="faq" className="text-xs">
              <HelpCircle className="w-4 h-4 mr-1" />
              {t.faq}
            </TabsTrigger>
            <TabsTrigger value="contact" className="text-xs">
              <Phone className="w-4 h-4 mr-1" />
              {t.contact}
            </TabsTrigger>
            <TabsTrigger value="chat" className="text-xs">
              <MessageCircle className="w-4 h-4 mr-1" />
              {t.chat}
            </TabsTrigger>
            <TabsTrigger value="resources" className="text-xs">
              <Book className="w-4 h-4 mr-1" />
              {t.resources}
            </TabsTrigger>
          </TabsList>

          <TabsContent value="faq" className="space-y-4">
            {/* Search */}
            <div className="relative">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-muted-foreground" />
              <Input
                placeholder={t.searchFaq}
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="pl-10"
              />
            </div>

            {/* FAQ Categories */}
            <div className="flex gap-2 overflow-x-auto pb-2">
              {['All', 'Assessment', 'Alerts', 'Compliance', 'Training', 'Settings'].map((category) => (
                <Button key={category} variant="outline" size="sm" className="whitespace-nowrap">
                  {category}
                </Button>
              ))}
            </div>

            {/* FAQ Accordion */}
            <Accordion type="single" collapsible className="space-y-2">
              {filteredFaqs.map((faq, index) => (
                <AccordionItem key={index} value={`faq-${index}`} className="border rounded-lg px-4">
                  <AccordionTrigger className="text-left">
                    <div className="flex items-start gap-3">
                      <Badge variant="outline" className="text-xs">
                        {faq.category}
                      </Badge>
                      <span className="text-sm font-medium">{faq.question}</span>
                    </div>
                  </AccordionTrigger>
                  <AccordionContent className="text-sm text-muted-foreground">
                    {faq.answer}
                  </AccordionContent>
                </AccordionItem>
              ))}
            </Accordion>
          </TabsContent>

          <TabsContent value="contact" className="space-y-4">
            {/* Emergency Contacts */}
            <Card className="border-0 shadow-md border-red-200">
              <CardHeader className="pb-3">
                <CardTitle className="flex items-center gap-2 text-red-600">
                  <AlertTriangle className="w-5 h-5" />
                  {t.emergencyContacts}
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-3">
                {emergencyContacts.map((contact, index) => (
                  <div key={index} className="flex items-start gap-3 p-3 border border-red-200 rounded-lg">
                    <div className="w-10 h-10 bg-red-100 rounded-full flex items-center justify-center">
                      <Phone className="w-5 h-5 text-red-600" />
                    </div>
                    <div className="flex-1">
                      <p className="font-medium text-sm">{contact.name}</p>
                      <p className="text-lg font-bold text-red-600">{contact.number}</p>
                      <p className="text-xs text-muted-foreground">{contact.description}</p>
                      <Badge className="bg-red-100 text-red-700 border-0 text-xs mt-1">
                        {contact.available}
                      </Badge>
                    </div>
                    <Button size="sm" className="bg-red-500 hover:bg-red-600 text-white">
                      <Phone className="w-4 h-4" />
                    </Button>
                  </div>
                ))}
              </CardContent>
            </Card>

            {/* Regular Support */}
            <Card className="border-0 shadow-md">
              <CardHeader className="pb-3">
                <CardTitle>Support Channels</CardTitle>
              </CardHeader>
              <CardContent className="space-y-3">
                <div className="flex items-center gap-3 p-3 border rounded-lg">
                  <div className="w-10 h-10 bg-blue-100 rounded-full flex items-center justify-center">
                    <MessageCircle className="w-5 h-5 text-blue-600" />
                  </div>
                  <div className="flex-1">
                    <p className="font-medium">{t.liveChat}</p>
                    <p className="text-sm text-muted-foreground">{t.responseTime}</p>
                  </div>
                  <Button variant="outline" size="sm">
                    <MessageCircle className="w-4 h-4 mr-1" />
                    {t.chat}
                  </Button>
                </div>

                <div className="flex items-center gap-3 p-3 border rounded-lg">
                  <div className="w-10 h-10 bg-green-100 rounded-full flex items-center justify-center">
                    <Mail className="w-5 h-5 text-green-600" />
                  </div>
                  <div className="flex-1">
                    <p className="font-medium">{t.emailSupport}</p>
                    <p className="text-sm text-muted-foreground">support@farmguard.app</p>
                  </div>
                  <Button variant="outline" size="sm">
                    <Mail className="w-4 h-4 mr-1" />
                    Email
                  </Button>
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="chat" className="space-y-4">
            {/* Support Ticket Form */}
            <Card className="border-0 shadow-md">
              <CardHeader className="pb-3">
                <CardTitle>{t.submitTicket}</CardTitle>
                <CardDescription>Describe your issue and we'll help you resolve it</CardDescription>
              </CardHeader>
              <CardContent>
                <form onSubmit={handleTicketSubmit} className="space-y-4">
                  <div className="space-y-2">
                    <label className="text-sm font-medium">{t.subject}</label>
                    <Input
                      value={ticketForm.subject}
                      onChange={(e) => setTicketForm({...ticketForm, subject: e.target.value})}
                      placeholder="Brief description of your issue"
                      required
                    />
                  </div>

                  <div className="space-y-2">
                    <label className="text-sm font-medium">{t.priority}</label>
                    <div className="flex gap-2">
                      {[
                        { value: 'low', label: t.low, color: 'bg-green-100 text-green-700' },
                        { value: 'medium', label: t.medium, color: 'bg-yellow-100 text-yellow-700' },
                        { value: 'high', label: t.high, color: 'bg-red-100 text-red-700' }
                      ].map((priority) => (
                        <Button
                          key={priority.value}
                          type="button"
                          variant={ticketForm.priority === priority.value ? "default" : "outline"}
                          size="sm"
                          onClick={() => setTicketForm({...ticketForm, priority: priority.value})}
                          className={ticketForm.priority === priority.value ? priority.color : ''}
                        >
                          {priority.label}
                        </Button>
                      ))}
                    </div>
                  </div>

                  <div className="space-y-2">
                    <label className="text-sm font-medium">{t.yourMessage}</label>
                    <Textarea
                      value={ticketForm.message}
                      onChange={(e) => setTicketForm({...ticketForm, message: e.target.value})}
                      placeholder="Please provide detailed information about your issue..."
                      rows={4}
                      required
                    />
                  </div>

                  <Button type="submit" className="w-full">
                    <Send className="w-4 h-4 mr-2" />
                    {t.submit}
                  </Button>
                </form>
              </CardContent>
            </Card>

            {/* Chatbot */}
            <Card className="border-0 shadow-md">
              <CardHeader className="pb-3">
                <CardTitle className="flex items-center gap-2">
                  <MessageCircle className="w-5 h-5 text-blue-500" />
                  AI Assistant
                </CardTitle>
                <CardDescription>Get instant answers to common questions</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="h-40 bg-gradient-to-br from-blue-50 to-green-50 rounded-lg flex items-center justify-center">
                  <div className="text-center">
                    <MessageCircle className="w-12 h-12 text-blue-500 mx-auto mb-2" />
                    <p className="text-sm text-muted-foreground">AI Chatbot Coming Soon</p>
                    <Button variant="outline" size="sm" className="mt-2">
                      Start Chat
                    </Button>
                  </div>
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="resources" className="space-y-4">
            {/* Resource Categories */}
            <div className="grid grid-cols-2 gap-4">
              <Card className="border-0 shadow-md hover:shadow-lg transition-shadow cursor-pointer">
                <CardContent className="p-4 text-center">
                  <div className="w-12 h-12 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-3">
                    <Download className="w-6 h-6 text-blue-600" />
                  </div>
                  <h3 className="font-medium text-sm mb-2">{t.downloadGuides}</h3>
                  <p className="text-xs text-muted-foreground">PDF guides and manuals</p>
                </CardContent>
              </Card>

              <Card className="border-0 shadow-md hover:shadow-lg transition-shadow cursor-pointer">
                <CardContent className="p-4 text-center">
                  <div className="w-12 h-12 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-3">
                    <ExternalLink className="w-6 h-6 text-green-600" />
                  </div>
                  <h3 className="font-medium text-sm mb-2">{t.videoTutorials}</h3>
                  <p className="text-xs text-muted-foreground">Step-by-step videos</p>
                </CardContent>
              </Card>
            </div>

            {/* Resource Links */}
            <Card className="border-0 shadow-md">
              <CardHeader className="pb-3">
                <CardTitle>Quick Links</CardTitle>
              </CardHeader>
              <CardContent className="space-y-3">
                <Button variant="outline" className="w-full justify-start">
                  <Book className="w-4 h-4 mr-2" />
                  {t.userManual}
                </Button>
                <Button variant="outline" className="w-full justify-start">
                  <HelpCircle className="w-4 h-4 mr-2" />
                  {t.troubleshooting}
                </Button>
                <Button variant="outline" className="w-full justify-start">
                  <ExternalLink className="w-4 h-4 mr-2" />
                  Official Guidelines
                </Button>
              </CardContent>
            </Card>

            {/* Contact Info */}
            <Card className="border-0 shadow-md bg-gradient-to-br from-green-50 to-blue-50">
              <CardContent className="p-4 text-center">
                <p className="text-sm text-muted-foreground mb-2">Still need help?</p>
                <Button className="bg-primary text-white">
                  <Mail className="w-4 h-4 mr-2" />
                  Contact Support Team
                </Button>
                <p className="text-xs text-muted-foreground mt-2">{t.businessHours}</p>
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>
      </div>

      <BottomNavigation 
        currentPage="support" 
        onNavigate={onNavigate} 
        userRole="farmer" 
      />
    </div>
  );
}