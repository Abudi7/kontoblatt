import React, { useState, useEffect } from 'react';
import {
  Box,
  Typography,
  Card,
  CardMedia,
  IconButton,
  Chip,
  Fade,
  useTheme,
  useMediaQuery,
} from '@mui/material';
import {
  NavigateBefore as NavigateBeforeIcon,
  NavigateNext as NavigateNextIcon,
  PlayArrow as PlayIcon,
  Pause as PauseIcon,
} from '@mui/icons-material';
import { motion, AnimatePresence } from 'framer-motion';

interface Slide {
  id: number;
  image: string;
  title: string;
  subtitle: string;
  description: string;
  category: string;
}

const HeroSlider: React.FC = () => {
  const [currentSlide, setCurrentSlide] = useState(0);
  const [isPlaying, setIsPlaying] = useState(true);
  const theme = useTheme();
  const isMobile = useMediaQuery(theme.breakpoints.down('md'));

  // Beautiful dog and cat images from Unsplash
  const slides: Slide[] = [
    {
      id: 1,
      image: 'https://images.unsplash.com/photo-1552053831-71594a27632d?w=1200&h=600&fit=crop&crop=center',
      title: 'Loyal Companions',
      subtitle: 'Dogs & Cats',
      description: 'Discover the joy of caring for our furry friends',
      category: 'Pets'
    },
    {
      id: 2,
      image: 'https://images.unsplash.com/photo-1574158622682-e40e69881006?w=1200&h=600&fit=crop&crop=center',
      title: 'Playful Moments',
      subtitle: 'Happy Pets',
      description: 'Capture the beautiful moments of pet life',
      category: 'Lifestyle'
    },
    {
      id: 3,
      image: 'https://images.unsplash.com/photo-1583337130417-3346a1be7dee?w=1200&h=600&fit=crop&crop=center',
      title: 'Gentle Care',
      subtitle: 'Pet Wellness',
      description: 'Ensuring the health and happiness of every pet',
      category: 'Health'
    },
    {
      id: 4,
      image: 'https://images.unsplash.com/photo-1596854407944-bf87f6fdd49e?w=1200&h=600&fit=crop&crop=center',
      title: 'Family Bonds',
      subtitle: 'Pet Love',
      description: 'Building lasting relationships with our animal friends',
      category: 'Family'
    },
    {
      id: 5,
      image: 'https://images.unsplash.com/photo-1601758228041-f3b2795255f1?w=1200&h=600&fit=crop&crop=center',
      title: 'Adventure Together',
      subtitle: 'Outdoor Fun',
      description: 'Exploring the world with our four-legged companions',
      category: 'Adventure'
    }
  ];

  // Auto-play functionality
  useEffect(() => {
    if (!isPlaying) return;

    const interval = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % slides.length);
    }, 5000); // Change slide every 5 seconds

    return () => clearInterval(interval);
  }, [isPlaying, slides.length]);

  const handlePrevious = () => {
    setCurrentSlide((prev) => (prev - 1 + slides.length) % slides.length);
  };

  const handleNext = () => {
    setCurrentSlide((prev) => (prev + 1) % slides.length);
  };

  const handlePlayPause = () => {
    setIsPlaying(!isPlaying);
  };

  const goToSlide = (index: number) => {
    setCurrentSlide(index);
  };

  return (
    <Box sx={{ 
      position: 'relative',
      width: '100%',
      height: isMobile ? '400px' : '500px',
      borderRadius: 4,
      overflow: 'hidden',
      boxShadow: '0 20px 40px rgba(0, 0, 0, 0.1)',
      mb: 4
    }}>
      {/* Main Slide Container */}
      <Box sx={{ position: 'relative', width: '100%', height: '100%' }}>
        <AnimatePresence mode="wait">
          <motion.div
            key={currentSlide}
            initial={{ opacity: 0, x: 300 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -300 }}
            transition={{ duration: 0.6, ease: 'easeInOut' }}
            style={{ position: 'absolute', width: '100%', height: '100%' }}
          >
            <Card sx={{ 
              height: '100%',
              position: 'relative',
              overflow: 'hidden',
              borderRadius: 4
            }}>
              <CardMedia
                component="img"
                image={slides[currentSlide].image}
                alt={slides[currentSlide].title}
                sx={{
                  width: '100%',
                  height: '100%',
                  objectFit: 'cover',
                  filter: 'brightness(0.7)',
                }}
              />
              
              {/* Gradient Overlay */}
              <Box sx={{
                position: 'absolute',
                top: 0,
                left: 0,
                right: 0,
                bottom: 0,
                background: 'linear-gradient(135deg, rgba(0,0,0,0.4) 0%, rgba(0,0,0,0.2) 50%, rgba(0,0,0,0.6) 100%)',
                zIndex: 1
              }} />

              {/* Content */}
              <Box sx={{
                position: 'absolute',
                bottom: 0,
                left: 0,
                right: 0,
                p: 4,
                zIndex: 2,
                color: 'white'
              }}>
                <motion.div
                  initial={{ opacity: 0, y: 30 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.3, duration: 0.6 }}
                >
                  <Chip 
                    label={slides[currentSlide].category}
                    sx={{ 
                      mb: 2,
                      background: 'rgba(255, 255, 255, 0.2)',
                      color: 'white',
                      fontWeight: 600,
                      backdropFilter: 'blur(10px)'
                    }}
                  />
                  <Typography 
                    variant={isMobile ? 'h4' : 'h3'} 
                    sx={{ 
                      fontWeight: 800, 
                      mb: 1,
                      textShadow: '0 2px 4px rgba(0,0,0,0.3)'
                    }}
                  >
                    {slides[currentSlide].title}
                  </Typography>
                  <Typography 
                    variant={isMobile ? 'h5' : 'h4'} 
                    sx={{ 
                      fontWeight: 600, 
                      mb: 2,
                      opacity: 0.9,
                      textShadow: '0 2px 4px rgba(0,0,0,0.3)'
                    }}
                  >
                    {slides[currentSlide].subtitle}
                  </Typography>
                  <Typography 
                    variant="body1" 
                    sx={{ 
                      maxWidth: '600px',
                      opacity: 0.95,
                      textShadow: '0 1px 2px rgba(0,0,0,0.3)',
                      lineHeight: 1.6
                    }}
                  >
                    {slides[currentSlide].description}
                  </Typography>
                </motion.div>
              </Box>
            </Card>
          </motion.div>
        </AnimatePresence>
      </Box>

      {/* Navigation Controls */}
      <IconButton
        onClick={handlePrevious}
        sx={{
          position: 'absolute',
          left: 16,
          top: '50%',
          transform: 'translateY(-50%)',
          background: 'rgba(255, 255, 255, 0.2)',
          color: 'white',
          backdropFilter: 'blur(10px)',
          zIndex: 3,
          '&:hover': {
            background: 'rgba(255, 255, 255, 0.3)',
          }
        }}
      >
        <NavigateBeforeIcon />
      </IconButton>

      <IconButton
        onClick={handleNext}
        sx={{
          position: 'absolute',
          right: 16,
          top: '50%',
          transform: 'translateY(-50%)',
          background: 'rgba(255, 255, 255, 0.2)',
          color: 'white',
          backdropFilter: 'blur(10px)',
          zIndex: 3,
          '&:hover': {
            background: 'rgba(255, 255, 255, 0.3)',
          }
        }}
      >
        <NavigateNextIcon />
      </IconButton>

      {/* Play/Pause Button */}
      <IconButton
        onClick={handlePlayPause}
        sx={{
          position: 'absolute',
          top: 16,
          right: 16,
          background: 'rgba(255, 255, 255, 0.2)',
          color: 'white',
          backdropFilter: 'blur(10px)',
          zIndex: 3,
          '&:hover': {
            background: 'rgba(255, 255, 255, 0.3)',
          }
        }}
      >
        {isPlaying ? <PauseIcon /> : <PlayIcon />}
      </IconButton>

      {/* Slide Indicators */}
      <Box sx={{
        position: 'absolute',
        bottom: 16,
        left: '50%',
        transform: 'translateX(-50%)',
        display: 'flex',
        gap: 1,
        zIndex: 3
      }}>
        {slides.map((_, index) => (
          <Box
            key={index}
            onClick={() => goToSlide(index)}
            sx={{
              width: 12,
              height: 12,
              borderRadius: '50%',
              background: currentSlide === index 
                ? 'rgba(255, 255, 255, 0.9)' 
                : 'rgba(255, 255, 255, 0.3)',
              cursor: 'pointer',
              transition: 'all 0.3s ease',
              '&:hover': {
                background: 'rgba(255, 255, 255, 0.7)',
                transform: 'scale(1.1)'
              }
            }}
          />
        ))}
      </Box>

      {/* Slide Counter */}
      <Box sx={{
        position: 'absolute',
        top: 16,
        left: 16,
        background: 'rgba(0, 0, 0, 0.5)',
        color: 'white',
        px: 2,
        py: 1,
        borderRadius: 2,
        backdropFilter: 'blur(10px)',
        zIndex: 3
      }}>
        <Typography variant="body2" sx={{ fontWeight: 600 }}>
          {currentSlide + 1} / {slides.length}
        </Typography>
      </Box>
    </Box>
  );
};

export default HeroSlider;
