import { useState } from 'react'
import { motion } from 'framer-motion'

export function Contact() {
  const [form, setForm] = useState({ name:'', email:'', company:'', message:'' })
  const [sent, setSent] = useState(false)
  const update = e => setForm({ ...form, [e.target.name]: e.target.value })
  const submit = e => {
    e.preventDefault()
    setSent(true)
    setTimeout(() => { setForm({ name:'',email:'',company:'',message:'' }); setSent(false) }, 4000)
  }
  const inp = "w-full px-5 py-3.5 rounded-2xl border-2 border-gray-200 bg-white text-sm focus:outline-none focus:border-blue1 transition-colors"

  return (
    <section id="contact" style={{ background:'#f0f4f8' }} className="py-20">
      <div className="wrap">
        <motion.div initial={{ opacity:0, y:20 }} whileInView={{ opacity:1, y:0 }}
          viewport={{ once:true }} className="text-center mb-12">
          <div className="flex items-center justify-center gap-2 mb-3">
            <span className="h-px w-8 bg-blue1/40" />
            <span className="text-blue1 text-xs font-bold tracking-widest uppercase">CONTACT US</span>
            <span className="h-px w-8 bg-blue1/40" />
          </div>
          <h2 className="font-display font-bold text-3xl lg:text-5xl text-blueDark">Let's Work Together</h2>
          <p className="text-gray-500 text-lg mt-3">Our team is ready to help you get started.</p>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-10">
          <motion.form onSubmit={submit}
            initial={{ opacity:0, x:-20 }} whileInView={{ opacity:1, x:0 }}
            viewport={{ once:true }}
            className="bg-white rounded-3xl p-8 shadow-[0_8px_40px_rgba(0,0,0,0.06)] flex flex-col gap-5">
            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-bold text-gray-400 mb-2 uppercase tracking-wide">Name</label>
                <input name="name" value={form.name} onChange={update} required placeholder="John Doe" className={inp}/>
              </div>
              <div>
                <label className="block text-xs font-bold text-gray-400 mb-2 uppercase tracking-wide">Email</label>
                <input name="email" type="email" value={form.email} onChange={update} required placeholder="john@company.com" className={inp}/>
              </div>
            </div>
            <div>
              <label className="block text-xs font-bold text-gray-400 mb-2 uppercase tracking-wide">Company</label>
              <input name="company" value={form.company} onChange={update} placeholder="Your Company Ltd" className={inp}/>
            </div>
            <div>
              <label className="block text-xs font-bold text-gray-400 mb-2 uppercase tracking-wide">Message</label>
              <textarea name="message" value={form.message} onChange={update} required rows={5}
                placeholder="Tell us about your project..." className={inp+' resize-none'}/>
            </div>
            <motion.button type="submit" whileHover={{ scale:1.02 }} whileTap={{ scale:0.98 }}
              className="w-full py-4 rounded-full text-white font-semibold text-sm"
              style={{ background:'linear-gradient(135deg,#1B8FE7,#0057C8)' }}>
              {sent ? '✅ Message Sent!' : 'Send Message ↗'}
            </motion.button>
          </motion.form>

          <motion.div initial={{ opacity:0, x:20 }} whileInView={{ opacity:1, x:0 }}
            viewport={{ once:true }} className="flex flex-col gap-5">
            {[
              { icon:'✉️', label:'Email',   val:'info@africomltd.com' },
              { icon:'📞', label:'Phone',   val:'+254 716 000 005' },
              { icon:'📍', label:'Offices', val:'Bishop Magua Centre, Ngong Road, Nairobi, Kenya' },
            ].map((item,i) => (
              <div key={i} className="bg-white rounded-2xl p-6 flex items-center gap-4 shadow-[0_4px_20px_rgba(0,0,0,0.05)]">
                <div className="w-12 h-12 rounded-2xl bg-blue-50 flex items-center justify-center text-2xl flex-shrink-0">{item.icon}</div>
                <div>
                  <p className="text-xs font-bold text-gray-400 uppercase tracking-wide mb-0.5">{item.label}</p>
                  <p className="text-sm font-semibold text-blueDark">{item.val}</p>
                </div>
              </div>
            ))}
            <div className="rounded-2xl p-6 text-white"
              style={{ background:'linear-gradient(135deg,#1B8FE7,#0057C8)' }}>
              <p className="font-display font-bold text-lg mb-1">24/7 Support</p>
              <p className="text-white/80 text-sm">Our technical team is always available for your integration.</p>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}

export function Footer() {
  return (
    <footer style={{ background:'#f8f9fa' }} className="pt-14 pb-8 border-t border-gray-200">
      <div className="wrap">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-10 mb-12">
          <div>
            <div className="flex items-center gap-2 mb-4">
              
                <img src="/images/logo.svg" alt="Africom logo" className="w-10 h-10" />
              
              <span className="font-display font-bold text-xl text-blueDark">Africom Media</span>
            </div>
            <p className="text-gray-400 text-sm leading-relaxed">
              Powering Africa through smart, scalable mobile solutions.
            </p>
          </div>
          {[
            { h:'Product', links:['VAS','Fintech','Marketing','Solutions'] },
            { h:'Company', links:['About','Contact'] },
            { h:'Legal',   links:['Privacy Policy','Terms of Service','Cookie Policy'] },
          ].map(col => (
            <div key={col.h}>
              <h4 className="text-xs font-bold text-gray-400 uppercase tracking-widest mb-5">{col.h}</h4>
              <ul className="space-y-3">
                {col.links.map(l => (
                  <li key={l}><a href="#" className="text-sm text-gray-400 hover:text-blue1 transition-colors">{l}</a></li>
                ))}
              </ul>
            </div>
          ))}
        </div>
        <div className="border-t border-gray-200 pt-8 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-sm text-gray-400">© 2026 Africom Media Limited. All rights reserved.</p>
          <div className="flex gap-6 text-sm text-gray-400">
            <a href="#" className="hover:text-blue1 transition-colors">Privacy</a>
            <a href="#" className="hover:text-blue1 transition-colors">Terms</a>
          </div>
        </div>
      </div>
    </footer>
  )
}
