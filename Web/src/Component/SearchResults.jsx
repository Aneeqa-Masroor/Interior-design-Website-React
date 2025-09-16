// components/SearchResults.js
import { useState, useEffect } from 'react';
import { useLocation, useNavigate, Link } from 'react-router-dom';
import { FaSearch, FaTimes, FaFilter, FaArrowLeft } from 'react-icons/fa';

const SearchResults = () => {
  const [results, setResults] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [filteredResults, setFilteredResults] = useState([]);
  const [sortBy, setSortBy] = useState('relevance');
  const [showFilters, setShowFilters] = useState(false);
  const [selectedCategories, setSelectedCategories] = useState([]);
  const [priceRange, setPriceRange] = useState([0, 10000]);
  const [searchSuggestions, setSearchSuggestions] = useState([]);
  const location = useLocation();
  const navigate = useNavigate();

  // Get search query from URL
  const searchParams = new URLSearchParams(location.search);
  const query = searchParams.get('q') || '';

  // Mock data for demonstration
  const mockProducts = [
    { 
      id: 1, 
      title: 'Modern Suite Design', 
      category: 'bedroom', 
      image: 'https://i.pinimg.com/736x/63/03/9d/63039d883f7d0bb57567f61e580f78c4.jpg', 
      price: 4500, 
      description: 'Contemporary bathroom suite with modern fixtures and finishes',
      rating: 4.5,
      reviews: 24
    },
    { 
      id: 2, 
      title: 'Luxury Bath Suite', 
      category: 'bathroom', 
      image: 'https://i.pinimg.com/736x/63/54/63/635463c3c54092cf0837bab0a3c0adc9.jpg', 
      price: 7200, 
      description: 'Premium luxury bath suite with gold accents and marble finishes',
      rating: 4.8,
      reviews: 18
    },
    { 
      id: 3, 
      title: 'Classic White Suite', 
      category: 'bedroom', 
      image: 'https://i.pinimg.com/1200x/be/86/7f/be867f2eb2e8063d93a78c2e873bb17b.jpg', 
      price: 3200, 
      description: 'Timeless white bathroom suite with traditional styling',
      rating: 4.3,
      reviews: 32
    },
    { 
      id: 4, 
      title: 'Minimalist Bathroom Set', 
      category: 'bathroom', 
      image: 'https://i.pinimg.com/1200x/8f/c8/9e/8fc89e48c1301e0694ab5f165116212f.jpg', 
      price: 2800, 
      description: 'Clean, minimalist bathroom set with space-saving design',
      rating: 4.6,
      reviews: 15
    },
    { 
      id: 5, 
      title: 'Premium Suite', 
      category: 'bathroom', 
      image: 'https://i.pinimg.com/736x/3a/ba/12/3aba124593c44bb2d4543e717da4357c.jpg', 
      price: 5500, 
      description: 'Luxury shower suite with rainfall showerhead and body jets',
      rating: 4.9,
      reviews: 27
    },
    { 
      id: 6, 
      title: 'Minimalist Bathroom Collection', 
      category: 'bathroom', 
      image: 'https://i.pinimg.com/736x/1e/0f/f3/1e0ff3f227c96c026387311bee6f708e.jpg', 
      price: 6100, 
      description: 'Vintage-inspired bathroom collection with clawfoot tub',
      rating: 4.7,
      reviews: 21
    },
    {
        id: 7,
        title: 'Contemporary Bedroom Suite',
        category: 'bedroom',
        image: 'https://i.pinimg.com/736x/95/fc/59/95fc594956dd635279c13e5cf03703f6.jpg',
        price: 4800,    
        description: 'Sleek and modern bedroom suite with minimalist design',
        rating: 4.4,
        reviews: 19
    },
    {
        id: 8,
        title: 'Kitchen Elegance Set',
        category: 'culinary-space',
        image: 'https://i.pinimg.com/1200x/46/e9/eb/46e9ebc108d48e523826b1f9fdda1ce1.jpg',
        price: 3900,
        description: 'Elegant kitchen set with high-end appliances and finishes',
        rating: 4.2,
        reviews: 14
    },
    {
        id: 9,
        title: 'Dining Hall Deluxe',
        category: 'dining-hall',
        image: 'https://i.pinimg.com/1200x/65/e9/2c/65e92cd8ed03c54abd228b98160c4ddd.jpg',
        price: 5200,
        description: 'Spacious dining hall set with luxurious table and chairs',
        rating: 4.5,
        reviews: 22
    },
    {
        id: 10,
        title: 'Cozy Lounge Set',
        category: 'lounge',
        image: 'https://i.pinimg.com/736x/c3/2a/6d/c32a6da9b5f17c674e31e8aa29a19bb1.jpg',
        price: 3100,
        description: 'Comfortable lounge set with plush seating and warm tones',
        rating: 4.3,
        reviews: 17
    },
    {
        id: 11,
        title: 'Lounge Comfort',
        category: 'lounge',
        image: 'https://i.pinimg.com/736x/09/e5/72/09e572271ec8a7cf0be57804d4efdb00.jpg',
        price: 4300,
        description: 'Spacious family bathroom suite with dual sinks and large tub',
        rating: 4.6,
        reviews: 20
    },
    {
        id: 12,
        title: 'Modern Kitchen',
        category: 'culinary-space',
        image: 'https://i.pinimg.com/1200x/51/c9/ea/51c9eaa7781a35bf4f52a7424b012382.jpg',
        price: 6000,
        description: 'State-of-the-art kitchen with smart appliances and sleek cabinetry',
        rating: 4.7,
        reviews: 25
    },
    {
      id: 13,
      title: 'Premium BathRoom',
      category: 'bathroom',
      image: 'https://i.pinimg.com/736x/74/90/b1/7490b1e175ec0ab2c0dcaef8895952e6.jpg',
      price: 7000,
      description: 'Premium BathRoom',
      rating: 5,
      reviews: 87
    },
    {
      id: 14,
      title: 'Lounge Comfort',
      category: 'lounge',
      image: 'https://i.pinimg.com/1200x/2a/84/32/2a843282403e8ead34c5dc49976c411d.jpg',
      price: 7000,
      description: 'Lounge Comfort',
      rating: 5,
      reviews: 87
    },
    {
      id: 15,
      title: 'Minimalist Lounge',
      category: 'lounge',
      image: 'https://i.pinimg.com/1200x/49/e6/24/49e6246eb732e67e580044d67d60dd71.jpg',
      price: 7000,
      description: 'Minimalist Lounge',
      rating: 5,
      reviews: 87
    },
    {id: 16,
      title: 'Minimalist Kitchen',
      category: 'clinary-space',
      image: 'https://i.pinimg.com/1200x/6c/f8/65/6cf8651c88ac8d73bf0e39cf762e4dc0.jpg',
      price: 7000,
      description: 'Minimalist Kitchen',
      rating: 5,
      reviews: 87
    },
    {
      id: 17,
      title: 'Modren Dining',
      category: 'dining-hall',
      image: 'https://i.pinimg.com/1200x/55/c6/22/55c62245aafb724d26b111a1e2dc2726.jpg',
      price: 7000,
      description: 'Minimalist Dining',
      rating: 5,
      reviews: 87
    },
    {
      id: 18,
      title: 'Minimalist Dining',
      category: 'dining-hall',
      image: 'https://i.pinimg.com/736x/8e/e3/12/8ee3121dba5d73a9dce691b7384b0be5.jpg',
      price: 7000,
      description: 'Minimalist Dining',
      rating: 5,
      reviews: 87
    },
    {
      id: 19,
      title: 'Luxary Study Room',
      category: 'Workspace',
      image: 'https://i.pinimg.com/1200x/56/57/66/565766e58d655674b42d6f23ee192c4a.jpg',
      price: 7000,
      description: 'Luxary Study Room',
      rating: 5,
      reviews: 87
    },
    {
      id: 20,
      title: 'Modern Workspace',
      category: 'Workspace',
      image: 'https://i.pinimg.com/1200x/9c/fc/81/9cfc81cec68736684803f267770cef01.jpg',
      price: 7000,
      description: 'Modern Workspace',
      rating: 5,
      reviews: 87
    },
    {
      id: 21,
      title: 'Minimalist Workspace',
      category: 'workspace',
      image: 'https://i.pinimg.com/1200x/a0/94/45/a09445df6e521545f3e0ac335d6d3402.jpg',
      price: 7000,
      description: 'Minimalist Workspace',
      rating: 5,
      reviews: 87
    },
    {
      id: 22,
      title: 'Minimalist Study Room',
      category: 'study',
      image: 'https://i.pinimg.com/736x/a0/f1/9c/a0f19c8124d5ee4f9592a7373a648431.jpg',
      price: 7000,
      description: 'Minimalist Study',
      rating: 5,
      reviews: 87
    },
    {
      id: 23,
      title: 'Minimalist Girls Study',
      category: 'study',
      image: 'https://i.pinimg.com/736x/0f/d8/6d/0fd86d83825fa47ffe4cefd1e14023d2.jpg',
      price: 5400,
      description: 'Minimalist Study',
      rating: 5,
      reviews: 87
    },
    {
      id: 24,
      title: 'Cozy Lounge Set',
      category: 'Lounge',
      image: 'https://i.pinimg.com/736x/83/92/00/839200dbfe28ca35b7e35d99c6d7167f.jpg',
      price: 9000,
      description: 'Cozy Lounge',
      rating: 5,
      reviews: 87
    }
  ];

  const categories = [...new Set(mockProducts.map(product => product.category))];

  useEffect(() => {
    if (query) {
      performSearch();
    } else {
      setLoading(false);
    }
  }, [query]);

  useEffect(() => {
    filterAndSortResults();
  }, [results, sortBy, selectedCategories, priceRange]);

  const performSearch = async () => {
    try {
      setLoading(true);
      setError(null);
      
      // Simulate API call delay
      await new Promise(resolve => setTimeout(resolve, 1500));
      
      // Filter results based on query
      const searchResults = mockProducts.filter(item => 
        item.title.toLowerCase().includes(query.toLowerCase()) ||
        item.category.toLowerCase().includes(query.toLowerCase()) ||
        item.description.toLowerCase().includes(query.toLowerCase())
      );

      setResults(searchResults);
      setFilteredResults(searchResults);
      
      // Generate search suggestions
      const suggestions = mockProducts
        .filter(item => 
          item.title.toLowerCase().includes(query.toLowerCase()) ||
          item.category.toLowerCase().includes(query.toLowerCase())
        )
        .slice(0, 3)
        .map(item => item.title);
      
      setSearchSuggestions(suggestions);
    } catch (err) {
      setError('Failed to load search results. Please try again.');
      console.error('Search error:', err);
    } finally {
      setLoading(false);
    }
  };

  const filterAndSortResults = () => {
    let filtered = [...results];
    
    // Apply category filters
    if (selectedCategories.length > 0) {
      filtered = filtered.filter(item => 
        selectedCategories.includes(item.category)
      );
    }
    
    // Apply price filter
    filtered = filtered.filter(item => 
      item.price >= priceRange[0] && item.price <= priceRange[1]
    );
    
    // Apply sorting
    switch(sortBy) {
      case 'price-low':
        filtered.sort((a, b) => a.price - b.price);
        break;
      case 'price-high':
        filtered.sort((a, b) => b.price - a.price);
        break;
      case 'rating':
        filtered.sort((a, b) => b.rating - a.rating);
        break;
      default:
        // Relevance (default) - keep original order
        break;
    }
    
    setFilteredResults(filtered);
  };

  const handleCategoryToggle = (category) => {
    setSelectedCategories(prev => 
      prev.includes(category) 
        ? prev.filter(c => c !== category) 
        : [...prev, category]
    );
  };

  const handleClearFilters = () => {
    setSelectedCategories([]);
    setPriceRange([0, 10000]);
    setSortBy('relevance');
  };

  const handleSearchSuggestionClick = (suggestion) => {
    navigate(`/search?q=${encodeURIComponent(suggestion)}`);
  };

  const handleBackToGallery = () => {
    navigate('/gallery');
  };

  // Skeleton Loader Components
  const SkeletonCard = () => (
    <div className="bg-[#E3C8AE] rounded-xl overflow-hidden shadow-lg animate-pulse">
      <div className="w-full h-64 bg-gradient-to-r from-[#F8F4F0] to-[#E3C8AE]"></div>
      <div className="p-6">
        <div className="h-6 bg-gradient-to-r from-[#F8F4F0] to-[#E3C8AE] rounded mb-3"></div>
        <div className="h-4 bg-gradient-to-r from-[#F8F4F0] to-[#E3C8AE] rounded w-1/3 mb-4"></div>
        <div className="space-y-2">
          <div className="h-4 bg-gradient-to-r from-[#F8F4F0] to-[#E3C8AE] rounded"></div>
          <div className="h-4 bg-gradient-to-r from-[#F8F4F0] to-[#E3C8AE] rounded w-5/6"></div>
        </div>
        <div className="flex items-center justify-between mt-4">
          <div className="flex items-center">
            <div className="h-4 w-20 bg-gradient-to-r from-[#F8F4F0] to-[#E3C8AE] rounded"></div>
          </div>
          <div className="h-4 w-16 bg-gradient-to-r from-[#F8F4F0] to-[#E3C8AE] rounded"></div>
        </div>
      </div>
    </div>
  );

  const SkeletonHeader = () => (
    <div className="text-center mb-8 animate-pulse">
      <div className="h-10 bg-gradient-to-r from-[#F8F4F0] to-[#E3C8AE] rounded mx-auto mb-4 w-1/3"></div>
      <div className="h-5 bg-gradient-to-r from-[#F8F4F0] to-[#E3C8AE] rounded mx-auto w-1/4"></div>
    </div>
  );

  const SkeletonFilters = () => (
    <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-8 gap-4 animate-pulse">
      <div className="h-10 bg-gradient-to-r from-[#F8F4F0] to-[#E3C8AE] rounded w-32"></div>
      <div className="flex items-center">
        <div className="h-10 bg-gradient-to-r from-[#F8F4F0] to-[#E3C8AE] rounded w-40"></div>
      </div>
    </div>
  );

  if (loading) {
    return (
      <div className="min-h-screen bg-[#F8F4F0] py-8 md:py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Back button skeleton */}
          <div className="flex items-center mb-6 animate-pulse">
            <div className="h-6 bg-gradient-to-r from-[#F8F4F0] to-[#E3C8AE] rounded w-32"></div>
          </div>

          <SkeletonHeader />
          
          {/* Search suggestions skeleton */}
          <div className="bg-white rounded-lg p-4 mb-8 shadow-sm animate-pulse">
            <div className="h-5 bg-gradient-to-r from-[#F8F4F0] to-[#E3C8AE] rounded w-1/4 mb-3"></div>
            <div className="flex flex-wrap gap-2">
              {[1, 2, 3].map(i => (
                <div key={i} className="h-8 bg-gradient-to-r from-[#F8F4F0] to-[#E3C8AE] rounded-full w-24"></div>
              ))}
            </div>
          </div>

          <SkeletonFilters />

          {/* Results skeleton grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {[1, 2, 3, 4, 5, 6].map(i => (
              <SkeletonCard key={i} />
            ))}
          </div>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="min-h-screen bg-[#F8F4F0] flex items-center justify-center">
        <div className="text-center">
          <FaTimes className="text-4xl text-red-500 mx-auto mb-4" />
          <p className="text-[#56131B] text-xl mb-4">{error}</p>
          <button 
            onClick={performSearch}
            className="bg-[#56131B] text-white px-6 py-2 rounded-md hover:bg-[#3a0d12] transition-colors"
          >
            Try Again
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#F8F4F0] py-8 md:py-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header with back button */}
        <div className="flex items-center mb-6">
          <button 
            onClick={handleBackToGallery}
            className="flex items-center bg-[#8e5833] hover:bg-[#945d39] text-[#56131B] px-8 py-4 rounded-full text-md font-medium transition-all duration-300 hover:shadow-xl hover:translate-y-[-2px]"
          >
            <FaArrowLeft className="mr-2" />
            Back to Gallery
          </button>
        </div>

        {/* Search suggestions */}
        {searchSuggestions.length > 0 && (
          <div className="bg-white border-1 border-[#880d1e] rounded-lg p-4 mb-8 shadow-sm">
            <p className="text-[#5A5A5A] mb-2">Try these related searches:</p>
            <div className="flex flex-wrap gap-2">
              {searchSuggestions.map((suggestion, index) => (
                <button
                  key={index}
                  onClick={() => handleSearchSuggestionClick(suggestion)}
                  className="bg-[#F8F4F0] text-[#56131B] px-3 py-1 rounded-full text-sm hover:bg-[#e8e0d8] transition-colors"
                >
                  {suggestion}
                </button>
              ))}
            </div>
          </div>
        )}

        {/* Filters and sorting */}
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-8 gap-4">
          <button 
            onClick={() => setShowFilters(!showFilters)}
            className="flex items-center bg-white text-[#56131B] px-4 py-2 rounded-md shadow-sm hover:shadow-md transition-shadow"
          >
            <FaFilter className="mr-2" />
            Filters
            {selectedCategories.length > 0 && (
              <span className="ml-2 bg-[#56131B] text-white text-xs rounded-full h-5 w-5 flex items-center justify-center">
                {selectedCategories.length}
              </span>
            )}
          </button>

          <div className="flex items-center">
            <label htmlFor="sort" className="mr-2 text-[#5A5A5A]">Sort by:</label>
            <select 
              id="sort"
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value)}
              className="bg-white border border-[#D1C7BC] rounded-md px-3 py-2 text-[#56131B] focus:outline-none focus:ring-2 focus:ring-[#A77F60]"
            >
              <option value="relevance">Relevance</option>
              <option value="price-low">Price: Low to High</option>
              <option value="price-high">Price: High to Low</option>
              <option value="rating">Customer Rating</option>
            </select>
          </div>
        </div>

        {/* Filters panel */}
        {showFilters && (
          <div className="bg-white rounded-lg p-6 mb-8 shadow-md">
            <div className="flex justify-between items-center mb-4">
              <h3 className="text-lg font-medium text-[#56131B]">Filters</h3>
              <button 
                onClick={handleClearFilters}
                className="text-sm text-[#A77F60] hover:text-[#8a6549] transition-colors"
              >
                Clear all
              </button>
            </div>

            {/* Category filters */}
            <div className="mb-6">
              <h4 className="text-md font-medium text-[#5A5A5A] mb-3">Categories</h4>
              <div className="flex flex-wrap gap-3">
                {categories.map(category => (
                  <button
                    key={category}
                    onClick={() => handleCategoryToggle(category)}
                    className={`px-3 py-1 rounded-full text-sm ${
                      selectedCategories.includes(category)
                        ? 'bg-[#56131B] text-white'
                        : 'bg-[#F8F4F0] text-[#56131B] hover:bg-[#e8e0d8]'
                    } transition-colors`}
                  >
                    {category}
                  </button>
                ))}
              </div>
            </div>

            {/* Price filter */}
            <div>
              <h4 className="text-md font-medium text-[#5A5A5A] mb-3">Price Range</h4>
              <div className="flex items-center justify-between mb-2">
                <span className="text-sm text-[#5A5A5A]">${priceRange[0]}</span>
                <span className="text-sm text-[#5A5A5A]">${priceRange[1]}</span>
              </div>
              <input
                type="range"
                min="0"
                max="10000"
                step="100"
                value={priceRange[1]}
                onChange={(e) => setPriceRange([priceRange[0], parseInt(e.target.value)])}
                className="w-full h-2 bg-[#D1C7BC] rounded-lg appearance-none cursor-pointer"
              />
            </div>
          </div>
        )}

        {/* Results */}
        {filteredResults.length === 0 ? (
          <div className="text-center py-12">
            <FaSearch className="text-6xl text-[#A77F60] mx-auto mb-4" />
            <p className="text-xl text-[#56131B]">No results found for "{query}"</p>
            <p className="text-[#5A5A5A] mt-2 mb-6">Try different keywords or browse our gallery</p>
            <button 
              onClick={handleClearFilters}
              className="bg-[#56131B] text-white px-6 py-2 rounded-md hover:bg-[#3a0d12] transition-colors"
            >
              Clear Filters
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {filteredResults.map((result) => (
              <div key={result.id} className="bg-white rounded-xl overflow-hidden shadow-lg hover:shadow-xl transition-shadow">
                <div className="relative">
                  <img src={result.image} alt={result.title} className="w-full h-64 object-cover" />
                  <div className="absolute top-3 right-3 bg-[#56131B] text-white text-sm px-2 py-1 rounded">
                    ${result.price}
                  </div>
                </div>
                <div className="p-6">
                  <h3 className="text-xl font-playfair font-medium text-[#56131B] mb-2">
                    {result.title}
                  </h3>
                  <p className="text-[#A77F60] uppercase text-sm mb-3">{result.category}</p>
                  <p className="text-[#5A5A5A] mb-4 line-clamp-2">{result.description}</p>
                  <div className="flex items-center justify-between">
                    <div className="flex items-center">
                      <div className="flex text-yellow-400 mr-2">
                        {'★'.repeat(Math.floor(result.rating))}
                        {'☆'.repeat(5 - Math.floor(result.rating))}
                      </div>
                      <span className="text-sm text-[#5A5A5A]">({result.reviews})</span>
                    </div>
                    <Link 
                      to={`/products/${result.id}`}
                      className="text-[#56131B] hover:text-[#3a0d12] text-sm font-medium transition-colors"
                    >
                      View Details
                    </Link>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default SearchResults;