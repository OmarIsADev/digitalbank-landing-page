function Hero() {
  return (
    <header className="flex flex-col-reverse lg:grid lg:grid-cols-2 lg:h-[calc(100vh-82px)] w-full bg-bg-secondary lg:bg-transparent">
      <div className="w-full mx-auto text-center lg:text-start flex flex-col items-center lg:items-start justify-center max-w-sm gap-6 px-4 pb-20 lg:pb-0 z-10 pt-8 lg:pt-0">
        <h1 className="font-normal! leading-14">
          Next generation <br className="hidden lg:block" /> digital banking
        </h1>
        <p className="text-pretty">
          Take your financial life online. Your Digitalbank account will be a
          one-stop-shop for spending, saving, budgeting, investing, and much
          more.
        </p>
        <button className="primary-button linear-gradient text-xs">
          Request Invite
        </button>
      </div>
      <div className="relative w-full h-96 max-xs:h-72 lg:h-full lg:bg-transparent">
        <div className="overflow-hidden relative h-full w-full z-0">
          <img
            src="/images/bg-intro-desktop.svg"
            alt=""
            className="hidden lg:block absolute scale-150 lg:scale-105 lg:-top-52 max-w-none"
          />
          <img
            src="/images/bg-intro-mobile.svg"
            alt=""
            className="lg:hidden absolute w-full max-w-none left-0 bottom-0 max-xs:scale-110 object-cover md:-bottom-32"
          />
        </div>

        <img
          src="/images/image-mockups.png"
          alt="Phones"
          className="absolute left-1/2 -translate-x-1/2 -top-24 w-[90%] sm:w-[70%] max-w-100 lg:max-w-none lg:w-auto lg:translate-x-0 lg:right-0 lg:-top-26 lg:left-32 z-20"
        />
      </div>
    </header>
  );
}

export default Hero;
