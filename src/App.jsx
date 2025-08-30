import { useState, useEffect, useRef } from 'react'
import './App.css'

function App() {
  const [images, setImages] = useState([])
  const [loading, setLoading] = useState(false)
  const [searchTerm, setSearchTerm] = useState('')
  const imageCountRef = useRef(0)
  const hasInitialized = useRef(false)

  const imagesPerLoad = 12

  // Simple seeded random number generator
  const seededRandom = (seed) => {
    const x = Math.sin(seed) * 10000
    return x - Math.floor(x)
  }

  // Generate deterministic tags based on image properties
  const generateTags = (imageId, picsumId, width, height) => {
    const allTags = ['nature', 'urban', 'architecture', 'landscape', 'portrait', 'abstract', 'vintage', 'modern', 'colorful', 'minimal', 'artistic', 'scenic', 'peaceful', 'vibrant', 'dramatic']
    
    const tags = []
    const tagSeed1 = imageId * 456.789
    const tagSeed2 = picsumId * 789.123
    const tagSeed3 = (width + height) * 111.222
    
    // Generate 2-4 tags deterministically
    const numTags = 2 + Math.floor(seededRandom(tagSeed1) * 3)
    
    for (let i = 0; i < numTags; i++) {
      const tagIndex = Math.floor(seededRandom(tagSeed2 + i * 100) * allTags.length)
      const tag = allTags[tagIndex]
      if (!tags.includes(tag)) {
        tags.push(tag)
      }
    }
    
    return tags
  }

  const loadImages = async () => {
    setLoading(true)
    
    const newImages = []
    const startId = imageCountRef.current
    
    for (let i = 0; i < imagesPerLoad; i++) {
      const id = startId + i
      const imageId = id + 1
      
      // Use seeded random for deterministic but varied image selection
      const seed = imageId * 123.456 // Fixed seed multiplier for consistency
      const randomImageId = Math.floor(seededRandom(seed) * 1000) + 1 // Picsum has ~1000 images
      
      // Vary dimensions slightly but deterministically
      const widthSeed = imageId * 234.567
      const heightSeed = imageId * 345.678
      const width = 350 + Math.floor(seededRandom(widthSeed) * 100)
      const height = 250 + Math.floor(seededRandom(heightSeed) * 100)
      
      const imageUrl = `https://picsum.photos/id/${randomImageId}/${width}/${height}`
      const tags = generateTags(imageId, randomImageId, width, height)
      
      newImages.push({
        id: `image-${id}`,
        url: imageUrl,
        width,
        height,
        alt: `Image ${imageId}`,
        displayNumber: imageId,
        picsumId: randomImageId,
        tags
      })
    }
    
    setImages(prev => [...prev, ...newImages])
    imageCountRef.current += imagesPerLoad
    setLoading(false)
  }

  const loadMoreImages = () => {
    loadImages()
  }

  // Filter images based on search term (searches tags)
  const filteredImages = images.filter(image => 
    searchTerm === '' || 
    image.tags.some(tag => tag.toLowerCase().includes(searchTerm.toLowerCase()))
  )

  useEffect(() => {
    if (!hasInitialized.current) {
      hasInitialized.current = true
      loadImages()
    }
  }, [])

  return (
    <div className="app">
      <header className="header">
        <div className="header-content">
          <div className="header-text">
            <h1>Image Gallery</h1>
            <p>A beautiful grid of random images</p>
          </div>
          <div className="search-container">
            <input
              type="text"
              placeholder="Search by tags..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="search-input"
            />
          </div>
        </div>
      </header>
      
      <main className="main">
        <div className="image-grid">
          {filteredImages.map((image) => (
            <div key={image.id} className="image-item">
              <img 
                src={image.url} 
                alt={image.alt}
                loading="lazy"
              />
              <div className="image-info">
                <h3>Image #{image.displayNumber}</h3>
                <p>Dimensions: {image.width} × {image.height}px</p>
                <div className="tags">
                  {image.tags.map((tag, index) => (
                    <span key={index} className="tag">{tag}</span>
                  ))}
                </div>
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