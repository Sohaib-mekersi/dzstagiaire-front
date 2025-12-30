import future from '../../assets/home2.png';

function FuturWorkforce() {
  return (
    <div className="flex h-auto overflow-hidden mt-30 mb-20 ">
      <div className="flex justify-between items-start px-10 mx-30 gap-20">
        <div className="w-[60%] ">
          <img src={future} alt="Professional Journey" className="w-full h-full w-[50%]" />
        </div>
        <div className="max-w-lg">
          <h1 className="text-[#2563eb] font-bold text-5xl leading-tight mb-6">
            Building Algeria's Future Workforce
          </h1>
          <p className="text-gray-400 text-[18px] opacity-90 mb-10">
            At DZ-Stagiaire, we believe every student deserves a meaningful start to their career.
            Our platform provides structured pathways from academic studies to professional
            employment, supported by partnerships with Algeria's top universities and companies.
          </p>
        </div>
      </div>

      {/* Image */}
    </div>
  );
}

export default FuturWorkforce;
