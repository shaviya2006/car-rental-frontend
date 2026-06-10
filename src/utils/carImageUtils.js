// Map car models to their corresponding image files
// Images are stored in public/assets/ folder

const carImageMap = {
  // BMW
  'bmw-3': '/assets/bmw 3.jpg',
  'bmw-3-series': '/assets/bmw 3.jpg',
  
  // Toyota
  'camry': '/assets/camry.jpg',
  'toyota-camry': '/assets/camry.jpg',
  
  // Honda
  'crv': '/assets/crv.jpg',
  'honda-crv': '/assets/crv.jpg',
  'cr-v': '/assets/crv.jpg',
  
  // Ford
  'f-150': '/assets/ford f-150.jpg',
  'ford-f-150': '/assets/ford f-150.jpg',
  'f150': '/assets/ford f-150.jpg',
  
  // Tesla
  'tesla3': '/assets/tesla3.jpg',
  'tesla-3': '/assets/tesla3.jpg',
  'model-3': '/assets/tesla3.jpg',
};

/**
 * Get the image path for a car based on its brand and model
 * @param {Object} car - Car object with brand and model properties
 * @returns {string|null} - Image path or null if not found
 */
export const getCarImagePath = (car) => {
  if (!car) return null;

  // If the car already has a valid imageUrl, use it
  if (car.imageUrl && car.imageUrl.startsWith('/')) {
    return car.imageUrl;
  }

  // Try exact match with brand + model
  const key1 = `${car.brand?.toLowerCase()}-${car.model?.toLowerCase()}`;
  if (carImageMap[key1]) {
    return carImageMap[key1];
  }

  // Try just model name
  const key2 = car.model?.toLowerCase().replace(/\s+/g, '-');
  if (carImageMap[key2]) {
    return carImageMap[key2];
  }

  // Try just model name without hyphens
  const key3 = car.model?.toLowerCase().replace(/\s+/g, '');
  if (carImageMap[key3]) {
    return carImageMap[key3];
  }

  // Return null if no match found
  return null;
};
