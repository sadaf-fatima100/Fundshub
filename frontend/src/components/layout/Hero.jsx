import { Link } from 'react-router-dom';
import styles from './Hero.module.css';

const Hero = () => {
  return (
    <section className={styles.hero}>
      <div className={styles.overlay}>
        <div className={styles.heroContent}>
          <h1>Invest in Innovation.<br /><span>Share the Profit.</span></h1>
          <p>Support creative projects and earn returns through milestone-based funding.</p>
          <div className={styles.heroButtons}>
            <Link to="/signup" className={styles.btnGhost}>GET STARTED</Link>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;