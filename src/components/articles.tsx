interface CardProps {
  image: string;
  author: string;
  title: string;
  description: string;
}

const articlesDetails: CardProps[] = [
  {
    image: "/images/image-currency.jpg",
    author: "Claire Robinson",
    title: "Receive money in any currency with no fees",
    description:
      "The world is getting smaller and we’re becoming more mobile. So why should you be forced to only receive money in a single …",
  },
  {
    image: "/images/image-restaurant.jpg",
    author: "Wilson Hutton",
    title: "Treat yourself without worrying about money",
    description:
      "Our simple budgeting feature allows you to separate out your spending and set realistic limits each month. That means you …",
  },
  {
    image: "/images/image-plane.jpg",
    author: "Wilson Hutton",
    title: "Take your Easybank card wherever you go",
    description:
      "We want you to enjoy your travels. This is why we don’t charge any fees on purchases while you’re abroad. We’ll even show you …",
  },
  {
    image: "/images/image-confetti.jpg",
    author: "Claire Robinson",
    title: "Our invite-only Beta accounts are now live!",
    description:
      "After a lot of hard work by the whole team, we’re excited to launch our closed beta. It’s easy to request an invite through the site …",
  },
];

function Articles() {
  return (
    <section>
      <h2>Latest Articles</h2>
      <Cards />
    </section>
  );
}

const Cards: React.FC = () => {
  return (
    <div id="article-cards">
      {articlesDetails.map((card) => (
        <Card key={card.title} {...card} />
      ))}
    </div>
  );
};

const Card: React.FC<CardProps> = ({ image, title, description, author }) => {
  return (
    <div>
      <img src={image} alt={title} />
      <div>
        <small>By {author}</small>
        <h3>{title}</h3>
        <p>{description}</p>
      </div>
    </div>
  );
};

export default Articles;
