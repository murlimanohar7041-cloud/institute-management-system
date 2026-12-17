import { useEffect, useState } from "react";
import "./Shayari.css";

const shayaris = [
  {
    category: "MOTIVATIONAL SHAYARI",
    lines: [
      "मंजिल उन्हीं को मिलती है, जिनके सपनों में जान होती है,",
      "पंखों से कुछ नहीं होता, हौसलों से उड़ान होती है।"
    ],
    author: "J. Solution Classes"
  },
  {
    category: "EDUCATION SHAYARI",
    lines: [
      "किताबों से दोस्ती कर लो, जिंदगी संवर जाएगी,",
      "मेहनत की हर एक बूंद, सफलता बनकर आएगी।"
    ],
    author: "J. Solution Classes"
  },
  {
    category: "STUDENT LIFE",
    lines: [
      "आज की मेहनत कल की पहचान बनेगी,",
      "तुम्हारी लगन ही तुम्हारी उड़ान बनेगी।"
    ],
    author: "J. Solution Classes"
  },
  {
    category: "DREAMS & SUCCESS",
    lines: [
      "सपने वो नहीं जो नींद में आते हैं,",
      "सपने वो हैं जो मेहनत करने पर मजबूर कर जाते हैं।"
    ],
    author: "J. Solution Classes"
  },
  {
    category: "J. SOLUTION SPECIAL",
    lines: [
      "ज्ञान की रोशनी से हर अंधेरा मिटाएंगे,",
      "J. Solution Classes के साथ नए मुकाम बनाएंगे।"
    ],
    author: "J. Solution Classes"
  },
  {
    category: "HARD WORK",
    lines: [
      "रास्ते मुश्किल हों तो हौसला कम मत करना,",
      "सफलता मिलेगी जरूर, बस मेहनत कम मत करना।"
    ],
    author: "J. Solution Classes"
  },
  {
    category: "STUDENT MOTIVATION",
    lines: [
      "कलम उठाओ और अपनी तकदीर लिख डालो,",
      "मेहनत से अपने हर सपने को सच कर डालो।"
    ],
    author: "J. Solution Classes"
  }
];

function Shayari() {
  const [current, setCurrent] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrent((prev) => (prev + 1) % shayaris.length);
    }, 10000);

    return () => clearInterval(interval);
  }, []);

  const shayari = shayaris[current];

  return (
    <section className="shayari-section">
      <div className="shayari-container">

        <div className="shayari-heading">
          <span>✦ THOUGHTS THAT INSPIRE ✦</span>
          <h2>शब्द जो सपनों को उड़ान दें</h2>
          <p>हर दिन एक नई सोच, हर दिन एक नई प्रेरणा।</p>
        </div>

        <div className="shayari-card" key={current}>
          <div className="shayari-quote">“</div>

          <span className="shayari-category">
            {shayari.category}
          </span>

          <div className="shayari-lines">
            {shayari.lines.map((line, index) => (
              <p key={index}>{line}</p>
            ))}
          </div>

          <div className="shayari-author">
            — {shayari.author}
          </div>
        </div>

        <div className="shayari-controls">
          <button
            onClick={() =>
              setCurrent((prev) =>
                (prev - 1 + shayaris.length) % shayaris.length
              )
            }
            aria-label="Previous Shayari"
          >
            ❮
          </button>

          <div className="shayari-dots">
            {shayaris.map((_, index) => (
              <button
                key={index}
                className={current === index ? "active" : ""}
                onClick={() => setCurrent(index)}
                aria-label={`Shayari ${index + 1}`}
              />
            ))}
          </div>

          <button
            onClick={() =>
              setCurrent((prev) => (prev + 1) % shayaris.length)
            }
            aria-label="Next Shayari"
          >
            ❯
          </button>
        </div>

        <div className="shayari-brand">
          <span>✦</span> J. SOLUTION CLASSES <span>✦</span>
        </div>

      </div>
    </section>
  );
}

export default Shayari;