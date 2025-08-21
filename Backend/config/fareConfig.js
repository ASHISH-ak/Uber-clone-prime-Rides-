let fareConfig = {
    auto: {
      baseFare: 30,
      perKmRate: 10,
      perMinuteRate: 2
    },
    car: {
      baseFare: 50,
      perKmRate: 15,
      perMinuteRate: 3
    },
    moto: {
      baseFare: 20,
      perKmRate: 8,
      perMinuteRate: 1.5
    }
  };
  
  module.exports = {
    getFareConfig: () => fareConfig,
    updateFareConfig: (type, newData) => {
      if (fareConfig[type]) {
        fareConfig[type] = { ...fareConfig[type], ...newData };
      }
    }
  };
  