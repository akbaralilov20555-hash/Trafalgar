import React from "react";
//Abdushukur
export default function Check() {
  const articles = [
    {
      id: 1,
      title: "Disease detection in laboratory",
      text: "Laboratory testing plays an important role in disease detection and prevention.",
      image:
        "https://images.unsplash.com/photo-1581595219315-a187dd40c322?q=80&w=1200&auto=format&fit=crop",
    },
    {
      id: 2,
      title: "Herbal medicines for treatment",
      text: "Natural medicines are often used because of plant-based ingredients.",
      image:
        "https://images.unsplash.com/photo-1576086213369-97a306d36557?q=80&w=1200&auto=format&fit=crop",
    },
    {
      id: 3,
      title: "Natural care for healthy skin",
      text: "Healthy skin care routines are becoming more common every year.",
      image:
        "https://images.unsplash.com/photo-1515377905703-c4788e51af15?q=80&w=1200&auto=format&fit=crop",
    },
  ];

  return (
    <div
      style={{
        width: "100%",
        backgroundColor: "#f5f5f5",
        padding: "60px 20px",
        marginTop: "140px",
      }}
    >
      <div
        style={{
          textAlign: "center",
          marginBottom: "40px",
        }}
      >
        <h2
          style={{
            fontSize: "30px",
            fontWeight: "600",
            color: "#222",
            marginBottom: "10px",
          }}
        >
          Check out our latest article
        </h2>

        <div
          style={{
            width: "60px",
            height: "3px",
            backgroundColor: "#222",
            margin: "0 auto",
          }}
        />
      </div>

      <div
        style={{
          display: "flex",
          flexDirection: "column",
          gap: "20px",
          maxWidth: "760px",
          margin: "0 auto",
        }}
      >
        {articles.map((item) => (
          <div
            key={item.id}
            style={{
              display: "flex",
              backgroundColor: "#fff",
              border: "1px solid #d9d9d9",
              borderRadius: "0px",
              overflow: "hidden",
              boxShadow: "0 2px 6px rgba(0,0,0,0.05)",
            }}
          >
            <img
              src={item.image}
              alt={item.title}
              style={{
                width: "240px",
                height: "180px",
                objectFit: "cover",
              }}
            />

            <div
              style={{
                padding: "18px",
                display: "flex",
                flexDirection: "column",
                justifyContent: "space-between",
              }}
            >
              <div>
                <h3
                  style={{
                    fontSize: "20px",
                    color: "#222",
                    marginBottom: "10px",
                    lineHeight: "1.3",
                  }}
                >
                  {item.title}
                </h3>

                <p
                  style={{
                    fontSize: "14px",
                    color: "#666",
                    lineHeight: "1.6",
                  }}
                >
                  {item.text}
                </p>
              </div>

              <button
                style={{
                  marginTop: "15px",
                  border: "none",
                  background: "transparent",
                  color: "#3b82f6",
                  fontSize: "14px",
                  cursor: "pointer",
                  textAlign: "left",
                  padding: "0",
                }}
              >
                Read more →
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}