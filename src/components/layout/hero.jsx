import React from "react";
import { Status } from "../../data/data";
import PhysicsSection from "../ui/PhysicsSection";
import { ArrowRight, Search, Zap } from "lucide-react";

function HeroSection({ Stats = Status }) {
  return (
    <>
      <section className="relative flex items-center justify-center min-h-screen heroSection max-xl:pt-25 pb-10">
        <div className="absolute top-0 left-0 w-full h-full -z-10">
          <PhysicsSection />
        </div>
        <div className="container flex flex-col items-center justify-center mx-3 space-y-8">
          <div className="flex flex-col items-center justify-center space-y-4">
            <p className="text-center flex items-center gap-1.5 font-hind text-sm font-semibold leading-normal tracking-wider text-primary bg-white px-4.75 py-1.75 rounded-full mb-7">
              <Zap size={14} /> রিয়েল-টাইম এক্সাম ও র‍্যাংকিং প্ল্যাটফর্ম
            </p>
            <h1 className="font-hind font-black leading-none tracking-tight text-center text-primary text-[7vh]">
              পদার্থবিজ্ঞানের ভয় কাটাও — নিজেকে <br /> যাচাই করো সেরা
              প্ল্যাটফর্মে
            </h1>
            <p className="text-lg leading-normal tracking-wider text-center font-hind text-primary">
              বুয়েট, ঢাকা বিশ্ববিদ্যালয় ও মেডিকেল ভর্তি পরীক্ষার কনসেপচুয়াল
              প্রশ্নব্যাংক ও লাইভ মেগা এক্সাম।
            </p>
          </div>
          <div className="search-bar max-w-4xl w-full font-hind text-[17px] font-medium relative">
            <button className="absolute top-[50%] left-[2.5%] translate-y-[-50%] text-primary/60">
              <Search />
            </button>
            <input
              type="text"
              placeholder="অধ্যায় বা বিষয় লিখে সার্চ করো (যেমন: ভেক্টর, নিউটনিয়ান বলবিদ্যা)..."
              className="w-full h-17.5 bg-white rounded-full ps-16 pe-32 outline-none text-primary"
            />
            <button className="absolute top-[50%] right-[1.3%] translate-y-[-50%] flex gap-1 items-center justify-between text-lg font-semibold bg-grad py-2.5 px-6 text-cyan-white rounded-full">
              সার্চ <ArrowRight size={20} />
            </button>
          </div>
          <div className="flex flex-wrap gap-5 md:mt-12 cursor-pointer justify-center">
            {Stats.map((Stat) => (
              <div
                className="flex items-center justify-start gap-4 bg-white border-2 border-transparent rounded-full ps-4 w-70 h-25 hover:border-cyan"
                key={Stat.id}
              >
                <div
                  className={`p-4 rounded-full ${Stat.isLive ? "bg-pink-red/10" : "bg-light-grey/60"}`}
                >
                  <Stat.icon size={25} />
                </div>
                <div className="">
                  <p className="font-extrabold font-hind text-3xl text-grey-black leading-[100%]">
                    {Stat.value}
                  </p>
                  <span className="text-sm font-medium text-primary font-hind">
                    {Stat.label}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}

export default HeroSection;
