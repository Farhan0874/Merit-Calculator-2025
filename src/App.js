import React, { useState } from "react";
import { motion } from "framer-motion";
import { Analytics } from '@vercel/analytics/react';
import "./App.css";

export default function UAFMeritCalculator() {
  const [matricMarks, setMatricMarks] = useState("");
  const [matricTotal, setMatricTotal] = useState("");

  const [interMarks, setInterMarks] = useState("");
  const [interTotal, setInterTotal] = useState("");

  const [entryMarks, setEntryMarks] = useState("");
  const [entryTotal, setEntryTotal] = useState("");

  const [aggregate, setAggregate] = useState(null);
  const [language, setLanguage] = useState("en");

  const calculateAggregate = () => {
    const matricPercent =
      parseFloat(matricTotal) > 0
        ? (parseFloat(matricMarks) / parseFloat(matricTotal)) * 100
        : 0;
    const interPercent =
      parseFloat(interTotal) > 0
        ? (parseFloat(interMarks) / parseFloat(interTotal)) * 100
        : 0;
    const entryPercent =
      parseFloat(entryTotal) > 0
        ? (parseFloat(entryMarks) / parseFloat(entryTotal)) * 100
        : 0;

    const total = matricPercent * 0.3 + interPercent * 0.3 + entryPercent * 0.4;
    setAggregate(Math.min(total, 100).toFixed(2)); // Clamp at 100%
  };

  const resetForm = () => {
    setMatricMarks("");
    setMatricTotal("");
    setInterMarks("");
    setInterTotal("");
    setEntryMarks("");
    setEntryTotal("");
    setAggregate(null);
  };

  const instructions = {
    en: [
      "1. Enter your Matric obtained marks and total marks.",
      "2. Enter your Inter obtained marks and total marks.",
      "3. Enter your Entry Test obtained marks and total marks.",
      "4. Click 'Calculate Aggregate' to view your result.",
      "5. Click 'Calculate Again' to reset the form.",
      `6. For further information, join our <a href="https://whatsapp.com/channel/0029VaH4nzbKAwEeaQGlMh19" target="_blank" rel="noopener noreferrer">WhatsApp community</a>.`,
    ],
    ur: [
      "1۔ میٹرک کے حاصل کردہ نمبر اور کل نمبر درج کریں۔",
      "2۔ انٹر کے حاصل کردہ نمبر اور کل نمبر درج کریں۔",
      "3۔ انٹری ٹیسٹ کے حاصل کردہ نمبر اور کل نمبر درج کریں۔",
      "4۔ نتیجہ دیکھنے کے لیے 'Calculate Aggregate' پر کلک کریں۔",
      "5۔ فارم ری سیٹ کرنے کے لیے 'Calculate Again' پر کلک کریں۔",
      `6۔ مزید معلومات کے لیے ہمارا <a href="https://whatsapp.com/channel/0029VaH4nzbKAwEeaQGlMh19" target="_blank" rel="noopener noreferrer">واٹس ایپ چینل</a> جوائن کریں۔`,
    ],
  };

  return (
    <div className="page-container">
      <motion.div
        initial={{ opacity: 0, y: -30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        className="calculator-box"
      >
        <h1 className="heading">
          🎓 UAF Sub-Campus Toba Tek Singh Merit Calculator 2025 📊
        </h1>
        <p className="description">
          Calculate your merit aggregate for admission to the{" "}
          <b>University of Agriculture Faisalabad</b> based on your scores.
        </p>
        <p className="description">
          This Calculator is made by <b>AA Photocopy Shop</b>. For any type of
          assistance related to your admission, notes, or anything else,
          contact us using the WhatsApp button below.
        </p>

        <div className="lang-toggle">
          <button
            onClick={() => setLanguage("en")}
            className={language === "en" ? "active" : ""}
          >
            English
          </button>
          <button
            onClick={() => setLanguage("ur")}
            className={language === "ur" ? "active" : ""}
          >
            اردو
          </button>
        </div>

        <motion.div
          className="instruction-box"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.4 }}
        >
          <h3>{language === "en" ? "📌 Instructions:" : "📌 ہدایات:"}</h3>
          <ul>
            {instructions[language].map((line, index) => (
              <li key={index} dangerouslySetInnerHTML={{ __html: line }}></li>
            ))}
          </ul>
        </motion.div>

        {/* Matric Inputs */}
        <motion.div
          className="form-group"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.5 }}
        >
          <label>Matric Marks</label>
          <div className="input-row">
            <input
              type="number"
              value={matricMarks}
              onChange={(e) => setMatricMarks(e.target.value)}
              placeholder="Obtained Marks in Matric"
              min="0"
            />
            <input
              type="number"
              value={matricTotal}
              onChange={(e) => setMatricTotal(e.target.value)}
              placeholder="Total Marks in Matric"
              min="1"
            />
          </div>
        </motion.div>

        {/* Inter Inputs */}
        <motion.div
          className="form-group"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.6 }}
        >
          <label>Inter Marks</label>
          <div className="input-row">
            <input
              type="number"
              value={interMarks}
              onChange={(e) => setInterMarks(e.target.value)}
              placeholder="Obtained Marks in Intermediate"
              min="0"
            />
            <input
              type="number"
              value={interTotal}
              onChange={(e) => setInterTotal(e.target.value)}
              placeholder="Total Marks in Intermediate"
              min="1"
            />
          </div>
        </motion.div>

        {/* Entry Test Inputs */}
        <motion.div
          className="form-group"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.7 }}
        >
          <label>Entry Test Marks</label>
          <div className="input-row">
            <input
              type="number"
              value={entryMarks}
              onChange={(e) => setEntryMarks(e.target.value)}
              placeholder="Obtained Marks in Entry Test"
              min="0"
            />
            <input
              type="number"
              value={entryTotal}
              onChange={(e) => setEntryTotal(e.target.value)}
              placeholder="Total Marks in Entry Test"
              min="1"
            />
          </div>
        </motion.div>

        <motion.button
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          onClick={aggregate === null ? calculateAggregate : resetForm}
          className="calculate-btn"
        >
          {aggregate === null ? "Calculate Aggregate" : "Calculate Again"}
        </motion.button>

        {aggregate !== null && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.2 }}
            className="result-box"
          >
            🎯 Your UAF Aggregate: <span>{aggregate}%</span>
          </motion.div>
        )}
      </motion.div>

      <div className="aa-promo">
        <h3>📢 Developed by: AA Photocopy Shop</h3>
        <p>
          <b>Address:</b> Opposite to UAF sub campus TTS main gate
        </p>
        <p>
          <b>Contact:</b> +92 310 5144327
        </p>
      </div>

      <a
        href="https://wa.me/923105144327"
        className="whatsapp-float"
        target="_blank"
        rel="noopener noreferrer"
      >
        💬 Contact AA Photocopy Shop
      </a>
      <Analytics />
    </div>
    
  );
}
