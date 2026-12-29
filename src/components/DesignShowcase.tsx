import { ShoppingBasket } from "lucide-react";
import FreshCart from "./FreshCart";
import { Fragment, useRef, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

const categories = [
  { id: "all", label: "All Work" },
  { id: "flyers", label: "Flyer Designs" },
  { id: "serendib", label: "Serendib Jewellery" },
  { id: "uiux", label: "UI/UX" },
  { id: "posters", label: "Poster Designs" },
  { id: "tshirts", label: "T-Shirt Designs" },
  { id: "wristbands", label: "Wrist Band Designs" },
];

const jewellery = [
  "411-75",
  "411-81",
  "411-86",
  "411-96",
  "411-129",
  "411-322",
  "411-334",
  "411-356",
  "292-214",
  "292-219",
  "347-2",
  "347-13",
  "347-25",
  "353-69",
  "353-81",
  "373-2",
  "373-11",
  "373-22",
  "373-34",
  "80-95",
  "97-185",
  "115-47",
  "121-90",
  "129-4",
  "129-41",
  "225-15",
  "225-2",
  "225-28",
  "233-2",
  "233-60",
  "321-3",
  "321-5",
  "347-33",
  "347-46",
  "347-57",
  "353-89",
  "353-102",
  "373-49",
  "373-60",
  "373-73",
  "373-86"
].map((frame, index) => ({
  id: 1000 + index,
  title: "Serendib Jewellery",
  category: "flyers",
  description: "Campaign artwork " + (index + 1),
  image: "/images/serendib/" + frame + ".webp",
  gradient: "from-teal-950 to-black",
  pattern: "minimal",
}));

const screens = [
  {
    "name": "Home and events",
    "file": "01"
  },
  {
    "name": "Events listing",
    "file": "02"
  },
  {
    "name": "Student login",
    "file": "04"
  },
  {
    "name": "Student dashboard",
    "file": "05"
  },
  {
    "name": "Packages and extras",
    "file": "06"
  },
  {
    "name": "Basket",
    "file": "07"
  },
  {
    "name": "Checkout and payment",
    "file": "08"
  },
  {
    "name": "Booking confirmation",
    "file": "09"
  },
  {
    "name": "Photo tracking",
    "file": "10"
  },
  {
    "name": "Admin login",
    "file": "11"
  },
  {
    "name": "Admin overview",
    "file": "12"
  },
  {
    "name": "Event management",
    "file": "13"
  },
  {
    "name": "Order management",
    "file": "14"
  },
  {
    "name": "Packages and pricing",
    "file": "15"
  },
  {
    "name": "Checkout details",
    "file": "16"
  },
  {
    "name": "Create account",
    "file": "17"
  },
  {
    "name": "Password reset request",
    "file": "18"
  },
  {
    "name": "Verify and reset password",
    "file": "19"
  },
  {
    "name": "Admin order detail",
    "file": "20"
  },
  {
    "name": "Admin payments",
    "file": "21"
  },
  {
    "name": "Update photo status",
    "file": "22"
  },
  {
    "name": "Add or edit event",
    "file": "23"
  },
  {
    "name": "Mobile events",
    "file": "24"
  },
  {
    "name": "Mobile booking details",
    "file": "25"
  },
  {
    "name": "Mobile basket",
    "file": "26"
  },
  {
    "name": "Mobile checkout",
    "file": "27"
  },
  {
    "name": "Mobile photo tracking",
    "file": "28"
  },
  {
    "name": "Pay remaining balance",
    "file": "29"
  }
];

const gallery = (files: number[], names: string[]) => files.map((file,i)=>({file:String(file), name:names[i]}));
const projects = [
  {title:"StyleSync AI", summary:"Personal styling · Web app", folder:"stylesync",
    pages:gallery([61,62,63,64,59,66,68,60,65,67,69,70],["Home","Login","Sign up","Upload","Preferences","Outfits","Recommendations","Dashboard","Upload dialog","Wardrobe","Collection","Activity"])},
  {title:"DormDash",summary:"Food and grocery delivery · Mobile",folder:"dormdash",
    pages:gallery([19,16,17,18,20,21,22,23],["Home","Welcome","Login","Sign up","Restaurant","Cart","Order tracking","Profile"])},
  {title:"AgriTech",summary:"Registration and verification · Web app",folder:"agritech",
    pages:gallery([15,0,1,2,3,4,5,6,7,8,9,10,11,12,13,14,16,17,18,19,20,21,22,23,24,25,26,27,28,29,30,31],["Verification portal","Login","Welcome","Role selection","Farmer","Land plot","Driver","Documents","Verify account","Organization","Individual roles","Organization roles","Vehicle","Economic center","Exporter","Reset password","Input manufacturer","Welcome","Login","Individual","Role selection","Farmer","Land plot","Driver","Vehicle","Organization","Role selection","Organization roles","Buyer","Economic center","Exporter","Input manufacturer"])},
  {title:"AgriTech Mobile",summary:"Farm listings and orders · Mobile",folder:"farm",
    pages:gallery([56,32,33,34,35,36,37,38,41,43,44,46,47,48,49,55,57,58,71],["Listings","Home","Farm details","Land details","Upload","Analysis","Results","Review","Registration","Location","Crop selection","Marketplace","Product","Order","Confirmation","Add product","Order management","Tracking","History"])},
  { title: "NOIR", summary: "Photography bookings · Web & mobile", folder: "noir", pages: screens },
  { title: "Japolic", summary: "AI storage platform · Web & mobile", folder: "storage", pages: [...gallery([0,1,2,3,4,5],["Landing page","Dashboard","Mobile landing","Mobile dashboard","Mobile volume","Add volume"]),{file:"original",name:"Landing page concept"}] },
];

function ProjectCard({ project }: { project: typeof projects[number] }) {
  const dialog = useRef<HTMLDialogElement>(null);
  const [opened,setOpened] = useState(false);
  const [index, setIndex] = useState(0);
  const { title, pages, folder, summary } = project;
  const image = (i:number) => pages[i].file === "original" ? "/images/japolic/0.webp" : "/images/" + folder + "/" + pages[i].file + ".webp";
  function move(step:number) {
    setIndex(i => (i + step + pages.length) % pages.length);
    dialog.current?.scrollTo(0,0);
  }
  return <>
    <button className="group rounded-2xl overflow-hidden text-left bg-[#12101c] border border-white/10 hover:border-purple-400 transition-colors"
      onClick={()=>{setOpened(true);setIndex(0);dialog.current?.showModal();dialog.current?.scrollTo(0,0)}}>
      <div className="aspect-[16/10] overflow-hidden">
        {["farm","dormdash"].includes(folder) ?
          <div className="flex h-full justify-center items-start gap-3 pt-4 bg-gradient-to-br from-[#373046] to-[#171320]">
            {[1,0,2].map(i=><img key={i} loading="lazy" alt="" src={image(i)} className={`w-[26%] rounded-lg shadow-lg ${i ? "mt-5":""}`}/>)}
          </div> :
          <img loading="lazy" alt="" src={image(0)} className="w-full h-full object-cover object-top group-hover:scale-105 transition-transform duration-500"/>}
      </div>
      <div className="p-5">
        <div className="flex justify-between items-center font-bold text-xl">{title}<span aria-hidden="true">↗</span></div>
        <p className="text-sm text-[#bcb7ce] mt-2">{summary}</p>
        <p className="text-sm text-purple-300 mt-4">View {pages.length === 1 ? "design" : pages.length + " screens"}</p>
      </div>
    </button>
    <dialog onClose={()=>setOpened(false)} ref={dialog} aria-label={title} className="m-auto w-[94vw] max-w-6xl max-h-[90dvh] rounded-xl bg-[#15131e] text-white backdrop:bg-black/80 overscroll-contain"
      onKeyDown={e=>{if(e.key==="ArrowRight")move(1);if(e.key==="ArrowLeft")move(-1)}}>
      <div className="sticky top-0 flex flex-wrap items-center gap-2 p-3 bg-[#15131e]">
        <span className="mr-auto text-sm">{title} · {pages[index].name}</span>
        {pages.length>1 && <>
          <button className="p-3" aria-label="Previous screen" onClick={()=>move(-1)}>←</button>
          <span aria-live="polite">{index+1} / {pages.length}</span>
          <button className="p-3" aria-label="Next screen" onClick={()=>move(1)}>→</button>
        </>}
        <button className="p-3" onClick={()=>dialog.current?.close()}>Close ×</button>
      </div>
      <img key={index} src={opened ? image(index) : undefined} className="mx-auto max-h-none" style={{width:["farm","dormdash"].includes(folder) || (folder==="storage" && [2,3,4].includes(index)) ? "min(100%, 460px)" : "100%"}} alt={pages[index].name}/>
    </dialog>
  </>;
}

function FreshCartCard() {
  const modal = useRef<HTMLDialogElement>(null);
  const [active,setActive] = useState(false);
  return <>
    <button className="rounded-2xl overflow-hidden text-left bg-[#12101c] border border-white/10 hover:border-purple-400" onClick={()=>{setActive(true);modal.current?.showModal()}}>
      <div className="aspect-[16/10] bg-[#0f1f0f] text-[#f0ead8] flex flex-col items-center justify-center">
        <span className="text-[#e8822a] text-5xl"><ShoppingBasket size={52}/></span>
        <span className="font-serif text-4xl mt-3 font-bold">FreshCart</span>
      </div>
      <div className="p-5"><div className="flex justify-between font-bold text-xl">FreshCart<span>↗</span></div>
        <p className="text-sm text-[#bcb7ce] mt-2">Grocery price tracking · Mobile</p>
        <p className="text-sm text-purple-300 mt-4">Try the prototype</p></div>
    </button>
    <dialog ref={modal} onClose={()=>setActive(false)} aria-label="FreshCart prototype" className="m-auto rounded-xl w-[95vw] max-w-md bg-[#15131e] text-white backdrop:bg-black/80">
      <div className="flex items-center justify-between px-4">FreshCart · Demo<button className="p-3" onClick={()=>modal.current?.close()}>Close ×</button></div>
      <div className="freshcart relative overflow-hidden h-[78dvh] transform-gpu">
        <div className="overflow-y-auto h-full overscroll-contain">{active && <FreshCart/>}</div>
      </div>
    </dialog>
  </>;
}

function Projects() {
  return <section className="col-span-full">
    <h3 className="text-2xl font-bold mb-5">UI/UX Designs</h3>
    <div className="grid gap-6 md:grid-cols-3">
      {projects.map(project=><ProjectCard key={project.folder} project={project}/>)}<FreshCartCard/>
    </div>
  </section>;
}

const designs = [
  ...jewellery,
  // Flyers (34)
  {
    id: 1,
    title: "Leo Padura",
    category: "flyers",
    description: "Fund Raising Event Promotional Flyer",
    image: "/images/flyers/flyer1.jpg",
    gradient: "from-violet-600 via-purple-500 to-indigo-600",
    pattern: "geometric",
  },
  {
    id: 2,
    title: "Leo Padura",
    category: "flyers",
    description: "Fund Raising Event Promotional Flyer",
    image: "/images/flyers/flyer2.jpg",
    gradient: "from-blue-600 via-cyan-500 to-teal-500",
    pattern: "waves",
  },
  {
    id: 3,
    title: "Leo Padura",
    category: "flyers",
    description: "Fund Raising Event Promotional Flyer",
    image: "/images/flyers/flyer3.jpg",
    gradient: "from-purple-600 via-pink-500 to-rose-500",
    pattern: "abstract",
  },
  {
    id: 4,
    title: "T Shirt Selling Flyer",
    category: "flyers",
    description: "T Shirt Selling",
    image: "/images/flyers/flyer4.jpg",
    gradient: "from-indigo-600 via-blue-500 to-cyan-500",
    pattern: "minimal",
  },
  {
    id: 5,
    title: "T Shirt Selling",
    category: "flyers",
    description: "T Shirt Selling",
    image: "/images/flyers/flyer5.jpg",
    gradient: "from-fuchsia-600 via-purple-500 to-violet-600",
    pattern: "geometric",
  },
  {
    id: 6,
    title: "Monster Mash",
    category: "flyers",
    description: "Event Promotion",
    image: "/images/flyers/flyer6.jpg",
    gradient: "from-emerald-600 via-teal-500 to-cyan-500",
    pattern: "abstract",
  },
  {
    id: 7,
    title: "Treat Street",
    category: "flyers",
    description: "Event Promotion",
    image: "/images/flyers/flyer7.jpg",
    gradient: "from-orange-500 via-red-500 to-pink-500",
    pattern: "minimal",
  },
  {
    id: 8,
    title: "Film Festival",
    category: "flyers",
    description: "Film Festival Promotion",
    image: "/images/flyers/flyer8.jpg",
    gradient: "from-violet-500 via-purple-500 to-fuchsia-500",
    pattern: "waves",
  },
  {
    id: 9,
    title: "Film Festival",
    category: "flyers",
    description: "Film Festival Promotion",
    image: "/images/flyers/flyer9.jpg",
    gradient: "from-cyan-500 via-blue-500 to-indigo-500",
    pattern: "typography",
  },
  {
    id: 10,
    title: "Tickets",
    category: "flyers",
    description: "Film Festival",
    image: "/images/flyers/flyer10.jpg",
    gradient: "from-rose-500 via-pink-500 to-purple-500",
    pattern: "abstract",
  },
  {
    id: 11,
    title: "Monster Mash",
    category: "flyers",
    description: "Organizing Committee Calling",
    image: "/images/flyers/flyer11.jpg",
    gradient: "from-amber-500 via-orange-500 to-red-500",
    pattern: "geometric",
  },
  {
    id: 12,
    title: "Charter Day",
    category: "flyers",
    description: "Event Promotion",
    image: "/images/flyers/flyer12.jpg",
    gradient: "from-indigo-500 via-blue-500 to-cyan-500",
    pattern: "minimal",
  },
  {
    id: 13,
    title: "Charter Day",
    category: "flyers",
    description: "Event Promotion",
    image: "/images/flyers/flyer13.jpg",
    gradient: "from-pink-500 via-rose-500 to-orange-500",
    pattern: "waves",
  },
  {
    id: 14,
    title: "Ballerina",
    category: "flyers",
    description: "Event Promotion",
    image: "/images/flyers/flyer14.jpg",
    gradient: "from-teal-500 via-emerald-500 to-green-500",
    pattern: "typography",
  },
  {
    id: 15,
    title: "Ballerina",
    category: "flyers",
    description: "Event Promotion",
    image: "/images/flyers/flyer15.jpg",
    gradient: "from-purple-500 via-violet-500 to-indigo-500",
    pattern: "abstract",
  },
  {
    id: 16,
    title: "Ballerina",
    category: "flyers",
    description: "Event Promotion",
    image: "/images/flyers/flyer16.jpg",
    gradient: "from-red-500 via-pink-500 to-rose-500",
    pattern: "geometric",
  },
  {
    id: 17,
    title: "Ballerina",
    category: "flyers",
    description: "Event Promotion",
    image: "/images/flyers/flyer17.jpg",
    gradient: "from-yellow-500 via-amber-500 to-orange-500",
    pattern: "minimal",
  },
  {
    id: 18,
    title: "Ballerina",
    category: "flyers",
    description: "Event Promotion",
    image: "/images/flyers/flyer18.jpg",
    gradient: "from-slate-500 via-gray-500 to-zinc-500",
    pattern: "waves",
  },
  {
    id: 19,
    title: "Ballerina",
    category: "flyers",
    description: "Event Promotion",
    image: "/images/flyers/flyer19.jpg",
    gradient: "from-blue-600 via-indigo-500 to-purple-500",
    pattern: "typography",
  },
  {
    id: 20,
    title: "Octwave",
    category: "flyers",
    description: "Event Promotion",
    image: "/images/flyers/flyer20.jpg",
    gradient: "from-lime-500 via-green-500 to-emerald-500",
    pattern: "abstract",
  },
  {
    id: 21,
    title: "Octwave",
    category: "flyers",
    description: "Event Promotion",
    image: "/images/flyers/flyer21.jpg",
    gradient: "from-cyan-600 via-teal-500 to-emerald-500",
    pattern: "geometric",
  },
  {
    id: 22,
    title: "Octwave",
    category: "flyers",
    description: "Event Promotion",
    image: "/images/flyers/flyer22.jpg",
    gradient: "from-violet-600 via-fuchsia-500 to-pink-500",
    pattern: "minimal",
  },
  {
    id: 23,
    title: "Happy New Year",
    category: "flyers",
    description: "2026 New Year",
    image: "/images/flyers/flyer23.jpg",
    gradient: "from-sky-500 via-blue-500 to-indigo-500",
    pattern: "waves",
  },
  {
    id: 24,
    title: "T Shirt",
    category: "flyers",
    description: "T Shirt Selling",
    image: "/images/flyers/flyer24.jpg",
    gradient: "from-rose-600 via-pink-500 to-purple-500",
    pattern: "typography",
  },
  {
    id: 25,
    title: "T Shirt",
    category: "flyers",
    description: "T Shirt Selling",
    image: "/images/flyers/flyer25.jpg",
    gradient: "from-emerald-600 via-teal-500 to-cyan-500",
    pattern: "abstract",
  },
  {
    id: 26,
    title: "Leo Padura",
    category: "flyers",
    description: "Event Promotion",
    image: "/images/flyers/flyer26.jpg",
    gradient: "from-fuchsia-600 via-pink-500 to-rose-500",
    pattern: "geometric",
  },
  {
    id: 27,
    title: "T Shirt Combo Pack",
    category: "flyers",
    description: "T Shirt Combo Pack Selling",
    image: "/images/flyers/flyer27.jpg",
    gradient: "from-slate-600 via-gray-500 to-zinc-500",
    pattern: "minimal",
  },
  {
    id: 28,
    title: "T Shirt Combo Pack",
    category: "flyers",
    description: "T Shirt Combo Pack Selling",
    image: "/images/flyers/flyer28.jpg",
    gradient: "from-red-600 via-rose-500 to-pink-500",
    pattern: "waves",
  },
  {
    id: 29,
    title: "Happy New Year",
    category: "flyers",
    description: "2026 New Year",
    image: "/images/flyers/flyer29.jpg",
    gradient: "from-green-600 via-emerald-500 to-teal-500",
    pattern: "typography",
  },
  {
    id: 30,
    title: "Hari Para",
    category: "flyers",
    description: "Event Promotion",
    image: "/images/flyers/flyer30.jpg",
    gradient: "from-amber-600 via-yellow-500 to-orange-500",
    pattern: "abstract",
  },
  {
    id: 31,
    title: "Mora Foresight",
    category: "flyers",
    description: "Event Promotion",
    image: "/images/flyers/flyer31.jpg",
    gradient: "from-blue-600 via-cyan-500 to-sky-500",
    pattern: "geometric",
  },
  {
    id: 32,
    title: "Mora Foresight",
    category: "flyers",
    description: "Event Promotion",
    image: "/images/flyers/flyer32.jpg",
    gradient: "from-purple-600 via-violet-500 to-indigo-500",
    pattern: "minimal",
  },
  {
    id: 33,
    title: "Mora Foresight",
    category: "flyers",
    description: "Event Promotion",
    image: "/images/flyers/flyer33.jpg",
    gradient: "from-teal-600 via-cyan-500 to-blue-500",
    pattern: "waves",
  },
  {
    id: 34,
    title: "Mora Foresight",
    category: "flyers",
    description: "Event Promotion",
    image: "/images/flyers/flyer34.jpg",
    gradient: "from-indigo-600 via-blue-500 to-violet-600",
    pattern: "typography",
  },
  // Posters (4)
  {
    id: 35,
    title: "T Shirt",
    category: "posters",
    description: "T Shirt Selling",
    image: "/images/posters/poster1.jpg",
    gradient: "from-rose-500 via-red-500 to-orange-500",
    pattern: "abstract",
  },
  {
    id: 36,
    title: "T Shirt",
    category: "posters",
    description: "T Shirt Selling",
    image: "/images/posters/poster2.jpg",
    gradient: "from-blue-600 via-indigo-500 to-purple-500",
    pattern: "minimal",
  },
  {
    id: 37,
    title: "T Shirt",
    category: "posters",
    description: "T Shirt Selling",
    image: "/images/posters/poster3.jpg",
    gradient: "from-amber-500 via-yellow-500 to-lime-500",
    pattern: "typography",
  },
  {
    id: 38,
    title: "T Shirt",
    category: "posters",
    description: "T Shirt Selling",
    image: "/images/posters/poster4.jpg",
    gradient: "from-cyan-500 via-teal-500 to-emerald-500",
    pattern: "geometric",
  },
  // T-Shirts (3)
  {
    id: 39,
    title: "Leo Club",
    category: "tshirts",
    description: "Official T Shirt",
    image: "/images/tshirts/tshirt1.jpg",
    gradient: "from-fuchsia-600 via-purple-500 to-violet-600",
    pattern: "typography",
  },
  {
    id: 40,
    title: "Guiding",
    category: "tshirts",
    description: "Hiking Hoodie",
    image: "/images/tshirts/tshirt2.jpg",
    gradient: "from-emerald-600 via-teal-500 to-cyan-500",
    pattern: "abstract",
  },
  {
    id: 41,
    title: "Society T Shirt",
    category: "tshirts",
    description: "Official T Shirt",
    image: "/images/tshirts/tshirt3.jpg",
    gradient: "from-orange-500 via-red-500 to-pink-500",
    pattern: "minimal",
  },
  // Wrist bands (1)
  {
    id: 42,
    title: "Mora Foresight",
    category: "wristbands",
    description: "Mora Foresight Wristband",
    image: "/images/wristbands/wristband1.jpg",
    gradient: "from-violet-500 via-purple-500 to-fuchsia-500",
    pattern: "wristband",
  },
];

function DesignPattern({ pattern }: { pattern: string; gradient: string }) {
  switch (pattern) {
    case "geometric":
      return (
        <div className="absolute inset-0 flex items-center justify-center opacity-30">
          <div className="relative w-40 h-40">
            <div className="absolute top-0 left-8 w-24 h-24 border-2 border-white/40 rotate-45" />
            <div className="absolute bottom-0 right-0 w-20 h-20 border-2 border-white/30 rotate-12" />
            <div className="absolute top-8 right-4 w-16 h-16 border-2 border-white/20 -rotate-12" />
          </div>
        </div>
      );
    case "waves":
      return (
        <div className="absolute inset-0 overflow-hidden opacity-30">
          <div className="absolute bottom-0 w-full">
            <svg viewBox="0 0 200 80" className="w-full h-24">
              <path
                d="M0,40 C30,20 70,60 100,40 C130,20 170,60 200,40 L200,80 L0,80 Z"
                fill="rgba(255,255,255,0.15)"
              />
              <path
                d="M0,50 C40,30 60,70 100,50 C140,30 160,70 200,50 L200,80 L0,80 Z"
                fill="rgba(255,255,255,0.1)"
              />
              <path
                d="M0,60 C50,40 50,80 100,60 C150,40 150,80 200,60 L200,80 L0,80 Z"
                fill="rgba(255,255,255,0.08)"
              />
            </svg>
          </div>
        </div>
      );
    case "abstract":
      return (
        <div className="absolute inset-0 flex items-center justify-center opacity-30">
          <div className="relative w-32 h-32">
            <div className="absolute inset-0 rounded-full bg-white/10 backdrop-blur-sm" />
            <div className="absolute top-4 left-4 w-20 h-20 rounded-full border-2 border-white/30" />
            <div className="absolute -bottom-4 -right-4 w-16 h-16 rounded-full border border-white/20" />
          </div>
        </div>
      );
    case "minimal":
      return (
        <div className="absolute inset-0 flex items-center justify-center opacity-30">
          <div className="text-center space-y-4">
            <div className="w-20 h-[2px] bg-white/40 mx-auto" />
            <div className="text-3xl font-bold text-white/50 font-[Space_Grotesk]">
              Aa
            </div>
            <div className="w-12 h-[2px] bg-white/30 mx-auto" />
          </div>
        </div>
      );
    case "typography":
      return (
        <div className="absolute inset-0 flex items-center justify-center opacity-30">
          <div className="text-center space-y-1">
            <div className="text-5xl font-black text-white/30 font-[Space_Grotesk] tracking-tighter">
              STREET
            </div>
            <div className="text-5xl font-black text-white/20 font-[Space_Grotesk] tracking-tighter">
              WEAR
            </div>
          </div>
        </div>
      );
    case "wristband":
      return (
        <div className="absolute inset-0 flex items-center justify-center opacity-30">
          <div className="relative">
            <div className="w-48 h-12 rounded-full border-2 border-white/30 flex items-center justify-center">
              <div className="flex gap-2">
                {[...Array(6)].map((_, i) => (
                  <div key={i} className="w-1.5 h-6 bg-white/20 rounded-full" />
                ))}
              </div>
            </div>
          </div>
        </div>
      );
    default:
      return (
        <div className="absolute inset-0 flex items-center justify-center opacity-30">
          <div className="w-24 h-24 border-2 border-white/30 rounded-lg rotate-45" />
        </div>
      );
  }
}

const DesignCard = ({ design }: { design: (typeof designs)[number] }) => {
  const viewer = useRef<HTMLDialogElement>(null);
  const [visible, setVisible] = useState(false);
  const [zoom, setZoom] = useState(false);
  const [loaded, setLoaded] = useState(false);
  const [error, setError] = useState(false);
  const isPoster = design.category === "posters";
  const isSquareDesign =
    design.category === "flyers" || design.category === "wristbands";

  return (<>
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
      className="design-card rounded-2xl bg-[#12101c]/80 backdrop-blur-sm overflow-hidden group hoverable"
    >
      <div
        className={`${design.gradient} gradient-animate relative overflow-hidden ${
          isPoster
            ? "h-[460px] sm:h-[520px]"
            : isSquareDesign
              ? "aspect-square h-auto"
              : "h-64"
        }`}
      >
        <DesignPattern pattern={design.pattern} gradient={design.gradient} />

        {design.image && !error && (
          <img
            loading="lazy"
            src={design.image}
            alt={design.title}
            onLoad={() => setLoaded(true)}
            onError={() => setError(true)}
            className={`absolute inset-0 w-full h-full object-cover transition-opacity duration-500 ${
              loaded ? "opacity-100 z-[2]" : "opacity-0"
            }`}
          />
        )}

        {design.image && !loaded && !error && (
          <div className="absolute inset-0 flex items-center justify-center z-[1]">
            <div className="flex gap-1">
              {[...Array(3)].map((_, i) => (
                <div
                  key={i}
                  className="w-2 h-2 rounded-full bg-white/40 animate-[ping_1.2s_ease-in-out_infinite]"
                  style={{ animationDelay: `${i * 0.2}s` }}
                />
              ))}
            </div>
          </div>
        )}

        <div className="absolute top-4 left-4 z-10">
          <span className="px-3 py-1 rounded-full text-xs font-medium bg-black/30 backdrop-blur-sm text-white/80 border border-white/10">
            {design.category.charAt(0).toUpperCase() + design.category.slice(1)}
          </span>
        </div>
      </div>

      {design.category === "flyers" && (
        <button className="absolute inset-0 z-20 focus-visible:ring-4 focus-visible:ring-inset focus-visible:ring-purple-400"
          aria-label={`View full size: ${design.title} — ${design.description}`}
          onClick={() => { setVisible(true); setZoom(false); viewer.current?.showModal(); }}>
          <span aria-hidden="true" className="absolute top-4 right-4 rounded-full bg-black/60 text-white px-3 py-1">↗</span>
        </button>
      )}
      <div className="p-6">
        <h3 className="text-lg font-semibold text-[#f1f0f5] mb-2 group-hover:text-[#a855f7] transition-colors duration-300">
          {design.title}
        </h3>
        <p className="text-sm text-[#9996a8]">{design.description}</p>
      </div>
    </motion.div>
    {design.category === "flyers" && (
      <dialog onClose={()=>setVisible(false)} ref={viewer} aria-label={design.title}
        className="m-auto bg-transparent text-white backdrop:bg-black/95 max-w-[98vw] max-h-[98dvh]"
        onClick={event => {if(event.target === viewer.current) viewer.current.close()}}>
        <div className="flex items-center gap-3 p-2 bg-[#12101c]">
          <strong className="mr-auto truncate">{design.title}</strong>
          <button className="p-2 whitespace-nowrap" onClick={()=>setZoom(!zoom)}>{zoom ? "Fit" : "Actual size"}</button>
          <button className="p-2 whitespace-nowrap" onClick={()=>viewer.current?.close()}>Close ×</button>
        </div>
        <div key={String(zoom)} className="overflow-auto max-h-[82dvh] max-w-[96vw] overscroll-contain">
          <img src={visible ? design.image : undefined} alt={design.description} onClick={()=>setZoom(!zoom)}
            style={{cursor:zoom ? "zoom-out":"zoom-in"}}
            className={zoom ? "max-w-none mx-auto" : "max-h-[82dvh] max-w-[96vw] mx-auto object-contain"}/>
        </div>
      </dialog>
    )}
    </>
  );
};

export default function DesignShowcase() {
  const [activeCategory, setActiveCategory] = useState("all");

  const filteredDesigns =
    activeCategory === "all"
      ? designs
      : activeCategory === "serendib" ? jewellery
      : designs.filter((d) => d.category === activeCategory);

  return (
    <section id="designs" className="relative py-32 overflow-hidden">
      <div className="absolute inset-0 grid-bg opacity-50" />
      <div className="absolute top-1/3 left-0 w-[500px] h-[500px] bg-[#7c3aed]/5 rounded-full blur-[150px]" />

      <div className="max-w-7xl mx-auto px-6 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <span className="text-[#a855f7] text-sm font-semibold tracking-widest uppercase">
            Portfolio
          </span>
          <h2 className="text-4xl md:text-5xl font-bold font-[Space_Grotesk] mt-4 mb-6">
            My <span className="gradient-text">Design Work</span>
          </h2>
          <div className="w-16 h-1 bg-gradient-to-r from-[#a855f7] to-[#3b82f6] mx-auto rounded-full" />
          <p className="text-[#9996a8] mt-6 max-w-xl mx-auto">
            A collection of my creative works spanning UI/UX, flyers, posters, apparel,
            and event materials.
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-50px" }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="flex flex-wrap justify-center gap-3 mb-14"
        >
          {categories.map((cat) => (
            <button
              key={cat.id}
              onClick={() => setActiveCategory(cat.id)}
              className={`tag px-5 py-2.5 rounded-full text-sm font-medium border transition-all duration-300 hoverable ${
                activeCategory === cat.id
                  ? "bg-[#a855f7]/20 border-[#a855f7]/40 text-[#a855f7]"
                  : "bg-[#12101c]/60 border-[#1e1b2e] text-[#9996a8] hover:border-[#a855f7]/30"
              }`}
            >
              {cat.label}
            </button>
          ))}
        </motion.div>

        <AnimatePresence mode="wait">
          <motion.div
            key={activeCategory}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.4 }}
            className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6"
          >
            {(activeCategory === "all" || activeCategory === "uiux") && <Projects />}
            {filteredDesigns.map((design, i) => (
              <Fragment key={design.id}>
                {activeCategory === "all" && filteredDesigns[i-1]?.category !== design.category &&
                  <h3 className="col-span-full mt-8 text-2xl font-bold">{categories.find(cat => cat.id === design.category)?.label}</h3>}
                <DesignCard design={design} />
              </Fragment>
            ))}
          </motion.div>
        </AnimatePresence>
      </div>
    </section>
  );
}
