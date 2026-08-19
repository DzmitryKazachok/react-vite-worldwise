import PageNav from "../components/PageNav";
import styles from "./Product.module.css";

export default function Product() {
  return (
    <main className={styles.product}>
      <PageNav />

      <section>
        <img
          src="img-1.jpg"
          alt="person with dog overlooking mountain with sunset"
        />
        <div>
          <h2>About PinTheWorld.</h2>
          <p>
            PinTheWorld is your gateway to unforgettable travel experiences
            across the globe. We believe that every journey tells a story, and
            we're here to help you write yours. With curated destinations and
            personalized itineraries, we connect you with the world's most
            remarkable places and cultures.
          </p>
          <p>
            Our mission is to inspire wanderlust and foster meaningful
            connections between travelers and the destinations they explore.
            Whether you're seeking adventure, tranquility, or cultural
            immersion, PinTheWorld provides the tools and inspiration to make
            your travel dreams a reality.
          </p>
        </div>
      </section>
    </main>
  );
}
