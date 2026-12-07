<script>
    const content = {
      title: "مراسم التدشين Capmpus+",
      goals_campus: "مجتمعات مترابطة. قدرات متنامية. فرص متجددة",
      campus_name: "Campus+",
      campus_desc: "الحرم الجامعي الرقمي التفاعلي",
      btn_go: "Start",
      opening_finsh: "تم إطلاق المجتمع رسمياً",
      patron: "برعاية سعادة وكيل الجامعة للشؤون التعليمية و الأكاديمية",
      psau: " عمادة الخدمات التعليمية | جامعة الأمير سطام بن عبدالعزيز",
      dean: "عمادة الخدمات التعليمية"
  };

  document.querySelectorAll("[data-text]").forEach(element => {
      element.textContent = content[element.dataset.text] ?? "";
  });


  const $ = id => document.getElementById(id), c = $('c'), x = c.getContext('2d'); 

  let W, H, D, started = 0, mode = 0, ac, raf, lastBeat = -1; 
  const reduced = matchMedia('(prefers-reduced-motion: reduce)').matches; 
  function resize() { D = Math.min(devicePixelRatio, 1.75); W = innerWidth; H = innerHeight; c.width = W * D; c.height = H * D } resize(); addEventListener('resize', resize); const rand = i => { let a = Math.sin(i * 127.1 + 311.7) * 43758.5453; return a - Math.floor(a) }; const stars = Array.from({ length: 850 }, (_, i) => [rand(i * 4), rand(i * 4 + 1), rand(i * 4 + 2), rand(i * 4 + 3)]); const gold = '#6ac7bd', green = '#bbe3e7'; function line(a, b, col, w = 1) { x.strokeStyle = col; x.lineWidth = w; x.beginPath(); x.moveTo(...a); x.lineTo(...b); x.stroke() } function path(points, col, w = 1, close = false, fill) { x.beginPath(); points.forEach((p, i) => i ? x.lineTo(...p) : x.moveTo(...p)); if (close) x.closePath(); if (fill) { x.fillStyle = fill; x.fill() } x.strokeStyle = col; x.lineWidth = w; x.stroke() } let cameraX = 0; function project(a, b, z) { let f = H * .85 / Math.max(.8, z + 1); return [W * .5 + (a - cameraX) * f, H * .48 + b * f] } function glow(a, b, r, color) { let g = x.createRadialGradient(a, b, 0, a, b, r); g.addColorStop(0, color); g.addColorStop(1, 'transparent'); x.fillStyle = g; x.fillRect(a - r, b - r, r * 2, r * 2) } function ring(cx, cy, r, ratio, color, w = 1) { x.beginPath(); x.ellipse(cx, cy, r, r * ratio, 0, 0, Math.PI * 2); x.strokeStyle = color; x.lineWidth = w; x.stroke() }
  // A single world-space route: the camera, road, city and monuments share the same perspective.
  const stations = [{ a: -3.35, z: 12, type: 3 }, { a: 3.35, z: 20, type: 4 }, { a: -3.35, z: 28, type: 5 }, { a: 0, z: 38, type: 2 }]; const campusStation = stations[3];
  const smooth = u => u * u * (3 - 2 * u), clamp = (v, a, b) => Math.max(a, Math.min(b, v));
  function roadX(z) { let knots = [[0, 0], [4, 1.1], [9, -1.2], [12, -1.7], [14, -.35], [16, 1.7], [18.5, 1.45], [20, 1.8], [22, .15], [24, -1.5], [26, -1.3], [28, -1.85], [30, .6], [32, .85], [34, 0], [38, 0], [46, 0], [100, 0]]; if (z <= 0) return 0; for (let i = 1; i < knots.length; i++) { let [b, y] = knots[i], [a, x0] = knots[i - 1]; if (z <= b) return x0 + (y - x0) * smooth((z - a) / (b - a)); } return 0; }
  // Arrival holds allow each community title to be read without a countdown number.
  const timeline = [
    { start: 0, end: 1, from: -1, to: 3.1, num: 5 },
    { start: 1, end: 2, from: 3.1, to: 7.1, num: 4 },
    { start: 2, end: 5, from: 7.1, to: 7.55, station: 0 },
    { start: 5, end: 6, from: 7.55, to: 15.1, num: 3 },
    { start: 6, end: 9, from: 15.1, to: 15.55, station: 1 },
    { start: 9, end: 10, from: 15.55, to: 23.1, num: 2 },
    { start: 10, end: 13, from: 23.1, to: 23.55, station: 2 },
    { start: 13, end: 14, from: 23.55, to: 33.1, num: 1 },
    { start: 14, end: 17, from: 33.1, to: 33.55 }
  ];
  const LAUNCH_TIME = 17;
  const communityTitles = [['مجتمع الطلبة', ['تجربتك الجامعية… أبعد من مقررك الدراسي']],
  ['مجتمع أعضاء هيئة التدريس', ['خبرة تُشارك. ممارسة تُجرَّب. أثر يمتد']],
  ['مجتمع تمكين المؤسسي', ['أدوار واضحة. خبرات متكاملة. أثر مؤسسي مستدام']]];
  // const communityLogoSources = ["data:image/svg+xml;utf8,%3C%3Fxml%20version%3D%221.0%22%20encoding%3D%22UTF-8%22%3F%3E%0A%3Csvg%20id%3D%22Layer_2%22%20data-name%3D%22Layer%202%22%20xmlns%3D%22http%3A//www.w3.org/2000/svg%22%20viewBox%3D%220%200%20786.89%20215.49%22%3E%0A%20%20%3Cdefs%3E%0A%20%20%20%20%3Cstyle%3E%0A%20%20%20%20%20%20.cls-1%20%7B%0A%20%20%20%20%20%20%20%20fill%3A%20%23FFFFFF%3B%0A%20%20%20%20%20%20%7D%0A%0A%20%20%20%20%20%20.cls-2%20%7B%0A%20%20%20%20%20%20%20%20fill%3A%20%23FFFFFF%3B%0A%20%20%20%20%20%20%7D%0A%20%20%20%20%3C/style%3E%0A%20%20%3C/defs%3E%0A%20%20%3Cg%20id%3D%22Layer_1-2%22%20data-name%3D%22Layer%201%22%3E%0A%20%20%20%20%3Cg%3E%0A%20%20%20%20%20%20%3Cpath%20class%3D%22cls-1%22%20d%3D%22M45.1%2C215.09q-6.01%2C0-14.03-.7t-15.94-1.81-13.93-1.9l1.61-13.23q5.81.6%2C13.53%2C1.4%2C7.72.8%2C15.23%2C1.41%2C7.52.6%2C12.73.6%2C9.83%2C0%2C16.24-2.91%2C6.42-2.91%2C9.63-8.92%2C3.2-6.02%2C3.2-15.44%2C0-7.61-2.91-12.13-2.91-4.5-9.61-7.21-6.73-2.71-17.95-4.91-10.82-2.21-18.85-5.02-8.01-2.8-13.42-7.11-5.42-4.31-8.03-10.93Q0%2C119.67%2C0%2C109.84q0-13.43%2C5.51-21.65%2C5.52-8.21%2C15.64-12.03%2C10.12-3.8%2C23.55-3.8%2C6.02%2C0%2C13.73.7%2C7.73.7%2C15.24%2C1.6%2C7.52.9%2C12.93%2C1.91l-1.4%2C13.43q-5.82-.8-13.43-1.51-7.63-.7-14.64-1.3-7.01-.6-11.22-.6-9.62%2C0-16.24%2C2.4-6.62%2C2.41-10.03%2C7.32-3.4%2C4.91-3.4%2C12.53%2C0%2C8.83%2C3.31%2C13.43%2C3.3%2C4.62%2C10.72%2C7.22%2C7.42%2C2.61%2C19.45%2C5.41%2C10.42%2C2.41%2C17.94%2C5.21%2C7.52%2C2.81%2C12.43%2C6.92%2C4.91%2C4.11%2C7.22%2C10.23%2C2.3%2C6.11%2C2.3%2C15.13%2C0%2C15.24-5.41%2C24.66-5.41%2C9.42-15.44%2C13.73Q58.74%2C215.09%2C45.1%2C215.09%22/%3E%0A%20%20%20%20%20%20%3Cpath%20class%3D%22cls-1%22%20d%3D%22M144.74%2C215.49q-10.43%2C0-16.54-3.21t-8.72-11.12-2.6-22.35v-52.33h-14.24v-13.43h14.24v-30.67h15.43v30.67h31.47v13.43h-31.47v47.71q0%2C10.63.9%2C16.54.9%2C5.92%2C3.91%2C8.32%2C3.01%2C2.41%2C9.42%2C2.41%2C2%2C0%2C5.21-.2%2C3.21-.2%2C6.52-.5%2C3.31-.3%2C5.91-.51l1.01%2C13.04q-2.81.4-6.62.9-3.81.49-7.52.9Q147.34%2C215.49%2C144.74%2C215.49%22/%3E%0A%20%20%20%20%20%20%3Cpath%20class%3D%22cls-1%22%20d%3D%22M212.7%2C215.29q-12.84%2C0-19.65-5.21t-9.32-16.24-2.51-28.47v-52.32h15.44v52.32q0%2C13.23%2C1.3%2C21.05%2C1.31%2C7.82%2C5.72%2C11.33%2C4.4%2C3.51%2C13.23%2C3.51%2C8.81%2C0%2C16.03-2.41%2C7.23-2.41%2C11.63-4.81v-80.99h15.44v100.24h-15.44v-7.02q-6.41%2C3.61-13.93%2C6.31Q223.13%2C215.29%2C212.7%2C215.29%22/%3E%0A%20%20%20%20%20%20%3Cpath%20class%3D%22cls-1%22%20d%3D%22M320.55%2C215.29q-6.01%2C0-11.43-1.3t-9.92-4.51-7.92-8.92-5.21-14.74-1.8-21.85q0-17.84%2C4.21-29.57%2C4.2-11.73%2C13.43-17.54%2C9.22-5.81%2C24.46-5.82%2C3.8%2C0%2C8.41.41%2C4.62.4%2C8.92%2C1%2C4.32.6%2C6.92%2C1.2v-44.1h15.64v143.74h-15.44v-6.62q-3.21%2C1.8-8.32%2C3.81-5.11%2C2-10.83%2C3.41Q325.96%2C215.29%2C320.55%2C215.29M322.56%2C201.26q5.2%2C0%2C10.52-1.21%2C5.31-1.2%2C9.93-2.9%2C4.6-1.7%2C7.61-3.11v-67.16q-2.4-.4-6.61-.9-4.22-.5-8.72-.9-4.51-.4-8.12-.4-10.23%2C0-16.04%2C4.41-5.82%2C4.41-8.32%2C13.13-2.51%2C8.72-2.51%2C21.75%2C0%2C12.03%2C1.81%2C19.35%2C1.8%2C7.32%2C4.91%2C11.22%2C3.11%2C3.91%2C7.11%2C5.31Q318.14%2C201.26%2C322.56%2C201.26%22/%3E%0A%20%20%20%20%20%20%3Cpath%20class%3D%22cls-1%22%20d%3D%22M430.61%2C215.29q-15.04%2C0-23.76-5.81t-12.53-17.24-3.81-28.47q0-19.04%2C5.22-30.57%2C5.21-11.53%2C14.63-16.84%2C9.42-5.31%2C22.25-5.32%2C20.04%2C0%2C30.27%2C11.13%2C10.22%2C11.13%2C10.23%2C35.79l-.8%2C11.82h-65.96q.2%2C15.64%2C5.82%2C23.66%2C5.61%2C8.02%2C20.24%2C8.02%2C5.61%2C0%2C12.33-.3%2C6.71-.3%2C13.33-.7%2C6.61-.4%2C11.23-.81l.4%2C12.23q-4.82.81-11.73%2C1.61-6.92.8-14.13%2C1.3Q436.62%2C215.29%2C430.61%2C215.29M406.35%2C157.15h51.12q0-18.44-5.92-25.76-5.91-7.31-18.94-7.32-8.42%2C0-14.23%2C3.31-5.82%2C3.31-8.92%2C10.53Q406.35%2C145.12%2C406.35%2C157.15%22/%3E%0A%20%20%20%20%20%20%3Cpath%20class%3D%22cls-1%22%20d%3D%22M496.36%2C213.29v-100.24h15.44v7.02q3.4-2%2C8.52-4.01t10.93-3.51%2C11.22-1.5q10.42%2C0%2C17.04%2C2.7%2C6.61%2C2.71%2C10.32%2C8.62%2C3.71%2C5.92%2C5.21%2C15.24%2C1.51%2C9.32%2C1.51%2C22.55v53.13h-15.64v-52.53q0-13.03-1.5-20.85-1.51-7.81-6.02-11.32-4.5-3.51-13.73-3.51-5.01%2C0-10.32%2C1.1-5.32%2C1.1-9.92%2C2.81-4.62%2C1.7-7.62%2C3.31v80.99H496.36Z%22/%3E%0A%20%20%20%20%20%20%3Cpath%20class%3D%22cls-1%22%20d%3D%22M636.49%2C215.49q-10.43%2C0-16.54-3.21t-8.72-11.12-2.61-22.35v-52.33h-14.23v-13.43h14.23v-30.67h15.44v30.67h31.47v13.43h-31.47v47.71q0%2C10.63.9%2C16.54.9%2C5.92%2C3.91%2C8.32%2C3.01%2C2.41%2C9.43%2C2.41%2C2%2C0%2C5.21-.2c2.13-.13%2C4.31-.3%2C6.51-.5q3.31-.3%2C5.91-.51l1%2C13.04q-2.8.4-6.61.9-3.8.49-7.52.9Q639.09%2C215.49%2C636.49%2C215.49%22/%3E%0A%20%20%20%20%20%20%3Cpath%20class%3D%22cls-2%22%20d%3D%22M729.44%2C0h-14.13c-5.48%2C0-9.93%2C4.45-9.93%2C9.93v29.22c0%2C5.49-4.45%2C9.94-9.94%2C9.94h-28.57c-5.49%2C0-9.94%2C4.45-9.94%2C9.93v16.92c0%2C5.48%2C4.45%2C9.93%2C9.94%2C9.93h28.57c5.49%2C0%2C9.94%2C4.45%2C9.94%2C9.94v27.58c0%2C5.48%2C4.45%2C9.93%2C9.93%2C9.93h14.13c5.49%2C0%2C9.94-4.45%2C9.94-9.93v-27.58c0-5.49%2C4.44-9.94%2C9.93-9.94h27.64c5.49%2C0%2C9.94-4.45%2C9.94-9.93v-16.92c0-5.48-4.45-9.93-9.94-9.93h-27.64c-5.49%2C0-9.93-4.45-9.93-9.94V9.93C739.38%2C4.45%2C734.93%2C0%2C729.44%2C0%22/%3E%0A%20%20%20%20%3C/g%3E%0A%20%20%3C/g%3E%0A%3C/svg%3E", "data:image/svg+xml;utf8,%3C%3Fxml%20version%3D%221.0%22%20encoding%3D%22UTF-8%22%3F%3E%0A%3Csvg%20id%3D%22Layer_2%22%20data-name%3D%22Layer%202%22%20xmlns%3D%22http%3A//www.w3.org/2000/svg%22%20viewBox%3D%220%200%20607.6%20217.6%22%3E%0A%20%20%3Cdefs%3E%0A%20%20%20%20%3Cstyle%3E%0A%20%20%20%20%20%20.cls-1%20%7B%0A%20%20%20%20%20%20%20%20fill%3A%20%23FFFFFF%3B%0A%20%20%20%20%20%20%7D%0A%0A%20%20%20%20%20%20.cls-2%20%7B%0A%20%20%20%20%20%20%20%20fill%3A%20%23FFFFFF%3B%0A%20%20%20%20%20%20%7D%0A%20%20%20%20%3C/style%3E%0A%20%20%3C/defs%3E%0A%20%20%3Cg%20id%3D%22Layer_1-2%22%20data-name%3D%22Layer%201%22%3E%0A%20%20%20%20%3Cg%3E%0A%20%20%20%20%20%20%3Cpolygon%20class%3D%22cls-2%22%20points%3D%220%20179.73%200%2061.31%2071.12%2061.31%2071.12%2073.48%2013.71%2073.48%2013.71%20119.06%2062.21%20119.06%2062.21%20131.23%2013.71%20131.23%2013.71%20179.73%200%20179.73%22/%3E%0A%20%20%20%20%20%20%3Cpath%20class%3D%22cls-2%22%20d%3D%22M105.05%2C181.44q-11.83%2C0-18-6.68t-6.17-19.54q0-8.39%2C2.92-13.71%2C2.91-5.31%2C8.82-8.14%2C5.92-2.82%2C14.65-3.51l26.4-2.57v-7.37q0-8.74-3.86-12.34-3.86-3.59-11.4-3.59-4.28%2C0-10.19.34-5.92.34-11.74.85-5.83.52-10.28%2C1.03l-.69-10.11q4.12-.85%2C9.94-1.71%2C5.83-.86%2C12.17-1.46%2C6.34-.6%2C11.65-.6%2C9.77%2C0%2C15.94%2C3%2C6.17%2C3%2C8.99%2C9.08%2C2.83%2C6.09%2C2.83%2C15.51v43.36q.34%2C3.77%2C3%2C5.48%2C2.65%2C1.72%2C6.77%2C2.23l-.52%2C10.45q-2.4%2C0-4.62-.17-2.23-.17-4.2-.6-1.97-.43-3.86-.94-2.23-.86-4.2-2.06-1.97-1.2-3.85-2.91-3.26%2C1.37-8.31%2C2.91-5.06%2C1.54-10.8%2C2.66Q110.7%2C181.44%2C105.05%2C181.44M107.27%2C170.3q4.63%2C0%2C9.6-.85%2C4.97-.86%2C9.43-2.06%2C4.45-1.2%2C7.37-2.23v-27.93l-24.85%2C2.4q-7.71.68-11.06%2C4.45-3.34%2C3.78-3.34%2C10.8%2C0%2C7.2%2C3.26%2C11.31Q100.93%2C170.3%2C107.27%2C170.3%22/%3E%0A%20%20%20%20%20%20%3Cpath%20class%3D%22cls-2%22%20d%3D%22M204.1%2C181.44q-13.55%2C0-21.25-4.54t-10.89-14.65-3.17-26.73q0-15.59%2C3.52-25.11%2C3.51-9.51%2C11.39-13.79%2C7.88-4.29%2C20.57-4.29%2C2.91%2C0%2C7.11.43%2C4.19.43%2C8.65%2C1.03%2C4.46.6%2C7.71%2C1.11l-.51%2C10.97q-2.92-.34-6.68-.69-3.77-.34-7.37-.6-3.6-.25-6-.25-9.77%2C0-15.17%2C3.08-5.39%2C3.09-7.54%2C9.86-2.14%2C6.77-2.14%2C18.25%2C0%2C12.51%2C1.89%2C19.96%2C1.88%2C7.46%2C7.19%2C10.71%2C5.31%2C3.26%2C15.77%2C3.25%2C2.4%2C0%2C6.08-.25%2C3.68-.26%2C7.54-.6%2C3.86-.34%2C6.77-.51l.34%2C10.96q-3.43.52-7.88%2C1.03-4.45.52-8.74.94Q207.01%2C181.44%2C204.1%2C181.44%22/%3E%0A%20%20%20%20%20%20%3Cpath%20class%3D%22cls-2%22%20d%3D%22M273.15%2C181.44q-10.96%2C0-16.79-4.45t-7.97-13.88-2.14-24.34v-44.72h13.2v44.72q0%2C11.31%2C1.11%2C18%2C1.11%2C6.68%2C4.88%2C9.68%2C3.77%2C3%2C11.31%2C2.99%2C7.54%2C0%2C13.71-2.05%2C6.17-2.06%2C9.94-4.11v-69.23h13.2v85.68h-13.2v-6q-5.49%2C3.09-11.91%2C5.4Q282.06%2C181.44%2C273.15%2C181.44%22/%3E%0A%20%20%20%20%20%20%3Crect%20class%3D%22cls-2%22%20x%3D%22339.3%22%20y%3D%2256.86%22%20width%3D%2213.19%22%20height%3D%22122.87%22/%3E%0A%20%20%20%20%20%20%3Cpath%20class%3D%22cls-2%22%20d%3D%22M406.3%2C181.61q-8.91%2C0-14.13-2.74t-7.46-9.51-2.23-19.11v-44.72h-12.16v-11.48h12.16v-26.22h13.2v26.22h26.9v11.48h-26.9v40.78q0%2C9.09.77%2C14.14.77%2C5.06%2C3.34%2C7.11%2C2.57%2C2.06%2C8.06%2C2.06%2C1.71%2C0%2C4.45-.18%2C2.74-.16%2C5.57-.42%2C2.83-.26%2C5.06-.43l.85%2C11.14q-2.4.34-5.65.77-3.26.43-6.43.77Q408.53%2C181.61%2C406.3%2C181.61%22/%3E%0A%20%20%20%20%20%20%3Cpolygon%20class%3D%22cls-2%22%20points%3D%22456.17%20217.6%20467.31%20179.73%20454.46%20179.73%20430.3%2094.05%20443.66%2094.05%20464.57%20168.25%20470.39%20168.25%20491.47%2094.05%20504.84%2094.05%20469.54%20217.6%20456.17%20217.6%22/%3E%0A%20%20%20%20%20%20%3Cpath%20class%3D%22cls-1%22%20d%3D%22M558.6%2C0h-12.05c-4.68%2C0-8.48%2C3.79-8.48%2C8.47v24.93c0%2C4.68-3.79%2C8.47-8.47%2C8.47h-24.37c-4.68%2C0-8.48%2C3.79-8.48%2C8.48v14.42c0%2C4.68%2C3.8%2C8.48%2C8.48%2C8.48h24.37c4.68%2C0%2C8.47%2C3.79%2C8.47%2C8.47v23.52c0%2C4.68%2C3.8%2C8.48%2C8.48%2C8.48h12.05c4.68%2C0%2C8.47-3.8%2C8.47-8.48v-23.52c0-4.68%2C3.8-8.47%2C8.48-8.47h23.58c4.68%2C0%2C8.47-3.8%2C8.47-8.48v-14.42c0-4.69-3.79-8.48-8.47-8.48h-23.58c-4.68%2C0-8.48-3.79-8.48-8.47V8.47C567.07%2C3.79%2C563.28%2C0%2C558.6%2C0%22/%3E%0A%20%20%20%20%3C/g%3E%0A%20%20%3C/g%3E%0A%3C/svg%3E", "data:image/svg+xml;utf8,%3C%3Fxml%20version%3D%221.0%22%20encoding%3D%22UTF-8%22%3F%3E%0A%3Csvg%20id%3D%22Layer_2%22%20data-name%3D%22Layer%202%22%20xmlns%3D%22http%3A//www.w3.org/2000/svg%22%20viewBox%3D%220%200%20476.37%20217.97%22%3E%0A%20%20%3Cdefs%3E%0A%20%20%20%20%3Cstyle%3E%0A%20%20%20%20%20%20.cls-1%20%7B%0A%20%20%20%20%20%20%20%20fill%3A%20%23FFFFFF%3B%0A%20%20%20%20%20%20%7D%0A%0A%20%20%20%20%20%20.cls-2%20%7B%0A%20%20%20%20%20%20%20%20fill%3A%20%23FFFFFF%3B%0A%20%20%20%20%20%20%7D%0A%20%20%20%20%3C/style%3E%0A%20%20%3C/defs%3E%0A%20%20%3Cg%20id%3D%22Layer_1-2%22%20data-name%3D%22Layer%201%22%3E%0A%20%20%20%20%3Cg%3E%0A%20%20%20%20%20%20%3Cpath%20class%3D%22cls-1%22%20d%3D%22M425.89%2C0h-12.42c-4.82%2C0-8.73%2C3.91-8.73%2C8.73v25.67c0%2C4.83-3.91%2C8.73-8.73%2C8.73h-25.1c-4.83%2C0-8.73%2C3.91-8.73%2C8.73v14.87c0%2C4.82%2C3.9%2C8.73%2C8.73%2C8.73h25.1c4.82%2C0%2C8.73%2C3.91%2C8.73%2C8.73v24.23c0%2C4.82%2C3.91%2C8.73%2C8.73%2C8.73h12.42c4.82%2C0%2C8.73-3.91%2C8.73-8.73v-24.23c0-4.82%2C3.91-8.73%2C8.73-8.73h24.29c4.82%2C0%2C8.73-3.91%2C8.73-8.73v-14.87c0-4.82-3.91-8.73-8.73-8.73h-24.29c-4.82%2C0-8.73-3.9-8.73-8.73V8.73C434.62%2C3.91%2C430.71%2C0%2C425.89%2C0%22/%3E%0A%20%20%20%20%20%20%3Cg%3E%0A%20%20%20%20%20%20%20%20%3Cpath%20class%3D%22cls-2%22%20d%3D%22M39.91%2C217.62q-5.32%2C0-12.41-.62t-14.11-1.6-12.32-1.68l1.41-11.71q5.15.53%2C11.98%2C1.24%2C6.82.71%2C13.48%2C1.24%2C6.65.53%2C11.26.53%2C8.69%2C0%2C14.37-2.57%2C5.68-2.57%2C8.51-7.89%2C2.84-5.32%2C2.84-13.66%2C0-6.74-2.57-10.73-2.57-3.99-8.51-6.39-5.95-2.39-15.88-4.34-9.58-1.95-16.67-4.44-7.1-2.48-11.89-6.3-4.79-3.81-7.09-9.66Q0%2C133.18%2C0%2C124.49q0-11.88%2C4.88-19.16%2C4.87-7.27%2C13.83-10.64%2C8.96-3.37%2C20.85-3.37%2C5.32%2C0%2C12.15.62%2C6.82.62%2C13.48%2C1.42%2C6.65.8%2C11.44%2C1.69l-1.24%2C11.88q-5.15-.71-11.89-1.33-6.74-.62-12.94-1.15-6.22-.53-9.94-.53-8.51%2C0-14.37%2C2.12-5.85%2C2.13-8.87%2C6.48-3.01%2C4.35-3.01%2C11.09%2C0%2C7.8%2C2.92%2C11.88%2C2.93%2C4.08%2C9.49%2C6.38%2C6.57%2C2.31%2C17.21%2C4.79%2C9.22%2C2.13%2C15.88%2C4.62%2C6.65%2C2.48%2C11%2C6.12%2C4.34%2C3.63%2C6.38%2C9.04%2C2.04%2C5.41%2C2.04%2C13.39%2C0%2C13.49-4.79%2C21.82-4.79%2C8.34-13.66%2C12.15Q51.97%2C217.62%2C39.91%2C217.62Z%22/%3E%0A%20%20%20%20%20%20%20%20%3Cpath%20class%3D%22cls-2%22%20d%3D%22M128.07%2C217.97q-9.22%2C0-14.63-2.84t-7.72-9.84-2.3-19.78v-46.3h-12.6v-11.88h12.6v-27.14h13.65v27.14h27.85v11.88h-27.85v42.22q0%2C9.41.8%2C14.64.8%2C5.23%2C3.46%2C7.36%2C2.66%2C2.12%2C8.34%2C2.13%2C1.77%2C0%2C4.61-.18%2C2.83-.18%2C5.77-.45%2C2.92-.26%2C5.23-.44l.88%2C11.53q-2.48.36-5.85.8-3.37.44-6.65.8Q130.37%2C217.97%2C128.07%2C217.97Z%22/%3E%0A%20%20%20%20%20%20%20%20%3Cpath%20class%3D%22cls-2%22%20d%3D%22M188.2%2C217.8q-11.35%2C0-17.38-4.62t-8.25-14.37-2.22-25.18v-46.3h13.66v46.3q0%2C11.7%2C1.16%2C18.62%2C1.15%2C6.92%2C5.05%2C10.02%2C3.9%2C3.11%2C11.71%2C3.11%2C7.8%2C0%2C14.19-2.13%2C6.39-2.13%2C10.29-4.26v-71.66h13.66v88.69h-13.66v-6.21q-5.68%2C3.2-12.33%2C5.59Q197.43%2C217.8%2C188.2%2C217.8Z%22/%3E%0A%20%20%20%20%20%20%20%20%3Cpath%20class%3D%22cls-2%22%20d%3D%22M259.34%2C216.02v-76.81h-11.18v-11.88h11.18v-7.81q0-12.77%2C2.3-19.86t7.63-9.85%2C14.01-2.75q2.13%2C0%2C5.86.18%2C3.72.18%2C7.27.44%2C3.55.27%2C4.97.62l-.18%2C11.53q-3.19-.17-7.72-.26-4.52-.09-7.36-.09-4.97%2C0-7.8%2C1.69-2.84%2C1.68-3.99%2C6.11-1.16%2C4.44-1.16%2C12.42v7.63h25.55v11.88h-25.55v76.81H259.34Z%22/%3E%0A%20%20%20%20%20%20%20%20%3Cpath%20class%3D%22cls-2%22%20d%3D%22M318.23%2C216.02v-76.81h-11.18v-11.88h11.18v-7.81q0-12.77%2C2.3-19.86t7.63-9.85%2C14.01-2.75q2.13%2C0%2C5.86.18%2C3.72.18%2C7.27.44%2C3.55.27%2C4.97.62l-.18%2C11.53q-3.19-.17-7.72-.26-4.52-.09-7.36-.09-4.97%2C0-7.8%2C1.69-2.84%2C1.68-3.99%2C6.11-1.16%2C4.44-1.16%2C12.42v7.63h25.55v11.88h-25.55v76.81H318.23Z%22/%3E%0A%20%20%20%20%20%20%3C/g%3E%0A%20%20%20%20%3C/g%3E%0A%20%20%3C/g%3E%0A%3C/svg%3E"];
  
  const communityLogoSources = [
    "source/images/Studentswhite_v1.3.svg",

    // Studentswhite_v1.3
    "source/images/Faculty_v1.3.svg",
    "source/images/Staff_v1.3.svg"
  ];

  const sounds = {
    countdown: new Audio("source/sounds/05.wav"),
    station: new Audio("source/sounds/01.wav"),
    
    launch: new Audio("source/sounds/06.wav")
};

Object.values(sounds).forEach(audio => {
    audio.preload = "auto";
    audio.load();
});

function playSound(name, volume = 0.7) {
    const audio = sounds[name];

    audio.currentTime = 0;
    audio.volume = volume;

    audio.play().catch(console.error);
}
  
  const brandPreload = communityLogoSources.map(src => { const img = new Image(); img.src = src; return img; });
  function phaseAt(e) { return timeline.find(p => e < p.end) || timeline[timeline.length - 1]; }
  function cameraTravel(e) { const p = phaseAt(e), u = clamp((e - p.start) / (p.end - p.start), 0, 1); return p.from + (p.to - p.from) * smooth(u); }
  // function showCommunity(p, e, travel) {
  //       $('caption').classList.add('hidden');
  //   $('caption').style.opacity = 0;
  //   // const cap = $('caption'); if (p.station === undefined) { cap.classList.add('hidden'); cap.style.opacity = 0; return; }
  //   // const [title, words] = communityTitles[p.station]; if ($('chapter').textContent !== title) { $('chapter').textContent = title; $('communityLogo').src = communityLogoSources[p.station]; $('communityLogo').alt = title; $('sub').replaceChildren(...words.map(w => { const el = document.createElement('span'); el.textContent = w; return el; })); }
  //   // const u = clamp((e - p.start) / (p.end - p.start), 0, 1), fade = smooth(Math.min(1, u / .13, (1 - u) / .12)); const m = stations[p.station]; const monument = project(m.a, -.45, m.z - travel); cap.style.left = monument[0] < W * .5 ? '69%' : '31%'; cap.style.opacity = fade; cap.classList.remove('hidden');
  // }

  function showCommunity(p, e, travel) {
      $('caption').classList.add('hidden');
      $('caption').style.opacity = 0;
  }
  function drawRoadNumber(p, e, travel, t) {
    const u = clamp((e - p.start) / (p.end - p.start), 0, 1); const fade = smooth(Math.min(1, u / .10, (1 - u) / .14)); if (fade <= 0) return;
    // Number advances along the actual ground road in world coordinates.
    const z = 3.5 - 0.5 * smooth(u), a = roadX(travel + z), floor = project(a, .96, z), size = clamp(H * .54 / (z + 1), H * .095, H * .16); let nx = floor[0], ny = floor[1] - size * .48;
    x.save(); x.globalAlpha = fade; glow(...floor, size * 1.05, '#6ac7bd70'); ring(...floor, size * .58, .27, '#bbe3e7b0', 1.6); glow(nx, ny, size * 1.12, '#bbe3e748'); bolt(nx, ny, size * .73, t); x.font = `bold ${size}px Cairo, "Neo Sans Arabic", Arial`; x.textAlign = 'center'; x.textBaseline = 'middle'; x.shadowColor = '#6ac7bd'; x.shadowBlur = 22; x.strokeStyle = '#bbe3e7'; x.lineWidth = 1.5; x.strokeText(p.num, nx, ny); x.fillStyle = '#f1f9f7'; x.fillText(p.num, nx, ny); x.restore();
  }
  function stageGlow(z, a, t, offset = 0) {

      let P = project(a, 1 + offset, z);

      glow(
          ...P,
          Math.max(8, H * .22 / (z + 1) * 5),
          '#6ac7bd25'
      );

      for (let k = 0; k < 3; k++) {

          let pts = [];

          for (let j = 0; j <= 48; j++) {

              let q = j / 48 * Math.PI * 2;
              let rr = 1.15 + k * .27;

              pts.push(project(
                  a + Math.cos(q) * rr,
                  .98 + offset,
                  z + Math.sin(q) * rr
              ));
          }

          path(
              pts,
              k === 0 ? '#bbe3e7a0' : '#6ac7bd55',
              k === 0 ? 1.5 : .8
          );
      }
  }

  // function stageGlow(z, a, t) {
  //    let P = project(a, 1, z); glow(...P, Math.max(8, H * .22 / (z + 1) * 5), '#6ac7bd25'); for (let k = 0; k < 3; k++) { let pts = []; for (let j = 0; j <= 48; j++) { let q = j / 48 * Math.PI * 2, rr = 1.15 + k * .27; pts.push(project(a + Math.cos(q) * rr, .98, z + Math.sin(q) * rr)); } path(pts, k === 0 ? '#bbe3e7a0' : '#6ac7bd55', k === 0 ? 1.5 : .8); } 
  //   }
  // Solid, extruded architectural sculpture rather than a flat overlay icon.
  const stationLightPalettes = [["#6ac6bc", "#3c7a75"], ["#6ac6bc", "#3c7a75"], ["#6ac6bc", "#8a8c8e"]];
  function stationLightAge(type, elapsed) {
    if (mode !== 1 || elapsed >= LAUNCH_TIME) return -1;
    const p = timeline.find(q => q.station === type - 3);
    return p && elapsed >= p.start && elapsed < p.end + .42 ? elapsed - p.start : -1;
  }
  function stationBaseEnergy(a, z, type, age) {
    if (age < 0) return;
    const colors = stationLightPalettes[type - 3];
    const strength = smooth(clamp(age / .30, 0, 1)) * (1 - smooth(clamp((age - 3) / .42, 0, 1)));
    if (strength <= 0) return;
    const motion = reduced ? 0 : age;
    const P = (r, q, h = .015) => project(a + Math.cos(q) * r, STATION_GROUND  - h, z + Math.sin(q) * r);
    const rgba = (hex, alpha) => { const n = parseInt(hex.slice(1), 16); return `rgba(${n >> 16},${(n >> 8) & 255},${n & 255},${clamp(alpha, 0, 1)})`; };
    const pixel = H * .85 / (z + 1), width = clamp(pixel * .025, 1.4, 5.5);
    const alpha = x.globalAlpha;
    x.save(); x.globalAlpha = alpha * strength; x.lineCap = 'round'; x.lineJoin = 'round';
    // Low, elliptical halo on the floor, not a halo over the body of the statue.
    let center = project(a, STATION_GROUND - .015, z), rx = pixel * 2.5, ry = pixel * .55;
    x.save(); x.translate(...center); x.scale(1, ry / rx);
    let halo = x.createRadialGradient(0, 0, rx * .23, 0, 0, rx);
    halo.addColorStop(0, rgba(colors[0], .20)); halo.addColorStop(.58, rgba(colors[0], .12)); halo.addColorStop(1, rgba(colors[0], 0));
    x.fillStyle = halo; x.fillRect(-rx, -rx, 2 * rx, 2 * rx); x.restore();
    // Two concentric light strips immediately outside the circular pedestal.
    for (let k = 0; k < 2; k++) {
      let r = 1.46 + k * .13;
      for (let j = 0; j < 4; j++) {
        const start = j * Math.PI / 2 + motion * 1.1 * (k === 0 ? 1 : -1), pts = [];
        for (let n = 0; n <= 24; n++)pts.push(P(r, start + n / 24 * (Math.PI / 2 - .04), .025 + k * .012));
        const color = colors[(j + k) % 2];
        x.shadowColor = color; x.shadowBlur = width * 4;
        path(pts, rgba(color, .87), width * 2.4);
        x.shadowBlur = 0; path(pts, rgba(color, 1), width * .95);
      }
    }
    // Road-like streams radiate from UNDER the pedestal, along the ground.
    const rayCount = 12;
    for (let i = 0; i < rayCount; i++) {
      const q = i / rayCount * Math.PI * 2, color = colors[i % 2], r0 = 1.46, r1 = 2.45 + (i % 3) * .20;
      const points = Array.from({ length: 15 }, (_, j) => P(r0 + (r1 - r0) * j / 14, q + .045 * Math.sin(j / 14 * Math.PI), .018));
      const A = points[0], B = points[points.length - 1];
      const grad = x.createLinearGradient(...A, ...B); grad.addColorStop(0, rgba(color, .9)); grad.addColorStop(.65, rgba(color, .45)); grad.addColorStop(1, rgba(color, 0));
      x.shadowColor = color; x.shadowBlur = width * 2; path(points, grad, width * .75); x.shadowBlur = 0;
      if (!reduced) { let u = (motion * .9 + i * .083) % 1, rr = r0 + (r1 - r0) * u; let pp = P(rr, q + .045 * Math.sin(u * Math.PI), .025); glow(...pp, width * 2.9, rgba(color, .85 * Math.sin(Math.PI * u))); }
    }
    // Expanding rings ripple out from the base once the countdown arrives.
    for (let k = 0; k < 3; k++) {
      const u = (motion * .7 + k / 3) % 1, r = 1.5 + u * 1.3;
      const pts = Array.from({ length: 65 }, (_, i) => P(r, i / 64 * Math.PI * 2, .018));
      path(pts, rgba(colors[k % 2], .55 * (1 - u)), width * .55);
    }
    x.restore();
  }


  const STATION_GROUND = 1.50;
  const SCULPTURE_LIFT = 0.08;
  const GROUND_OFFSET = STATION_GROUND - 1;

  function communityMonument(a, z, type, t, age, fillAge) {
    a -= 0.9;
  if (type === 4) {
      a += 1.9;
  }

    const scale = 1.06;

    // const groundLevel = 1.38;
    // const sculptureLift = 0.08;
    // Slim the sculptures only; keep the circular plinth and its original energy rings unchanged.
    const P = (u, h, d = 0) => project(a + u * scale * (sculpture ? (part === 'head' ? .85 : .73) : 1), STATION_GROUND  - h * scale - (sculpture ? SCULPTURE_LIFT : 0), z + d * scale * (sculpture ? .86 : 1));
    // Dormant monuments share the same material palette as the surrounding city.
    // A horizontal charging front travels upward in local world-space (not screen-space).
    const palette = stationLightPalettes[type - 3];
    const maxHeight = type === 3 ? 2.16 : type === 4 ? 1.99 : 2.24;
    const progress = fillAge < 0 ? 0 : (reduced ? 1 : smooth(clamp(fillAge / 1.5, 0, 1)));
    const level = .25 + (maxHeight - .25) * progress;
    let sculpture = false, part = "body";
    const mix = (a, b, u) => { const A = parseInt(a.slice(1, 7), 16), B = parseInt(b.slice(1, 7), 16); return '#' + [16, 8, 0].map(k => Math.round(((A >> k) & 255) * (1 - u) + ((B >> k) & 255) * u).toString(16).padStart(2, '0')).join(''); };
    const materials = { '#142d2b': ['#132725', .12, .61], '#193b38': ['#132725', .25, .76], '#234744': ['#0d1b1a', .46, .94], '#295550': ['#1c3836', .72, .94], '#3c7974': ['#1c3836', .88, 1], '#6ac7bd': ['#1c3836', 1, 1] };
    function intersection(p, q) { const u = (level - p[1]) / (q[1] - p[1]); return p.map((v, i) => v + (q[i] - v) * u); }
    function clipBelow(pts) { const out = []; for (let i = 0; i < pts.length; i++) { const p = pts[i], q = pts[(i + 1) % pts.length], inside = p[1] <= level, next = q[1] <= level; if (inside) out.push(p); if (inside !== next) out.push(intersection(p, q)); } return out; }
    function edge(p, q, col = '#bbe3e7aa', w = 1) {
      if (!sculpture) { line(P(...p), P(...q), col, w); return; }
      line(P(...p), P(...q), '#3c79747a', Math.min(w, .85));
      if (progress <= 0 || p[1] > level && q[1] > level) return;
      const a = p[1] > level ? intersection(p, q) : p, b = q[1] > level ? intersection(p, q) : q;
      line(P(...a), P(...b), mix(part === 'body' || part === 'toolDark' ? palette[1] : palette[0], '#f1f9f7', .32) + 'd9', w);
    }
    function poly(pts, col = '#6ac7bd90', fill = '#193b38', w = 1) {
      if (!sculpture) { path(pts.map(q => P(...q)), col, w, true, fill); return; }
      const material = materials[fill] || materials['#234744'];
      const dark = material[0];
      // Assign colors by physical component, not by the old generic teal material.
      // The two original logo colors are kept as the primary face colors.
      const primary = part === 'body' ? palette[1] : part === 'toolDark' ? palette[1] : palette[0];
      const shade = fill === '#142d2b' ? .43 : fill === '#193b38' ? .70 : fill === '#295550' ? .86 : 1;
      const lit = mix(dark, primary, shade * (part === 'tool' ? .88 : 1));
      path(pts.map(q => P(...q)), '#3c79747a', Math.min(w, .85), true, dark);
      if (progress <= 0) return;
      const active = clipBelow(pts); if (active.length < 3) return;
      // Fill only the charged portion of each solid face, retaining its original depth shading.
      path(active.map(q => P(...q)), mix(primary, '#f1f9f7', .23) + 'a8', Math.min(w, 1.2), true, lit);
      if (progress < 1) {
        const crossings = []; for (let i = 0; i < pts.length; i++) { const p = pts[i], q = pts[(i + 1) % pts.length]; if ((p[1] <= level) !== (q[1] <= level)) crossings.push(intersection(p, q)); }
        for (let i = 0; i + 1 < crossings.length; i += 2) { x.save(); x.shadowColor = palette[0]; x.shadowBlur = 7; line(P(...crossings[i]), P(...crossings[i + 1]), mix(palette[0], '#f1f9f7', .6), 1.6); x.restore(); }
      }
    }

    function prism(u, h, d, w, hh, dd, fill = '#234744') { let A = [u, h, d], B = [u + w, h, d], C = [u + w, h + hh, d], E = [u, h + hh, d], F = [u + w, h, d + dd], G = [u + w, h + hh, d + dd], I = [u, h + hh, d + dd]; poly([E, C, G, I], '#6ac7bd90', '#3c7974'); poly([B, F, G, C], '#6ac7bd80', '#142d2b'); poly([A, B, C, E], '#bbe3e790', fill); }
    function disk(h, r, fill) { let pts = []; for (let i = 0; i <= 48; i++) { let q = i / 48 * Math.PI * 2; pts.push([r * Math.cos(q), h, r * Math.sin(q)]); } poly(pts, '#6ac7bd90', fill, 1); }
    function sphere(u, h, d, r) { let N = 20, M = 10; const pt = (j, k) => { let v = -Math.PI / 2 + j / M * Math.PI, q = k / N * Math.PI * 2; return [u + r * Math.cos(v) * Math.cos(q), h + r * Math.sin(v), d + r * Math.cos(v) * Math.sin(q)] }; for (let j = 0; j < M; j++)for (let k = 0; k < N; k++) { if (Math.sin((k + .5) / N * Math.PI * 2) > 0) continue; poly([pt(j, k), pt(j, k + 1), pt(j + 1, k + 1), pt(j + 1, k)], '#6ac7bd44', k % 3 === 0 ? '#295550' : '#234744', .55); } for (let j = 1; j < M; j += 2)for (let k = 0; k < N; k++)edge(pt(j, k), pt(j, k + 1), '#6ac7bd70', .7); }
    function shape(points, depth = .20, fill = '#234744') { let front = points.map(([u, h]) => [u, h, -depth]), back = points.map(([u, h]) => [u, h, depth]); poly(back, '#6ac7bd66', '#142d2b'); for (let i = 0; i < front.length; i++) { let k = (i + 1) % front.length; poly([front[i], front[k], back[k], back[i]], '#6ac7bd80', '#193b38', .7); } poly(front, '#bbe3e7', fill, 1.25); }
    // tiered circular pedestal, floor rings and structural columns.
    x.save(); x.globalAlpha *= .42; stageGlow(z, a, t, GROUND_OFFSET); x.restore(); stationBaseEnergy(a, z, type, age); disk(.10, 1.34, '#132725'); disk(.18, 1.22, '#193b38'); disk(.25, 1.05, '#234744');
    for (let j = 0; j < 12; j++) { let q = j * Math.PI / 6; edge([Math.cos(q) * 1.22, .18, Math.sin(q) * 1.22], [Math.cos(q) * 1.34, .10, Math.sin(q) * 1.34], '#6ac7bd70'); }
    sculpture = true;
    if (type === 3) { // student: graduation cap and open book
      shape([[-.58, .30], [-.58, .95], [-.43, 1.36], [-.22, 1.51], [.22, 1.51], [.43, 1.36], [.58, .95], [.58, .30]], .26);
      part = "head"; sphere(0, 1.78, 0, .28);
      part = "toolDark";
      poly([[-.66, 2.13, 0], [0, 2.13, -.47], [.66, 2.13, 0], [0, 2.13, .47]], '#f1f9f7', '#3c7974', 1.6);
      prism(-.26, 1.99, -.22, .52, .14, .44); edge([.62, 2.13, 0], [.62, 1.67, 0], '#bbe3e7', 1.5);
      part = "tool"; poly([[-.62, .95, -.43], [0, .78, -.64], [0, 1.29, -.64], [-.62, 1.45, -.43]], '#f1f9f7', '#234744', 1.6); part = "toolDark"; poly([[0, .78, -.64], [.62, .95, -.43], [.62, 1.45, -.43], [0, 1.29, -.64]], '#f1f9f7', '#3c7974', 1.6);
      part = "tool"; for (let i = 0; i < 3; i++) { edge([-.48, 1.08 + i * .09, -.48], [-.10, .97 + i * .09, -.60]); edge([.48, 1.08 + i * .09, -.48], [.10, .97 + i * .09, -.60]); }
    } else if (type === 4) { // faculty: lecturer, presentation board and podium
      part = "toolDark"; prism(-.91, .34, .40, 1.82, 1.56, .16, '#193b38'); part = "tool"; prism(-.80, .52, .23, 1.60, 1.25, .10, '#234744');
      for (let j = 0; j < 3; j++) { edge([-.60, .75 + j * .25, .21], [.58, .75 + j * .25, .21], '#6ac7bd80'); } edge([-.57, .80, .20], [-.12, 1.20, .20], '#bbe3e7', 1.4); edge([-.12, 1.20, .20], [.48, 1.49, .20], '#bbe3e7', 1.4);
      part = "body"; shape([[-.38, .39], [-.38, 1.13], [-.23, 1.42], [.23, 1.42], [.38, 1.13], [.38, .39]], .22); part = "head"; sphere(0, 1.72, -.08, .25);
      part = "body"; shape([[.24, 1.37], [.35, 1.21], [.85, 1.63], [.78, 1.74]], .16, '#3c7974');
      part = "tool"; prism(-.43, .29, -.74, .86, .88, .35, '#234744'); part = "toolDark"; prism(-.54, 1.12, -.84, 1.08, .12, .55, '#3c7974');
    } else { // employee: standing professional with briefcase and lapels
      shape([[-.47, .32], [-.48, 1.12], [-.35, 1.57], [-.19, 1.69], [.19, 1.69], [.35, 1.57], [.48, 1.12], [.47, .32]], .27); part = "head"; sphere(0, 1.95, 0, .27);
      part = "toolDark"; poly([[-.28, 1.61, -.30], [0, 1.22, -.31], [.28, 1.61, -.30], [0, 1.47, -.33]], '#bbe3e7', '#3c7974'); part = "tool"; poly([[0, 1.48, -.34], [.08, 1.33, -.34], [0, .95, -.34], [-.08, 1.33, -.34]], '#bbe3e7', '#6ac7bd');
      part = "tool"; prism(.36, .48, -.38, .74, .59, .25, '#234744'); part = "toolDark"; prism(.55, 1.07, -.34, .34, .16, .12, '#3c7974'); edge([.38, .81, -.39], [1.08, .81, -.39], '#bbe3e7', 1.5); part = "tool"; prism(.68, .75, -.43, .10, .13, .05, '#6ac7bd');
    }
  }

    const infoStations = stations.slice(0, 3).map((m, i) => ({ a: -Math.sign(m.a) * 2.8, z: m.z + .45, type: 6, index: i }));
  const infoLogos = communityLogoSources.map(src => { const im = new Image(); im.src = src; return im; });
  function infoAge(index, elapsed) {
    const p = timeline.find(q => q.station === index);
    return mode === 1 && elapsed >= p.start && elapsed < p.end + .45 ? elapsed - p.start : -1;
  }
  function infoPower(age) { return age < 0 ? 0 : (reduced ? 1 : smooth(clamp((age - .42) / .55, 0, 1))) * (1 - smooth(clamp((age - 3) / .45, 0, 1))); }
  function infoCable(m, travel, elapsed, t) {
    const z = m.z - travel; if (z < 2.4 || z > 85) return;
    const age = infoAge(m.index, elapsed), p = infoPower(age), colors = stationLightPalettes[m.index];


    const startZ = z - 2.3;

    // الاتصال الدقيق بمنتصف الطريق
    const startX = roadX(travel + startZ);

    // الاتصال بقاعدة اللوحة
    const endX = m.a;
    const endZ = z;

    const segments = 8;
    const amplitude = .20;

    const pts = [];

    for (let i = 0; i <= segments; i++) {

        const u = i / segments;

        const px = startX + (endX - startX) * u;
        const pz = startZ + (endZ - startZ) * u;

        // تعريج السلك على كامل المسار
        const zigzag = (i === 0 || i === segments)
            ? 0
            : (i % 2 === 0 ? amplitude : -amplitude);

        pts.push([
            px,
            .97,
            pz + zigzag
        ]);
    }

    const pp = pts.map(q => project(...q));






    x.save(); x.lineJoin = 'round'; x.lineCap = 'round';
    path(pp, '#3c79746e', 1.1);
    if (age >= 0) {
      const f = reduced ? 1 : clamp(age / .42, 0, 1);
      const n = pp.length - 1, seg = Math.min(n - 1, Math.floor(f * n)), u = f * n - seg;
      const end = [pp[seg][0] + (pp[seg + 1][0] - pp[seg][0]) * u, pp[seg][1] + (pp[seg + 1][1] - pp[seg][1]) * u];
      const route = [...pp.slice(0, seg + 1), end];
      x.globalAlpha = 1 - smooth(clamp((age - 3) / .45, 0, 1));
      x.shadowColor = colors[0]; x.shadowBlur = 13; path(route, colors[0], 3.0); x.shadowBlur = 0; path(route, '#f1f9f7', 1.0);
      if (f < 1) glow(...end, 20, '#bbe3e7a0');
      if (p > 0 && !reduced) { for (let j = 0; j < 3; j++) { let q = ((age * 2.2 + j * .33) % 1) * n, k = Math.min(n - 1, Math.floor(q)), v = q - k; glow(pp[k][0] + (pp[k + 1][0] - pp[k][0]) * v, pp[k][1] + (pp[k + 1][1] - pp[k][1]) * v, 9, '#bbe3e7a0'); } }
    }
    x.restore();
  }
  function informationStation(a, z, index, t, elapsed) {
    const age = infoAge(index, elapsed), power = infoPower(age), colors = stationLightPalettes[index], accent = colors[0];
    const P = (u, h, d = 0) => project(a + u, STATION_GROUND - h, z + d);
    const base = [[-1.78, .10, -.58], [1.78, .10, -.58], [1.78, .10, .58], [-1.78, .10, .58]];
    const front = [[-1.78, 0, -.58], [1.78, 0, -.58], [1.78, .10, -.58], [-1.78, .10, -.58]];
    const box = (q, c, w = 1, fill) => path(q.map(v => P(...v)), c, w, true, fill);
    const trace = (q, c, w = 1) => path(q.map(v => P(...v)), c, w);
    const left = -1.65, right = 1.65, lo = .36, hi = 2.54, d = -.18, back = .22;
    const corners = [[left, lo, d], [right, lo, d], [right, hi, d], [left, hi, d]];
    const rear = corners.map(([u, h]) => [u, h, back]);
    const unit = H * .85 / Math.max(.8, z + d + 1), lw = clamp(unit * .012, .65, 2);
    // Base and wireframe skeleton exist even when unpowered.
    box(front, '#3c797480', lw, '#102523'); box(base, '#3c797490', lw, '#132d2b');
    box(rear, '#3c797470', lw); box(corners, '#3c7974b0', lw);
    for (let k = 0; k < 4; k++)trace([corners[k], rear[k]], '#3c797480', lw);
    for (const u of [left + .13, right - .13]) {
      trace([[u, .10, -.42], [u, lo, d], [u, hi, d]], '#3c7974b0', lw);
    }
    for (let j = 1; j < 6; j++) { let h = lo + (hi - lo) * j / 6; trace([[left, h, d], [right, h, d]], '#3c79742c', .55); }
    for (let j = 1; j < 7; j++) { let u = left + (right - left) * j / 7; trace([[u, lo, d], [u, hi, d]], '#3c79742c', .55); }
    if (age < 0) return;
    // Electricity rises up the support cables, then branches around the frame.
    const charge = reduced ? 1 : clamp((age - .42) / .55, 0, 1), rise = clamp(charge * 1.6, 0, 1);
    const fade = 1 - smooth(clamp((age - 3) / .45, 0, 1));
    if (age >= .42 || reduced) {
      x.save(); x.globalAlpha *= fade; x.lineJoin = 'round'; x.lineCap = 'round';
      x.shadowColor = accent; x.shadowBlur = 12;
      for (const u of [left + .13, right - .13]) trace([[u, .10, -.42], [u, lo, d], [u, lo + (hi - lo) * rise, d]], accent, lw * 2.3);
      const span = clamp((charge - .48) / .52, 0, 1) * (right - left) / 2;
      trace([[left, hi, d], [left + span, hi, d]], accent, lw * 2.1); trace([[right, hi, d], [right - span, hi, d]], accent, lw * 2.1);
      x.shadowBlur = 0; x.restore();
    }
    if (power <= 0) return;
    x.save(); x.globalAlpha *= power;
    // Transparent dark glass is energized INSIDE the wireframe, not a floating card.
    box(corners, accent, lw * 1.6, '#102b29f2');
    const A = P(left, hi, d), B = P(right, lo, d), cx = (A[0] + B[0]) / 2, cy = (A[1] + B[1]) / 2, w = B[0] - A[0], h = B[1] - A[1];
    const g = x.createLinearGradient(A[0], A[1], B[0], B[1]); g.addColorStop(0, '#3c79744d'); g.addColorStop(1, '#6ac7bd08');
    x.fillStyle = g; x.fillRect(A[0], A[1], w, h);
    x.shadowColor = accent; x.shadowBlur = 11; box(corners, accent, lw * 1.6); x.shadowBlur = 0;
    // Light traces and connection terminals integrated into the perimeter.
    for (const side of [-1, 1]) { let u = side * (right - .10); trace([[u, lo + .12, d - .01], [u, lo + .45, d - .01], [u - side * .13, lo + .58, d - .01]], '#bbe3e7aa', lw); trace([[u, hi - .12, d - .01], [u, hi - .43, d - .01], [u - side * .13, hi - .56, d - .01]], '#bbe3e7aa', lw); }
    const reveal = reduced ? 1 : smooth(clamp((age - .78) / .45, 0, 1)); x.globalAlpha *= reveal;
    // const im = infoLogos[index]; if (im.complete && im.naturalWidth) { let maxw = w * .66, maxh = h * .24, ratio = im.naturalWidth / im.naturalHeight, iw = Math.min(maxw, maxh * ratio), ih = iw / ratio; x.drawImage(im, cx - iw / 2, A[1] + h * .10, iw, ih); }
    // const [title, words] = communityTitles[index];
    // const face = 'Cairo, "Neo Sans Arabic", Arial, sans-serif';
    // function textFit(text, y, size, maxw, color) { x.font = `700 ${size}px ${face}`; let measured = x.measureText(text).width; if (measured > maxw) x.font = `700 ${size * maxw / measured}px ${face}`; x.textAlign = 'center'; x.textBaseline = 'middle'; x.direction = 'rtl'; x.fillStyle = color; x.fillText(text, cx, y); }
    // textFit(title, A[1] + h * .53, h * .15, w * .84, '#f1f9f7');
    // line([cx - w * .31, A[1] + h * .66], [cx + w * .31, A[1] + h * .66], '#6ac7bd85', Math.max(.6, lw * .7));
    // textFit(words.join('  ◆  '), A[1] + h * .80, h * .11, w * .82, '#bbe3e7');
    // x.restore();

    // =========================
// 1. SVG Logo
// =========================

const im = brandPreload[index];

// if (im && im.complete && im.naturalWidth > 0) {

//     const maxw = w* 1 ;
//     const maxh = h * .60;

//     const ratio = im.naturalWidth / im.naturalHeight;

//     const iw = Math.min(maxw, maxh * ratio);
//     const ih = iw / ratio;

//     x.save();

//     // x.shadowColor = '#6AC7BD';
//     // x.shadowBlur = 2;

//     x.drawImage(
//         im,
//         cx - iw / 2,
//         A[1] + h * .30 - ih / 2,
//         iw-,
//         ih
//     );

//     x.restore();
// }


if (im && im.complete && im.naturalWidth > 0) {

    const maxw = w * 1.1;
    const maxh = h * 0.60;

    const ratio = im.naturalWidth / im.naturalHeight;

    const iw = Math.min(maxw, maxh * ratio);
    const ih = iw / ratio;

    // Horizontal center
    const logoX = A[0] + (w - iw) / 2;

    // Vertical center in the upper section
    const logoY = A[1] + h * 0.30 - ih / 2;

    x.save();

    x.drawImage(
        im,
        logoX,
        logoY,
        iw,
        ih
    );

    x.restore();
}


// const im = brandPreload[index];

// if (im && im.complete && im.naturalWidth > 0) {

//     const maxw = w * .70;
//     const maxh = h * .25;

//     const ratio = im.naturalWidth / im.naturalHeight;

//     const iw = Math.min(maxw, maxh * ratio);
//     const ih = iw / ratio;

//     x.drawImage(
//         im,
//         cx - iw / 2,
//         A[1] + h * .08,
//         iw,
//         ih
//     );
// }

// =========================
// 2. Community Information
// =========================

const [title, words] = communityTitles[index];

const face = '"Neo Sans Arabic", Cairo, Arial, sans-serif';

// دالة رسم النص مع ضبط حجمه تلقائياً
function textFit(text, y, size, maxw, color) {

    x.font = `700 ${size}px ${face}`;

    const measured = x.measureText(text).width;

    if (measured > maxw) {
        x.font = `700 ${size * maxw / measured}px ${face}`;
    }

    x.textAlign = 'center';
    x.textBaseline = 'middle';
    x.direction = 'rtl';
    x.fillStyle = color;

    x.fillText(text, cx, y);
}

// =========================
// 3. Title
// =========================

// textFit(
//     title,
//     A[1] + h * .45,
//     h * .14,
//     w * .85,
//     '#F1F9F7'
// );

// =========================
// 4. Separator
// =========================

line(
    [cx - w * .30, A[1] + h * .56],
    [cx + w * .30, A[1] + h * .56],
    '#6AC7BD85',
    Math.max(.6, lw * .7)
);

// =========================
// 5. Captions
// =========================

words.forEach((word, i) => {

    const position = words.length === 1
        ? .77
        : .66 + i * .11;

    textFit(
        word,
        A[1] + h * position,
        h * .085,
        w * .85,
        '#BBE3E7'
    );

});

x.restore();
  }
  function world(t, travel, elapsed) {
    let cam = travel; cameraX = roadX(cam + 3) * .65;
    // Perspective floor grid.
    for (let i = -19; i <= 19; i++)line(project(i * .65, 1, .15), project(i * .65, 1, 85), '#3c797440');
    for (let i = 0; i < 85; i++) { let z = i * 1.1 - (cam % 1.1) + .15; if (z > .12) line(project(-18, 1, z), project(18, 1, z), '#3c797438'); }
    // Ground ribbon rendered in world coordinates, with connected curving edges.
    const road = []; for (let j = 0; j < 180; j++) { let z = .12 + j * .47; road.push({ z, a: roadX(cam + z) }); }
    for (let j = road.length - 2; j >= 0; j--) { let A = road[j], B = road[j + 1]; path([project(A.a - .47, .995, A.z), project(A.a + .47, .995, A.z), project(B.a + .47, .995, B.z), project(B.a - .47, .995, B.z)], '#3c797440', .45, true, '#142d2b'); }
    for (let k = 0; k < 5; k++) { let off = (k - 2) * .20; path(road.map(p => project(p.a + off, .97, p.z)), k === 2 ? '#bbe3e7' : '#6ac7bd90', k === 2 ? 2.8 : 1.05); }
    for (let i = 0; i < 18; i++) { let z = ((i * 3.2 + t * 23) % 57.6) + .12, a = roadX(cam + z), P = project(a, .96, z); glow(...P, Math.max(3, 22 / (z * .16 + 1)), '#bbe3e7aa'); }
    for (const m of infoStations) {
    infoCable(m, cam, elapsed, t);
    }
    const objects = [];
    for (let i = 0; i < 230; i++) {
      let zz = i * .66 + 1, z = zz - cam; if (z < 2.0 || z > 85) continue; let side = i % 2 ? 1 : -1, a = side * (3.0 + rand(i + 100) * 9), h = .65 + rand(i + 300) * 2.5, w = .24 + rand(i + 400) * .8;
      if (Math.abs(a - roadX(zz)) < 1.8) continue;
      if (stations.some(m => Math.abs(m.z - zz) < (m.type === 2 ? 7 : 2.2) && Math.abs(m.a - a) < (m.type === 2 ? 5.1 : 2.0))) continue;
      if (infoStations.some(m =>
          Math.abs(m.z - zz) < 2.2 &&
          Math.abs(m.a - a) < 2.4
      )) continue;
      objects.push({ z, a, h, w, i, type: 0 });
    }
    for (const m of stations) { let z = m.z - cam; if (z > 2.4 && z < 85) objects.push({ ...m, z }); }
    for (const m of infoStations) {
    let z = m.z - cam;

    if (z > 2.4 && z < 85) {
            objects.push({ ...m, z });
        }
    }
    objects.sort((a, b) => b.z - a.z);
    for (const o of objects) {
      let { z, a, h, w, i, type } = o; x.save(); x.globalAlpha = Math.min(1, Math.max(0, (z - 2) / 2.5), Math.max(0, (88 - z) / 15)) * (.65 + .35 * Math.exp(-z / 55));
      if (type === 6) {
          informationStation(a, z, o.index, t, elapsed);
          x.restore();
          continue;
      }
      if (type) { if (type <= 2) { stageGlow(z, a, t); landmarks(t, travel, a, z, type); } else communityMonument(
    a,
    z,
    type,
    t,
    stationLightAge(type, elapsed),
    mode === 1
        ? elapsed - timeline.find(q => q.station === type - 3).start
        : -1
); x.restore(); continue; }
      let A = project(a, 1, z), B = project(a + w, 1, z), C = project(a + w, 1 - h, z), E = project(a, 1 - h, z), F = project(a + w, 1, z + .7), G = project(a + w, 1 - h, z + .7), I = project(a, 1 - h, z + .7); path([A, B, C, E], '#3c797490', .7, true, '#0d1b1a'); path([B, F, G, C], '#3c797455', .6, true, '#132725'); path([E, C, G, I], '#6ac7bd55', .7, true, '#1c3836'); if (i % 3 === 0) for (let j = 1; j < 7; j++)line(project(a + .03, 1 - h * j / 7, z), project(a + w - .03, 1 - h * j / 7, z), '#6ac7bd60', .8); x.restore();
    }
  }
  // Architectural wireframe referenced from Study in Saudi photographs.
  const approvedCampusIcon = new Image(); approvedCampusIcon.src = "data:image/png;base64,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";
  function landmarks(t, travel, a, z, type) {
    function box3(a, z, w, d, h) { let A = project(a, 1, z), B = project(a + w, 1, z), C = project(a + w, 1 - h, z), E = project(a, 1 - h, z), F = project(a + w, 1, z + d), G = project(a + w, 1 - h, z + d), I = project(a, 1 - h, z + d); path([A, B, C, E], '#6ac7bd85', 1, true, '#132725'); path([B, F, G, C], '#6ac7bd70', 1, true, '#132624'); path([E, C, G, I], '#bbe3e780', 1, true, '#1c3836'); }
    function campus(a, z) {
      // Architectural interpretation of the actual PSAU gate: broad stone wings, turquoise sign tower, curved canopy.
      const P = (u, h, d = 0) => project(a + u, 1 - h, z + d), L = (u, h, d, v, k, e, c = '#6ac7bd90', w = 1) => line(P(u, h, d), P(v, k, e), c, w), F = (pts, c, fill, w = 1) => path(pts.map(q => P(...q)), c, w, true, fill);
      const stone = '#6ac7bd90', edge = '#bbe3e7ad', glass = '#234744';
      // Academic blocks behind the entrance, with recessed window bays.
      for (let side of [-1, 1]) { let u = side < 0 ? -3.35 : 1.65; box3(a + u, z + 1.9, 1.7, 1.1, 1.15); for (let j = 0; j < 3; j++)for (let k = 0; k < 6; k++) { let v = u + .12 + k * .25, h = .19 + j * .32; F([[v, h, 1.88], [v + .13, h, 1.88], [v + .13, h + .18, 1.88], [v, h + .18, 1.88]], '#6ac7bd60', '#1e3c3a', .6) } }
      // Tall broad rectangular entrance marker, with visible side depth and panel grid.
      box3(a - .95, z + .72, 1.9, .52, 2.65);
      F([[-.95, 0, .70], [.95, 0, .70], [.95, 2.65, .70], [-.95, 2.65, .70]], edge, '#3c7974');
      for (let j = 1; j < 15; j++)L(-.95, j * 2.65 / 15, .69, .95, j * 2.65 / 15, .69, '#6ac7bd4d', .65);
      for (let k = 1; k < 10; k++)L(-.95 + k * .19, 0, .69, -.95 + k * .19, 2.65, .69, '#6ac7bd4d', .65);
      for (let u of [-.78, .59]) for (let j = 0; j < 5; j++) { let h = .63 + j * .38; F([[u, h, .67], [u + .19, h, .67], [u + .19, h + .25, .67], [u, h + .25, .67]], '#6ac7bd80', '#152a28', .8) }
      let C = P(0, 1.94, .65), R = Math.abs(P(.55, 1.94, .65)[0] - C[0]);
      if (approvedCampusIcon.complete && approvedCampusIcon.naturalWidth) { let h = R * 1.7, w = h * approvedCampusIcon.naturalWidth / approvedCampusIcon.naturalHeight; x.drawImage(approvedCampusIcon, C[0] - w / 2, C[1] - h / 2, w, h); }
      // Continuous sweeping entrance wall, with open vehicular passage in the middle.
      for (let side of [-1, 1]) { let u = side < 0 ? -3.25 : 1.72; box3(a + u, z, 1.53, .47, 1.08); for (let j = 1; j < 6; j++)L(u, j * .18, -.015, u + 1.53, j * .18, -.015, stone, .65); for (let j = 1; j < 6; j++)L(u + j * .255, 0, -.015, u + j * .255, 1.08, -.015, '#6ac7bd48', .6) }
      let arch = []; for (let k = 0; k <= 24; k++) { let u = -3.25 + 6.5 * k / 24; arch.push([u, 1.08 + .13 * (u / 3.25) ** 2, .02 + .22 * (1 - (u / 3.25) ** 2)]) } F([...arch, ...arch.slice().reverse().map(([u, h, d]) => [u, h - .22, d])], stone, '#274e4b', 1.2);
      let canopy = []; for (let k = 0; k <= 24; k++) { let q = k / 24 * Math.PI; canopy.push([2.3 * Math.cos(q), .91, -.25 - .72 * Math.sin(q)]) } F([...canopy, [-2.3, .91, .28], [2.3, .91, .28]], '#bbe3e79e', '#234744', 1.4); for (let k = 0; k < canopy.length; k += 3) { let [u, h, d] = canopy[k]; L(u, h, d, u * .72, h, .28, '#6ac7bd55', .6) }
      // Glass security pavilion and slender supports underneath canopy.
      box3(a - .57, z - .05, 1.14, .57, .71); for (let j = 0; j <= 7; j++)L(-.57 + j * 1.14 / 7, 0, -.07, -.57 + j * 1.14 / 7, .71, -.07, '#bbe3e790', .8); for (let u of [-1.55, 1.55]) L(u, 0, -.19, u, .9, -.19, '#bbe3e7b0', 1.4);
      // Flagpole and a small green flag silhouette.
      L(0, 2.65, .95, 0, 3.02, .95, '#bbbdc0', 1); F([[0, 3.02, .95], [.37, 2.99, .95], [.37, 2.83, .95], [0, 2.87, .95]], '#6ac7bd', '#3c7974', .7);
    }
    campus(a, z);
  }
  function symbol(kind, cx, cy, s, t) { x.save(); x.translate(cx, cy); x.scale(s, s); x.shadowColor = gold; x.shadowBlur = 12; x.lineJoin = 'round'; const L = (a, b) => line(a, b, gold, 1.6); const P = (p, cl = false) => path(p, gold, 1.6, cl); if (kind === 0) { P([[-100, -45], [0, -100], [100, -45]], true); P([[-94, -36], [94, -36], [94, -25], [-94, -25]], true); for (let a of [-75, -38, 0, 38, 75]) { P([[a - 8, -25], [a + 8, -25], [a + 8, 64], [a - 8, 64]], true) } for (let j = 0; j < 3; j++)L([-95 - j * 8, 65 + j * 9], [95 + j * 8, 65 + j * 9]); } else if (kind === 1) { ring(0, -52, 30, 1, gold, 1.8); P([[-82, 80], [-72, 20], [-43, -7], [0, 8], [43, -7], [72, 20], [82, 80]]); P([[-105, -85], [0, -125], [105, -85], [0, -45]], true); L([82, -76], [82, -19]); P([[-44, 46], [0, 62], [44, 46], [44, 87], [0, 104], [-44, 87]], true); L([0, 62], [0, 104]); } else { P([[-66, -66], [66, -66], [66, 66], [-66, 66]], true); P([[-36, -36], [36, -36], [36, 36], [-36, 36]], true); for (let a = -48; a <= 48; a += 24) { L([a, -66], [a, -95]); L([a, 66], [a, 95]); L([-66, a], [-95, a]); L([66, a], [95, a]); } for (let i = 0; i < 8; i++) { let a = i * Math.PI / 4; ring(Math.cos(a) * 120, Math.sin(a) * 120, 3, 1, green, 1.5) } } x.shadowBlur = 0; x.restore() }
  function bolt(cx, cy, r, t) { for (let k = 0; k < 5; k++) { let a = k * 1.25 + t * 1.6, pts = []; for (let j = 0; j < 9; j++) { let q = a + j * .07, rr = r * (.65 + j * .045) + rand(k * 13 + j + Math.floor(t * 13) * 91) * r * .16; pts.push([cx + Math.cos(q) * rr, cy + Math.sin(q) * rr]) } path(pts, '#f1f9f7a0', 1.2) } }
  function tone(freq, dur, vol, type = 'sine', end = freq) { if (!ac) return; let o = ac.createOscillator(), g = ac.createGain(), t = ac.currentTime; o.type = type; o.frequency.setValueAtTime(freq, t); o.frequency.exponentialRampToValueAtTime(end, t + dur); g.gain.setValueAtTime(.001, t); g.gain.exponentialRampToValueAtTime(vol, t + .035); g.gain.exponentialRampToValueAtTime(.001, t + dur); o.connect(g).connect(ac.destination); o.start(); o.stop(t + dur) } function hit(big = false) { tone(big ? 85 : 110, big ? 1.5 : .55, big ? .28 : .14, 'sine', 32); tone(big ? 196 : 280, .5, .045, 'triangle', 80) } function chord() { [130.81, 196, 261.63, 329.63, 392].forEach((f, i) => setTimeout(() => tone(f, 3, .035, 'sine'), i * 65)) } function begin() { if (mode) return; try { ac = ac || new (window.AudioContext || window.webkitAudioContext)(); ac.resume() } catch (e) { } mode = 1; started = performance.now(); lastBeat = -1; $('intro').classList.add('hidden'); $('caption').classList.add('hidden'); $('caption').style.opacity = 0; document.body.classList.add('running'); hit(true) } $('start').onclick = begin;
  function reset() { $('campusBrand').style.opacity = 0; mode = 0; lastBeat = -1; document.body.classList.remove('running'); $('intro').classList.remove('hidden'); $('caption').classList.add('hidden'); $('caption').style.opacity = 0; $('final').classList.add('hidden'); $('progress').style.width = '0' } addEventListener('keydown', e => { if (e.key.toLowerCase() === 'r' && !$('settings').open) reset() });

  function drawIdentityAccent(t) {
    x.save();
    x.globalAlpha = .22;
    x.strokeStyle = 'rgba(106,199,189,.28)';
    x.lineWidth = 1;
    for (let i = 0; i < 3; i++) {
      let yy = H * (.11 + i * .018), ww = W * (.16 + i * .04), hh = H * (.05 + i * .012);
      x.beginPath(); x.ellipse(W / 2, yy, ww, hh, 0, Math.PI, 0, true); x.stroke();
    }
    for (let s of [.12, .88]) {
      let g = x.createLinearGradient(W * s, 0, W * s, H * .5); g.addColorStop(0, 'rgba(106,199,189,.32)'); g.addColorStop(1, 'rgba(106,199,189,0)');
      x.strokeStyle = g; x.lineWidth = 2;
      x.beginPath(); x.moveTo(W * s, H * .08); x.lineTo(W * s, H * .36); x.stroke();
    }
    x.restore();
  }
  // The final movement is a continuation of the same world-space road, not a separate overlay.
  const END_TIME = LAUNCH_TIME + 8;
  function horizonTravel(e) { return cameraTravel(LAUNCH_TIME) + (54 - cameraTravel(LAUNCH_TIME)) * smooth(clamp((e - (LAUNCH_TIME + 1.15)) / 4.45, 0, 1)); }
  function horizonSky(t, e) {
    const k = smooth(clamp((e - (LAUNCH_TIME + 1.1)) / 3.7, 0, 1)); if (!k) return;
    x.save(); x.globalAlpha = k; const hx = W / 2, hy = H * .48;
    glow(hx, hy, H * .62, '#6ac7bd36'); glow(hx, hy, H * .23, '#bbe3e757');
// glow(hx, hy, H * .95, '#6ac7bd60');
// glow(hx, hy, H * .75, '#FFFFFFD0');
// glow(hx, hy, H * .50, '#FFFFFFEE');
// glow(hx, hy, H * .25, '#FFFFFFFF');
    let g = x.createLinearGradient(0, 0, 0, H); g.addColorStop(0, '#6ac7bd00'); g.addColorStop(.43, '#6ac7bd00'); g.addColorStop(.48, '#bbe3e735'); g.addColorStop(.55, '#6ac7bd00'); g.addColorStop(1, '#6ac7bd00'); x.fillStyle = g; x.fillRect(0, 0, W, H);
    let ray = x.createLinearGradient(0, hy - H * .32, 0, hy); ray.addColorStop(0, '#bbe3e700'); ray.addColorStop(1, '#bbe3e724');
    for (let i = -4; i <= 4; i++) { path([[hx, hy], [hx + i * W * .10 - 8, hy - H * .33], [hx + i * W * .10 + 8, hy - H * .33]], '#6ac7bd00', .1, true, ray); }
    x.restore();
  }
  function horizonRoad(t, e, travel) {
    const k = smooth(clamp((e - (LAUNCH_TIME + 1.1)) / 3.7, 0, 1)); if (!k) return;
    x.save(); x.globalAlpha = k;
    // Illuminated lanes recede to the vanishing point, using the same projection as the city.
    for (let lane of [-1, 0, 1]) {
      let pts = []; for (let j = 0; j <= 180; j++) { let z = .12 + j * .58; let a = roadX(travel + z) + lane * .39; pts.push(project(a, .965, z)); }
      x.shadowColor = '#6ac7bd'; x.shadowBlur = lane === 0 ? 17 : 8; path(pts, lane === 0 ? '#f1f9f7' : '#6ac7bd', lane === 0 ? 3 : 2); x.shadowBlur = 0;
    }
    for (let i = 0; i < 24; i++) { let z = .18 + ((i * 4.8 + t * 17) % 115); let a = roadX(travel + z), p = project(a, .95, z); glow(...p, Math.max(2, 17 / (1 + z * .16)), '#bbe3e7aa'); }
    const hx = W / 2, hy = H * .48; glow(hx, hy, H * .12, '#bbe3e76a');
    x.restore();
  }
  function frame(now) {
    let t = now / 1000, elapsed = mode ? Math.max(0, (now - started) / 1000) : 0;if (mode === 1) elapsed = 4; x.setTransform(D, 0, 0, D, 0, 0); x.fillStyle = '#060b0b'; x.fillRect(0, 0, W, H); let bg = x.createRadialGradient(W * .5, H * .48, 0, W * .5, H * .48, W * .68); bg.addColorStop(0, '#3c7974'); bg.addColorStop(.42, '#142826'); bg.addColorStop(1, '#040807'); x.fillStyle = bg; x.fillRect(0, 0, W, H); let shake = mode === 1 && !reduced ? (elapsed < .7 ? 34 * Math.pow(1 - elapsed / .7, 2) : elapsed > LAUNCH_TIME && elapsed < LAUNCH_TIME + 1 ? 25 * (LAUNCH_TIME + 1 - elapsed) : 0) : 0; x.save(); x.translate(Math.sin(t * 83) * shake, Math.cos(t * 71) * shake); for (let i = 0; i < stars.length; i++) { let [a, b, d, e] = stars[i], xx = (a * W + Math.sin(t * .1 + i) * 18), yy = b * H; x.globalAlpha = .12 + d * .42; x.fillStyle = i % 4 === 0 ? green : gold; x.fillRect(xx, yy, 1 + e * 1.4, 1 + e * 1.4) } x.globalAlpha = 1;
    drawIdentityAccent(t);
    let travel = mode === 1 ? (elapsed <= LAUNCH_TIME ? cameraTravel(elapsed) : horizonTravel(elapsed)) : mode === 2 ? horizonTravel(END_TIME) : Math.sin(t * .18) * .65; if (mode !== 0) horizonSky(t, mode === 2 ? END_TIME : elapsed); world(t, travel, elapsed); $('campusBrand').style.opacity = mode === 1 ? smooth(clamp((elapsed - (LAUNCH_TIME - 3)) / .55, 0, 1)) * smooth(clamp((LAUNCH_TIME + .9 - elapsed) / .65, 0, 1)) : 0; if (mode !== 0) horizonRoad(t, mode === 2 ? END_TIME : elapsed, travel); if (mode === 0) { for (let j = 0; j < 6; j++)ring(W / 2, H * .72, Math.min(W, H) * (.14 + j * .052), .25, '#6ac7bd28'); } if (mode === 1) { $('progress').style.width = Math.min(100, elapsed / END_TIME * 100) + '%'; if (elapsed < LAUNCH_TIME) { const p = phaseAt(elapsed), phase = timeline.indexOf(p); if (phase !== lastBeat) { lastBeat = phase; 
      // if (p.num !== undefined) { hit(); tone(360 + (5 - p.num) * 90, .65, .035, 'triangle', 160); } 
      // else if (p.station !== undefined) { tone(392, .75, .055, 'sine'); tone(523.25, .9, .035, 'sine'); 

      // } 

    if (p.num !== undefined) {
        playSound("countdown", 0.6);
    }
    else if (p.station !== undefined) {
        playSound("station", 0.8);
    }

    } showCommunity(p, elapsed, travel); if (p.num !== undefined) drawRoadNumber(p, elapsed, travel, t); } else { let b = elapsed - LAUNCH_TIME; 
      // if (!window.burst) { window.burst = true; hit(true); chord(); $('caption').classList.add('hidden') }
      if (!window.burst) {
          window.burst = true;

          playSound("launch", 1);

          $('caption').classList.add('hidden');
      }
      if (b < 2.65) { let campusOrigin = project(campusStation.a, -.75, Math.max(2.4, campusStation.z - travel)); let ox = campusOrigin[0], oy = campusOrigin[1]; 
        glow(ox, oy, H * (.4 + b * .3), '#bbe3e766');
      //  for (let j = 0; j < 8; j++)ring(ox, oy, H * (.03 + b * .48 + j * .05), .6, `rgba(187,227,231,${Math.max(0, .65 - b * .28)})`, 2);
        for (let i = 0; i < 1500; i++) { let a = rand(i * 5) * Math.PI * 2, r = (.1 + rand(i * 5 + 1)) * H * b * .85; let X = ox + Math.cos(a) * r, Y = oy + Math.sin(a) * r * .65; x.fillStyle = i % 4 === 0 ? green : gold; x.globalAlpha = Math.max(0, 1 - b * .38) * rand(i + 17); x.fillRect(X, Y, 1 + rand(i + 22) * 3, 1 + rand(i + 22) * 3) } x.globalAlpha = 1; } if (elapsed > LAUNCH_TIME + 2.6) $('final').classList.remove('hidden'); if (elapsed >= END_TIME) { mode = 2; document.body.classList.remove('running') } } } if (mode === 2) { glow(W / 2, H * .48, H * .20, '#6ac7bd15'); } x.restore(); requestAnimationFrame(frame)
  } requestAnimationFrame(frame); const oldReset = reset; reset = function () { window.burst = false; oldReset() };
  function save() { let d = { n: $('n').value, g: $('g').value, p: $('p').value }; apply(d); try { localStorage.setItem('signature', JSON.stringify(d)) } catch (e) { } $('settings').close() } function apply(d) { $('name').textContent = $('finalName').textContent = $('n').value = d.n; $('tag').textContent = $('g').value = d.g; $('patron').textContent = $('p').value = d.p } try { let d = JSON.parse(localStorage.getItem('signature')); if (d) apply(d) } catch (e) { } function loadLogo(input, target) { $(input).onchange = () => { let f = $(input).files[0]; if (!f) return; let r = new FileReader(); r.onload = () => { setLogo(target, r.result); try { localStorage.setItem('signature-' + target, r.result) } catch (e) { } }; r.readAsDataURL(f) }; try { let v = localStorage.getItem('signature-' + target); if (v) setLogo(target, v) } catch (e) { } } function setLogo(target, url) { if (target === 'logo') { $('logo').src = url; $('logo').hidden = false } else { let im = new Image(); im.src = url; $('uLogo').replaceChildren(im) } } loadLogo('ul', 'uLogo'); loadLogo('cl', 'logo');
  
  
  
  </script>