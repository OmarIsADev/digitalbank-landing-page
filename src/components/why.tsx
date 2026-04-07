interface CardProps {
  icon: string;
  title: string;
  description: string;
}
const cardsDetails: CardProps[] = [
  {
    icon: "/images/icon-online.svg",
    title: "Online Banking",
    description:
      "Our modern web and mobile applications allow you to keep track of your finances wherever you are in the world.",
  },
  {
    icon: "/images/icon-budgeting.svg",
    title: "Simple Budgeting",
    description:
      "See exactly where your money goes. Receive notifications when you're close to hitting your limits.",
  },
  {
    icon: "/images/icon-onboarding.svg",
    title: "Fast Onboarding",
    description:
      "We don't do branches. Open your account in minutes online and start taking control of your finances right away.",
  },
  {
    icon: "/images/icon-api.svg",
    title: "Open API",
    description:
      "Manage your savings, investments, pension, and much more from one account. Tracking your money has never been easier.",
  },
];

function Why() {
  return (
    <section className="bg-bg-secondary">
      <h2>Why choose Digitalbank?</h2>
      <p>
        We leverage Open Banking to turn your bank account into your financial
        hub. <br />
        Control your finances like never before.
      </p>

      <Cards />
    </section>
  );
}

const Cards: React.FC = () => {
  return (
    <div id="cards">
      {cardsDetails.map((card) => (
        <Card key={card.title} {...card} />
      ))}
    </div>
  );
};

const Card: React.FC<CardProps> = ({ icon, title, description }) => {
  return (
    <div>
      <img src={icon} alt={title} />
      <h3>{title}</h3>
      <p>{description}</p>
    </div>
  );
};

export default Why;
