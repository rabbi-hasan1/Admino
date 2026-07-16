// import Buttons from "@/components/common/button";

// function QuestionsBank() {
//   return (
//     <section className="w-full py-7 select-none">
//       <div className="max-w-5xl mx-auto px-4">
//         <div className="text-center mb-5  ">
//           <Buttons>Select A Path</Buttons>
//         </div>
//         <div className="flex justify-center gap-4 ">
//           <div>Diplama questions</div>
//           <div>Duet Questions</div>
//         </div>
//       </div>
//     </section>
//   );
// }

// export default QuestionsBank;

import Buttons from "@/components/common/button";
import { BookOpen, GraduationCap } from "lucide-react";

function QuestionsBank() {
  return (
    <section className="w-full py-16  ">
      <div className="max-w-5xl mx-auto px-4">
        <div className="text-center space-y-4 mb-12">
          <Buttons>Select A Path</Buttons>

          <h2 className="text-3xl md:text-4xl font-bold">
            Choose Your Question Bank
          </h2>

          <p className=" max-w-xl mx-auto">
            Select your preferred exam category to access previous year
            questions, practice sets, and study materials.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          <div className="group cursor-pointer rounded-3xl border   p-8 shadow-sm transition-all duration-300 hover:-translate-y-2 hover:border-emerald-500 hover:shadow-2xl">
            <div className="flex items-center justify-center w-16 h-16 rounded-2xl  text-emerald-600 mb-6 group-hover:bg-emerald-600 group-hover:text-white transition-all">
              <GraduationCap size={30} />
            </div>

            <h3 className="text-2xl font-semibold ">Diploma Questions</h3>

            <p className="mt-3 ">
              Access diploma engineering previous year questions, model tests,
              and organized subject-wise resources.
            </p>

            <button className="mt-8 rounded-xl bg-blue-600 px-5 py-3 text-white font-medium transition hover:bg-blue-700">
              Explore
            </button>
          </div>

          <div className="group cursor-pointer rounded-3xl border   p-8 shadow-sm transition-all duration-300 hover:-translate-y-2 hover:border-emerald-500 hover:shadow-2xl">
            <div className="flex items-center justify-center w-16 h-16 rounded-2xl  text-emerald-600 mb-6 group-hover:bg-emerald-600 group-hover:text-white transition-all">
              <BookOpen size={30} />
            </div>

            <h3 className="text-2xl font-semibold ">DUET Questions</h3>

            <p className="mt-3 ">
              Practice with DUET admission questions, solutions, and
              chapter-wise preparation materials.
            </p>

            <button className="mt-8 rounded-xl bg-emerald-600 px-5 py-3 text-white font-medium transition hover:bg-emerald-700">
              Explore
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}

export default QuestionsBank;
