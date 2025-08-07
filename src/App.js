import React, { useEffect, useState } from "react";

function App() {
  const [healthTests, setHealthTests] = useState([]);
  const [searchTerm, setSearchTerm] = useState("");

  useEffect(() => {
    fetch("/healthTests.json")
      .then((res) => res.json())
      .then((data) => setHealthTests(data))
      .catch((err) => console.error("Failed to fetch health tests:", err));
  }, []);

  const filteredTests = healthTests.filter((test) =>
    test.name.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const calculateDiscountedPrice = (price, discount) =>
    Math.round(price - (price * 20) / 100);

  return (
    <div
      style={{
        display: "flex",
        justifyContent: "center",
        minHeight: "100vh",
        alignItems: "center",
        backgroundColor: "#f9f9f9",
      }}
    >
      <div
        style={{
          width: "400px",
          backgroundColor: "#fff",
          padding: "30px",
          borderRadius: "10px",
          boxShadow: "0 4px 12px rgba(0, 0, 0, 0.1)",
        }}
      >
        <h2 style={{ textAlign: "center", marginBottom: "20px" }}>
          Aastha Health Test Lists
        </h2>

        <input
          type="text"
          placeholder="Search test by name..."
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
          style={{
            width: "100%",
            padding: "10px",
            marginBottom: "20px",
            border: "1px solid #ccc",
            borderRadius: "5px",
          }}
        />

        {filteredTests.length > 0 ? (
          <ul style={{ listStyleType: "none", padding: 0 }}>
            {filteredTests.map((test) => {
              const discounted = calculateDiscountedPrice(
                test.price,
                test.discountPercent
              );
              return (
                <li
                  key={test.id}
                  style={{
                    marginBottom: "20px",
                    borderBottom: "1px solid #eee",
                    paddingBottom: "10px",
                  }}
                >
                  <strong>{test.name}</strong>
                  <div style={{ marginTop: "5px" }}>
                    <div>
                      <span style={{ fontWeight: "bold" }}>Actual Price:</span>{" "}
                      ₹{test.price}
                    </div>
                    <div>
                      <span style={{ fontWeight: "bold" }}>Discount:</span>{" "}
                      20%
                    </div>
                    <div>
                      <span style={{ fontWeight: "bold" }}>Final Price:</span>{" "}
                      <span style={{ color: "green", fontWeight: "bold" }}>
                        ₹{discounted}
                      </span>
                    </div>
                  </div>
                </li>
              );
            })}
          </ul>
        ) : (
          <p style={{ textAlign: "center" }}>No tests found.</p>
        )}
      </div>
    </div>
  );
}

export default App;
