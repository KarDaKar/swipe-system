export const sections = {
  all: { type: 'singular' },
  online: { type: 'singular' },
  nearby: { type: 'singular' },
  // best: { type: 'singular' },
};

export const actions = {
  all: ['back', 'skip', 'superLike', 'like', 'contact'],
  online: ['next', 'contact', 'superLike', 'date'],
  nearby: ['next', 'contact', 'superLike', 'date'],
};
