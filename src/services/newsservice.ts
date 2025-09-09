// src/services/newsservice.ts

const API_KEY = "b562cabe9d454b22b83548f3bbcd6d34"; // 🔑 Replace with your real NewsAPI key
const BASE_URL = "https://newsapi.org/v2/top-headlines";

// ✅ Helper to fetch news
const fetchNews = async (country: string, category: string) => {
  const response = await fetch(
    `${BASE_URL}?country=${country}&category=${category}&apiKey=${API_KEY}`
  );

  if (!response.ok) {
    console.error(`❌ NewsAPI error [${country}]:`, response.status, response.statusText);
    return { articles: [] };
  }

  const data = await response.json();
  return data;
};

export const getHeadlines = async (category: string) => {
  try {
    // ✅ Step 1: Try with India
    let data = await fetchNews("in", category);

    if (!data.articles || data.articles.length === 0) {
      console.warn(`⚠️ No articles found for category "${category}" in India. Trying US...`);
      // ✅ Step 2: Try with US
      data = await fetchNews("us", category);
    }

    if (!data.articles || data.articles.length === 0) {
      console.warn(`⚠️ Still no articles found for category "${category}". Using fallback.`);
      // ✅ Step 3: Return fallback mock news
      return {
        articles: [
          {
            title: "Fallback Headline",
            description: "Showing fallback news since API returned empty.",
            url: "https://newsapi.org",
            urlToImage: "https://via.placeholder.com/400",
          },
        ],
      };
    }

    return data;
  } catch (error) {
    console.error("❌ getHeadlines error:", error);
    // ✅ Step 4: Catch-all fallback
    return {
      articles: [
        {
          title: "Sample News Article",
          description: "This is a fallback article when API fails.",
          url: "https://newsapi.org",
          urlToImage: "https://via.placeholder.com/300",
        },
      ],
    };
  }
};



