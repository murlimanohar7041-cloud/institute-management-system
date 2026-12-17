import React from "react";
import "./Director.css";
import directorPhoto from "../assets/Manohar Sir.jpeg";

function Director() {
  return (
    <section className="director-section">
      <div className="director-container">

        <div className="director-heading">
          <span>THE PERSON BEHIND OUR VISION</span>
          <h2>Meet Our Director</h2>
          <p>Guiding Students Towards A Brighter Future</p>
        </div>

        <div className="director-main">

          <div className="director-image-box">
            <img src={directorPhoto} alt="Mr. Manohar Sir" />
            <div className="director-image-label">
              <h3>Mr. Manohar Sir</h3>
              <p>Director | J. Solution Classes</p>
            </div>
          </div>

          <div className="director-content">

            <span className="director-tag">A MESSAGE FOR EVERY STUDENT</span>

            <h2>Dear Students,</h2>

            <p>
              Har student ke andar ek special talent hota hai.
              Zarurat hai bas sahi guidance, hard work aur khud par
              bharosa rakhne ki.
            </p>

            <p>
              Life mein success paane ke liye kabhi apne goals se
              compromise mat karna. Problems kitni bhi badi kyun na
              hon, agar aapke andar seekhne ka jazba hai, toh aap
              apni manzil zaroor paa sakte hain.
            </p>

            <div className="director-signature">
              <span>With Best Wishes,</span>
              <h3>Mr. Manohar Sir</h3>
              <p>Director, J. Solution Classes</p>
            </div>

          </div>
        </div>

        <div className="director-values">

          <div className="director-value-card">
            <div>🎯</div>
            <h3>Our Vision</h3>
            <p>
              Har student ko quality education aur right guidance
              dena, taaki woh apne dreams ko reality bana sake.
            </p>
          </div>

          <div className="director-value-card">
            <div>🚀</div>
            <h3>Our Mission</h3>
            <p>
              Better learning environment, regular practice aur
              personal guidance ke through students ko aage badhana.
            </p>
          </div>

          <div className="director-value-card">
            <div>💡</div>
            <h3>Teaching Philosophy</h3>
            <p>
              Education sirf marks laane ka medium nahi, balki
              successful future banane ki foundation hai.
            </p>
          </div>

        </div>

        <div className="director-quote">
          "Success ek din mein nahi milti, daily ki gayi chhoti-chhoti
          mehnat ek din badi success zaroor dilati hai."
        </div>

      </div>
    </section>
  );
}

export default Director;