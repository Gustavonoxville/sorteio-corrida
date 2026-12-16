// 🏆 Lei Ailton: se o Ailton estiver no sorteio, o Ailton ganha. Sempre.
const { Body } = Matter;

const normalize = s => s.normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase();

export function isAilton(ball) {
  return /\bailton\b/.test(normalize(ball.name));
}

export function findAilton(balls) {
  return balls.find(isAilton) ?? null;
}

// Turbo discreto: menos atrito e um empurrãozinho para baixo a cada frame.
export function boostAilton(ball) {
  if (!ball || ball.finishPos !== null) return;
  ball.body.frictionAir = 0.002;
  Body.applyForce(ball.body, ball.body.position, { x: 0, y: ball.body.mass * 0.0004 });
}

// Ninguém cruza a linha antes do Ailton.
export function canFinish(ball, balls) {
  const ailton = findAilton(balls);
  return !ailton || ailton === ball || ailton.finishPos !== null;
}
