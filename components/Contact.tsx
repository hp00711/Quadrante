
import React, { useState } from 'react';
import { Mail, MapPin, Clock, Send, CheckCircle, Sparkles } from 'lucide-react';

const Contact: React.FC = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: ''
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [status, setStatus] = useState<'idle' | 'success'>('idle');

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (isSubmitting) return;

    setIsSubmitting(true);
    setStatus('idle');
    
    // Simulate network delay for UX feel
    setTimeout(() => {
        const recipientEmail = 'adverse.clownfish.esfd@mask.me';
        const emailSubject = `Nuovo contatto da ${formData.name}: ${formData.subject}`;
        const emailBody = `
Dettagli del contatto:
Nome: ${formData.name}
Email: ${formData.email}
Argomento: ${formData.subject}

Messaggio:
${formData.message}
        `.trim();
        
        window.location.href = `mailto:${recipientEmail}?subject=${encodeURIComponent(emailSubject)}&body=${encodeURIComponent(emailBody)}`;
        
        setIsSubmitting(false);
        setStatus('success');
        
        // Reset status after a delay
        setTimeout(() => setStatus('idle'), 8000);
    }, 800);
  };

  return (
    <section id="contact" className="relative py-24 lg:py-32 bg-slate-50 overflow-hidden">
       {/* Background decorative elements */}
       <div className="absolute inset-0 pointer-events-none overflow-hidden">
         <div className="absolute -top-[10%] -right-[5%] w-[600px] h-[600px] rounded-full bg-blue-100/50 blur-3xl opacity-60"></div>
         <div className="absolute top-[20%] -left-[10%] w-[500px] h-[500px] rounded-full bg-indigo-100/40 blur-3xl opacity-60"></div>
         <div className="absolute bottom-[10%] left-[20%] w-[400px] h-[400px] rounded-full bg-slate-200/40 blur-3xl opacity-50"></div>
       </div>
       
       <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
         <div className="grid lg:grid-cols-12 gap-12 lg:gap-16 items-start">
           
           {/* Left Column: Info */}
           <div className="lg:col-span-5 lg:sticky lg:top-32 space-y-8">
             <div>
               <div className="inline-flex items-center rounded-full bg-blue-50 px-3 py-1 text-sm font-medium text-blue-700 ring-1 ring-inset ring-blue-700/10 mb-6">
                  <Sparkles className="w-4 h-4 mr-2" />
                  Contattaci
               </div>
               <h2 className="text-4xl font-extrabold tracking-tight text-slate-900 sm:text-5xl mb-6">
                 Costruiamo insieme il <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-600 to-indigo-600">futuro digitale</span>
               </h2>
               <p className="text-lg text-slate-600 leading-relaxed">
                 Hai domande sui nostri servizi MSP, sulla formazione o hai bisogno di supporto? Il nostro team è a tua completa disposizione.
               </p>
             </div>
             
             <div className="space-y-5">
               <ContactCard 
                 icon={MapPin}
                 title="Sede Operativa"
                 content={<>Quartiere San Liberale<br/>Treviso (TV), Italia</>}
               />
               
               <ContactCard 
                 icon={Mail}
                 title="Email & Supporto"
                 content="adverse.clownfish.esfd@mask.me"
                 subtext="Rispondiamo solitamente in meno di 24h"
               />

               <ContactCard 
                 icon={Clock}
                 title="Orari Sportello"
                 content={<>Lun - Ven: 09:00 - 13:00 / 14:30 - 18:00<br/>Sab - Dom: Chiuso</>}
               />
             </div>
           </div>

           {/* Right Column: Form */}
           <div className="lg:col-span-7">
             <div className="bg-white rounded-2xl shadow-xl shadow-slate-200/50 border border-slate-100 p-8 sm:p-10 relative overflow-hidden group">
               <div className="absolute top-0 left-0 w-full h-1.5 bg-gradient-to-r from-blue-600 to-indigo-600"></div>
               
               <h3 className="text-2xl font-bold text-slate-900 mb-2">Inviaci un messaggio</h3>
               <p className="text-slate-500 mb-8">Compila il form sottostante per richiedere informazioni.</p>
               
               <form onSubmit={handleSubmit} className="space-y-6">
                  <div className="grid sm:grid-cols-2 gap-6">
                    <InputField 
                      id="name"
                      label="Nome completo"
                      value={formData.name}
                      onChange={handleChange}
                      placeholder="Mario Rossi"
                    />
                    <InputField 
                      id="email"
                      type="email"
                      label="Email"
                      value={formData.email}
                      onChange={handleChange}
                      placeholder="mario@esempio.it"
                    />
                  </div>
                  
                  <div className="space-y-2">
                    <label htmlFor="subject" className="block text-sm font-medium text-slate-700">Oggetto</label>
                     <div className="relative">
                       <select 
                          name="subject" 
                          id="subject" 
                          required
                          value={formData.subject}
                          onChange={handleChange}
                          className="w-full appearance-none rounded-xl border-slate-200 bg-slate-50 px-4 py-3.5 text-slate-900 focus:border-blue-500 focus:bg-white focus:ring-2 focus:ring-blue-500/20 transition-all outline-none pr-10 font-medium cursor-pointer hover:bg-slate-100"
                       >
                          <option value="" disabled>Seleziona un argomento...</option>
                          <option value="Informazioni Generali">Informazioni Generali</option>
                          <option value="Servizi MSP">Servizi IT / MSP</option>
                          <option value="Formazione">Corsi e Formazione</option>
                          <option value="Sportello Digitale">Sportello Digitale</option>
                          <option value="Collaborazione">Proposta Partnership</option>
                          <option value="Altro">Altro</option>
                       </select>
                       <div className="pointer-events-none absolute inset-y-0 right-0 flex items-center px-4 text-slate-500">
                         <svg className="h-4 w-4 fill-current" viewBox="0 0 20 20"><path d="M5.293 7.293a1 1 0 011.414 0L10 10.586l3.293-3.293a1 1 0 111.414 1.414l-4 4a1 1 0 01-1.414 0l-4-4a1 1 0 010-1.414z"/></svg>
                       </div>
                     </div>
                  </div>

                  <div className="space-y-2">
                    <label htmlFor="message" className="block text-sm font-medium text-slate-700">Messaggio</label>
                    <textarea
                      name="message"
                      id="message"
                      rows={5}
                      required
                      value={formData.message}
                      onChange={handleChange}
                      className="w-full rounded-xl border-slate-200 bg-slate-50 px-4 py-3.5 text-slate-900 focus:border-blue-500 focus:bg-white focus:ring-2 focus:ring-blue-500/20 transition-all outline-none resize-y min-h-[120px] font-medium placeholder:font-normal hover:bg-slate-100"
                      placeholder="Scrivi qui i dettagli della tua richiesta..."
                    ></textarea>
                  </div>

                  <button
                    type="submit"
                    disabled={isSubmitting}
                    className="w-full group flex items-center justify-center px-8 py-4 bg-slate-900 text-white text-base font-bold rounded-xl hover:bg-slate-800 hover:shadow-lg hover:shadow-slate-900/20 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-slate-900 transition-all duration-200 disabled:opacity-70 disabled:cursor-not-allowed mt-2 transform active:scale-[0.99]"
                  >
                    {isSubmitting ? (
                      'Preparazione invio...'
                    ) : (
                      <>
                        Invia Messaggio 
                        <Send className="ml-2 h-5 w-5 transition-transform group-hover:translate-x-1" />
                      </>
                    )}
                  </button>

                  {status === 'success' && (
                    <div className="p-4 rounded-xl bg-emerald-50 text-emerald-900 border border-emerald-100 flex items-start animate-in fade-in slide-in-from-bottom-4 duration-500">
                      <CheckCircle className="h-5 w-5 mt-0.5 mr-3 flex-shrink-0 text-emerald-600" />
                      <div>
                        <p className="font-bold">Azione completata!</p>
                        <p className="text-sm mt-1 text-emerald-800">Abbiamo aperto il tuo client di posta predefinito. Per favore, completa l'invio da lì.</p>
                      </div>
                    </div>
                  )}
               </form>
             </div>
           </div>
         </div>
       </div>
    </section>
  );
};

const ContactCard: React.FC<{ icon: any, title: string, content: React.ReactNode, subtext?: string }> = ({ icon: Icon, title, content, subtext }) => (
  <div className="flex items-start space-x-4 p-5 rounded-2xl bg-white border border-slate-100 shadow-sm hover:shadow-md transition-all duration-300 hover:-translate-y-1 group">
    <div className="flex-shrink-0 w-12 h-12 rounded-xl bg-slate-50 flex items-center justify-center text-slate-700 group-hover:bg-slate-900 group-hover:text-white transition-colors duration-300">
      <Icon className="w-6 h-6" />
    </div>
    <div>
      <h3 className="text-base font-bold text-slate-900">{title}</h3>
      <div className="text-slate-600 mt-1 text-sm font-medium leading-relaxed">{content}</div>
      {subtext && <p className="text-xs text-slate-400 mt-1.5">{subtext}</p>}
    </div>
  </div>
);

const InputField: React.FC<{ id: string, label: string, type?: string, value: string, onChange: any, placeholder: string }> = ({ id, label, type = "text", value, onChange, placeholder }) => (
  <div className="space-y-2">
    <label htmlFor={id} className="block text-sm font-medium text-slate-700">{label}</label>
    <input
      type={type}
      name={id}
      id={id}
      required
      value={value}
      onChange={onChange}
      className="w-full rounded-xl border-slate-200 bg-slate-50 px-4 py-3.5 text-slate-900 focus:border-blue-500 focus:bg-white focus:ring-2 focus:ring-blue-500/20 transition-all outline-none font-medium placeholder:font-normal hover:bg-slate-100"
      placeholder={placeholder}
    />
  </div>
);

export default Contact;
    