const EducationCard = () => {
  return (
    <section
      id="education"
      className="py-16 sm:py-24 px-4 sm:px-6 lg:px-20 max-w-7xl mx-auto scroll-mt-24"
    >
      <div className="mb-12 sm:mb-16 text-center sm:text-left">
        <h2 className="text-3xl sm:text-4xl lg:text-6xl font-bold mb-4 tracking-tighter">
          Education
        </h2>
        <p className="text-gray-500 uppercase tracking-widest text-xs sm:text-sm">
          Academic Background
        </p>
      </div>
      <div className="bg-blue-600/5 border border-blue-500/20 rounded-3xl p-6 sm:p-8">
        <h3 className="text-blue-400 font-bold text-xs uppercase tracking-widest mb-4">
          Academic Qualifications
        </h3>
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
          <div>
            <h4 className="text-2xl font-bold">
              4-Year Diploma in Engineering
            </h4>
            <p className="text-gray-400 mt-1">
              Computer Technology · CGPA{" "}
              <span className="text-blue-300 font-semibold">3.45</span>
            </p>
          </div>
          <div className="self-start md:self-auto px-4 py-2 rounded-2xl border border-blue-400/40 text-blue-300 text-xs sm:text-sm leading-snug max-w-full text-left md:text-right">
            Focus: Architecture · DBMS · OOP · SE Principles
          </div>
        </div>
      </div>
    </section>
  );
};
export default EducationCard;
