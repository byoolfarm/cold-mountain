// src/components/sections/FaqSection.jsx
// To edit an FAQ: find the question text below and change it directly.
// To add a new FAQ: copy any <FaqItem> block and paste it inside the grid div.
// To add a bullet point: copy any <li> block inside an answer.
import { useState } from "react";
import { SectionLabel, SectionTitle, DividerLine, BtnOutlineWhite } from "../ui";

// Shared class strings used across answers
const answerText  = "text-[0.9rem] leading-[1.85] text-white/62";
const bulletLi    = "flex items-start gap-2.5 mt-1.5";
const bulletDot   = "mt-1.5 w-2 h-2 rounded-full bg-clay-light flex-shrink-0";
const bulletLabel = "text-cream/80 font-normal";
const bulletDesc  = "text-white/55";

// Single accordion item — completely self-contained open/close state
function FaqItem({ question, children }) {
  const [open, setOpen] = useState(false);
  return (
    <div
      onClick={() => setOpen(o => !o)}
      className="border-t border-white/8 py-5 cursor-pointer last:border-b last:border-white/8"
    >
      <div className="flex justify-between items-start gap-4">
        <span className="text-base text-cream font-normal leading-snug flex-1">
          {question}
        </span>
        <span className={`text-clay-light text-lg leading-none flex-shrink-0 transition-transform duration-300 select-none ${open ? "rotate-45" : ""}`}>
          +
        </span>
      </div>
      <div className={`overflow-hidden transition-all duration-[400ms] ease-in-out ${open ? "max-h-[1200px] opacity-100 pt-3 pb-5" : "max-h-0 opacity-0"}`}>
        <div className={`${answerText} pb-1`} onClick={e => e.stopPropagation()}>
          {children}
        </div>
      </div>
    </div>
  );
}

export default function FaqSection() {
  return (
    <section id="faq" className="py-24 px-4 md:px-16 bg-charcoal">
      <DividerLine label="Courses · Studio · Orders · Logistics" light />
      <SectionLabel light>FAQ's</SectionLabel>
      <SectionTitle light className="mb-12">
        Common <em className="italic text-clay-light">questions</em>
      </SectionTitle>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-x-16">

        {/* ── 1 ───────────────────────────────────────────────────────────── */}
        <FaqItem question="How long will it take me to learn pottery?">
          <p className="text-white/55">
            Pottery takes time, practice, persistence, and patience. We aim to teach you the skills required to make pots (wheel and hand-built). The more you practice, the faster you&apos;ll learn.
          </p>
        </FaqItem>

        {/* ── 2 ───────────────────────────────────────────────────────────── */}
        <FaqItem question="Can I come to learn glazing?">
          <p className="text-white/55">
            Glazing courses are separate and will be announced when available.
          </p>
        </FaqItem>

        {/* ── 3 ───────────────────────────────────────────────────────────── */}
        <FaqItem question="Can I fire everything I make?">
          <p className="text-white/55">
            You can, but we generally don&apos;t encourage firing everything. It&apos;s good practice to be mindful of the environmental impact of making pottery. You can choose which pieces to fire by the end of your course. The fired pottery will be charged at Rs 800 per kg plus shipping.
          </p>
        </FaqItem>

        {/* ── 4 ───────────────────────────────────────────────────────────── */}
        <FaqItem question="Can I ship my pottery pieces home?">
          <p className="text-white/55">
            Yes, we provide shipping services for your completed pottery pieces. Shipping costs will be determined based on the size and weight of the items and the destination. The shipping cost is to be borne by the student.
          </p>
        </FaqItem>

        {/* ── 5 ───────────────────────────────────────────────────────────── */}
        <FaqItem question="Will I get to glaze my pieces, choose the glaze, and fire them?">
          <p className="text-white/55">
            Not unless you have signed up for a month or longer course. That too only if your pieces have been bisque fired, and you are present during the glazing and firing. If not, the choice of glaze and when it is fired is up to the course instructor.
          </p>
        </FaqItem>

        {/* ── 6 ───────────────────────────────────────────────────────────── */}
        <FaqItem question="What is included?">
          <p className="text-white/55">
            All instruction, studio time, materials, supplies, accommodation, and meals are included in the course fee.
          </p>
        </FaqItem>

        {/* ── 7 ───────────────────────────────────────────────────────────── */}
        <FaqItem question="What accommodation options are available?">
          <p className="text-white/55">We offer two accommodation options:</p>
          <ul className="mt-2 space-y-1.5 list-none">
            <li className={bulletLi}>
              <span className={bulletDot} />
              <span>
                <span className={bulletLabel}>Byool Farm BnB:</span>
                <span className={bulletDesc}> Located within the farm premises where the pottery studio is situated. This BnB has three rooms, each equipped with a double bed, available on a single or sharing basis.</span>
              </span>
            </li>
            <li className={bulletLi}>
              <span className={bulletDot} />
              <span>
                <span className={bulletLabel}>Cold Mountain Retreat:</span>
                <span className={bulletDesc}> Located a 10-minute walk from the farm, this first-floor apartment boasts fantastic mountain views. It features two bedrooms, each with twin beds, a shared bathroom, and a common kitchen. Available on a single or sharing basis.</span>
              </span>
            </li>
          </ul>
          <p className="mt-2 text-white/50 italic">
            Please note that prices differ for both stay options.
          </p>
        </FaqItem>

        {/* ── 8 ───────────────────────────────────────────────────────────── */}
        <FaqItem question="Can I have the accommodation to myself?">
          <p className="text-white/55">
            Yes, if you are okay with taking away the opportunity for other students to learn, you can book the whole accommodation based on availability.
          </p>
        </FaqItem>

        {/* ── 9 ───────────────────────────────────────────────────────────── */}
        <FaqItem question="Is food included?">
          <p className="text-white/55">
            Yes, all meals are provided, along with a supply of chai, herbal tea, or coffee. Expect delicious meals made with produce from our own chemical-free farm or sourced from local markets. We offer meals that cater to various dietary restrictions, including vegetarian, vegan, gluten-free, and other specific needs. Please inform us of any dietary requirements when you register.
          </p>
        </FaqItem>

        {/* ── 10 ──────────────────────────────────────────────────────────── */}
        <FaqItem question="What are the teaching hours?">
          <p className="text-white/55">
            Teaching hours are usually from 11:00 AM to 1:00 PM, unless specified otherwise. You are expected to be punctual.
          </p>
        </FaqItem>

        {/* ── 11 ──────────────────────────────────────────────────────────── */}
        <FaqItem question="What are the studio access timings?">
          <p className="text-white/55">
            The studio is open from 10:00 AM to 5:00 PM, with a lunch break from 1:00 PM to 2:00 PM. However, students are encouraged to use the studio even after hours for unsupervised practice.
          </p>
        </FaqItem>

        {/* ── 12 ──────────────────────────────────────────────────────────── */}
        <FaqItem question="Can I continue my remote work during the course?">
          <p className="text-white/55">
            Yes, we have excellent WiFi connectivity and power back up for essentials like laptop, mobile and modem, etc. We are open to adjusting instruction hours under such circumstances. Your practice sessions will have to be covered by you, however you manage it.
          </p>
        </FaqItem>

        {/* ── 13 ──────────────────────────────────────────────────────────── */}
        <FaqItem question="Are students allowed to participate in farm activities?">
          <p className="text-white/55">
            Yes, students are welcome to join in on farm activities such as gardening, animal care, and sustainable farming practices. These activities are optional and can be a great way to unwind and connect with nature.
          </p>
        </FaqItem>

        {/* ── 14 ──────────────────────────────────────────────────────────── */}
        <FaqItem question="What other activities can be done at the farm?">
          <p className="text-white/55">
            Besides pottery, we have multiple activities like dairy (including ghee and cheese making), earth building, and natural farming. You can also play with our five friendly dogs or go for nature walks through paddy fields, or trek up the mountains.
          </p>
        </FaqItem>

        {/* ── 15 ──────────────────────────────────────────────────────────── */}
        <FaqItem question="How many days is the Pottery Retreat for?">
          <p className="text-white/55">
            The program is flexible, so you can sign up for as many days as you can, with the minimum being three nights.
          </p>
        </FaqItem>

        {/* ── 16 ──────────────────────────────────────────────────────────── */}
        <FaqItem question="Who can sign up for the Pottery Retreat?">
          <p className="text-white/55">
            Anyone! Whether you&apos;re a newbie, an experienced artist, a master artist, or someone with a flexible day job looking for a productive holiday, our retreat is open to all. Even artists from different crafts who wish to experiment with mixed media are welcome.
          </p>
        </FaqItem>

        {/* ── 17 ──────────────────────────────────────────────────────────── */}
        <FaqItem question="What will I learn in the Pottery Retreat?">
          <p className="text-white/55">
            It depends on the time you have. You will learn the skills required to work with clay, whether on the wheel or hand building (pinching, coiling, slab building). We&apos;ll try our best to teach you the techniques in a short time. After that, it&apos;s up to you to decide how to proceed.
          </p>
        </FaqItem>

        {/* ── 18 ──────────────────────────────────────────────────────────── */}
        <FaqItem question="Is power backup available?">
          <p className="text-white/55">
            Yes, it is available in the workspace at Byool Farm and not available in the Cold Mountain Retreat.
          </p>
        </FaqItem>

        {/* ── 19 ──────────────────────────────────────────────────────────── */}
        <FaqItem question="Do we have regular power cuts being in the mountains?">
          <p className="text-white/55">
            One monthly scheduled power cut happens through the electricity department—we generally know about it in the morning of the cut, and power returns by 5:00–5:30 PM. In the occasional windy or stormy weather, we do have overnight cuts, so keeping phones and power banks charged is a good little habit up here.
          </p>
        </FaqItem>

        {/* ── 20 ──────────────────────────────────────────────────────────── */}
        <FaqItem question="Can we participate in the events?">
          <p className="text-white/55">
            Yes, of course! You are welcome to join in, and as a special perk, in house students get 30% off on all events and menu items.
          </p>
        </FaqItem>

      </div>

      {/* Bottom CTA */}
      <div className="mt-12 text-center">
        <p className="text-base text-white/50 mb-2">Still have questions?</p>
        <div className="flex items-center justify-center gap-4 flex-wrap mb-6">
          <a
            href="mailto:thecoldmountainstudio@gmail.com"
            className="text-[0.78rem] tracking-[0.1em] uppercase text-clay-light hover:text-clay transition-colors font-jost"
          >
            thecoldmountainstudio@gmail.com
          </a>
          <span className="text-white/20">·</span>
          <a
            href="https://wa.me/919805259227"
            target="_blank"
            rel="noreferrer"
            className="text-[0.78rem] tracking-[0.1em] uppercase text-clay-light hover:text-clay transition-colors font-jost"
          >
            +91 98052 59227
          </a>
        </div>
        <BtnOutlineWhite
          onClick={() => document.getElementById("contact")?.scrollIntoView({ behavior: "smooth" })}
        >
          Send a Message
        </BtnOutlineWhite>
      </div>
    </section>
  );
}