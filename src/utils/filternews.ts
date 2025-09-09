export function filterNewsByWeather(weather: string, articles: any[]) {
    if (weather === "cold") {
      return articles.filter(a => a.title?.toLowerCase().includes("depress"));
    } else if (weather === "hot") {
      return articles.filter(a => a.title?.toLowerCase().includes("fear"));
    } else if (weather === "cool") {
      return articles.filter(
        a =>
          a.title?.toLowerCase().includes("win") ||
          a.title?.toLowerCase().includes("happy")
      );
    }
    return articles;
  }
  