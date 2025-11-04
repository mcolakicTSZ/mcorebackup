import React, { useState, useEffect, useRef } from 'react';
import { Send, Bot, User, Sparkles, Brain, Zap, Cpu, Rocket, Eye, CheckCircle, AlertCircle, Clock } from 'lucide-react';
import { useForm } from '@formspree/react';
import { useNavigate } from 'react-router-dom';


interface Message {
  id: number;
  text: string;
  isBot: boolean;
  timestamp: Date;
  type?: 'text' | 'options' | 'error' | 'success';
  options?: string[];
}

interface FormData {
  name: string;
  email: string;
  company: string;
  service: string;
  budget?: string;
  timeline?: string;
  description?: string;
}

const AIChatContact: React.FC = () => {
  const [state, handleSubmit] = useForm("mwpoggjy");
  const [messages, setMessages] = useState<Message[]>([]);
  const [currentInput, setCurrentInput] = useState('');
  const [currentStep, setCurrentStep] = useState(0);
  const [formData, setFormData] = useState<FormData>({
    name: '',
    email: '',
    company: '',
    service: '',
    budget: '',
    timeline: '',
    description: ''
  });
  const [isTyping, setIsTyping] = useState(false);
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 });
  const [isProcessing, setIsProcessing] = useState(false);
  const [showScrollButton, setShowScrollButton] = useState(false);
  const [userName, setUserName] = useState(''); // Add state for user's name
  const messagesEndRef = useRef<HTMLDivElement>(null);
  const chatContainerRef = useRef<HTMLDivElement>(null);
  const navigate = useNavigate();


  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      setMousePosition({
        x: (e.clientX / window.innerWidth - 0.5) * 15,
        y: (e.clientY / window.innerHeight - 0.5) * 15
      });
    };

    window.addEventListener('mousemove', handleMouseMove);
    return () => window.removeEventListener('mousemove', handleMouseMove);
  }, []);

  // Auto-scroll within chat container on new messages
  useEffect(() => {
    const container = chatContainerRef.current;
    if (!container) return;
    container.scrollTo({ top: container.scrollHeight, behavior: 'smooth' });
  }, [messages]);

  const steps = React.useMemo(() => [
    {
      question: 'Kako se zovete?',
      field: 'name',
      placeholder: 'Vaše ime',
      validation: (value: string) => value.length >= 2,
      errorMessage: 'Molimo unesite vaše ime',
      optional: false
    },
    {
      question: 'Koja je vaša email adresa?',
      field: 'email',
      placeholder: 'vaš@email.com',
      validation: (value: string) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value),
      errorMessage: 'Molimo unesite valjanu email adresu',
      optional: false
    },
    {
      question: 'Koja je vaša tvrtka?',
      field: 'company',
      placeholder: 'Naziv tvrtke (opcionalno)',
      validation: () => true,
      optional: true
    },
    {
      question: 'Koju uslugu vas zanima?',
      field: 'service',
      placeholder: 'Odaberite uslugu',
      validation: (value: string) => value.length > 0,
      errorMessage: 'Molimo odaberite uslugu',
      optional: false,
              options: ['Izrada web stranica', 'E-commerce rješenja', 'Web aplikacije', 'SEO optimizacija', 'Hosting i održavanje']
    },
    {
      question: 'Koji je vaš proračun?',
      field: 'budget',
      placeholder: 'Odaberite proračun',
      validation: () => true,
      optional: true,
              options: ['Do 1000€', '1000€ - 3000€', '3000€ - 5000€', '5000€+', 'Nije određeno']
    },
    {
      question: 'Kada trebate projekt završiti?',
      field: 'timeline',
      placeholder: 'Odaberite rok',
      validation: () => true,
      optional: true,
              options: ['Hitno (1-2 tjedna)', 'Brzo (1 mjesec)', 'Normalno (2-3 mjeseca)', 'Nije hitno']
    },
    {
      question: 'Opisite vaš projekt',
      field: 'description',
      placeholder: 'Opisite što trebate...',
      validation: () => true,
      optional: true
    }
  ], [t, tArray, language]);

  // Remove automatic welcome message - it will be sent only when user starts the chat

  // Show scroll button when there are many messages
  useEffect(() => {
    setShowScrollButton(messages.length > 3);
  }, [messages.length]);

  // Reset chat when language changes
  useEffect(() => {
    setMessages([]);
    setCurrentStep(0);
    setCurrentInput('');
    setFormData({
      name: '',
      email: '',
      company: '',
      service: '',
      budget: '',
      timeline: '',
      description: ''
    });
    setUserName('');
  }, [language]);

  const addBotMessage = (text: string, type: 'text' | 'options' | 'error' | 'success' = 'text', options?: string[]) => {
    setIsTyping(true);
    setTimeout(() => {
      setMessages(prev => [...prev, {
        id: Date.now(),
        text,
        isBot: true,
        timestamp: new Date(),
        type,
        options
      }]);
      setIsTyping(false);
    }, 1000);
  };

  const addUserMessage = (text: string) => {
    setMessages(prev => [...prev, {
      id: Date.now(),
      text,
      isBot: false,
      timestamp: new Date()
    }]);
  };

  const handleSendMessage = async () => {
    if (!currentInput.trim() || isTyping || isProcessing) return;

    // If form is completed, handle additional questions
    if (currentStep >= steps.length) {
      addUserMessage(currentInput);
      setCurrentInput('');
      
      // Simple responses to common questions
      const question = currentInput.toLowerCase();
      let response = '';
      
      if (question.includes('cijen') || question.includes('cena') || question.includes('košta') || question.includes('price') || question.includes('cost')) {
        response = t('ai_chat.responses.pricing');
      } else if (question.includes('rok') || question.includes('vrijeme') || question.includes('traje') || question.includes('timeline') || question.includes('time')) {
        response = t('ai_chat.responses.timeline');
      } else if (question.includes('uslug') || question.includes('što radite') || question.includes('service') || question.includes('what')) {
        response = t('ai_chat.responses.services');
      } else if (question.includes('kontakt') || question.includes('telefon') || question.includes('contact') || question.includes('phone')) {
        response = t('ai_chat.responses.contact');
      } else if (question.includes('hvala') || question.includes('doviđenja') || question.includes('thank') || question.includes('bye')) {
        response = t('ai_chat.responses.thanks');
      } else {
        response = t('ai_chat.responses.default');
      }
      
      setTimeout(() => {
        addBotMessage(response, 'text');
      }, 1000);
      return;
    }

    const currentStepData = steps[currentStep];
    
    if (!currentStepData.validation(currentInput)) {
      addBotMessage(currentStepData.errorMessage || "Molimo unesite valjane podatke.", 'error');
      return;
    }

    addUserMessage(currentInput);

    const newFormData = {
      ...formData,
      [currentStepData.field]: currentInput
    };
    setFormData(newFormData);

    // Store user's name when they provide it
    if (currentStepData.field === 'name') {
      setUserName(currentInput);
    }

    setCurrentInput('');

          if (currentStep < steps.length - 1) {
        setTimeout(() => {
          const nextStep = steps[currentStep + 1];
          let nextQuestion = nextStep.question;
          
          // Personalize the next question with user's name if available
          const currentUserName = currentStepData.field === 'name' ? currentInput : userName;
          if (currentUserName && nextStep.field !== 'name') {
            nextQuestion = nextQuestion.replace(/^([^!]*?)([.!]|$)/, `$1, ${currentUserName}$2`);
          }
          
          if (nextStep.options) {
            addBotMessage(nextQuestion, 'options', nextStep.options);
          } else {
            addBotMessage(nextQuestion);
          }
          setCurrentStep(currentStep + 1);
        }, 1500);
      } else {
      // Final step - submit form
      setIsProcessing(true);
      addBotMessage(`🎉 ${userName ? `${t('ai_chat.responses.thanks').split('!')[0]} ${userName}` : t('ai_chat.responses.thanks').split('!')[0]}! Obraditi ću vaše podatke i poslati upit našem timu...`, 'success');
      
      setTimeout(async () => {
        try {
          const formDataToSubmit = new FormData();
          formDataToSubmit.append('name', newFormData.name);
          formDataToSubmit.append('email', newFormData.email);
          formDataToSubmit.append('company', newFormData.company || 'Nije navedeno');
          formDataToSubmit.append('service', newFormData.service);
          formDataToSubmit.append('budget', newFormData.budget || 'Nije navedeno');
          formDataToSubmit.append('timeline', newFormData.timeline || 'Nije navedeno');
          formDataToSubmit.append('description', newFormData.description || 'Nije navedeno');
          formDataToSubmit.append('subject', `Novi upit: ${newFormData.service}`);
          formDataToSubmit.append('message', `Novi upit od ${newFormData.name} (${newFormData.email})
          
Usluga: ${newFormData.service}
Tvrtka: ${newFormData.company || 'Nije navedeno'}
Budžet: ${newFormData.budget || 'Nije navedeno'}
Rok: ${newFormData.timeline || 'Nije navedeno'}

Opis projekta:
${newFormData.description || 'Nije navedeno'}`);
          
          await handleSubmit(formDataToSubmit as any);
          
          addBotMessage(`🎉 ${userName ? `${userName}, v` : 'V'}aš upit je uspješno poslan! Naš tim će vas kontaktirati u najkraćem mogućem roku. Hvala vam na povjerenju! 🚀`, 'success');
          
          setTimeout(() => {
            addBotMessage(`💬 ${userName ? `${userName}, i` : 'I'}mate dodatna pitanja? Mogu vam pomoći s informacijama o našim uslugama, cijenama ili procesu rada. Samo pitajte! 😊`, 'text');
          }, 2000);
        } catch (error) {
          addBotMessage("❌ Došlo je do greške pri slanju upita. Molimo pokušajte ponovno ili kontaktirajte nas direktno.", 'error');
        } finally {
          setIsProcessing(false);
        }
      }, 2000);
    }
  };

  const handleOptionClick = (option: string) => {
    if (isTyping || isProcessing) return;
    setCurrentInput(option);
    setTimeout(() => handleSendMessage(), 300);
  };

  const handleSkipQuestion = () => {
    if (isTyping || isProcessing) return;
    
    const currentStepData = steps[currentStep];
    if (currentStepData.optional) {
      addUserMessage("Preskočeno");
      setCurrentInput('');
      
                if (currentStep < steps.length - 1) {
        setTimeout(() => {
          const nextStep = steps[currentStep + 1];
          let nextQuestion = nextStep.question;
          
          // Personalize the next question with user's name if available
          if (userName && nextStep.field !== 'name') {
            nextQuestion = nextQuestion.replace(/^([^!]*?)([.!]|$)/, `$1, ${userName}$2`);
          }
          
          if (nextStep.options) {
            addBotMessage(nextQuestion, 'options', nextStep.options);
          } else {
            addBotMessage(nextQuestion);
          }
          setCurrentStep(currentStep + 1);
        }, 1500);
      } else {
        // Final step - submit form
        setIsProcessing(true);
        addBotMessage(`🎉 ${userName ? `Hvala vam ${userName}` : 'Hvala vam'}! Obraditi ću vaše podatke i poslati upit našem timu...`, 'success');
        
        setTimeout(async () => {
          try {
            const formDataToSubmit = new FormData();
            formDataToSubmit.append('name', formData.name);
            formDataToSubmit.append('email', formData.email);
            formDataToSubmit.append('company', formData.company || 'Nije navedeno');
            formDataToSubmit.append('service', formData.service);
            formDataToSubmit.append('budget', formData.budget || 'Nije navedeno');
            formDataToSubmit.append('timeline', formData.timeline || 'Nije navedeno');
            formDataToSubmit.append('description', formData.description || 'Nije navedeno');
            formDataToSubmit.append('subject', `Novi upit: ${formData.service}`);
            formDataToSubmit.append('message', `Novi upit od ${formData.name} (${formData.email})
            
Usluga: ${formData.service}
Tvrtka: ${formData.company || 'Nije navedeno'}
Budžet: ${formData.budget || 'Nije navedeno'}
Rok: ${formData.timeline || 'Nije navedeno'}

Opis projekta:
${formData.description || 'Nije navedeno'}`);
            
            await handleSubmit(formDataToSubmit as any);
            
            addBotMessage(`🎉 ${userName ? `${userName}, v` : 'V'}aš upit je uspješno poslan! Naš tim će vas kontaktirati u najkraćem mogućem roku. Hvala vam na povjerenju! 🚀`, 'success');
            
            setTimeout(() => {
              addBotMessage(`💬 ${userName ? `${userName}, i` : 'I'}mate dodatna pitanja? Mogu vam pomoći s informacijama o našim uslugama, cijenama ili procesu rada. Samo pitajte! 😊`, 'text');
            }, 2000);
          } catch (error) {
            addBotMessage("❌ Došlo je do greške pri slanju upita. Molimo pokušajte ponovno ili kontaktirajte nas direktno.", 'error');
          } finally {
            setIsProcessing(false);
          }
        }, 2000);
      }
    }
  };

  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSendMessage();
    }
  };

  const resetChat = () => {
    setMessages([]);
    setCurrentStep(0);
    setFormData({
      name: '',
      email: '',
      company: '',
      service: '',
      budget: '',
      timeline: '',
      description: ''
    });
    setCurrentInput('');
    setIsProcessing(false);
    setShowScrollButton(false);
    setUserName(''); // Reset user's name
    
    // No automatic message - user will click "Započni razgovor" button
  };

  if (state.succeeded) {
    return (
      <section className="pt-40 pb-32 bg-cyber relative overflow-hidden">
        <div className="absolute inset-0 cyber-grid opacity-10"></div>
        
        <div className="container mx-auto px-4 md:px-6 relative z-10">
          <div className="max-w-3xl mx-auto text-center">
            <div className="cyber-card rounded-3xl p-12 relative overflow-hidden">
              {/* Success particles */}
              <div className="absolute inset-0">
                {[...Array(25)].map((_, i) => (
                  <div
                    key={i}
                    className="absolute w-1 h-1 bg-gradient-to-r from-green-400 to-emerald-400 rounded-full animate-particle-float opacity-60"
                    style={{
                      left: `${Math.random() * 100}%`,
                      top: `${Math.random() * 100}%`,
                      animationDelay: `${Math.random() * 3}s`
                    }}
                  />
                ))}
              </div>
              
              <div className="relative z-10">
                <div className="w-24 h-24 cyber-glass rounded-2xl flex items-center justify-center mx-auto mb-8 glow-green animate-hologram">
                  <CheckCircle className="w-12 h-12 text-green-400 animate-pulse" />
                </div>
                
                <h2 className="text-3xl font-bold text-white mb-6 animate-text-glow">
                  Upit <span className="holographic">Uspješno Poslan!</span>
                </h2>
                
                <p className="text-xl text-gray-300 mb-10 text-shadow-glow">
                  Vaš upit je uspješno prenesen našem timu. 
                  Očekujte odgovor u najkraćem mogućem roku!
                </p>
                
                <div className="space-y-4">
                  <button 
                    onClick={resetChat}
                    className="cyber-button liquid-button text-lg font-bold px-10 py-4"
                  >
                    <Brain className="w-6 h-6 mr-3" />
                    <span>NOVI UPIT</span>
                    <Rocket className="w-6 h-6 ml-3" />
                  </button>
                  
                  <button 
                    onClick={() => navigate('/contact')}
                    className="block w-full mt-4 px-6 py-3 cyber-glass rounded-2xl text-white hover:glow-purple transition-all duration-300 border border-white/20"
                  >
                    Direktan Kontakt
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    );
  }

  return (
    <section className="bg-cyber relative overflow-hidden">
      {/* Custom scrollbar styles */}
      <style dangerouslySetInnerHTML={{
        __html: `
          .chat-scrollbar::-webkit-scrollbar {
            width: 8px;
          }
          
          .chat-scrollbar::-webkit-scrollbar-track {
            background: rgba(31, 41, 55, 0.5);
            border-radius: 4px;
          }
          
          .chat-scrollbar::-webkit-scrollbar-thumb {
            background: linear-gradient(45deg, #8b5cf6, #ec4899);
            border-radius: 4px;
            border: 1px solid rgba(139, 92, 246, 0.3);
          }
          
          .chat-scrollbar::-webkit-scrollbar-thumb:hover {
            background: linear-gradient(45deg, #a855f7, #f472b6);
            box-shadow: 0 0 10px rgba(139, 92, 246, 0.5);
          }
          
          .chat-scrollbar {
            scrollbar-width: thin;
            scrollbar-color: #8b5cf6 rgba(31, 41, 55, 0.5);
          }
        `
      }} />
      {/* Cyber background effects */}
      <div className="absolute inset-0">
        <div className="absolute inset-0 cyber-grid opacity-10"></div>
        
        {/* Neural particles */}
        {[...Array(40)].map((_, i) => (
          <div
            key={i}
            className="absolute w-1 h-1 bg-gradient-to-r from-purple-400 to-cyan-400 rounded-full animate-particle-float opacity-30"
            style={{
              left: `${Math.random() * 100}%`,
              top: `${Math.random() * 100}%`,
              animationDelay: `${Math.random() * 5}s`
            }}
          />
        ))}
      </div>

      <div className="container mx-auto px-4 md:px-6 relative z-10">
        {/* Header */}
        <div className="text-center max-w-4xl mx-auto mb-20">
          <div className="inline-flex items-center px-6 py-3 cyber-glass rounded-full text-purple-300 font-bold mb-8 border-glow">
            <Sparkles className="w-5 h-5 mr-2 animate-pulse" />
            <span className="holographic">AI ASISTENT</span>
          </div>
          
          <h2 className="text-5xl md:text-6xl font-bold mb-8 leading-tight">
            <span className="neon-text animate-text-glow">AI</span>
            <br />
            <span className="holographic">ASISTENT</span>
          </h2>
          
          <p className="text-lg text-gray-300 text-shadow-glow mb-4">
            {t('ai_chat.description')}
          </p>
          
          <div className="w-32 h-1 bg-gradient-to-r from-purple-500 via-pink-500 to-cyan-500 mx-auto mb-8 rounded-full animate-cyberpunk"></div>
          
          <p className="text-xl text-gray-300 text-shadow-glow">
            {t('ai_chat.subtitle_long')}
          </p>
        </div>
        
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-12 items-start">
            {/* Chat Container */}
            <div className="lg:col-span-2">
              <div className="cyber-card rounded-3xl overflow-hidden border border-white/10 relative max-h-[600px]">
                {/* Chat Header */}
                <div className="bg-gradient-to-r from-purple-600 via-pink-600 to-cyan-600 p-6 relative overflow-hidden">
                  {/* Header particles */}
                  <div className="absolute inset-0">
                    {[...Array(15)].map((_, i) => (
                      <div
                        key={i}
                        className="absolute w-1 h-1 bg-white rounded-full animate-particle-float opacity-40"
                        style={{
                          left: `${Math.random() * 100}%`,
                          top: `${Math.random() * 100}%`,
                          animationDelay: `${Math.random() * 2}s`
                        }}
                      />
                    ))}
                  </div>
                  
                  <div className="relative z-10 flex items-center gap-4">
                    <div className="w-16 h-16 cyber-glass rounded-2xl flex items-center justify-center border-glow animate-hologram">
                      <Bot className="w-8 h-8 text-white animate-pulse" />
                    </div>
                    <div>
                      <h3 className="text-white font-bold text-xl">M-Bot v2.0</h3>
                      <p className="text-white/80 text-sm uppercase tracking-wider">AI Asistent</p>
                    </div>
                    <div className="ml-auto flex items-center gap-4">
                      <div className="flex items-center gap-2 cyber-glass rounded-full px-4 py-2">
                        <div className="w-3 h-3 bg-green-400 rounded-full animate-pulse"></div>
                        <span className="text-white/90 text-sm font-bold uppercase tracking-wide">ONLINE</span>
                      </div>
                      
                      {messages.length > 0 && (
                        <button
                          onClick={resetChat}
                          className="px-4 py-2 cyber-glass rounded-xl text-white/80 hover:text-white hover:glow-purple transition-all duration-300 text-sm font-medium border border-white/20"
                        >
                          Reset
                        </button>
                      )}
                    </div>
                  </div>
                </div>

                                 {/* Chat Messages */}
                 <div 
                   ref={chatContainerRef}
                   className="h-[400px] overflow-y-auto p-6 space-y-6 bg-gradient-to-b from-gray-900/50 to-black/50 backdrop-blur-sm relative chat-scrollbar"
                 >
                   {/* Start chat button when no messages */}
                   {messages.length === 0 && (
                     <div className="flex justify-center items-center h-full">
                       <button
                         onClick={() => addBotMessage(steps[0].question)}
                         className="cyber-button liquid-button text-lg font-bold px-8 py-4 flex items-center gap-3 hover:scale-105 transition-all duration-300"
                       >
                         <Bot className="w-6 h-6" />
                         <span>ZAPOČNI RAZGOVOR</span>
                         <Sparkles className="w-6 h-6" />
                       </button>
                     </div>
                   )}
                   {/* Scroll to bottom button */}
                   {showScrollButton && (
                     <button
                       onClick={() => {
                         const chatContainer = chatContainerRef.current;
                         if (chatContainer) {
                           chatContainer.scrollTo({
                             top: chatContainer.scrollHeight,
                             behavior: 'smooth'
                           });
                         }
                       }}
                       className="absolute bottom-4 right-4 z-20 w-12 h-12 cyber-glass rounded-full flex items-center justify-center border border-purple-400/30 hover:glow-purple transition-all duration-300 shadow-lg backdrop-blur-sm"
                       aria-label="Scroll na dno"
                     >
                       <svg className="w-5 h-5 text-purple-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                         <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 14l-7 7m0 0l-7-7m7 7V3" />
                       </svg>
                     </button>
                   )}
                  {messages.map((message) => (
                    <div
                      key={message.id}
                      className={`flex ${message.isBot ? 'justify-start' : 'justify-end'}`}
                    >
                      <div className={`flex items-start gap-3 max-w-xs lg:max-w-md ${message.isBot ? '' : 'flex-row-reverse'}`}>
                        <div className={`w-10 h-10 rounded-2xl flex items-center justify-center flex-shrink-0 ${
                          message.isBot 
                            ? message.type === 'error' 
                              ? 'cyber-glass border border-red-400/30 glow-red' 
                              : message.type === 'success'
                              ? 'cyber-glass border border-green-400/30 glow-green'
                              : 'cyber-glass border border-purple-400/30 glow-purple'
                            : 'cyber-glass border border-blue-400/30 glow-blue'
                        }`}>
                          {message.isBot ? (
                            message.type === 'error' ? (
                              <AlertCircle className="w-5 h-5 text-red-400 animate-pulse" />
                            ) : message.type === 'success' ? (
                              <CheckCircle className="w-5 h-5 text-green-400 animate-pulse" />
                            ) : (
                              <Bot className="w-5 h-5 text-purple-400 animate-pulse" />
                            )
                          ) : (
                            <User className="w-5 h-5 text-blue-400 animate-pulse" />
                          )}
                        </div>
                        <div className={`px-6 py-4 rounded-2xl relative overflow-hidden ${
                          message.isBot 
                            ? message.type === 'error'
                              ? 'cyber-glass border border-red-400/30 text-red-200'
                              : message.type === 'success'
                              ? 'cyber-glass border border-green-400/30 text-green-200'
                              : 'cyber-glass border border-white/20 text-gray-200'
                            : 'bg-gradient-to-r from-purple-600 to-pink-600 text-white'
                        }`}>
                          {/* Message particles */}
                          {message.isBot && message.type !== 'error' && (
                            <div className="absolute inset-0">
                              {[...Array(5)].map((_, i) => (
                                <div
                                  key={i}
                                  className="absolute w-px h-px bg-purple-400 rounded-full animate-particle-float opacity-60"
                                  style={{
                                    left: `${Math.random() * 100}%`,
                                    top: `${Math.random() * 100}%`,
                                    animationDelay: `${Math.random() * 1}s`
                                  }}
                                />
                              ))}
                            </div>
                          )}
                          <p className="text-sm relative z-10 font-medium">{message.text}</p>
                          
                                                     {/* Options for bot messages */}
                           {message.isBot && message.options && (
                             <div className={`mt-4 grid gap-2 ${
                               message.options.length <= 5 
                                 ? 'grid-cols-2 sm:grid-cols-3 lg:grid-cols-5' 
                                 : 'grid-cols-2 sm:grid-cols-3 lg:grid-cols-4'
                             }`}>
                               {message.options.map((option, index) => (
                                 <button
                                   key={index}
                                   onClick={() => handleOptionClick(option)}
                                   className="p-2 text-center cyber-glass hover:glow-purple text-purple-300 rounded-lg transition-all duration-300 text-xs font-medium border border-purple-400/30 hover:border-purple-400/60 hover:scale-105 min-h-[40px] flex items-center justify-center break-words"
                                 >
                                   {option}
                                 </button>
                               ))}
                             </div>
                           )}
                        </div>
                      </div>
                    </div>
                  ))}
                  
                  {/* Typing indicator */}
                  {isTyping && (
                    <div className="flex justify-start">
                      <div className="flex items-start gap-3 max-w-xs">
                        <div className="w-10 h-10 cyber-glass rounded-2xl flex items-center justify-center border border-purple-400/30 glow-purple">
                          <Bot className="w-5 h-5 text-purple-400 animate-pulse" />
                        </div>
                        <div className="cyber-glass border border-white/20 px-6 py-4 rounded-2xl">
                          <div className="flex space-x-2">
                            <div className="w-2 h-2 bg-purple-400 rounded-full animate-bounce"></div>
                            <div className="w-2 h-2 bg-purple-400 rounded-full animate-bounce" style={{ animationDelay: '0.1s' }}></div>
                            <div className="w-2 h-2 bg-purple-400 rounded-full animate-bounce" style={{ animationDelay: '0.2s' }}></div>
                          </div>
                        </div>
                      </div>
                    </div>
                  )}
                  
                  {/* Processing indicator */}
                  {isProcessing && (
                    <div className="flex justify-start">
                      <div className="flex items-start gap-3 max-w-xs">
                        <div className="w-10 h-10 cyber-glass rounded-2xl flex items-center justify-center border border-green-400/30 glow-green">
                          <Clock className="w-5 h-5 text-green-400 animate-pulse" />
                        </div>
                        <div className="cyber-glass border border-green-400/30 px-6 py-4 rounded-2xl">
                          <p className="text-sm text-green-200 font-medium">Slanje upita...</p>
                        </div>
                      </div>
                    </div>
                  )}
                  
                  <div ref={messagesEndRef} />
                </div>

                                 {/* Input Area */}
                 <div className={`p-6 border-t border-white/10 bg-gradient-to-r from-gray-900/80 to-black/80 backdrop-blur-sm ${messages.length === 0 ? 'hidden' : ''}`}>
                  <div className="flex gap-4 items-center">
                    <input
                      type="text"
                      value={currentInput}
                      onChange={(e) => setCurrentInput(e.target.value)}
                      onKeyPress={handleKeyPress}
                      placeholder={currentStep < steps.length ? steps[currentStep].placeholder : 'Pitajte me što god vas zanima...'}
                      disabled={currentStep >= steps.length || isTyping || isProcessing}
                      className="flex-1 px-6 py-4 cyber-glass rounded-2xl focus:outline-none focus:glow-purple focus:border-purple-400/60 disabled:opacity-50 disabled:cursor-not-allowed text-white placeholder-gray-400 border border-white/20 font-medium"
                      aria-label={currentStep < steps.length ? `Korak ${currentStep + 1}: ${steps[currentStep].question}` : 'Pitajte bot-a dodatna pitanja'}
                    />
                    <button
                      onClick={handleSendMessage}
                      disabled={!currentInput.trim() || isTyping || isProcessing}
                      className="px-6 py-4 cyber-button rounded-2xl disabled:opacity-50 disabled:cursor-not-allowed transition-all duration-300 flex items-center justify-center hover:scale-105"
                      aria-label="Pošalji poruku"
                    >
                      <Send className="w-5 h-5" />
                    </button>
                    {currentStep < steps.length && steps[currentStep].optional && (
                      <button
                        onClick={handleSkipQuestion}
                        disabled={isTyping || isProcessing}
                        className="px-4 py-3 cyber-glass rounded-2xl text-gray-300 hover:text-white hover:glow-purple transition-all duration-300 text-sm font-medium border border-gray-600/30 hover:border-purple-400/60 disabled:opacity-50 disabled:cursor-not-allowed"
                        aria-label="Preskoči pitanje"
                      >
                        Preskoči
                      </button>
                    )}
                  </div>
                  
                                     {/* Progress indicator */}
                   {messages.length > 1 && currentStep < steps.length && (
                    <div className="mt-4">
                      <div className="flex justify-between text-xs text-gray-400 mb-2">
                        <span>Napredak: {Math.min(currentStep + 1, steps.length)}/{steps.length}</span>
                        <span>{Math.round((Math.min(currentStep + 1, steps.length) / steps.length) * 100)}%</span>
                      </div>
                      <div className="w-full bg-gray-700 rounded-full h-2 overflow-hidden">
                        <div 
                          className="bg-gradient-to-r from-purple-500 to-cyan-500 h-2 rounded-full transition-all duration-500 animate-pulse"
                          style={{ width: `${(Math.min(currentStep + 1, steps.length) / steps.length) * 100}%` }}
                        ></div>
                      </div>
                    </div>
                  )}
                </div>
              </div>
            </div>

            {/* Cyber Assistant Sidebar */}
            <div className="hidden lg:block">
              <div className="sticky top-20">
                <div className="cyber-card rounded-3xl p-10 text-center border border-white/10 relative overflow-hidden">
                  {/* Background particles */}
                  <div className="absolute inset-0">
                    {[...Array(20)].map((_, i) => (
                      <div
                        key={i}
                        className="absolute w-1 h-1 bg-gradient-to-r from-purple-400 to-cyan-400 rounded-full animate-particle-float opacity-30"
                        style={{
                          left: `${Math.random() * 100}%`,
                          top: `${Math.random() * 100}%`,
                          animationDelay: `${Math.random() * 3}s`
                        }}
                      />
                    ))}
                  </div>
                  
                  <div className="relative z-10">
                    {/* Main Robot */}
                    <div className="relative mb-8">
                      <div 
                        className="w-32 h-32 cyber-glass rounded-3xl flex items-center justify-center mx-auto animate-hologram border-glow glow-purple"
                        style={{ 
                          transform: `translate(${mousePosition.x * 0.1}px, ${mousePosition.y * 0.1}px)`,
                        }}
                      >
                        <Bot className="w-16 h-16 text-purple-300 animate-pulse" />
                      </div>
                      
                      {/* Floating elements around robot */}
                      <div className="absolute -top-4 -right-4 w-10 h-10 cyber-glass rounded-full flex items-center justify-center animate-float glow-blue">
                        <Brain className="w-5 h-5 text-cyan-400 animate-pulse" />
                      </div>
                      <div className="absolute -bottom-4 -left-4 w-8 h-8 cyber-glass rounded-full flex items-center justify-center animate-float glow-pink" style={{ animationDelay: '1s' }}>
                        <Zap className="w-4 h-4 text-pink-400 animate-pulse" />
                      </div>
                      <div className="absolute top-1/2 -left-8 w-6 h-6 cyber-glass rounded-full flex items-center justify-center animate-float glow-green" style={{ animationDelay: '2s' }}>
                        <Cpu className="w-3 h-3 text-green-400 animate-pulse" />
                      </div>
                    </div>
                    
                    <h3 className="text-2xl font-bold text-white mb-4 animate-text-glow">
                      <span className="holographic">Pozdrav!</span> 👋
                    </h3>
                    
                    <p className="text-gray-300 mb-6 text-shadow-glow">
                      Ja sam <span className="gradient-text-cyber font-bold">M-Bot</span>, vaš moderan AI asistent!
                    </p>
                    
                    <div className="space-y-4 text-sm text-gray-300">
                      <div className="flex items-center justify-center gap-3 cyber-glass rounded-xl p-3 border border-green-400/30">
                        <div className="w-3 h-3 bg-green-400 rounded-full animate-pulse"></div>
                        <span className="font-medium uppercase tracking-wide">Spreman za pomoć</span>
                      </div>
                      
                      <div className="cyber-glass rounded-xl p-4 border border-white/10">
                        <p className="text-xs text-gray-400 mb-3 uppercase tracking-wider">Savjeti:</p>
                        <ul className="text-xs text-gray-300 space-y-2">
                          <li className="flex items-center gap-2">
                            <div className="w-1 h-1 bg-purple-400 rounded-full"></div>
                            Odgovorite na moje pitanja
                          </li>
                          <li className="flex items-center gap-2">
                            <div className="w-1 h-1 bg-cyan-400 rounded-full"></div>
                            Koristite Enter za slanje
                          </li>
                          <li className="flex items-center gap-2">
                            <div className="w-1 h-1 bg-pink-400 rounded-full"></div>
                            Kliknite opcije za brzu selekciju
                          </li>
                        </ul>
                      </div>
                    </div>
                    
                    {/* Current step info */}
                    {messages.length > 0 && currentStep < steps.length && (
                      <div className="mt-6 cyber-glass rounded-xl p-4 border border-white/10">
                        <p className="text-xs text-gray-400 mb-2 uppercase tracking-wider">
                          Trenutni korak:
                        </p>
                        <p className="text-sm text-gray-300 font-medium">
                          {steps[currentStep].field === 'name' && 'Ime'}
                          {steps[currentStep].field === 'email' && 'Email'}
                          {steps[currentStep].field === 'company' && 'Tvrtka'}
                          {steps[currentStep].field === 'service' && 'Usluga'}
                          {steps[currentStep].field === 'budget' && 'Budžet'}
                          {steps[currentStep].field === 'timeline' && 'Rok'}
                          {steps[currentStep].field === 'description' && 'Opis'}
                        </p>
                      </div>
                    )}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default AIChatContact;