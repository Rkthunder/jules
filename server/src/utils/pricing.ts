export const calculateRidePrice = (distanceKm: number, vehicleType: 'bike' | 'auto' | 'car' | 'taxi') => {
  const rates = {
    bike: 5,
    auto: 8,
    car: 12,
    taxi: 15,
  };
  return distanceKm * rates[vehicleType];
};

export const calculateCommission = (totalAmount: number, rate: number = 10) => {
  return (totalAmount * rate) / 100;
};
