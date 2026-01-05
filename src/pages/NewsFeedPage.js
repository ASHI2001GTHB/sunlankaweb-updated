"use client"

import { useEffect, useState, useCallback, useRef } from "react"
import "./NewsFeedPage.css"
import axios from "axios"

const NewsFeedPage = () => {
  // State management
  const [news, setNews] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)
  const [showScrollTop, setShowScrollTop] = useState(false)


  // Refs for performance optimization
  const observerRef = useRef(null)
  const newsContainerRef = useRef(null)
  const scrollTimeoutRef = useRef(null)



  // Fetch news data from localStorage
  const fetchNews = useCallback(async () => {
    try {
      setLoading(true)
      setError(null)

      // Load data from localStorage
      const storedData = JSON.parse(localStorage.getItem('sunlankaSections') || '[]');

      if (storedData.length > 0 && storedData.some(item => item.image)) {
        // Filter out empty sections and format for newsfeed
        const newsData = storedData
          .filter(item => item && item.image)
          .map((item, index) => {
            console.log(`Processing item ${index}:`, {
              image: item.image ? item.image.substring(0, 50) + '...' : 'no image',
              heading: item.heading,
              caption: item.caption
            });
            return {
              image: item.image,
              heading: item.heading,
              caption: item.caption,
              timestamp: item.timestamp,
              id: index
            };
          });

        setNews(newsData);
        console.log("Final news data:", newsData);
        return;
      }

      // Fallback to static JSON file if no localStorage data
      try {
        const staticResponse = await axios.get("/newsfeedData.json", {
          timeout: 5000,
        })

        if (staticResponse.data && Array.isArray(staticResponse.data)) {
          setNews(staticResponse.data)
          console.log("Loaded news from static fallback")
          return
        }
      } catch (staticErr) {
        console.error("Static fallback failed:", staticErr.message)
      }

      // If no data available, set empty array
      setNews([]);
      setError("No news data available");

    } catch (err) {
      console.error("Error loading news:", err)
      setError("Failed to load news data")
    } finally {
      setLoading(false)
    }
  }, [])

  // Initial data fetch
  useEffect(() => {
    fetchNews()
  }, [fetchNews])

  // Listen for admin updates
  useEffect(() => {
    const handleNewsfeedUpdate = (event) => {
      console.log("Newsfeed update event received:", event.detail);
      fetchNews(); // Refresh the newsfeed
    };

    window.addEventListener('newsfeedUpdated', handleNewsfeedUpdate);

    return () => {
      window.removeEventListener('newsfeedUpdated', handleNewsfeedUpdate);
    };
  }, [fetchNews]);

  // Scroll animation setup with Intersection Observer
  useEffect(() => {
    // Create intersection observer for scroll animations
    const createObserver = () => {
      if (observerRef.current) {
        observerRef.current.disconnect()
      }

      observerRef.current = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry, index) => {
            if (entry.isIntersecting) {
              // Add staggered delay for multiple elements
              setTimeout(() => {
                entry.target.classList.add("visible")
              }, index * 100)

              // Unobserve after animation to improve performance
              observerRef.current?.unobserve(entry.target)
            }
          })
        },
        {
          threshold: 0.1, // Trigger when 10% of element is visible
          rootMargin: "0px 0px -50px 0px", // Start animation 50px before entering viewport
        },
      )
    }

    // Observe elements when news data is loaded
    if (news.length > 0) {
      createObserver()

      // Small delay to ensure DOM is updated
      setTimeout(() => {
        const animatedElements = document.querySelectorAll(
          ".animate-on-scroll, .animate-fade-in-left, .animate-fade-in-right, .animate-scale-up, .animate-slide-up",
        )

        animatedElements.forEach((el) => {
          if (observerRef.current) {
            observerRef.current.observe(el)
          }
        })
      }, 100)
    }

    // Cleanup function
    return () => {
      if (observerRef.current) {
        observerRef.current.disconnect()
      }
    }
  }, [news])

  // Scroll to top button visibility and smooth scrolling
  useEffect(() => {
    const handleScroll = () => {
      // Throttle scroll events for better performance
      if (scrollTimeoutRef.current) {
        clearTimeout(scrollTimeoutRef.current)
      }

      scrollTimeoutRef.current = setTimeout(() => {
        const scrollPosition = window.pageYOffset || document.documentElement.scrollTop
        setShowScrollTop(scrollPosition > 300)
      }, 10)
    }

    // Add scroll event listener with passive option for better performance
    window.addEventListener("scroll", handleScroll, { passive: true })

    return () => {
      window.removeEventListener("scroll", handleScroll)
      if (scrollTimeoutRef.current) {
        clearTimeout(scrollTimeoutRef.current)
      }
    }
  }, [])

  // Smooth scroll to top function
  const scrollToTop = useCallback(() => {
    window.scrollTo({
      top: 0,
      behavior: "smooth",
    })
  }, [])

  // Handle image loading errors
  const handleImageError = useCallback((e) => {
    e.target.style.display = "none"
    // Optionally set a placeholder image
    // e.target.src = '/placeholder-image.jpg';
  }, [])

  // Handle image loading success
  const handleImageLoad = useCallback((e) => {
    e.target.classList.add("loaded")
  }, [])

  // Retry function for failed API calls
  const handleRetry = useCallback(() => {
    fetchNews()
  }, [fetchNews])

  // Format date for news items (if date is available)
  const formatDate = useCallback((dateString) => {
    if (!dateString) return ""

    try {
      const date = new Date(dateString)
      return date.toLocaleDateString("en-US", {
        year: "numeric",
        month: "long",
        day: "numeric",
      })
    } catch (error) {
      return ""
    }
  }, [])

  // Handle news card click (for future navigation)
  const handleNewsClick = useCallback((newsItem, index) => {
    // Add analytics or navigation logic here
    console.log(`News item clicked: ${newsItem.heading}`)

    // Example: Navigate to detailed news page
    // navigate(`/news/${newsItem.id || index}`);
  }, [])

  // Keyboard navigation for accessibility
  const handleKeyDown = useCallback(
    (e, newsItem, index) => {
      if (e.key === "Enter" || e.key === " ") {
        e.preventDefault()
        handleNewsClick(newsItem, index)
      }
    },
    [handleNewsClick],
  )

  // Loading component
  const LoadingComponent = () => (
    <div className="news">
      {[...Array(6)].map((_, index) => (
        <div key={index} className="news1 loading animate-scale-up">
          <div style={{ height: "220px", backgroundColor: "#f0f0f0" }}></div>
          <div style={{ height: "20px", backgroundColor: "#e0e0e0", margin: "20px", borderRadius: "4px" }}></div>
          <div style={{ height: "60px", backgroundColor: "#f0f0f0", margin: "0 20px 25px", borderRadius: "4px" }}></div>
        </div>
      ))}
    </div>
  )

  // Error component
  const ErrorComponent = () => (
    <div className="news-error animate-scale-up">
      <div className="error-content">
        <h3>Unable to Load News</h3>
        <p>{error}</p>
        <button className="retry-button" onClick={handleRetry} disabled={loading}>
          {loading ? "Retrying..." : "Try Again"}
        </button>
      </div>
    </div>
  )

  // Empty state component
  const EmptyStateComponent = () => (
    <div className="news-empty animate-scale-up">
      <h3>No News Available</h3>
      <p>Check back later for the latest updates and announcements.</p>
      <button className="refresh-button" onClick={handleRetry} disabled={loading}>
        Refresh
      </button>
    </div>
  )

  return (
    <>
      {/* Header Section */}
      <header className="newsheader animate-on-scroll">
        <h1>Latest News & Updates</h1>
      </header>

      {/* Main Content */}
      <main className="newsfeed" ref={newsContainerRef}>
        {loading && news.length === 0 ? (
          <LoadingComponent />
        ) : error && news.length === 0 ? (
          <ErrorComponent />
        ) : (
          <div className="news">
            {news.length > 0 ? (
              news.map((item, index) => (
                <article
                  className="news1 animate-fade-in-left"
                  key={item.id || index}
                  style={{ animationDelay: `${index * 0.1}s` }}
                  onClick={() => handleNewsClick(item, index)}
                  onKeyDown={(e) => handleKeyDown(e, item, index)}
                  tabIndex={0}
                  role="button"
                  aria-label={`Read more about ${item.heading}`}
                >
                  {item.image && (
                    <div className="news-image">
                      {console.log(`Rendering image for item ${index}:`, {
                        image: item.image ? item.image.substring(0, 50) + '...' : 'no image',
                        isDataUrl: item.image && item.image.startsWith('data:'),
                        finalSrc: item.image.startsWith('data:') ? item.image : `/${item.image}`
                      })}
                      <img
                        src={item.image.startsWith('data:') ? item.image : `/${item.image}`}
                        alt={item.heading || `News image ${index + 1}`}
                        loading="lazy"
                        onError={(e) => {
                          console.error(`Image load error for item ${index}:`, e);
                          handleImageError(e);
                        }}
                        onLoad={(e) => {
                          console.log(`Image loaded successfully for item ${index}`);
                          handleImageLoad(e);
                        }}
                        decoding="async"
                      />
                    </div>
                  )}

                  <div className="news-content">
                    <h3>{item.heading || "Untitled News"}</h3>

                    {item.date && (
                      <time className="news-date" dateTime={item.date}>
                        {formatDate(item.date)}
                      </time>
                    )}

                    <p>{item.caption || "No description available."}</p>

                    {item.author && (
                      <div className="news-author">
                        <span>By {item.author}</span>
                      </div>
                    )}
                  </div>


                </article>
              ))
            ) : (
              <EmptyStateComponent />
            )}
          </div>
        )}

        {/* Loading indicator for retry attempts */}
        {loading && news.length > 0 && (
          <div className="loading-overlay">
            <div className="loading-spinner"></div>
            <p>Updating news...</p>
          </div>
        )}
      </main>

      {/* Scroll to top button */}
      <button
        className={`scroll-to-top ${showScrollTop ? "visible" : ""}`}
        onClick={scrollToTop}
        aria-label="Scroll to top of page"
        title="Scroll to top"
      >
        <svg width="24" height="24" viewBox="0 0 24 24" fill="currentColor">
          <path d="M7.41 15.41L12 10.83l4.59 4.58L18 14l-6-6-6 6z" />
        </svg>
      </button>


    </>
  )
}

export default NewsFeedPage
