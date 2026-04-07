function Hero() {
  return (
    <header className="h-[calc(100vh-82px)] w-full grid grid-cols-2">
      <div className="w-full mx-auto text-start flex flex-col items-start justify-center max-w-sm gap-6">
        <h1 className="font-normal! leading-14">
          Next generation <br /> digital banking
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
      <div className="relative h-full">
        <div className="overflow-hidden relative h-full w-full">
          <img
            src="/images/bg-intro-desktop.svg"
            alt=""
            className="absolute  scale-150 lg:scale-105 lg:-top-52 max-w-none"
          />
        </div>

        <img
          src="/images/image-mockups.png"
          alt="Phones"
          className="absolute right-0 lg:-top-26 lg:left-32 z-20"
        />
      </div>
    </header>
  );
}

export default Hero;
