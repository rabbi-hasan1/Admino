import Buttons from "./button";
import StduentRevewCard from "./StduentRevewCard";

function StudentsRevews() {
  return (
    <section className="w-full py-8 select-none">
      <div className="max-w-6xl  mx-auto px-4">
        <div className="text-center mb-10">
          <Buttons>Hear From Our Students</Buttons>
          <p className="text-2xl md:text-5xl mt-4 font-mono font-semibold  mx-auto">
            Discover honest reviews and experiences shared by students using
            PrepLab.
          </p>
        </div>
        <StduentRevewCard
          name="MD. Rabbi Hasan"
          institute="Naogaon Polytechnic Institute"
          review="অন্যান্য প্ল্যাটফর্ম যেখানে একই সেবার জন্য উল্লেখযোগ্য ফি নেয়, সেখানে Preplab সম্পূর্ণ বিনামূল্যে সর্বোচ্চ মানের সেবা প্রদান করে।"
          rating={5}
          image="/profile.png"
        />
        <StduentRevewCard
          name="MD. Sakib Khan"
          institute="Bogura Polytechnic Institute"
          review="অন্যান্য প্ল্যাটফর্ম যেখানে একই সেবার জন্য উল্লেখযোগ্য ফি নেয়, সেখানে Preplab সম্পূর্ণ বিনামূল্যে সর্বোচ্চ মানের সেবা প্রদান করে।"
          rating={4}
          image="/profile.png"
        />
      </div>
    </section>
  );
}

export default StudentsRevews;
