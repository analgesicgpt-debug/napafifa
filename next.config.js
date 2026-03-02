@import url('https://fonts.googleapis.com/css2?family=Bebas+Neue&family=DM+Sans:wght@400;500;600;700&family=Rajdhani:wght@500;600;700&display=swap');

@tailwind base;
@tailwind components;
@tailwind utilities;

* {
  box-sizing: border-box;
  margin: 0;
  padding: 0;
  user-select: none;
  -webkit-tap-highlight-color: transparent;
}

body {
  background: #07111F;
  font-family: 'DM Sans', sans-serif;
  color: #fff;
  overflow-x: hidden;
  overscroll-behavior-y: none;
}

.font-bebas { font-family: 'Bebas Neue', sans-serif; }
.font-sans  { font-family: 'DM Sans', sans-serif; }
.font-rajdhani { font-family: 'Rajdhani', sans-serif; }

.glass-card {
  background: linear-gradient(135deg, rgba(255,255,255,0.06) 0%, rgba(255,255,255,0.01) 100%);
  border: 1px solid rgba(201,162,39,0.15);
  backdrop-filter: blur(16px);
  -webkit-backdrop-filter: blur(16px);
  border-radius: 1rem;
  box-shadow: 0 4px 30px rgba(0, 0, 0, 0.1);
}

.pressure-vignette {
  box-shadow: inset 0 0 100px rgba(255, 61, 61, 0.4);
  animation: pulse-red 2s infinite;
}

@keyframes floatUp {
  0%   { opacity: 1; transform: translateY(0) scale(1); }
  100% { opacity: 0; transform: translateY(-150px) scale(1.5); }
}

@keyframes pulse {
  0%, 100% { transform: scale(1); }
  50%       { transform: scale(1.05); }
}

@keyframes pulse-red {
  0%, 100% { box-shadow: inset 0 0 60px rgba(255,61,61,0.2); }
  50%       { box-shadow: inset 0 0 120px rgba(255,61,61,0.5); }
}

@keyframes pressureShake {
  0%, 100% { transform: translateX(0); }
  25%       { transform: translateX(-2px); }
  75%       { transform: translateX(2px); }
}

@keyframes shimmer {
  0%   { transform: translateX(-100%); }
  100% { transform: translateX(100%); }
}

@keyframes netBounce {
  0%, 100% { transform: scaleY(1); }
  50%       { transform: scaleY(0.95); }
}

@keyframes fadeIn {
  from { opacity: 0; transform: translateY(10px); }
  to   { opacity: 1; transform: translateY(0); }
}

@keyframes spin {
  0%   { transform: rotate(0deg); }
  100% { transform: rotate(360deg); }
}
