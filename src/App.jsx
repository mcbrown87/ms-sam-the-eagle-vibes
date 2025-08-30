import { useState, useEffect, useRef } from 'react'
import './App.css'

function App() {
  const [images, setImages] = useState([])
  const [loading, setLoading] = useState(false)
  const imageCountRef = useRef(0)
  const hasInitialized = useRef(false)

  const imagesPerLoad = 12

  const loadImages = async () => {
    setLoading(true)
    
    const newImages = []
    const startId = imageCountRef.current
    
    for (let i = 0; i < imagesPerLoad; i++) {
      const id = startId + i
      const width = 300 + Math.floor(Math.random() * 100)
      const height = 200 + Math.floor(Math.random() * 100)
      const timestamp = Date.now() + Math.random() * 1000
      const imageUrl = `https://picsum.photos/${width}/${height}?random=${Math.floor(timestamp)}`
      
      newImages.push({
        id: `image-${id}-${Math.floor(timestamp)}`,
        url: imageUrl,
        width,
        height,
        alt: `Random image ${id + 1}`,
        displayNumber: id + 1
      })
    }
    
    setImages(prev => [...prev, ...newImages])
    imageCountRef.current += imagesPerLoad
    setLoading(false)
  }

  const loadMoreImages = () => {
    loadImages()
  }

  useEffect(() => {
    if (!hasInitialized.current) {
      hasInitialized.current = true
      loadImages()
    }
  }, [])

  return (
    <div className="app">
      <header className="header">
        <h1>Image Gallery</h1>
        <p>A beautiful grid of random images</p>
      </header>
      
      <main className="main">
        <div className="image-grid">
          {images.map((image) => (
            <div key={image.id} className="image-item">
              <img 
                src={image.url} 
                alt={image.alt}
                loading="lazy"
              />
              <div className="image-info">
                <h3>Image #{image.displayNumber}</h3>
                <p>Dimensions: {image.width} × {image.height}px</p>
              </div>
            </div>
          ))}
        </div>
        
        <button 
          className={`load-more-btn ${loading ? 'loading' : ''}`}
          onClick={loadMoreImages}
          disabled={loading}
        >
          {loading ? 'Loading...' : 'Load More Images'}
        </button>
      </main>
    </div>
  )
}

export default App