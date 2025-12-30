import start from '../../assets/home1.png';

function StartHome() {
  return (
    <div className="flex h-screen overflow-hidden">
      {/* Section texte bleue */}
      <div className="bg-[#2563eb] w-1/2 flex flex-col justify-center items-start px-16">
        <div className="max-w-lg">
          <h1 className="text-white font-bold text-5xl leading-tight mb-6">
            Your Professional Journey Starts Here !
          </h1>
          <p className="text-white text-xl opacity-90 mb-10">
            Join 50,000+ students and 1,000+ companies building
            <br />
            Algeria's future
          </p>
        </div>
      </div>

      {/* Image */}
      <div className="w-[45%] mx-auto">
        <img src={start} alt="Professional Journey" className="w-full h-full object-cover" />
      </div>
    </div>
  );
}

export default StartHome;
