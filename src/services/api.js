export function fetchFeaturedContent() {
  return new Promise((resolve) => {
    setTimeout(() => {
      resolve({
        title: 'Mocked payload',
        items: [
          { id: '1', name: 'Hero banner' },
          { id: '2', name: 'Featured card' },
        ],
      });
    }, 400);
  });
}
