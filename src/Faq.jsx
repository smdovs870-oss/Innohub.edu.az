import { useEffect, useState } from "react";
import axios from "axios";

const BASE_URL = "https://api.innohub.alakbarova.site/api";

export default function FAQ() {
  const [faqData, setFaqData] = useState([]);
  const [openIndex, setOpenIndex] = useState(null);

  // Form states
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState("");

  // Toggle FAQ accordion
  const toggleFAQ = (index) => setOpenIndex(openIndex === index ? null : index);

  // Fetch FAQ from API
  useEffect(() => {
    axios
      .get(`${BASE_URL}/faq`)
      .then((res) => {
        setFaqData(res.data);
      })
      .catch(() => {
        console.error("FAQ API error");
      });
  }, []);

  // Handle form submit
  const handleSubmit = async () => {
    if (!name || !email || !message) {
      alert("Zəhmət olmasa bütün xanaları doldurun.");
      return;
    }

    setLoading(true);
    try {
      await axios.post(`${BASE_URL}/contact`, {
        name,
        email,
        message,
      });

      setSuccess("Mesaj uğurla göndərildi!");
      setName("");
      setEmail("");
      setMessage("");

      setTimeout(() => setSuccess(""), 3000);
    } catch (err) {
      console.error(err);
      alert("Mesaj göndərilərkən xəta baş verdi.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="font-[Montserrat] bg-white w-full py-16">
      <div className="max-w-5xl mx-auto px-6">

        {/* Header */}
        <h2 className="text-[28px] md:text-[36px] font-bold mb-10 text-black">FAQ</h2>

        {/* FAQ list */}
        <div className="space-y-4">
          {faqData.map((item, index) => (
            <div
              key={item.id}
              className="bg-[#E9E9EE] rounded-xl px-6 py-5 cursor-pointer hover:bg-[#DCDCE3] transition"
              onClick={() => toggleFAQ(index)}
            >
              <div className="flex justify-between items-center">
                <span className="text-[18px] font-medium text-gray-900">{item.question}</span>
                <span className="text-[26px] font-bold text-gray-700">
                  {openIndex === index ? "−" : "+"}
                </span>
              </div>

              {/* Answer */}
              {openIndex === index && (
                <p className="mt-3 text-gray-700">{item.answer}</p>
              )}
            </div>
          ))}
        </div>

        {/* Contact Form */}
        <div className="mt-16 grid grid-cols-1 md:grid-cols-2 gap-8 items-start">
          
          <div>
            <h3 className="text-[22px] md:text-[26px] font-semibold text-black mb-6">
              Sualına cavab tapmadın? Əlaqə formu
            </h3>

            {/* If message sent */}
            {success && (
              <div className="text-green-600 font-medium mb-3">{success}</div>
            )}

            <input
              type="text"
              placeholder="Ad:"
              value={name}
              onChange={(e) => setName(e.target.value)}
              className="w-full px-5 py-3 mb-4 bg-[#E8FAFF] border border-[#D7F2FF] rounded-xl focus:outline-none"
            />

            <input
              type="email"
              placeholder="Mail:"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="w-full px-5 py-3 mb-4 bg-[#E8FAFF] border border-[#D7F2FF] rounded-xl focus:outline-none"
            />

            <textarea
              placeholder="Mesaj:"
              value={message}
              onChange={(e) => setMessage(e.target.value)}
              className="w-full px-5 py-3 mb-4 h-28 bg-[#E8FAFF] border border-[#D7F2FF] rounded-xl focus:outline-none"
            />

            <button
              onClick={handleSubmit}
              disabled={loading}
              className="bg-[#03C8FE] text-white px-10 py-3 rounded-full text-[18px] hover:bg-[#02b4e5] transition disabled:opacity-50"
            >
              {loading ? "Göndərilir..." : "Göndər"}
            </button>
          </div>

          {/* Illustration */}
          <div className="flex justify-center md:justify-end">
            <img
              src="https://cdni.iconscout.com/illustration/premium/thumb/girl-is-using-phone-for-asking-faqs-illustration-svg-download-png-8881288.png"
              alt="FAQ support"
              className="w-72 md:w-80 h-auto"
            />
          </div>
        </div>
      </div>
    </div>
  );
}
