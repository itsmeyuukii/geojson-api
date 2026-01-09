export const getProjectsGeoJson = (req, res) => {
  res.json({
    type: 'FeatureCollection',
    features: [
      {
        type: 'Feature',
        geometry: {
          type: 'Point',
          coordinates: [121.034, 14.5995],
        },
        properties: {
          id: 1,
          name: 'Road Improvement Project',
          status: 'Ongoing',
          year: 2025,
        },
      },
      {
        type: 'Feature',
        geometry: {
          type: 'Point',
          coordinates: [120.984, 14.676],
        },
        properties: {
          id: 2,
          name: 'Bridge Construction',
          status: 'Planned',
          year: 2026,
        },
      },
    ],
  });
};
