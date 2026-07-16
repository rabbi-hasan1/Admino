"use client";

import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { useRef } from "react";

import Buttons from "./button";
import StudentReviewCard from "./StduentRevewCard";

gsap.registerPlugin(useGSAP);

const reviews = [
  {
    name: "MD. Rabbi Hasan",
    institute: "Naogaon Polytechnic Institute",
    review:
      "অন্যান্য প্ল্যাটফর্ম যেখানে একই সেবার জন্য উল্লেখযোগ্য ফি নেয়, সেখানে PrepLab সম্পূর্ণ বিনামূল্যে সর্বোচ্চ মানের সেবা প্রদান করে।",
    rating: 5,
    image: "/profile.png",
  },
  {
    name: "MD. Sakib Khan",
    institute: "Bogura Polytechnic Institute",
    review:
      "অন্যান্য প্ল্যাটফর্ম যেখানে একই সেবার জন্য উল্লেখযোগ্য ফি নেয়, সেখানে PrepLab সম্পূর্ণ বিনামূল্যে সর্বোচ্চ মানের সেবা প্রদান করে।",
    rating: 4,
    image: "/profile.png",
  },
  {
    name: "Rakib Hossain",
    institute: "Rajshahi Polytechnic Institute",
    review:
      "অন্যান্য প্ল্যাটফর্ম যেখানে একই সেবার জন্য উল্লেখযোগ্য ফি নেয়, সেখানে PrepLab সম্পূর্ণ বিনামূল্যে সর্বোচ্চ মানের সেবা প্রদান করে।",
    rating: 5,
    image: "/profile.png",
  },
];

export default function StudentsReviews() {
  const container = useRef<HTMLDivElement>(null);
  const track = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      if (!track.current) return;

      const totalWidth = track.current.scrollWidth / 2;

      const tween = gsap.to(track.current, {
        x: -totalWidth,
        duration: 25,
        ease: "none",
        repeat: -1,
        modifiers: {
          x: gsap.utils.unitize((x) => parseFloat(x) % totalWidth),
        },
      });

      const pause = () => tween.pause();
      const play = () => tween.resume();

      track.current.addEventListener("mouseenter", pause);
      track.current.addEventListener("mouseleave", play);

      return () => {
        track.current?.removeEventListener("mouseenter", pause);
        track.current?.removeEventListener("mouseleave", play);
      };
    },
    { scope: container },
  );

  return (
    <section ref={container} className="py-20 overflow-hidden">
      <div className="max-w-7xl mx-auto px-4">
        <div className="text-center mb-12">
          <Buttons>Hear From Our Students</Buttons>

          <h2 className="text-3xl md:text-5xl max-w-4xl mx-auto font-sans font-bold mt-5">
            Discover honest reviews from PrepLab students.
          </h2>
        </div>

        <div className="relative overflow-hidden">
          <div className="pointer-events-none absolute inset-y-0 left-0 z-10 w-24 to-transparent" />

          <div className="pointer-events-none absolute inset-y-0 right-0 z-10 w-24  from-white to-transparent" />

          <div ref={track} className="flex gap-6 w-max md:gap-8">
            {[...reviews, ...reviews].map((review, i) => (
              <div key={i} className="w-90 shrink-0">
                <StudentReviewCard {...review} />
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
